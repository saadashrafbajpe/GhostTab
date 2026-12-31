<div align="center">

<img src="./icon.png" width="120" alt="GhostTab Logo">

# GhostTab

### Save your tabs. Save your thoughts. Resume your work.

A productivity-focused Chrome extension that helps you organise browsing sessions, preserve your thoughts and resume interrupted work.

<br>

[![Live Website](https://img.shields.io/badge/Live_Website-Visit_GhostTab-8B5CF6?style=for-the-badge&logo=vercel&logoColor=white)](https://ghosttab-theta.vercel.app/)
[![Download](https://img.shields.io/badge/Download-Extension-10B981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/saadashrafbajpe/GhostTab/archive/refs/heads/main.zip)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-24292E?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saadashrafbajpe/GhostTab)

<br>

![Version](https://img.shields.io/badge/Version-1.0.4-8B5CF6)
![Manifest](https://img.shields.io/badge/Manifest-V3-4285F4)
![Chrome](https://img.shields.io/badge/Browser-Chrome-34A853)
![Storage](https://img.shields.io/badge/Storage-Local-06B6D4)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-black)
![Status](https://img.shields.io/badge/Status-Working_Prototype-22C55E)

<br>

[Overview](#overview) •
[Features](#features) •
[Screenshots](#screenshots) •
[Installation](#installation) •
[Usage](#usage) •
[Technology Stack](#technology-stack)

</div>

---

## Overview

GhostTab is a Chrome extension designed to help students,
developers, researchers and everyday internet users manage
their browsing sessions and preserve the context behind
their work.

It allows users to save selected browser tabs as organised
workspaces, attach personal notes, record their current
progress and identify their next task.

When users return, the **Resume My Brain** dashboard helps
them continue their work without having to reconstruct
their previous browsing session.

GhostTab operates locally without requiring user registration,
an external database, paid APIs or an AI service.

---

## 🌐 Live Deployment

Explore the interactive GhostTab website to view the
application interface, features, screenshots and installation
instructions.

### [🚀 Launch GhostTab Website](https://ghosttab-theta.vercel.app/)

| Resource | Link |
|----------|------|
| Live Website | [Visit Website](https://ghosttab-theta.vercel.app/) |
| Source Code | [GitHub Repository](https://github.com/saadashrafbajpe/GhostTab) |
| Extension | [Download GhostTab](https://github.com/saadashrafbajpe/GhostTab/archive/refs/heads/main.zip) |
| Deployment Platform | Vercel |

The promotional website is deployed on Vercel and includes
an interactive demonstration using sample browser tabs.

The actual Chrome extension runs locally after installation
through Chrome's Load unpacked feature.

---

## ❓ Problem Statement

While studying, programming, researching or completing
assignments, people frequently open multiple browser tabs.

After closing their browser or taking a break, they often
struggle to remember:

- Which websites were important.
- What they were working on.
- What they had already completed.
- What problems they encountered.
- What they planned to do next.

Bookmarks can preserve website links, but the thoughts,
progress and intentions behind those links are easily lost.

Reconstructing this information takes time, interrupts
concentration and creates unnecessary mental effort.

---

## 💡 Proposed Solution

GhostTab combines browser session management with personal
work context.

Before taking a break, users can select relevant browser tabs,
organise them into a workspace and record important information
about their current task.

Each workspace contains:

- Workspace name
- Selected browser tabs
- Website titles and URLs
- Personal notes
- Current progress
- Next task
- Preferred continuation website
- Creation date and time

When users return, they can review their previous progress
and either restore the complete workspace or continue from
a specific website.

---

## 🎯 Objectives

- Reduce browser tab clutter.
- Improve personal productivity.
- Organise browsing sessions.
- Preserve work-related thoughts.
- Reduce unnecessary duplicate tabs.
- Provide quick access to previous workspaces.
- Maintain user privacy through local storage.
- Reduce the time required to resume interrupted work.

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

## Features

### 📑 Smart Tab Management

- Automatically detect open browser tabs.
- Display website titles.
- Select individual websites.
- Select or deselect all available websites.
- Display the current number of open and selected tabs.

### 🎨 Automatic Website Categorisation

GhostTab automatically categorises websites using
domain-based classification rules.

| Category | Example Websites |
|----------|------------------|
| 🟣 Development | GitHub, Stack Overflow, MDN |
| 🟠 Coding | LeetCode, HackerRank, CodeChef |
| 🟢 Learning | Coursera, Udemy, Khan Academy |
| 🔵 Research | Wikipedia, Google Scholar |
| 🩷 Entertainment | YouTube, Netflix |
| ⚪ General | Other websites |

### 🔍 Duplicate Tab Detection

- Identifies repeated website URLs.
- Displays duplicate indicators.
- Automatically deselects duplicate copies.
- Allows users to manually include duplicate websites.
- Displays the total number of duplicates.

### 💾 Workspace Management

Create organised workspaces containing browser tabs and
personal work information.

Users can:

- Create multiple workspaces.
- Save selected browser tabs.
- Attach personal notes.
- Record current progress.
- Define their next task.
- Select a preferred continuation website.

### 🧠 Resume My Brain

GhostTab's main feature is a personalised dashboard that
helps users remember their previous work context.

Each workspace card displays:

- Workspace name
- Creation date and time
- Current progress
- Personal notes
- Highlighted next task
- Preferred continuation website
- Number of saved tabs

Users can choose between two restoration options.

| Action | Functionality |
|--------|---------------|
| Continue | Opens the preferred continuation website |
| Restore All | Reopens every website saved in the workspace |

### 🔎 Searchable Session History

Users can instantly search through their saved workspaces
using:

- Workspace names
- Personal notes
- Current progress
- Next tasks
- Website titles
- Website URLs

Search results update dynamically as the user types.

### 🗑️ Workspace Deletion

Users can delete individual workspaces through a confirmation
step that helps prevent accidental deletion.

Deleting a workspace leaves currently open browser tabs
untouched.

### 🔒 Privacy-Focused Storage

- Workspace information is stored locally.
- No account registration is required.
- No external database is used.
- No analytics or tracking services are included in the extension.
- No paid APIs are required.

### ✨ User Interface

- Modern dark theme
- Vibrant purple and pink gradients
- Floating ghost animation
- Custom extension logo
- Colour-coded website categories
- Interactive buttons and checkboxes
- Scrollable tab list
- Expandable workspace form
- Highlighted next actions

---

## Screenshots

### 1. Home Interface

The main interface displays open browser tabs, browsing
statistics, website categories and tab selection controls.

<div align="center">

<img src="./screenshots/home.png"
     width="380"
     alt="GhostTab Home Interface">

</div>

---

### 2. Duplicate Tab Detection

GhostTab identifies duplicate websites and automatically
deselects additional copies.

<div align="center">

<img src="./screenshots/duplicates.png"
     width="380"
     alt="GhostTab Duplicate Detection">

</div>

---

### 3. Capture Your Thoughts

Users can save personal notes, record progress and identify
their next task before taking a break.

<div align="center">

<img src="./screenshots/workspace.png"
     width="380"
     alt="GhostTab Workspace Creation">

</div>

---

### 4. Resume My Brain Dashboard

The dashboard provides access to saved workspaces,
personal notes, search, deletion and restoration controls.

<div align="center">

<img src="./screenshots/dashboard.png"
     width="380"
     alt="GhostTab Resume My Brain Dashboard">

</div>

---

## 📋 Example Use Case

Imagine a student learning JavaScript.

The student has opened multiple websites, including
documentation, tutorials, GitHub repositories and
programming exercises.

Before taking a break, the student creates the following
workspace.

| Field | Saved Information |
|-------|-------------------|
| Workspace Name | JavaScript Learning |
| Personal Notes | Revise asynchronous programming |
| Current Progress | Completed arrays and functions |
| Next Task | Build a weather application |
| Continue From | GitHub |
| Selected Tabs | 5 |

When the student returns, GhostTab displays the saved
workspace along with their progress and next task.

The student can click **Continue** to open GitHub or
**Restore All** to reopen all five websites.

---

## Technology Stack

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

| Technology | Purpose |
|------------|---------|
| HTML5 | Extension and website structure |
| CSS3 | Styling, gradients and animations |
| JavaScript | Application logic and interactivity |
| Chrome Manifest V3 | Extension configuration |
| Chrome Tabs API | Browser tab management |
| Chrome Storage API | Local workspace storage |
| Git | Version control |
| GitHub | Source code management |
| Vercel | Promotional website deployment |
| Visual Studio Code | Development environment |

---

## 📁 Project Structure

```text
GhostTab/
├── icon.png
├── index.html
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
| index.html | Promotional website and interactive preview |
| manifest.json | Extension configuration and permissions |
| popup.html | Main Chrome extension interface |
| style.css | Extension styling and animations |
| script.js | Application logic and workspace management |
| README.md | Project documentation |
| screenshots/ | Application screenshots |

---

## Installation

### Requirements

- Desktop Google Chrome
- A device that supports loading unpacked Chrome extensions

No additional frameworks, package managers, API keys or
database installations are required.

### Method 1 — Download the Extension

1. [Download GhostTab](https://github.com/saadashrafbajpe/GhostTab/archive/refs/heads/main.zip).

2. Extract the downloaded ZIP file.

3. Open Google Chrome.

4. Enter the following address in the browser:

   ```text
   chrome://extensions/
   ```

5. Enable **Developer mode**.

6. Click **Load unpacked**.

7. Select the extracted folder containing `manifest.json`.

8. Pin GhostTab to the Chrome toolbar.

GhostTab is now ready to use.

Keep the extracted project folder in its installation location.

### Method 2 — Clone the Repository

Clone the project using Git.

```bash
git clone https://github.com/saadashrafbajpe/GhostTab.git
```

Navigate into the project directory.

```bash
cd GhostTab
```

Open Chrome's extensions page, enable Developer mode and
load the cloned GhostTab folder using **Load unpacked**.

### Run the Promotional Website Locally

Open `index.html` in a web browser.

Alternatively, use the following command in Windows PowerShell.

```powershell
Start-Process .\index.html
```

---

## Usage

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
2. Scroll to the Resume My Brain dashboard.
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

## 🔄 Application Workflow

```mermaid
flowchart TD
    A[Open GhostTab] --> B[Read Browser Tabs]
    B --> C[Categorise Websites]
    C --> D[Detect Duplicate URLs]
    D --> E[Select Relevant Tabs]
    E --> F[Add Notes and Progress]
    F --> G[Save Workspace Locally]
    G --> H[Resume My Brain Dashboard]
    H --> I[Search Workspaces]
    H --> J[Continue Working]
    H --> K[Restore All Tabs]
    H --> L[Delete Workspace]
    L --> M[Confirm Deletion]
```

---

## ⚙️ Technical Implementation

### 1. Browser Tab Detection

GhostTab retrieves browser tabs using the Chrome Tabs API.

```javascript
chrome.tabs.query({
    currentWindow: true
});
```

Only HTTP and HTTPS websites are included in the selectable
website list.

### 2. Automatic Categorisation

The JavaScript URL API extracts website hostnames.

```javascript
const host = new URL(url).hostname;
```

These hostnames are compared against predefined domain
groups to determine website categories.

### 3. Duplicate Detection

A JavaScript Set stores previously encountered URLs.

```javascript
const seen = new Set();

const duplicate = seen.has(url);

seen.add(url);
```

Repeated URLs are identified and automatically deselected.

### 4. Workspace Storage

GhostTab uses the Chrome Storage API to persist workspace
information.

```javascript
await chrome.storage.local.set({
    workspaces: [item, ...old]
});
```

Each workspace receives a unique identifier and timestamp.

```javascript
const id = crypto.randomUUID();

const time = Date.now();
```

### 5. Workspace Restoration

Saved websites are reopened using the Chrome Tabs API.

```javascript
await chrome.tabs.create({
    url: page.url,
    active: true
});
```

The Continue action opens the preferred continuation website.

Restore All opens the saved websites in background tabs.

### 6. Live Workspace Search

JavaScript array filtering and case-insensitive string
matching allow users to search saved information dynamically.

### 7. Workspace Deletion

Unique workspace identifiers allow GhostTab to remove a
specific workspace while preserving the remaining saved data.

---

## 🔐 Permissions

GhostTab requires only two Chrome extension permissions.

| Permission | Purpose |
|------------|---------|
| tabs | Access browser tab titles and URLs |
| storage | Save and retrieve workspace information locally |

The extension does not require unrestricted host permissions.

---

## 💽 Data Storage and Privacy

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

Saved workspaces remain available after restarting Chrome.

Workspace information is specific to the browser profile
and extension installation.

Removing the extension clears its local storage.

Users should avoid saving passwords, confidential information
or sensitive website URLs.

---

## 🚀 Website Deployment

The GhostTab promotional website is deployed using Vercel.

The website includes:

- Responsive landing page
- Interactive sample tab selection
- Feature showcase
- Application screenshot gallery
- Installation instructions
- Extension download button
- GitHub repository link
- Privacy information

### Deployment URL

https://ghosttab-theta.vercel.app/

The website uses HTML, CSS and JavaScript without requiring
a separate backend or build process.

---

## 🧪 Functional Testing

| Test Case | Expected Result |
|-----------|-----------------|
| Open the extension | Popup loads successfully |
| Read browser tabs | Correct tab count appears |
| Select individual websites | Selection count updates |
| Open duplicate URLs | Duplicate indicators appear |
| Save a workspace | Workspace is stored locally |
| Reopen the extension | Saved information remains available |
| Search for a workspace | Matching workspaces appear |
| Continue working | Selected continuation website opens |
| Restore all websites | Saved websites reopen |
| Cancel deletion | Workspace remains available |
| Confirm deletion | Selected workspace is removed |

---

## ⭐ What Makes GhostTab Different?

GhostTab combines tab management with the personal context
behind a browsing session.

| Feature | Traditional Bookmarks | GhostTab |
|---------|------------------------|----------|
| Save website links | ✅ | ✅ |
| Group related websites | ✅ | ✅ |
| Capture personal work notes | Limited | ✅ |
| Record current progress | — | ✅ |
| Define the next action | — | ✅ |
| Automatic domain categorisation | — | ✅ |
| Duplicate selection detection | — | ✅ |
| Preferred continuation website | — | ✅ |
| Resume My Brain dashboard | — | ✅ |

---

## ⚠️ Current Limitations

- Only HTTP and HTTPS websites are available for selection.
- Website categories are based on predefined domain rules.
- Duplicate detection compares exact URLs.
- Workspace information is stored locally.
- Automatic cross-device synchronisation is unavailable.
- Closing the extension popup discards unsaved form input.
- Restoring websites does not recover unsaved form data,
  scroll positions or expired login sessions.
- Restoring a workspace may open additional copies of
  websites that are already open.
- Installation currently requires Chrome Developer mode.

---

## 🌱 Future Enhancements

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

## 📊 Development Status

| Feature | Status |
|---------|--------|
| Chrome extension setup | ✅ Completed |
| Browser tab detection | ✅ Completed |
| Automatic categorisation | ✅ Completed |
| Duplicate detection | ✅ Completed |
| Individual tab selection | ✅ Completed |
| Workspace creation | ✅ Completed |
| Personal notes | ✅ Completed |
| Progress tracking | ✅ Completed |
| Next-task management | ✅ Completed |
| Local workspace storage | ✅ Completed |
| Resume My Brain dashboard | ✅ Completed |
| Workspace restoration | ✅ Completed |
| Live workspace search | ✅ Completed |
| Workspace deletion | ✅ Completed |
| Custom extension branding | ✅ Completed |
| Promotional website | ✅ Completed |
| Vercel deployment | ✅ Completed |

---

## 🏆 Project Context

Developed for the **SOSC Recruitment Round 3 — Open Innovation
Challenge**.

### Domain

Productivity, Browser Automation, Session Management and
Digital Organisation.

### Primary Objective

To reduce the time and mental effort required to resume
interrupted digital work.

### Project Type

Google Chrome Browser Extension.

---

## 👨‍💻 Author

### Saad Ashraf Bajpe

[![GitHub](https://img.shields.io/badge/GitHub-saadashrafbajpe-181717?style=for-the-badge&logo=github)](https://github.com/saadashrafbajpe)

---

<div align="center">

<img src="./icon.png" width="75" alt="GhostTab">

### GhostTab

**Save your tabs. Save your thoughts. Resume your work.**

[Visit Website](https://ghosttab-theta.vercel.app/) •
[Download Extension](https://github.com/saadashrafbajpe/GhostTab/archive/refs/heads/main.zip) •
[GitHub Repository](https://github.com/saadashrafbajpe/GhostTab)

</div>