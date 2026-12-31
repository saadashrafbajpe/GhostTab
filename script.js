// Get HTML elements

const byId = id => document.getElementById(id);

const list = byId("tabList");
const toggle = byId("selectAll");
const form = byId("saveForm");
const start = byId("start");
const statusLine = byId("saveStatus");

let tabs = [];
let saving = false;


// Category colours

const colors = {
    Development: "#d8b4fe",
    Coding: "#fdba74",
    Learning: "#6ee7b7",
    Research: "#93c5fd",
    Entertainment: "#f9a8d4",
    General: "#cbd5e1",
    Duplicate: "#fcd34d"
};


// Website categories

const categories = {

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

function categoryFor(host) {

    for (const [name, sites] of Object.entries(categories)) {

        if (sites.some(site =>
            host === site || host.endsWith("." + site)
        )) {
            return name;
        }

    }

    return "General";
}


// Check storage availability

function storageReady() {

    if (!chrome.storage?.local) {

        statusLine.textContent =
            "Storage permission missing. Reload GhostTab.";

        byId("saveButton").disabled = true;

        return false;
    }

    return true;
}


// Update selected tab count

function updateSelection() {

    const count = list.querySelectorAll("input:checked").length;

    byId("selectedCount").textContent =
        `${count} of ${tabs.length} web tabs selected`;

    toggle.disabled = tabs.length === 0;

    toggle.textContent =
        count === tabs.length && count > 0
            ? "Deselect All"
            : "Select All";

    if (byId("editor").open) {
        refreshChoices();
    }

}


// Select or deselect all tabs

toggle.addEventListener("click", () => {

    const select =
        list.querySelector("input:not(:checked)") !== null;

    list.querySelectorAll("input").forEach(box => {
        box.checked = select;
    });

    updateSelection();

});


// Load browser tabs

async function loadTabs() {

    const all = await chrome.tabs.query({
        currentWindow: true
    });

    byId("tabCount").textContent = all.length;

    list.replaceChildren();

    // Verify tab permission

    const permission = await chrome.permissions.contains({
        permissions: ["tabs"]
    });

    if (!permission) {

        list.textContent =
            "Missing tabs permission. Reload GhostTab.";

        toggle.disabled = true;

        return;
    }

    // Keep regular websites

    tabs = all.filter(tab =>
        /^https?:\/\//i.test(tab.url || "")
    );

    // Track unique URLs

    const seen = new Set();

    tabs.forEach((tab, index) => {

        const host = new URL(tab.url).hostname;

        const duplicate = seen.has(tab.url);

        seen.add(tab.url);

        // Create website row

        const row = document.createElement("label");

        row.className = "tab-item";
        row.title = tab.url;

        // Create checkbox

        const box = document.createElement("input");

        box.type = "checkbox";
        box.value = index;
        box.checked = !duplicate;

        box.addEventListener("change", updateSelection);

        // Display website title

        const title = document.createElement("span");

        title.textContent = tab.title || host;

        // Display category

        const badge = document.createElement("small");

        const category = categoryFor(host);

        badge.textContent = duplicate
            ? "Duplicate"
            : category;

        badge.style.color = colors[badge.textContent];

        badge.title = category;

        row.append(box, title, badge);

        list.append(row);

    });

    // Calculate duplicates

    const extra = tabs.length - seen.size;

    byId("webTabCount").textContent =
        `${tabs.length} web tabs • ${extra} duplicate${extra === 1 ? "" : "s"}`;

    if (!tabs.length) {

        list.textContent =
            "Open a website to get started.";

    }

    updateSelection();

}


// Get selected websites

function chosenTabs() {

    const checked = list.querySelectorAll("input:checked");

    return Array.from(checked, box => {

        const tab = tabs[Number(box.value)];

        return {
            title: tab.title || tab.url,
            url: tab.url
        };

    });

}


// Update Continue From dropdown

function refreshChoices() {

    if (!storageReady()) return;

    const previous = start.value;

    const pages = chosenTabs();

    start.replaceChildren();

    for (const page of pages) {

        const option = new Option(page.title, page.url);

        start.add(option);

    }

    if (pages.some(page => page.url === previous)) {
        start.value = previous;
    }

    byId("saveButton").disabled =
        saving || pages.length === 0;

    statusLine.textContent = pages.length
        ? ""
        : "Select at least one website.";

}


// Open workspace form

byId("editor").addEventListener("toggle", () => {

    if (byId("editor").open) {
        refreshChoices();
    }

});


// Cancel workspace creation

byId("cancel").addEventListener("click", () => {

    form.reset();

    byId("editor").open = false;

    statusLine.textContent = "";

});


// Save workspace

form.addEventListener("submit", async event => {

    event.preventDefault();

    if (saving || !storageReady()) return;

    const name = byId("name").value.trim();

    const pages = chosenTabs();

    // Validate workspace name

    if (!name) {

        statusLine.textContent =
            "Enter a workspace name.";

        return;
    }

    // Validate selected websites

    if (!pages.length) {

        statusLine.textContent =
            "Select at least one website.";

        return;
    }

    if (!pages.some(page => page.url === start.value)) {

        refreshChoices();

        return;
    }

    // Create workspace object

    const item = {

        id: crypto.randomUUID(),

        time: Date.now(),

        name: name,

        notes: byId("notes").value.trim(),

        progress: byId("progress").value.trim(),

        next: byId("next").value.trim(),

        start: start.value,

        tabs: pages

    };

    saving = true;

    byId("saveButton").disabled = true;

    byId("cancel").disabled = true;

    try {

        // Retrieve previously saved workspaces

        const data = await chrome.storage.local.get({
            workspaces: []
        });

        const workspaces = data.workspaces;

        // Add the new workspace

        workspaces.unshift(item);

        // Store workspaces locally

        await chrome.storage.local.set({
            workspaces: workspaces
        });

        form.reset();

        byId("editor").open = false;

        statusLine.textContent =
            `✓ Saved ${name} • ${pages.length} tab(s)`;

        showLatest(item);

    } catch (error) {

        console.error("Save error:", error);

        statusLine.textContent =
            "Unable to save workspace. Check storage permission.";

    } finally {

        saving = false;

        byId("cancel").disabled = false;

        byId("saveButton").disabled =
            chosenTabs().length === 0;

    }

});


// Display latest workspace

function showLatest(item) {

    if (!item) return;

    byId("latest").textContent = item.name;

    byId("summary").textContent = item.next
        ? "Next: " + item.next
        : "Saved on this device";

}


// Retrieve latest workspace

async function loadLatest() {

    if (!storageReady()) return;

    try {

        const data = await chrome.storage.local.get({
            workspaces: []
        });

        showLatest(data.workspaces[0]);

    } catch (error) {

        console.error("Storage error:", error);

        statusLine.textContent =
            "Unable to retrieve saved workspaces.";

    }

}


// Start GhostTab

loadTabs().catch(error => {

    console.error("Tab error:", error);

    list.textContent =
        "Unable to load tabs. Reload GhostTab.";

    toggle.disabled = true;

});

loadLatest();