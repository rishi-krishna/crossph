# CrossPoint Markets Full Static Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the existing static CrossPoint Markets app into a broad original platform shell covering major market-product categories.

**Architecture:** Keep the site fully static and preserve the existing `markets-app.html`, `markets-app.css`, and `markets-app.js` boundary. Implement a single-page static dashboard with module switching and sample data only.

**Tech Stack:** HTML, CSS, JavaScript, GitHub Pages static hosting.

---

### Task 1: Expand Static App Structure

**Files:**
- Modify: `markets-app.html`

- [ ] Replace the current dashboard with module navigation and static sections for overview, charting, watchlists, screeners, heatmaps, calendars, news, ideas, indicators, script lab, portfolio, options, macro, brokers, widgets, and plans.

### Task 2: Replace App Styling

**Files:**
- Modify: `markets-app.css`

- [ ] Add dense dark-mode platform styling, responsive module panels, grid charts, heatmaps, cards, tables, code editor preview, and mobile behavior.

### Task 3: Expand Static Interactions

**Files:**
- Modify: `markets-app.js`

- [ ] Add module switching, symbol switching, screener filtering, and static script-run preview text. Keep all behavior local and static.

### Task 4: Document Scope

**Files:**
- Modify: `README.md`

- [ ] Document that Markets App is a full static platform shell inspired by common market analytics categories, with no copied TradingView code or embedded TradingView widgets.

### Task 5: Verify

**Files:**
- All touched files

- [ ] Verify all local refs exist, `markets-app.js` parses, and `markets-app.html` returns HTTP 200 locally.

### Task 6: Commit

**Files:**
- All touched files

- [ ] Commit as `CrossPH #9` and push `main`.
