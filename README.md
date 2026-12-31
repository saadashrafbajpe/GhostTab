<div align="center">

<img src="./icon.png" width="110" alt="GhostTab Logo">

# GhostTab

### Save your tabs. Save your thoughts. Resume your work.

A Chrome extension that helps you organise browsing sessions,
preserve your thoughts and continue your work from where you stopped.

![Version](https://img.shields.io/badge/Version-1.0.4-8B5CF6?style=for-the-badge)
![Chrome](https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Manifest](https://img.shields.io/badge/Manifest-V3-22D3EE?style=for-the-badge)

![Local Storage](https://img.shields.io/badge/Storage-Local-10B981)
![Login](https://img.shields.io/badge/Login-Not%20Required-EC4899)
![Status](https://img.shields.io/badge/Status-Working%20Prototype-22C55E)

[Features](#features) •
[Screenshots](#screenshots) •
[Installation](#installation) •
[How to Use](#how-to-use) •
[Technology Stack](#technology-stack)

</div>

---

## About GhostTab

GhostTab is a productivity-focused Chrome extension designed to
help users save browsing sessions along with the context behind
their work.

Users can organise selected websites into workspaces, record
personal thoughts, track their current progress and identify
what they should do next.

When they return, the **Resume My Brain** dashboard helps them
continue their work without having to remember every detail.

GhostTab works locally without requiring an account, external
database, paid API or AI service.

---

## Problem Statement

While studying, programming, researching or completing assignments,
people frequently open multiple browser tabs.

After taking a break or closing their browser, they often forget:

- Which websites were important?
- What were they working on?
- What had they already completed?
- What problems had they encountered?
- What were they planning to do next?

Traditional bookmarks save website links, but users still need
to remember the purpose behind those links.

Reconstructing this information takes time, interrupts
concentration and creates unnecessary mental effort.

---

## The Solution

GhostTab combines browser session management with personal
work context.

Before taking a break, users can save their selected browser
tabs alongside information about their current work.

Each saved workspace contains:

- Workspace name
- Selected website titles and URLs
- Personal notes
- Current progress
- Next task
- Preferred continuation website
- Creation date and time

When users return, they can review their previous progress and
either restore the entire workspace or open the specific page
where they intended to continue.

---

## Features

### 📑 Smart Tab Management

- Detect open tabs in the current browser window.
- Display website titles.
- Select individual browser tabs.
- Select or deselect all available websites.
- Display the number of selected tabs.

### 🎨 Automatic Website Categorisation

GhostTab automatically identifies websites using domain-based
classification rules.

| Category | Example Websites |
|----------|------------------|
| 🟣 Development | GitHub, Stack Overflow, MDN |
| 🟠 Coding | LeetCode, HackerRank, CodeChef |
| 🟢 Learning | Coursera, Udemy, Khan Academy |
| 🔵 Research | Wikipedia, Google Scholar |
| 🩷 Entertainment | YouTube, Netflix |
| ⚪ General | Other websites |

### 🔍 Duplicate Tab Detection

- Identifies identical website URLs.
- Displays duplicate indicators.
- Automatically deselects additional copies.
- Allows manual selection of duplicates.
- Displays the duplicate tab count.

### 💾 Workspace Management

Create organised workspaces containing selected websites
and personal work information.

Users can:

- Name their workspaces.
- Record personal notes.
- Save current progress.
- Define their next task.
- Choose a preferred continuation page.
- Store multiple workspaces locally.

### ⚡ Resume My Brain

GhostTab's main feature is a personalised workspace dashboard
that displays previously saved browsing sessions.

Each workspace card includes:

- Workspace name
- Date and time
- Personal notes
- Current progress
- Highlighted next task
- Preferred continuation website
- Number of saved websites

Users have two ways to resume their work.

| Action | Functionality |
|--------|---------------|
| Continue | Opens the preferred continuation website |
| Restore All | Reopens all websites saved in the workspace |

### 🔎 Searchable Workspace History

Users can instantly search through saved workspaces using:

- Workspace names
- Personal notes
- Current progress
- Next tasks
- Website titles
- Website URLs

Search results update dynamically as the user types.

### 🗑️ Workspace Deletion

Users can remove individual workspaces through a confirmation
step that helps prevent accidental deletion.

Deleting a workspace leaves currently open browser tabs
untouched.

### 🔒 Privacy-Focused Storage

- Workspace information is stored locally.
- No user registration is required.
- No external database is used.
- No tracking or analytics services are included.
- No paid APIs are required.

---

## Screenshots

### 1. Home Interface

The main popup displays open browser tabs, website categories,
selection controls and browsing statistics.

<div align="center">
    <img src="./screenshots/home.png"
         width="380"
         alt="GhostTab home interface with browser tabs">
</div>

---

### 2. Duplicate Tab Detection

GhostTab identifies duplicate URLs and automatically deselects
additional copies while allowing users to include them manually.

<div align="center">
    <img src="./screenshots/duplicates.png"
         width="380"
         alt="GhostTab detecting duplicate websites">
</div>

---

### 3. Capture Your Thoughts

Users can save personal notes, track their progress and choose
their next action before finishing a browsing session.

<div align="center">
    <img src="./screenshots/workspace.png"
         width="380"
         alt="GhostTab workspace creation form">
</div>

---

### 4. Resume My Brain Dashboard

The dashboard provides access to saved workspaces, personal
notes, next tasks, search and restoration controls.

<div align="center">
    <img src="./screenshots/dashboard.png"
         width="380"
         alt="GhostTab Resume My Brain dashboard">
</div>

---

## Example Use Case

Imagine a student learning JavaScript.

The student has opened multiple websites, including documentation,
video tutorials, GitHub repositories and coding exercises.

Before taking a break, the student creates a workspace with
the following information.

| Field | Saved Information |
|-------|-------------------|
| Workspace Name | JavaScript Learning |
| Personal Notes | Revise asynchronous programming |
| Current Progress | Completed arrays and functions |
| Next Task | Build a weather application |
| Continue From | GitHub |
| Selected Tabs | 5 |

When the student returns, GhostTab immediately displays the
previously saved context.

The student can click **Continue** to open GitHub or
**Restore All** to reopen all five saved websites.

---

## Technology Stack

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

| Technology | Purpose |
|------------|---------|
| HTML5 | Extension interface |
| CSS3 | Styling, gradients and animations |
| JavaScript | Application logic and interactivity |
| Chrome Manifest V3 | Extension configuration |
| Chrome Tabs API | Browser tab management |
| Chrome Storage API | Local workspace storage |
| Git | Version control |
| GitHub | Source code management |
| Visual Studio Code | Development environment |

---

## Project Structure

```text
GhostTab/
├── icon.png
├── manifest.json
├── popup.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── home.png
    ├── duplicates.png
    ├── workspace.png
    └── dashboard.png
```

| File | Description |
|------|-------------|
| icon.png | Custom GhostTab extension icon |
| manifest.json | Chrome extension configuration and permissions |
| popup.html | Main user interface |
| style.css | Visual design and animations |
| script.js | Tab detection, workspace management and application logic |
| README.md | Project documentation |
| screenshots/ | Application screenshots |

---

## Installation

### Requirements

- Google Chrome
- A computer that supports loading unpacked Chrome extensions

No additional frameworks, package managers, API keys or
database installations are required.

### Method 1 — Download from GitHub

1. Visit the [GhostTab repository](https://github.com/saadashrafbajpe/GhostTab).

2. Click the green **Code** button.

3. Select **Download ZIP**.

4. Extract the downloaded ZIP file.

5. Open Google Chrome.

6. Enter the following address in the browser:

   ```text
   chrome://extensions/
   ```

7. Enable **Developer mode**.

8. Click **Load unpacked**.

9. Select the extracted project folder containing
   `manifest.json`.

10. Pin GhostTab to the Chrome toolbar.

GhostTab is now ready to use.

Keep the extracted project folder in its installation location.

### Method 2 — Clone the Repository

Run the following command:

```bash
git clone https://github.com/saadashrafbajpe/GhostTab.git
```

Navigate into the project directory:

```bash
cd GhostTab
```

Open Chrome's extensions page, enable Developer mode and
select the cloned GhostTab folder using **Load unpacked**.

---

## How to Use

### Save a Workspace

1. Open websites related to your current task.
2. Click the GhostTab extension icon.
3. Review automatically detected websites.
4. Select the tabs you want to save.
5. Click **Save Workspace**.
6. Enter a workspace name.
7. Add your personal notes.
8. Record your current progress.
9. Enter your next task.
10. Select a continuation website.
11. Click **Save**.

### Resume Your Work

1. Open GhostTab.
2. Scroll to the **Resume My Brain** section.
3. Locate a previously saved workspace.
4. Review your notes and progress.
5. Click **Continue** or **Restore All**.

### Search for a Workspace

1. Open the Resume My Brain dashboard.
2. Enter a keyword in the search bar.
3. Browse the matching workspaces.

### Delete a Workspace

1. Locate the workspace.
2. Click **Delete**.
3. Review the confirmation message.
4. Confirm deletion or cancel.

---

## Application Workflow

```mermaid
flowchart TD
    A[Open GhostTab] --> B[Read Browser Tabs]
    B --> C[Categorise Websites]
    C --> D[Detect Duplicate URLs]
    D --> E[Select Relevant Tabs]
    E --> F[Add Notes and Progress]
    F --> G[Save Workspace Locally]
    G --> H[Resume My Brain]
    H --> I[Search Workspaces]
    H --> J[Continue Working]
    H --> K[Restore All Tabs]
    H --> L[Delete Workspace]
```

---

## Technical Implementation

### Tab Detection

GhostTab retrieves browser tabs using the Chrome Tabs API.

```javascript
chrome.tabs.query({
    currentWindow: true
});
```

Only HTTP and HTTPS websites are included in the selectable
website list.

### Automatic Categorisation

JavaScript's URL API extracts the hostname of each website.

```javascript
const host = new URL(url).hostname;
```

The hostname is compared against predefined domain groups to
determine the website category.

### Duplicate Detection

A JavaScript Set stores previously encountered website URLs.

```javascript
const seen = new Set();

const duplicate = seen.has(url);

seen.add(url);
```

Repeated URLs are identified and automatically deselected.

### Workspace Storage

GhostTab stores workspace information using the Chrome
Storage API.

```javascript
await chrome.storage.local.set({
    workspaces: [item, ...old]
});
```

Each workspace is assigned a unique identifier using
`crypto.randomUUID()`.

### Workspace Restoration

Saved website URLs are reopened using the Chrome Tabs API.

```javascript
await chrome.tabs.create({
    url: page.url,
    active: true
});
```

The Continue action opens the preferred continuation website.

Restore All opens the saved websites in background tabs.

---

## Permissions

GhostTab requires two Chrome extension permissions.

| Permission | Purpose |
|------------|---------|
| tabs | Read browser tab titles and URLs |
| storage | Save and retrieve workspace information locally |

The extension does not require unrestricted host permissions.

---

## Data Storage and Privacy

GhostTab stores workspace information using
`chrome.storage.local`.

The following information is stored locally:

- Workspace identifiers
- Creation timestamps
- Website titles and URLs
- Personal notes
- Current progress
- Next tasks
- Preferred continuation websites

Saved workspaces remain available after closing and reopening
Chrome.

Workspace data is specific to the browser profile and
extension installation.

Removing the extension clears its local storage.

Users should avoid saving passwords, confidential information
or sensitive website URLs.

---

## Advantages

- Lightweight browser extension
- Simple and intuitive interface
- No account registration
- No external backend
- No paid APIs
- Automatic duplicate detection
- Personalised workspace context
- Quick session restoration
- Local data storage

---

## Current Limitations

- Only HTTP and HTTPS websites are available for selection.
- Website categories are based on predefined domain rules.
- Duplicate detection compares exact URLs.
- Workspace information is stored locally.
- Automatic cross-device synchronisation is unavailable.
- Closing the popup discards unsaved form information.
- Restoring a website does not recover unsaved form input,
  scroll position or expired login sessions.
- Restoring websites may open additional copies of pages that
  are already open.

---

## Future Enhancements

- [ ] Export and import workspaces
- [ ] Edit existing workspaces
- [ ] Custom website categories
- [ ] Favourite and pinned workspaces
- [ ] Productivity statistics
- [ ] Keyboard shortcuts
- [ ] Custom themes
- [ ] Optional cross-device synchronisation
- [ ] Dedicated full-screen dashboard
- [ ] Chrome Web Store publication

---

## Project Status

| Feature | Status |
|---------|--------|
| Browser tab detection | ✅ Completed |
| Website categorisation | ✅ Completed |
| Duplicate detection | ✅ Completed |
| Individual tab selection | ✅ Completed |
| Workspace creation | ✅ Completed |
| Personal notes | ✅ Completed |
| Progress tracking | ✅ Completed |
| Next-task management | ✅ Completed |
| Local storage | ✅ Completed |
| Resume My Brain dashboard | ✅ Completed |
| Workspace restoration | ✅ Completed |
| Workspace search | ✅ Completed |
| Workspace deletion | ✅ Completed |
| Custom extension icon | ✅ Completed |

---

## Project Context

Developed for the **SOSC Recruitment Round 3 — Open Innovation
Challenge**.

The objective of this project is to explore a practical
solution to interrupted digital workflows, browser tab clutter
and the difficulty of remembering previous work context.

---

## Author

**Saad Ashraf Bajpe**

[![GitHub](https://img.shields.io/badge/GitHub-saadashrafbajpe-181717?style=for-the-badge&logo=github)](https://github.com/saadashrafbajpe)

---

<div align="center">

<img src="./icon.png" width="65" alt="GhostTab">

### GhostTab

**Save your tabs. Save your thoughts. Resume your work.**

</div>