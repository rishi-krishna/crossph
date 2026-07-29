# CrossPoint Markets Public Category Coverage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add original static CrossPoint Markets views for the remaining public market-platform categories observed from TradingView's public navigation.

**Architecture:** Continue using `markets-app.html`, `markets-app.css`, and `markets-app.js` as a static GitHub Pages app. Add module buttons and matching static module panels without copying source code, branding, widgets, or proprietary chart behavior.

**Tech Stack:** Static HTML, CSS, JavaScript.

---

### Task 1: Add Missing Static Views

**Files:**
- Modify: `markets-app.html`

- [ ] Add ETF screener, bond screener, CEX/DEX pair monitor, script screener, fundamental graphs, yield curves, market data, apps, community, and trading modules.

### Task 2: Style New Views

**Files:**
- Modify: `markets-app.css`

- [ ] Add grid, curve, graph, app preview, and trading ticket styles.

### Task 3: Document Coverage

**Files:**
- Modify: `README.md`

- [ ] Document expanded static coverage and no-copy constraint.

### Task 4: Verify and Commit

**Files:**
- All touched files

- [ ] Verify refs, module-target pairing, JS syntax, and HTTP 200, then commit as `CrossPH #10 (markets)`.
