# CrossPoint Markets Chart Tools Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add practical chart-tool behavior to the static Markets app using Lightweight Charts plus original CrossPoint overlay code.

**Architecture:** Keep Lightweight Charts for chart rendering and add a separate SVG overlay for drawing tools and pattern annotations. Keep everything static and sample-data driven.

**Tech Stack:** Static HTML, CSS, JavaScript, TradingView Lightweight Charts.

---

### Task 1: Chart Controls

**Files:**
- Modify: `markets-app.html`
- Modify: `markets-app.js`

- [ ] Add live sample updates, volume/marker/grid toggles, OHLC calculations, and reset controls.

### Task 2: Drawing Overlay

**Files:**
- Modify: `markets-app.html`
- Modify: `markets-app.css`
- Modify: `markets-app.js`

- [ ] Add original SVG drawing overlay tools for trend lines, boxes, support/resistance zones, text, range, and pattern labels.

### Task 3: Collapsed Sidebar

**Files:**
- Modify: `markets-app.html`
- Modify: `markets-app.css`
- Modify: `markets-app.js`

- [ ] Collapse the left module panel by default and add a toggle to expand it.

### Task 4: Verify and Commit

**Files:**
- All touched files

- [ ] Verify refs, module matching, JS syntax, HTTP 200, then commit as `CrossPH #12 (markets)`.
