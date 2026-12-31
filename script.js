const byId = id => document.getElementById(id);
const list = byId("tabList");
const toggle = byId("selectAll");
let tabs = [];

const colors = {
    Development: "#d8b4fe", Coding: "#fdba74",
    Learning: "#6ee7b7", Research: "#93c5fd",
    Entertainment: "#f9a8d4", General: "#cbd5e1",
    Duplicate: "#fcd34d"
};

const categories = {
    Development: ["github.com", "stackoverflow.com", "developer.mozilla.org"],
    Coding: ["leetcode.com", "hackerrank.com", "codechef.com"],
    Learning: ["coursera.org", "udemy.com", "khanacademy.org"],
    Research: ["wikipedia.org", "scholar.google.com"],
    Entertainment: ["youtube.com", "youtu.be", "netflix.com"]
};

function categoryFor(host) {
    for (const [name, sites] of Object.entries(categories)) {
        if (sites.some(site => host === site || host.endsWith("." + site))) {
            return name;
        }
    }
    return "General";
}

function updateSelection() {
    const count = list.querySelectorAll("input:checked").length;
    byId("selectedCount").textContent = `${count} of ${tabs.length} web tabs selected`;
    toggle.disabled = tabs.length === 0;
    toggle.textContent = count && count === tabs.length ? "Deselect All" : "Select All";
}

toggle.addEventListener("click", () => {
    const select = list.querySelector("input:not(:checked)") !== null;
    list.querySelectorAll("input").forEach(box => box.checked = select);
    updateSelection();
    if (byId("editor").open) refreshChoices();
});

async function loadTabs() {
    const all = await chrome.tabs.query({ currentWindow: true });
    byId("tabCount").textContent = all.length;
    list.replaceChildren();

    if (!await chrome.permissions.contains({ permissions: ["tabs"] })) {
        list.textContent = "Missing tabs permission. Check manifest.json and reload GhostTab.";
        toggle.disabled = true;
        return;
    }

    tabs = all.filter(tab => /^https?:\/\//i.test(tab.url || ""));
    const seen = new Set();

    tabs.forEach((tab, index) => {
        const host = new URL(tab.url).hostname;
        const duplicate = seen.has(tab.url);
        seen.add(tab.url);

        const row = document.createElement("label");
        row.className = "tab-item";
        row.title = tab.url;

        const box = document.createElement("input");
        box.type = "checkbox";
        box.value = index;
        box.checked = !duplicate;
        box.addEventListener("change", updateSelection);

        const title = document.createElement("span");
        title.textContent = tab.title || host;

        const badge = document.createElement("small");
        const category = categoryFor(host);
        badge.textContent = duplicate ? "Duplicate" : category;
        badge.style.color = colors[badge.textContent];
        badge.title = category;
        row.append(box, title, badge);
        list.append(row);
    });

    const extra = tabs.length - seen.size;
    const summary = byId("webTabCount");
    if (summary) summary.textContent =
        `${tabs.length} web tabs • ${extra} duplicate${extra === 1 ? "" : "s"}`;

    if (!tabs.length) list.textContent = "Open an HTTP or HTTPS website to begin.";
    updateSelection();
    if (byId("editor").open) refreshChoices();
}

loadTabs().catch(error => {
    console.error("GhostTab:", error);
    list.textContent = "Could not read tabs. Reload GhostTab.";
    toggle.disabled = true;
});

// Save selected pages and context together.
const form = byId("saveForm");
const start = byId("start");
const statusLine = byId("saveStatus");

function chosenTabs() {
    return Array.from(list.querySelectorAll("input:checked"), box => {
        const tab = tabs[Number(box.value)];
        return { title: tab.title || tab.url, url: tab.url };
    });
}

function refreshChoices() {
    if (!chrome.storage?.local) {
        statusLine.textContent = "Missing storage permission. Reload GhostTab in chrome://extensions.";
        byId("saveButton").disabled = true;
        return;
    }
    const previous = start.value;
    const pages = chosenTabs();
    start.replaceChildren();
    for (const page of pages) {
        start.add(new Option(page.title, page.url));
    }
    if (pages.some(page => page.url === previous)) start.value = previous;
    byId("saveButton").disabled = !pages.length;
    statusLine.textContent = pages.length ? "" : "Select at least one website.";
}

byId("editor").addEventListener("toggle", () => {
    if (byId("editor").open) refreshChoices();
});

list.addEventListener("change", refreshChoices);
toggle.addEventListener("click", refreshChoices);

byId("cancel").onclick = () => {
    form.reset();
    byId("editor").open = false;
    statusLine.textContent = "";
};

form.onsubmit = async event => {
    event.preventDefault();
    const name = byId("name").value.trim();
    const pages = chosenTabs();
    if (!name) return statusLine.textContent = "Enter a workspace name.";
    if (!pages.some(page => page.url === start.value)) {
        refreshChoices();
        return;
    }

    const item = {
        id: crypto.randomUUID(),
        time: Date.now(),
        name,
        notes: byId("notes").value.trim(),
        progress: byId("progress").value.trim(),
        next: byId("next").value.trim(),
        start: start.value,
        tabs: pages
    };

    byId("saveButton").disabled = true;
    try {
        const { workspaces } = await chrome.storage.local.get({ workspaces: [] });
        await chrome.storage.local.set({ workspaces: [item, ...workspaces] });
        form.reset();
        byId("editor").open = false;
        statusLine.textContent = "Saved " + name + " • " + pages.length + (pages.length === 1 ? " tab" : " tabs");
        showLatest(item);
    } catch (error) {
        console.error(error);
        statusLine.textContent = "Save failed. Check storage permission and space.";
    } finally {
        byId("saveButton").disabled = !chosenTabs().length;
    }
};

function showLatest(item) {
    if (!item) return;
    byId("latest").textContent = item.name;
    byId("summary").textContent = item.next ? "Next: " + item.next : "Saved on this device";
}

async function loadLatest() {
    try {
        const { workspaces } = await chrome.storage.local.get({ workspaces: [] });
        showLatest(workspaces[0]);
    } catch {
        statusLine.textContent = "Check the storage permission and reload GhostTab.";
    }
}

loadLatest();
