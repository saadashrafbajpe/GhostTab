<div align="center">

# 👻 GhostTab

### Save your tabs. Save your thoughts. Resume your work.

A productivity-focused Chrome extension that helps you organise
your browsing sessions and preserve the context behind your work.

![Version](https://img.shields.io/badge/Version-1.0.3-8B5CF6)
![Chrome](https://img.shields.io/badge/Chrome-Extension-4285F4)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E)
![Manifest](https://img.shields.io/badge/Manifest-V3-22D3EE)
![Status](https://img.shields.io/badge/Status-In%20Development-34D399)

</div>

---

## 📖 About GhostTab

GhostTab is a Chrome extension designed to help students,
developers, researchers and everyday internet users organise
their browsing sessions and remember what they were working on.

It allows users to group selected browser tabs into workspaces,
attach personal notes, record their progress and identify their
next action.

All workspace information is stored locally using the Chrome
Storage API.

GhostTab requires no login, external database, paid API or
AI service.

---

## ❓ Problem Statement

People frequently open multiple browser tabs while studying,
researching, programming or completing assignments.

After taking a break or closing their browser, they often
struggle to remember:

- Which websites were important.
- What they were working on.
- What they had already completed.
- Which problems they encountered.
- What they planned to do next.

Traditional bookmarks preserve website links, but the user's
thoughts and progress are often lost.

This creates unnecessary effort when returning to interrupted
work.

---

## 💡 Proposed Solution

GhostTab combines browser session management with personal
work context.

Users can select relevant websites, organise them into a
workspace and record their thoughts before taking a break.

Each workspace can contain:

- A workspace name
- Selected browser tabs
- Personal notes
- Current progress
- Next task
- A preferred continuation page
- Creation date and time

The objective is to reduce the time and mental effort required
to resume interrupted digital work.

---

## ✨ Features

### 📑 Browser Tab Management

- Detect open tabs in the current browser window.
- Display website titles.
- Select individual websites.
- Select or deselect all available websites.
- Display the selected tab count.

### 🏷️ Automatic Website Categorisation

GhostTab uses domain-based rules to classify websites.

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
- Automatically deselects duplicate copies.
- Allows users to manually include duplicates.
- Displays the total number of duplicate tabs.

### 💾 Workspace Management

- Save selected websites into named workspaces.
- Attach personal notes.
- Record current progress.
- Define the next task.
- Select a preferred continuation page.
- Verify successful storage.

### ⚡ Resume My Brain

The current version displays the latest saved workspace
and its next action.

A complete workspace restoration dashboard is under development.

### 🎨 User Interface

- Dark theme with vibrant gradients.
- Colour-coded website categories.
- Floating ghost animation.
- Interactive buttons and checkboxes.
- Scrollable website list.
- Expandable workspace form.

### 🔒 Privacy

- Local workspace storage.
- No account registration.
- No external backend.
- No analytics or tracking services.
- No paid APIs.

---

## 🎯 Project Objectives

- Reduce browser tab clutter.
- Preserve important work-related thoughts.
- Organise browsing sessions.
- Reduce unnecessary duplicate tabs.
- Improve personal productivity.
- Simplify the process of resuming interrupted work.
- Maintain user privacy through local storage.

---

## 👥 Target Users

- College students
- Software developers
- Researchers
- Freelancers
- Content creators
- Competitive programmers
- Online learners
- People who frequently multitask

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Extension interface |
| CSS3 | Styling and animations |
| JavaScript | Application logic |
| Chrome Manifest V3 | Extension configuration |
| Chrome Tabs API | Browser tab management |
| Chrome Storage API | Local data persistence |
| Git | Version control |
| GitHub | Source code management |

---

## 📁 Project Structure

```text
GhostTab/
├── manifest.json
├── popup.html
├── style.css
├── script.js
└── README.md
```

| File | Description |
|------|-------------|
| manifest.json | Extension configuration and permissions |
| popup.html | User interface |
| style.css | Styling, animations and layout |
| script.js | Tab management and workspace logic |
| README.md | Project documentation |

---

## 🚀 Installation

### Method 1 — Download from GitHub

1. Visit the GhostTab GitHub repository.

   https://github.com/saadashrafbajpe/GhostTab

2. Click the green **Code** button.

3. Select **Download ZIP**.

4. Extract the downloaded folder.

5. Open Google Chrome.

6. Enter the following address:

   ```text
   chrome://extensions/
   ```

7. Enable **Developer mode**.

8. Click **Load unpacked**.

9. Select the extracted folder containing `manifest.json`.

10. Pin GhostTab to the Chrome toolbar.

The extension is now ready to use.

Keep the extracted folder in its installation location.

### Method 2 — Clone the Repository

Run the following command in your terminal:

```bash
git clone https://github.com/saadashrafbajpe/GhostTab.git
```

Navigate into the project directory:

```bash
cd GhostTab
```

Open Chrome's extensions page, enable Developer mode and
load the cloned project folder using **Load unpacked**.

No additional dependencies or build commands are required.

---

## 📌 How to Use

1. Open websites related to your current task.
2. Click the GhostTab extension icon.
3. Review the detected websites.
4. Select the tabs you want to save.
5. Click **Save Workspace**.
6. Enter a workspace name.
7. Record your personal notes and current progress.
8. Enter your next task.
9. Choose the website you want to continue from.
10. Click **Save**.

The latest saved workspace appears in the Resume My Brain
section.

---

## 🧠 Example Use Case

A student is learning JavaScript and has multiple websites
open, including documentation, tutorials and programming
exercises.

Before taking a break, the student creates the following
workspace.

| Field | Example |
|-------|---------|
| Workspace Name | Learning JavaScript |
| Personal Notes | Need to understand promises |
| Current Progress | Completed arrays and objects |
| Next Task | Build a weather application |
| Continue From | MDN JavaScript Documentation |
| Selected Tabs | 5 |

When the student returns, GhostTab displays the latest
workspace and the next planned action.

---

## 📊 Example Output

For a browser window containing eight regular website tabs,
including two duplicate copies, GhostTab displays:

```text
Open Tabs: 8
Available Web Tabs: 8
Duplicate Tabs: 2
Selected Tabs: 6
```

After successfully saving the workspace:

```text
Saved Learning JavaScript
Total workspaces: 1
```

The saved workspace preview displays:

```text
Resume My Brain

Learning JavaScript

Next: Build a weather application
```

---

## 🔐 Permissions

GhostTab currently requires two Chrome extension permissions.

| Permission | Purpose |
|------------|---------|
| tabs | Access browser tab titles and URLs |
| storage | Save and retrieve workspace information locally |

---

## 💽 Data Storage

GhostTab uses the `chrome.storage.local` API.

Workspaces are stored locally within the browser profile.

Saved information includes:

- Workspace identifiers
- Creation timestamps
- Website titles and URLs
- Personal notes
- Current progress
- Next actions
- Preferred continuation pages

Workspace data remains available after restarting Chrome.

Removing the extension clears its local storage.

Users should avoid saving confidential information or
sensitive website URLs.

---

## 🧩 Core Implementation

### Website Categorisation

Website hostnames are extracted using JavaScript's URL API.

The hostnames are compared against predefined domain groups
to determine website categories.

### Duplicate Detection

A JavaScript Set tracks previously encountered URLs.

If an identical URL appears again, GhostTab identifies it
as a duplicate and automatically deselects the additional copy.

### Workspace Persistence

Selected website information and personal notes are stored
together in JavaScript objects.

These objects are saved using the Chrome Storage API.

Each workspace receives a unique identifier and creation
timestamp.

---

## ⚠️ Current Limitations

- Only HTTP and HTTPS websites are available for selection.
- Website categories are based on predefined domain rules.
- Duplicate detection compares exact URLs.
- Saved information is local to the current browser profile.
- Unsaved form information is lost when the popup closes.
- The current version displays only the latest workspace preview.

---

## 🗺️ Development Roadmap

- [x] Chrome extension foundation
- [x] Dark-themed user interface
- [x] Browser tab detection
- [x] Individual tab selection
- [x] Automatic website categorisation
- [x] Duplicate tab detection
- [x] Workspace creation
- [x] Personal notes and progress tracking
- [x] Local workspace storage
- [x] Latest workspace preview
- [ ] Complete Resume My Brain dashboard
- [ ] Restore entire workspaces
- [ ] Continue from a selected website
- [ ] Search saved workspaces
- [ ] Delete saved workspaces
- [ ] Final screenshots and demonstration video

---

## 🌱 Future Enhancements

- Export and import workspaces
- Custom website categories
- Workspace editing
- Favourite workspaces
- Productivity statistics
- Custom themes
- Keyboard shortcuts

---

## 👨‍💻 Author

**Saad Ashraf Bajpe**

GitHub: [@saadashrafbajpe](https://github.com/saadashrafbajpe)

---

## 🏆 Project Context

Developed for the SOSC Recruitment Round 3
Open Innovation Challenge.

---

<div align="center">

### 👻 GhostTab

**Save your tabs. Save your thoughts. Resume your work.**

</div>