# Daily Journal

A simple, markdown-friendly journal web app built with **plain HTML, CSS, and vanilla JavaScript**. Entries are saved in your browser using `localStorage` — no backend required.

Perfect for learning Git: small features, clear files, and a guided branch workflow in [GIT_WORKFLOW.md](./GIT_WORKFLOW.md).

## Features

- **Add entries** — title, date, markdown body, and optional tags
- **Search** — filter by text in title, body, or tags
- **Tag filter** — dropdown of all tags used in your entries
- **Markdown preview** — basic rendering (headings, bold, italic, lists)
- **Sample data** — load demo entries from `data/sample-entries.json`
- **Responsive layout** — works on mobile and desktop

## Conflict practice for demo 
## Conflict practice from main branch
## Conflict practice from feature branch

## Project structure

```
daily-journal/
├── .gitignore
├── README.md
├── GIT_WORKFLOW.md      # Step-by-step Git practice guide
├── index.html           # App markup
├── css/
│   └── styles.css       # Layout and components
├── js/
│   ├── storage.js       # localStorage helpers
│   ├── markdown.js      # Simple markdown renderer
│   └── app.js           # UI and app logic
└── data/
    └── sample-entries.json
```

## Setup

No build step or npm install needed.

### Option 1: Open directly (quickest)

1. Clone or download this folder.
2. Open `index.html` in your browser.

> **Note:** “Load sample data” uses `fetch()`. Some browsers block `fetch` on `file://` URLs. If the button fails, use Option 2.

### Option 2: Local server (recommended)

From the project folder:

```bash
# Python 3
python3 -m http.server 8080

# Or Node (if you have npx)
npx serve .
```

Then visit: **http://localhost:8080**

## How to use

1. Fill in **Title**, **Date**, **Tags** (comma-separated), and **Notes** (markdown).
2. Click **Save entry**.
3. Use **Search** or **Filter by tag** to find entries.
4. Click **Load sample data** to import demo journal entries.
5. Click **Delete** on a card to remove one entry, or **Clear all** to reset.

## Data format

Each entry is stored as JSON:

```json
{
  "id": "entry-...",
  "title": "My day",
  "date": "2026-05-18",
  "body": "Notes in **markdown**",
  "tags": ["work", "ideas"],
  "createdAt": "2026-05-18T10:00:00.000Z"
}
```

## Git practice

See **[GIT_WORKFLOW.md](./GIT_WORKFLOW.md)** for:

- Suggested feature branches (`feature/add-entry`, `feature/filter-entries`, etc.)
- Atomic commits and commit messages
- PR-style collaboration flow
- Which files to stage per step

## License

Use freely for learning and practice.
