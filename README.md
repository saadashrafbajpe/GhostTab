<p align="center">
  <img src="icon.png" width="120" alt="GhostTab Logo">
</p>

<h1 align="center">GhostTab</h1>

<p align="center">
  <strong>Save your tabs. Save your thoughts. Resume your work.</strong>
</p>

<p align="center">
  A productivity-focused Chrome extension that helps you save browsing
  sessions, preserve your thoughts and continue exactly where you left off.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Chrome Extension">
  <img src="https://img.shields.io/badge/Manifest-V3-8B5CF6?style=for-the-badge" alt="Manifest V3">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Storage-Local-10B981?style=for-the-badge" alt="Local Storage">
  <img src="https://img.shields.io/badge/Deployment-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel">
</p>

<p align="center">
  <a href="https://ghosttab-theta.vercel.app/"><strong>🌐 Live Website</strong></a>
  &nbsp; • &nbsp;
  <a href="https://drive.google.com/file/d/1Z6ZQk3--Q6ntSBO5_vQgcjRz_rT383Ln/view?usp=drive_link"><strong>▶ Watch Demo</strong></a>
  &nbsp; • &nbsp;
  <a href="https://github.com/saadashrafbajpe/GhostTab"><strong>💻 Source Code</strong></a>
</p>

---

## 📌 About the Project

GhostTab is a Chrome browser extension designed to help users organise
their browsing sessions and preserve the context behind their work.

It allows users to save selected browser tabs into named workspaces,
attach personal notes, record their current progress and identify their
next task.

Whenever users return, the **Resume My Brain** dashboard helps them
remember what they were working on and resume their work with a
single click.

All workspace information is stored locally using the Chrome Storage API.

GhostTab requires no account, external database, paid API or AI service
to operate.

---

## 🔗 Project Links

