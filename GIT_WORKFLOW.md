# Git workflow guide — Daily Journal

Use this guide to practice Git **manually from the command line**. All files already exist in the project; you will **stage and commit them in small steps** to simulate a real team workflow.

> Do not commit everything in one shot. Follow the order below.

---

## Phase 0: Initialize the repository

```bash
cd daily-journal
git init
git branch -M main
```

---

## Phase 1: Initial scaffold (`main`)

**Goal:** Empty project shell — ignore rules and docs only.

### Files to stage

```bash
git add .gitignore README.md
git commit -m "chore: add gitignore and project readme"
```

### Optional second commit (empty structure)

Create folders first if needed, then:

```bash
mkdir -p css js data
touch css/.gitkeep js/.gitkeep
git add css/.gitkeep js/.gitkeep
git commit -m "chore: add css and js folder structure"
```

*(Skip `.gitkeep` if you prefer going straight to real files in the next phase.)*

---

## Phase 2: Branch `feature/project-scaffold`

```bash
git checkout -b feature/project-scaffold
```

### Commit 1 — Base HTML shell

**Files:** `index.html` (you can start with header + footer only, or add the full file and commit the shell sections mentally)

For practice with the **provided full project**, stage only the structural parts by committing the whole file once scaffold is done:

```bash
git add index.html
git commit -m "feat: add index.html app layout and sections"
```

### Commit 2 — Base styles

```bash
git add css/styles.css
git commit -m "feat: add base styles, layout, and design tokens"
```

### Merge to main

```bash
git checkout main
git merge feature/project-scaffold
git branch -d feature/project-scaffold
```

---

## Phase 3: Branch `feature/add-entry`

```bash
git checkout -b feature/add-entry
```

### Commit 1 — Storage layer

**Files changed:** `js/storage.js`

```bash
git add js/storage.js
git commit -m "feat: add localStorage helpers for journal entries"
```

### Commit 2 — Markdown renderer

**Files changed:** `js/markdown.js`

```bash
git add js/markdown.js
git commit -m "feat: add simple markdown renderer for entry preview"
```

### Commit 3 — Add entry UI + logic

**Files changed:** `js/app.js` (form submit, render list, delete — without search/tag filter if you split manually; with full project, commit app.js as the entry feature)

```bash
git add js/app.js index.html
git commit -m "feat: add journal entry form and entry list rendering"
```

### Test

Open `index.html`, add an entry, refresh — it should persist.

### Merge

```bash
git checkout main
git merge feature/add-entry
git branch -d feature/add-entry
```

---

## Phase 4: Branch `feature/filter-entries`

```bash
git checkout -b feature/filter-entries
```

**What this feature adds:**

- Search input (`#search-input`)
- `getFilteredEntries()` in `app.js`
- Filter toolbar styles in `css/styles.css`

**Files changed:**

- `index.html` (search + filter section in entries panel)
- `js/app.js` (search + tag filter logic)
- `css/styles.css` (`.filters`, `.field--compact`)

```bash
git add index.html js/app.js css/styles.css
git commit -m "feat: add search and tag dropdown filter for entries"
```

### Merge

```bash
git checkout main
git merge feature/filter-entries
git branch -d feature/filter-entries
```

---

## Phase 5: Branch `feature/tag-system`

```bash
git checkout -b feature/tag-system
```

**What this feature adds:**

- Tags input on the form
- `parseTags()`, tag chips on cards
- Tag filter dropdown population (`updateTagFilterOptions`)

If already included in previous commits when using the full codebase, practice with a **focused commit message** on tag-related lines, or split locally:

```bash
git add index.html js/app.js css/styles.css
git commit -m "feat: add comma-separated tags on entries and tag chips in list"
```

### Merge

```bash
git checkout main
git merge feature/tag-system
git branch -d feature/tag-system
```

---

## Phase 6: Branch `chore/sample-data`

```bash
git checkout -b chore/sample-data
```

**Files changed:**

- `data/sample-entries.json`
- `js/app.js` (`handleLoadSample`, Load sample button)

```bash
git add data/sample-entries.json
git commit -m "chore: add sample journal entries JSON for demo"

git add js/app.js index.html
git commit -m "feat: add load sample data button and fetch handler"
```

### Merge

```bash
git checkout main
git merge chore/sample-data
git branch -d chore/sample-data
```

---

## Phase 7: Branch `fix/mobile-layout`

```bash
git checkout -b fix/mobile-layout
```

**Files changed:** `css/styles.css` (mobile media queries, stacked buttons, panel padding)

```bash
git add css/styles.css
git commit -m "fix: improve mobile layout for forms and entry cards"
```

### Merge

```bash
git checkout main
git merge fix/mobile-layout
git branch -d fix/mobile-layout
```

---

## Phase 8: Documentation polish

```bash
git checkout -b docs/git-workflow
git add GIT_WORKFLOW.md README.md
git commit -m "docs: add git workflow guide and expand readme"
git checkout main
git merge docs/git-workflow
git branch -d docs/git-workflow
```

---

## Simulating “build from scratch” (advanced)

If you want **true** atomic history (each commit only contains that feature’s code):

1. Copy the project to a backup folder.
2. `git init` in an empty folder.
3. Copy files from backup **only when each step says to**, then commit.
4. Never `git add .` until you intend to include everything staged.

---

## PR-style flow (GitHub)

### 1. Create remote repo

On GitHub: **New repository** → `daily-journal` → no README (you have one locally).

### 2. Push main

```bash
git remote add origin git@github.com:YOUR_USERNAME/daily-journal.git
git push -u origin main
```

### 3. Open a feature PR (example)

```bash
git checkout -b feature/add-entry
# ... make commits ...
git push -u origin feature/add-entry
gh pr create --title "feat: add journal entry form and persistence" --body "$(cat <<'EOF'
## Summary
- Adds localStorage layer and entry form
- Renders saved entries with markdown preview

## Test plan
- [ ] Add entry and refresh page
- [ ] Delete entry works
- [ ] Empty state shows when no entries

EOF
)"
```

### 4. Review → merge → pull main

```bash
# After PR is merged on GitHub
git checkout main
git pull origin main
git branch -d feature/add-entry
```

Repeat for `feature/filter-entries`, `feature/tag-system`, `fix/mobile-layout`.

---

## Suggested commit message cheat sheet

| Type     | Example |
|----------|---------|
| feat     | `feat: add search filter for journal entries` |
| fix      | `fix: stack form buttons on small screens` |
| chore    | `chore: add sample entries JSON` |
| docs     | `docs: document local server setup` |
| refactor | `refactor: extract tag parsing helper` |

Use **imperative mood**: “add” not “added”.

---

## Quick reference: files per feature

| Feature | Primary files |
|---------|----------------|
| Scaffold | `.gitignore`, `README.md`, `index.html`, `css/styles.css` |
| Add entry | `js/storage.js`, `js/markdown.js`, `js/app.js` |
| Filter/search | `index.html`, `js/app.js`, `css/styles.css` |
| Tags | `index.html`, `js/app.js`, `css/styles.css` |
| Sample data | `data/sample-entries.json`, `js/app.js` |
| Mobile fix | `css/styles.css` |

---

Happy committing.
