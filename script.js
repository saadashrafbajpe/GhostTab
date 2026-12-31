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


// Get selected websites

function selected() {

    return pages.filter(page => page.box.checked);

}


// Update selected tabs and dropdown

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


// Select or deselect all tabs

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

    // Verify permissions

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

        if (!/^https?:\/\//i.test(url)) continue;

        const host = new URL(url).hostname;

        const title = tab.title || host;

        // Detect duplicates

        const duplicate = seen.has(url);

        seen.add(url);

        // Website row

        const row = document.createElement("label");

        row.title = url;

        // Checkbox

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

    const extra = pages.length - seen.size;

    el("webTabCount").textContent =
        `${pages.length} web tabs • ${extra} duplicate${extra === 1 ? "" : "s"}`;

    if (!pages.length) {

        list.textContent =
            "Open an HTTP or HTTPS website first.";

    }

    update();

}


// Read saved workspaces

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


// Create HTML elements dynamically

function add(parent, tag, text) {

    const node = document.createElement(tag);

    node.textContent = text;

    parent.append(node);

    return node;

}


// Validate saved website URLs

function safePage(tab) {

    try {

        const protocol = new URL(tab.url).protocol;

        return ["https:", "http:"].includes(protocol);

    } catch {

        return false;

    }

}


// Resume My Brain dashboard

function render(items) {

    const history = el("history");

    history.replaceChildren();

    el("total").textContent = items.length;

    // Empty dashboard

    if (!items.length) {

        add(
            history,
            "p",
            "👻 No saved workspaces yet."
        ).className = "empty";

    }

    // Display all workspaces

    for (const w of items) {

        if (!w || !Array.isArray(w.tabs)) continue;

        const valid = w.tabs.filter(safePage);

        const first =
            valid.find(tab => tab.url === w.start)
            || valid[0];

        // Create workspace card

        const card = add(history, "article", "");

        add(card, "h4", w.name);

        // Display time and date

        add(
            card,
            "small",
            new Date(w.time).toLocaleString()
        );

        // Display next task

        if (w.next) {

            add(
                card,
                "p",
                "Next: " + w.next
            ).className = "next";

        }

        // Display progress

        if (w.progress) {

            add(card, "p", "Progress: " + w.progress);

        }

        // Display personal notes

        if (w.notes) {

            add(card, "p", "Notes: " + w.notes);

        }

        // Check for valid websites

        if (!first) {

            add(card, "p", "No usable web links.");

            continue;

        }

        // Display continuation website

        add(
            card,
            "p",
            "Continue from: " + (first.title || first.url)
        );

        // Create action buttons

        const actions = add(card, "div", "");

        actions.className = "actions";

        const one = add(
            actions,
            "button",
            "Continue"
        );

        const all = add(
            actions,
            "button",
            "Restore all (" + valid.length + ")"
        );

        const feedback = add(card, "small", "");

        // Open continuation website

        one.onclick = () => openTabs([first], true);

        // Restore complete workspace

        all.onclick = () => openTabs(valid, false);

        // Open saved websites

        async function openTabs(pagesToOpen, active) {

            one.disabled = true;
            all.disabled = true;

            let opened = 0;

            try {

                for (const page of pagesToOpen) {

                    await chrome.tabs.create({
                        url: page.url,
                        active: active
                    });

                    opened++;

                }

                feedback.textContent =
                    "Opened " + opened + " tab(s).";

            } catch {

                feedback.textContent =
                    "Opened " + opened +
                    ". Check your tabs before retrying.";

            } finally {

                one.disabled = false;
                all.disabled = false;

            }

        }

    }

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

    // Validate name

    if (!name) {

        message.textContent =
            "Enter a workspace name.";

        return;

    }

    // Validate continuation page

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

        // Create workspace object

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

        // Retrieve existing data

        const old = await readSaved();

        // Save workspace

        await store.set({
            workspaces: [item, ...old]
        });

        // Verify saved information

        const saved = await readSaved();

        if (!saved.some(workspace =>
            workspace?.id === item.id
        )) {

            throw new Error(
                "Save could not be verified."
            );

        }

        // Refresh dashboard

        render(saved);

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

    list.textContent =
        "Tab error: " + error.message;

});

readSaved()
    .then(render)
    .catch(error => {

        message.textContent = error.message;

    });