| Resource | Link |
|---|---|
| 🌐 Live Website | [Visit GhostTab](https://ghosttab-theta.vercel.app/) |
| 🎥 Video Demonstration | [Watch Project Demo](https://drive.google.com/file/d/1Z6ZQk3--Q6ntSBO5_vQgcjRz_rT383Ln/view?usp=drive_link) |
| 💻 GitHub Repository | [View Source Code](https://github.com/saadashrafbajpe/GhostTab) |
| 📥 Download Extension | [Download ZIP](https://github.com/saadashrafbajpe/GhostTab/archive/refs/heads/main.zip) |

> The deployed website provides an interactive preview of GhostTab.
> Install the Chrome extension locally to access your actual browser tabs
> and save real workspaces.

---

## ❗ Problem Statement

Students, developers, researchers and everyday internet users frequently
open multiple browser tabs while working on assignments, learning new
skills or researching topics.

When they close their browser or take a break, they often forget:

- What they were working on
- Which websites were important
- What they had already completed
- What problems they encountered
- What they intended to do next
- Which page they should continue from

Traditional bookmarks can preserve website links, but users still need
to remember why those websites were important.

Reconstructing this context takes time, interrupts concentration and
reduces productivity.

---

## 💡 Proposed Solution

GhostTab allows users to save their browsing session together with
the thoughts and progress associated with it.

Each workspace can contain:

- A workspace name
- Selected browser tabs
- Personal notes
- Current progress
- Next task
- A preferred starting page
- Date and time of creation

Users can later search their saved workspaces, review their previous
progress and resume their work immediately.

### Example Scenario

A student is learning JavaScript using multiple websites.

Before taking a break, the student saves the following workspace.

| Field | Saved Information |
|---|---|
| Workspace Name | JavaScript Learning |
| Personal Notes | Revise asynchronous programming |
| Current Progress | Completed arrays and functions |
| Next Task | Build a weather application |
| Continue From | GitHub |
| Saved Websites | GitHub, YouTube, LeetCode, Wikipedia and Coursera |

When the student returns, GhostTab displays the saved information and
provides options to continue from GitHub or restore all five websites.

---

## 🎯 Project Objectives

- Reduce the time required to resume interrupted work.
- Improve personal productivity and concentration.
- Organise multiple browsing sessions.
- Preserve important thoughts and research findings.
- Reduce unnecessary duplicate tabs in saved workspaces.
- Provide quick access to previous workspaces.
- Maintain user privacy through local storage.
- Deliver a simple and visually attractive user experience.

---

## ✨ Key Features

### 📑 Browser Tab Management

- Detects open tabs in the current Chrome window.
- Displays website titles.
- Shows the total number of open tabs.
- Allows individual tab selection.
- Supports Select All and Deselect All.
- Displays the selected tab count.

### 🏷️ Automatic Website Categorisation

GhostTab categorises supported websites using domain-based rules.

| Category | Example Websites |
|---|---|
| Development | GitHub, Stack Overflow, MDN |
| Coding | LeetCode, HackerRank, CodeChef |
| Learning | Coursera, Udemy, Khan Academy |
| Research | Wikipedia, Google Scholar |
| Entertainment | YouTube, Netflix |
| General | Other websites |

### 🔍 Duplicate Tab Detection

- Identifies repeated website URLs.
- Highlights duplicate tabs.
- Displays the duplicate count.
- Automatically deselects additional copies.
- Allows users to manually select duplicates when needed.

### 💾 Workspace Management

- Save selected websites into named workspaces.
- Attach personal notes.
- Record current progress.
- Define the next task.
- Select a preferred starting website.
- Store multiple workspaces locally.

### ⚡ Resume My Brain

A personalised dashboard that displays saved workspaces along with
their associated context.

Each workspace displays:

- Workspace name
- Date and time
- Next task
- Current progress
- Personal notes
- Preferred starting website
- Number of saved tabs

### 🚀 One-Click Restoration

| Action | Function |
|---|---|
| Continue | Opens the preferred starting website |
| Restore All | Reopens all websites saved in the workspace |

### 🔎 Workspace Search

Quickly find saved workspaces using relevant keywords from workspace
names, notes, progress, tasks and saved websites.

### 🗑️ Workspace Deletion

Remove unwanted workspaces with a confirmation step to prevent
accidental deletion.

### 🔒 Local Data Storage

- No account registration
- No external database
- No cloud storage dependency
- No paid APIs
- No AI service required at runtime

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Extension structure and website content |
| CSS3 | Styling, gradients, animations and layout |
| JavaScript | Application logic and user interactions |
| Chrome Manifest V3 | Extension configuration |
| Chrome Tabs API | Reading and opening browser tabs |
| Chrome Storage API | Persistent local workspace storage |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Project website deployment |
| Visual Studio Code | Development environment |

---

## ⚙️ How It Works

### 1. Retrieve Browser Tabs

GhostTab retrieves the tabs available in the current browser window
using the Chrome Tabs API.

```javascript
chrome.tabs.query({ currentWindow: true });
```

### 2. Filter Websites

The extension identifies regular HTTP and HTTPS websites that can be
saved and restored.

Chrome internal pages are excluded from workspace selection.

### 3. Categorise Websites

Website domains are compared against predefined category rules.

### 4. Detect Duplicate Tabs

A JavaScript Set tracks previously encountered URLs and identifies
additional copies of the same URL.

### 5. Capture User Context

The user selects websites and enters workspace information, including
notes, progress and the next task.

### 6. Save Workspace

The workspace is stored locally using the Chrome Storage API.

```javascript
chrome.storage.local.set({ workspaces });
```

### 7. Retrieve Saved Workspaces

Previously saved workspaces are retrieved whenever the extension opens.

```javascript
chrome.storage.local.get({ workspaces: [] });
```

### 8. Resume Work

The Chrome Tabs API opens the preferred website or all saved websites.

```javascript
chrome.tabs.create({ url: websiteUrl });
```

---

## 📸 Screenshots and Output

### 1. Main Dashboard

Displays the number of open tabs, available websites, automatic
categories and tab selection controls.

![GhostTab Main Dashboard](./screenshots/home.png)

---

### 2. Duplicate Tab Detection

GhostTab identifies repeated URLs and automatically deselects
additional copies.

In this example, seven browser tabs are open, two are duplicates and
five unique websites are selected.

![Duplicate Tab Detection](./screenshots/duplicates.png)

---

### 3. Save Workspace

Users can enter a workspace name, personal notes, current progress,
next task and preferred starting website.

![Save Workspace Form](./screenshots/workspace.png)

---

### 4. Resume My Brain Dashboard

Displays saved workspaces with search, progress tracking, notes,
deletion and restoration controls.

<p align="center">
  <img src="./screenshots/dashboard.png" width="380" alt="Resume My Brain Dashboard">
</p>

---

## 🎥 Video Demonstration

The project demonstration provides a walkthrough of GhostTab and its
core functionality.

### [▶ Watch the GhostTab Demonstration](https://drive.google.com/file/d/1Z6ZQk3--Q6ntSBO5_vQgcjRz_rT383Ln/view?usp=drive_link)

**Duration — 2 minutes 33 seconds**

The main workflow covers tab organisation, workspace creation and
resuming saved work.

---

## 🌐 Live Deployment

### [Visit the GhostTab Website](https://ghosttab-theta.vercel.app/)

The GhostTab project website is deployed using Vercel.

The website provides:

- Project introduction
- Feature overview
- Interactive extension preview
- Application screenshots
- Installation instructions
- Extension download access
- GitHub repository access

The interactive website uses sample tabs to demonstrate the interface.

Actual browser tab management requires installing the Chrome extension.

---

## 📁 Project Structure

```text
GhostTab/
│
├── manifest.json
├── popup.html
├── style.css
├── script.js
├── icon.png
├── index.html
├── README.md
│
└── screenshots/
    ├── home.png
    ├── duplicates.png
    ├── workspace.png
    └── dashboard.png
```

| File | Description |
|---|---|
| `manifest.json` | Extension configuration and permissions |
| `popup.html` | Extension popup interface |
| `style.css` | Extension styling |
| `script.js` | Tab detection, workspace management and restoration |
| `icon.png` | GhostTab extension icon |
| `index.html` | Public project website |
| `screenshots/` | Application screenshots |
| `README.md` | Project documentation |

---

## 💻 Installation and Setup

### Prerequisites

- Google Chrome on a desktop or laptop
- Git, if using the cloning method

No Node.js installation, npm packages, database configuration or API
keys are required.

### Step 1 — Download the Project

Choose either of the following methods.

#### Method A — Download ZIP

1. Visit the [GitHub Repository](https://github.com/saadashrafbajpe/GhostTab).
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file.
5. Keep the extracted folder in a permanent location.

#### Method B — Clone Using Git

Open your terminal and run:

```bash
git clone https://github.com/saadashrafbajpe/GhostTab.git
```

Navigate into the project folder.

```bash
cd GhostTab
```

### Step 2 — Open Chrome Extensions

Open Google Chrome and enter the following address.

```text
chrome://extensions/
```

### Step 3 — Enable Developer Mode

Enable **Developer mode** using the toggle in the top-right corner.

### Step 4 — Load the Extension

1. Click **Load unpacked**.
2. Navigate to the extracted or cloned project folder.
3. Select the folder directly containing `manifest.json`.
4. Click **Select Folder**.

GhostTab should now appear in the Chrome extensions list.

### Step 5 — Pin GhostTab

1. Click the extensions puzzle-piece icon in Chrome.
2. Locate GhostTab.
3. Click the pin icon.
4. Click the GhostTab icon in the toolbar.

The extension is now ready to use.

> Keep the project folder on your computer while using the unpacked
> extension.

---

## 📖 How to Use

### Save a Workspace

1. Open the websites you are working on.
2. Click the GhostTab extension icon.
3. Select the websites you want to save.
4. Click **+ Save Workspace**.
5. Enter a workspace name.
6. Add personal notes.
7. Enter your current progress.
8. Specify your next task.
9. Choose a website from **Continue From**.
10. Click **Save**.

### Resume a Workspace

1. Open GhostTab.
2. Scroll to **Resume My Brain**.
3. Find the required workspace.
4. Review your notes, progress and next task.
5. Click **Continue** to open the preferred website.
6. Alternatively, click **Restore all** to reopen the saved websites.

### Search for a Workspace

1. Open GhostTab.
2. Locate the workspace search bar.
3. Enter a relevant keyword.
4. Select the required workspace from the filtered results.

### Delete a Workspace

1. Locate the saved workspace.
2. Click **Delete**.
3. Confirm the deletion.

---

## 🧪 Testing and Expected Output

The following test cases can be used to verify the extension.

| Test Case | Expected Result |
|---|---|
| Open five regular websites | Five web tabs are available |
| Open two additional duplicate URLs | Two duplicates are detected |
| Click Deselect All | All checkboxes become unchecked |
| Click Select All | All available websites become selected |
| Save without a workspace name | Validation prevents saving |
| Save a valid workspace | Workspace appears in the dashboard |
| Close and reopen the popup | Saved workspace remains available |
| Search for a workspace | Matching results are displayed |
| Click Continue | Preferred website opens |
| Click Restore All | Saved websites reopen |
| Cancel workspace deletion | Workspace remains available |
| Confirm workspace deletion | Workspace is removed |
| Open only a Chrome New Tab page | Zero eligible web tabs are displayed |

---

## 🔐 Permissions and Privacy

GhostTab uses two Chrome extension permissions.

| Permission | Purpose |
|---|---|
| `tabs` | Access browser tab titles and URLs |
| `storage` | Save and retrieve workspaces locally |

The extension stores workspace information using
`chrome.storage.local`.

Saved workspace information includes website titles, URLs, notes,
progress, next tasks and timestamps.

Workspace data remains in the current Chrome profile and is not
automatically synchronised across devices.

Removing the extension clears its local extension storage.

Users should avoid saving passwords or sensitive personal information
inside workspace notes.

---

## 🧩 Troubleshooting

### Manifest file is missing or unreadable

Ensure that the folder selected through **Load unpacked** directly
contains `manifest.json`.

### No websites are available for selection

Open regular HTTP or HTTPS websites.

Chrome internal pages such as `chrome://extensions/` and the default
New Tab page are excluded from selection.

### Changes are not appearing

1. Save the modified project files.
2. Open `chrome://extensions/`.
3. Locate GhostTab.
4. Click the reload icon.
5. Reopen the extension.

### Workspaces are not saving

Verify that the extension contains both `tabs` and `storage`
permissions in `manifest.json`, then reload the extension.

---

## 🎯 Target Users

- College students
- Software developers
- Researchers
- Freelancers
- Content creators
- Competitive programmers
- Online learners
- People who frequently multitask

---

## 🌟 What Makes GhostTab Different?

GhostTab preserves the context behind a browsing session.

Along with saved websites, users can record:

- What they were doing
- What they discovered
- How much work they completed
- What they should do next
- Which website they should reopen first

This helps users return to interrupted work without having to
reconstruct their entire thought process.

---

## ⚠️ Current Limitations

- Designed for desktop Google Chrome.
- Workspace data is stored in the current browser profile.
- Automatic categorisation uses predefined domain rules.
- Duplicate detection compares exact URLs.
- Restoration reopens saved URLs without restoring unsaved form
  entries, scroll positions or page state.
- The extension currently requires manual installation through
  Developer mode.

---

## 🚀 Future Enhancements

- Edit existing workspaces
- Export and import workspace backups
- Custom website categories
- Favourite and pinned workspaces
- Automatic session saving
- Light and dark themes
- Keyboard shortcuts
- Workspace reminders
- Chrome Web Store publication

---

## 🏆 Project Information

| Detail | Information |
|---|---|
| Project Name | GhostTab |
| Project Type | Chrome Browser Extension |
| Domain | Productivity and Browser Automation |
| Challenge | SOSC Recruitment Round 3 |
| Category | Challenge 3 — Open Innovation |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |
| Deployment Platform | Vercel |

---

## 👨‍💻 Author

**Saad Ashraf Bajpe**

- [GitHub Profile](https://github.com/saadashrafbajpe)
- [Project Repository](https://github.com/saadashrafbajpe/GhostTab)
- [Live Website](https://ghosttab-theta.vercel.app/)
- [Video Demonstration](https://drive.google.com/file/d/1Z6ZQk3--Q6ntSBO5_vQgcjRz_rT383Ln/view?usp=drive_link)

---

<p align="center">
  <img src="icon.png" width="65" alt="GhostTab">
</p>

<h3 align="center">GhostTab</h3>

<p align="center">
  <strong>Save your tabs. Save your thoughts. Resume your work.</strong>
</p>