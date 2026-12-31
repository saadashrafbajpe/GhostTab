const $ = id => document.getElementById(id);

const list = $("tabList");
const toggle = $("selectAll");

let tabs = [];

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

// Update selected tab count

function updateSelection() {

    const count = list.querySelectorAll("input:checked").length;

    $("selectedCount").textContent =
        `${count} of ${tabs.length} web tabs selected`;

    toggle.disabled = tabs.length === 0;

    toggle.textContent =
        count && count === tabs.length
            ? "Deselect All"
            : "Select All";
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

// Retrieve browser tabs

async function loadTabs() {

    const all = await chrome.tabs.query({
        currentWindow: true
    });

    $("tabCount").textContent = all.length;

    list.replaceChildren();

    // Check permissions

    if (!await chrome.permissions.contains({
        permissions: ["tabs"]
    })) {

        list.textContent =
            "Missing tabs permission. Check manifest.json and reload GhostTab.";

        toggle.disabled = true;

        return;
    }

    // Filter regular websites

    tabs = all.filter(tab =>
        /^https?:\/\//i.test(tab.url || "")
    );

    // Track unique URLs

    const seen = new Set();

    tabs.forEach((tab, index) => {

        const host = new URL(tab.url).hostname;

        // Detect duplicate tabs

        const duplicate = seen.has(tab.url);

        seen.add(tab.url);

        // Create tab row

        const row = document.createElement("label");

        row.className = "tab-item";
        row.title = tab.url;

        // Create checkbox

        const box = document.createElement("input");

        box.type = "checkbox";
        box.value = index;

        // Deselect duplicates automatically

        box.checked = !duplicate;

        box.addEventListener("change", updateSelection);

        // Display website title

        const title = document.createElement("span");

        title.textContent = tab.title || host;

        // Display category label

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

    // Count duplicate tabs

    const extra = tabs.length - seen.size;

    const summary = $("webTabCount");

    if (summary) {
        summary.textContent =
            `${tabs.length} web tabs • ${extra} duplicate${extra === 1 ? "" : "s"}`;
    }

    // Handle empty windows

    if (!tabs.length) {
        list.textContent =
            "Open an HTTP or HTTPS website to begin.";
    }

    updateSelection();
}

// Run when GhostTab opens

loadTabs().catch(error => {

    console.error("GhostTab:", error);

    list.textContent = "Could not read tabs. Reload GhostTab.";

    toggle.disabled = true;

});