# CrossPoint Markets Lightweight Charts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static SVG superchart preview with a real interactive chart powered by TradingView Lightweight Charts using static sample data.

**Architecture:** Keep the app static on GitHub Pages. Load the Apache-2.0 Lightweight Charts browser bundle from a CDN, initialize it only when available, and preserve a no-library fallback.

**Tech Stack:** Static HTML, CSS, JavaScript, TradingView Lightweight Charts.

---

### Task 1: Add Chart Library and Markup

**Files:**
- Modify: `markets-app.html`

- [ ] Add the Lightweight Charts browser bundle script before `markets-app.js`.
- [ ] Replace the static SVG chart canvas with an interactive chart container, toolbar controls, and fallback message.

### Task 2: Add Chart Styling

**Files:**
- Modify: `markets-app.css`

- [ ] Add styles for chart container, chart controls, fallback state, and overlay controls.

### Task 3: Add Static Chart Logic

**Files:**
- Modify: `markets-app.js`

- [ ] Add static OHLCV data by symbol.
- [ ] Initialize candlestick, volume, moving-average, and comparison series.
- [ ] Add chart type switching, symbol switching, and resize handling.

### Task 4: Verify and Commit

**Files:**
- All touched files

- [ ] Verify local refs, JS syntax, HTTP 200, and commit as `CrossPH #11 (markets)`.
