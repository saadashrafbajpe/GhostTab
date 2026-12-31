// HTML elements

const el = id => document.getElementById(id);

const list = el("tabList");
const toggle = el("selectAll");
const form = el("saveForm");
const start = el("start");
const message = el("saveStatus");

const store = chrome.storage?.local;

let pages = [];
let saving = false;


// Website categories

const groups = {

    Development: [
        "github.com",
        "stackoverflow.com",
        "developer.mozilla.org"
    ],

    Coding: [
        "leetcode.com",
        "hackerrank.com",
        "codechef.com"
    ],

    Learning: [
        "coursera.org",
        "udemy.com",
        "khanacademy.org"
    ],

    Research: [
        "wikipedia.org",
        "scholar.google.com"
    ],

    Entertainment: [
        "youtube.com",
        "youtu.be",
        "netflix.com"
    ]

};


// Identify website category

function category(host) {

    for (const [name, sites] of Object.entries(groups)) {

        if (sites.some(site =>
            host === site || host.endsWith("." + site)
        )) {
            return name;
        }

    }

    return "General";
}


// Return selected websites

function selected() {

    return pages.filter(page => page.box.checked);

}


// Update selection and dropdown

function update() {

    const chosen = selected();

    const count = chosen.length;

    el("selectedCount").textContent =
        `${count} of ${pages.length} web tabs selected`;

    toggle.disabled = !pages.length;

    toggle.textContent =
        count && count === pages.length
            ? "Deselect All"
            : "Select All";

    const previous = start.value;

    start.replaceChildren();

    for (const page of chosen) {

        start.add(new Option(page.title, page.url));

    }

    if (chosen.some(page => page.url === previous)) {
        start.value = previous;
    }

    el("saveButton").disabled =
        saving || !store || !count;

}


// Select or deselect all websites

toggle.onclick = () => {

    const check = pages.some(page => !page.box.checked);

    pages.forEach(page => {
        page.box.checked = check;
    });

    update();

};


// Retrieve browser tabs

async function loadTabs() {

    const all = await chrome.tabs.query({
        currentWindow: true
    });

    el("tabCount").textContent = all.length;

    list.replaceChildren();

    // Verify tab permissions

    if (!await chrome.permissions.contains({
        permissions: ["tabs"]
    })) {

        list.textContent =
            "Missing tabs permission. Reload GhostTab.";

        toggle.disabled = true;

        return;
    }

    const seen = new Set();

    for (const tab of all) {

        const url = tab.url;

        // Ignore internal Chrome pages

        if (!/^https?:\/\//i.test(url)) continue;

        const host = new URL(url).hostname;

        const title = tab.title || host;

        // Detect duplicate URLs

        const duplicate = seen.has(url);

        seen.add(url);

        // Create website row

        const row = document.createElement("label");

        row.title = url;

        // Create checkbox

        const box = document.createElement("input");

        box.type = "checkbox";

        box.checked = !duplicate;

        box.onchange = update;

        // Website title

        const text = document.createElement("span");

        text.textContent = title;

        // Category badge

        const badge = document.createElement("small");

        badge.textContent =
            duplicate ? "Duplicate" : category(host);

        badge.className = badge.textContent;

        row.append(box, text, badge);

        list.append(row);

        pages.push({
            title,
            url,
            box
        });

    }

    // Calculate duplicate count

    const extra = pages.length - seen.size;

    el("webTabCount").textContent =
        `${pages.length} web tabs • ${extra} duplicate${extra === 1 ? "" : "s"}`;

    if (!pages.length) {

        list.textContent =
            "Open an HTTP or HTTPS website first.";

    }

    update();

}


// Retrieve saved workspaces

async function readSaved() {

    if (!store) {

        throw new Error(
            "Storage unavailable. Reload GhostTab with storage permission."
        );

    }

    const { workspaces } = await store.get({
        workspaces: []
    });

    if (!Array.isArray(workspaces)) {

        throw new Error(
            "Unexpected workspace format. Data left unchanged."
        );

    }

    return workspaces;

}


// Display latest saved workspace

function preview(items) {

    if (!items.length) return;

    el("latest").textContent = items[0].name;

    el("summary").textContent = items[0].next
        ? "Next: " + items[0].next
        : "Saved on this device";

}


// Cancel workspace creation

el("cancel").onclick = () => {

    form.reset();

    el("editor").open = false;

    message.textContent = "";

    update();

};


// Save workspace

form.onsubmit = async event => {

    event.preventDefault();

    if (saving) return;

    const name = el("name").value.trim();

    const tabs = selected().map(({ title, url }) => ({
        title,
        url
    }));

    // Validate workspace name

    if (!name) {

        message.textContent =
            "Enter a workspace name.";

        return;
    }

    // Validate selected websites

    if (!tabs.some(tab => tab.url === start.value)) {

        message.textContent =
            "Select a tab and choose where to continue.";

        return;
    }

    saving = true;

    el("saveButton").disabled = true;

    el("cancel").disabled = true;

    message.textContent = "Saving...";

    try {

        // Create workspace

        const item = {

            id: crypto.randomUUID(),

            time: Date.now(),

            name,

            tabs,

            notes: el("notes").value.trim(),

            progress: el("progress").value.trim(),

            next: el("next").value.trim(),

            start: start.value

        };

        // Retrieve existing workspaces

        const old = await readSaved();

        // Store new workspace

        await store.set({
            workspaces: [item, ...old]
        });

        // Verify saved information

        const saved = await readSaved();

        if (!saved.some(workspace =>
            workspace?.id === item.id
        )) {

            throw new Error(
                "Save could not be verified. Check extension storage."
            );

        }

        // Display saved workspace

        preview(saved);

        form.reset();

        el("editor").open = false;

        message.textContent =
            "✓ Saved " + name +
            " • Total workspaces: " + saved.length;

    } catch (error) {

        message.textContent = error.message;

        console.error(error);

    } finally {

        saving = false;

        el("cancel").disabled = false;

        update();

    }

};


// Start GhostTab

loadTabs().catch(error => {

    list.textContent = "Tab error: " + error.message;

});

readSaved()
    .then(preview)
    .catch(error => {

        message.textContent = error.message;

    });