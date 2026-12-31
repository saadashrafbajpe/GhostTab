const tabCount = document.getElementById("tabCount");
const webTabCount = document.getElementById("webTabCount");
const tabList = document.getElementById("tabList");
const selectAll = document.getElementById("selectAll");
const selectedCount = document.getElementById("selectedCount");

let tabs = [];

// Get tabs from the current Chrome window

async function loadTabs() {

    const allTabs = await chrome.tabs.query({
        currentWindow: true
    });

    tabCount.textContent = allTabs.length;

    // Only include regular websites

    tabs = allTabs.filter(tab =>
        tab.url && /^https?:\/\//i.test(tab.url)
    );

    webTabCount.textContent =
        `${tabs.length} available for selection`;

    tabList.replaceChildren();

    // Handle empty windows

    if (tabs.length === 0) {
        tabList.textContent = "Open a website to get started.";
    }

    // Create a row for each website

    tabs.forEach((tab, index) => {

        const item = document.createElement("label");
        item.className = "tab-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = true;
        checkbox.value = index;

        const title = document.createElement("span");
        title.textContent = tab.title || tab.url;
        title.title = tab.url;

        item.append(checkbox, title);

        tabList.appendChild(item);

        checkbox.addEventListener("change", updateSelection);

    });

    updateSelection();
}

// Update the number of selected tabs

function updateSelection() {

    const checked = tabList.querySelectorAll("input:checked");

    selectedCount.textContent =
        `${checked.length} of ${tabs.length} web tabs selected`;

    selectAll.textContent =
        checked.length === tabs.length && tabs.length > 0
            ? "Deselect All"
            : "Select All";

    selectAll.disabled = tabs.length === 0;
}

// Select or deselect all tabs

selectAll.addEventListener("click", () => {

    const checkboxes = tabList.querySelectorAll("input");

    const allSelected = Array.from(checkboxes).every(
        checkbox => checkbox.checked
    );

    checkboxes.forEach(checkbox => {
        checkbox.checked = !allSelected;
    });

    updateSelection();
});

// Load tabs when GhostTab opens

loadTabs().catch(error => {

    console.error("GhostTab error:", error);

    tabCount.textContent = "--";

    webTabCount.textContent = "";

    tabList.textContent =
        "Unable to load tabs. Please reload GhostTab.";

    selectedCount.textContent = "";

    selectAll.disabled = true;

});