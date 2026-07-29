# CrossPoint Markets App Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Markets product-page illustration with a responsive screenshot of the deployed CrossPoint Markets React application.

**Architecture:** Reuse the repository-owned screenshot already shown on the Holdings homepage. Replace only the hero preview markup in `markets.html`, then add narrowly scoped responsive styles in `styles.css`; no JavaScript or deployment architecture changes are required.

**Tech Stack:** Static HTML, CSS, Playwright browser verification, GitHub Pages

---

### Task 1: Replace the illustrative preview

**Files:**
- Modify: `markets.html`

- [x] **Step 1: Confirm the screenshot exists**

Run:

```powershell
Test-Path .\images\crosspoint-markets-terminal.png
```

Expected: `True`.

- [x] **Step 2: Replace the inline terminal illustration**

Replace the existing `.terminal-preview` block with a link containing browser-frame chrome, the existing screenshot, a static-demo caption, and an external-link affordance. The link must target `https://cross-ph-markets.vercel.app/` in a new tab with `rel="noopener noreferrer"`.

- [x] **Step 3: Validate local references**

Run:

```powershell
$html = Get-Content -Raw .\markets.html
$html -match 'images/crosspoint-markets-terminal.png'
$html -match 'https://cross-ph-markets.vercel.app/'
```

Expected: both commands return `True`.

### Task 2: Add responsive presentation

**Files:**
- Modify: `styles.css`

- [x] **Step 1: Add browser-frame styling**

Style `.market-app-preview`, its browser chrome, screenshot viewport, caption, hover state, and focus-visible state using the existing Markets color tokens.

- [x] **Step 2: Add the mobile crop**

At `max-width: 700px`, give the image viewport a portrait-oriented ratio and use `object-fit: cover` with top-left positioning so the brand, toolbar, and chart remain visible.

- [x] **Step 3: Check that obsolete preview selectors are unused**

Run:

```powershell
rg -n "terminal-preview|terminal-body|terminal-tools|chart-stage|watchlist-panel" markets.html
```

Expected: no matches.

### Task 3: Verify and publish

**Files:**
- Verify: `markets.html`
- Verify: `styles.css`

- [x] **Step 1: Start a local static server**

Run:

```powershell
python -m http.server 4173
```

Expected: the server listens on port `4173`.

- [x] **Step 2: Inspect desktop and mobile**

Open `http://127.0.0.1:4173/markets.html` at 1440×1000 and 390×844. Expected: the preview loads without horizontal overflow, the desktop screenshot remains legible, and mobile shows an intentional top-left crop.

- [x] **Step 3: Verify all app links**

Expected: the header `App` link, `Launch Markets App` button, and screenshot preview all target `https://cross-ph-markets.vercel.app/`.

- [ ] **Step 4: Commit and push**

Run:

```powershell
git add markets.html styles.css images/crosspoint-markets-terminal.png docs/superpowers/specs/2026-07-29-crosspoint-markets-app-preview-design.md docs/superpowers/plans/2026-07-29-crosspoint-markets-app-preview.md
git commit -m "CrossPH #27 (markets) Show the deployed app preview"
git push origin main
```

Expected: commit succeeds and `main` is pushed to `origin`.
