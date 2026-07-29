# CrossPoint Markets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a new static dark-mode CrossPoint Markets product page inside the existing CrossPoint Holdings GitHub Pages site.

**Architecture:** Add one new standalone HTML page and extend the existing shared CSS/JS patterns. The page will be static and backend-ready, with stable semantic sections and `data-*` attributes for future market data hydration.

**Tech Stack:** HTML, CSS, JavaScript, GitHub Pages static hosting.

---

## File Structure

- Create: `markets.html` - full CrossPoint Markets product page.
- Modify: `index.html` - add Markets navigation and parent-company product link.
- Modify: `educators.html` - add Markets navigation link.
- Modify: `styles.css` - add dark terminal-style Markets layout, tables, ticker, chart mockup, and responsive behavior.
- Modify: `script.js` - add optional static interactions for Markets tabs and existing nav compatibility.
- Modify: `README.md` - document the new Markets page.

---

### Task 1: Add Markets Page Markup

**Files:**
- Create: `markets.html`

- [ ] **Step 1: Create the page shell**

Create a new HTML document that follows the existing site pattern: metadata, favicon, Google Fonts, shared stylesheet, fixed header, mobile menu button, main content, footer, and shared script include.

- [ ] **Step 2: Add hero dashboard section**

Add a `main` section with `class="markets-hero"` and static elements for product title, CTA, ticker strip, chart workspace preview, watchlist, and metrics. Include `data-symbol`, `data-price`, and `data-change` attributes on market rows.

- [ ] **Step 3: Add product sections**

Add sections for market overview, chart workspace, screeners, research feed, product modules, and contact/waitlist CTA. Use original copy only.

- [ ] **Step 4: Run static sanity check**

Open `markets.html` directly or through a local static server. Expected: page loads without missing local files.

---

### Task 2: Update Shared Navigation

**Files:**
- Modify: `index.html`
- Modify: `educators.html`
- Modify: `markets.html`

- [ ] **Step 1: Add Markets nav link to `index.html`**

Add `Markets` as a top navigation item linking to `./markets.html`. Keep existing Holdings, Educators, and Contact paths intact.

- [ ] **Step 2: Add Markets nav link to `educators.html`**

Add `Markets` as a top navigation item linking to `./markets.html`. Preserve existing Educators page anchor links.

- [ ] **Step 3: Add full nav to `markets.html`**

Use Markets-specific anchor links plus links back to Holdings and Educators.

- [ ] **Step 4: Verify navigation**

Click through `index.html`, `educators.html`, and `markets.html`. Expected: all internal links resolve.

---

### Task 3: Add Markets Styling

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Add Markets theme variables**

Add page-scoped CSS for charcoal backgrounds, grid lines, cyan/green/rust accents, and dark cards while preserving the existing Holdings/Educators styles.

- [ ] **Step 2: Style chart workspace mockup**

Create CSS for the chart panel, watchlist, toolbar, axes, SVG/chart line container, volume bars, and metrics strip. The visual must be original and not copied from TradingView.

- [ ] **Step 3: Style data cards and tables**

Create responsive cards and tables for market overview, screeners, research, and modules.

- [ ] **Step 4: Add mobile rules**

At mobile widths, stack dashboard panels, allow tables to scroll horizontally, and prevent text/button overflow.

---

### Task 4: Add Static Interactions

**Files:**
- Modify: `script.js`

- [ ] **Step 1: Preserve existing behavior**

Keep current mobile menu, scroll progress, reveal animations, current year, and email form behavior unchanged.

- [ ] **Step 2: Add Markets tab interaction**

If Markets has screener tabs, add a small event listener that toggles active tab buttons and visible tables. The page must still display usable content without JavaScript.

- [ ] **Step 3: Verify no console errors**

Open all pages and check console. Expected: no uncaught errors on pages without Markets-specific elements.

---

### Task 5: Update Documentation

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add Markets page to Pages section**

Add `/markets.html` as CrossPoint Markets static product page.

- [ ] **Step 2: Add backend note**

Document that Markets is static today and structured for future backend/API integration.

---

### Task 6: Verify and Ship

**Files:**
- All touched files

- [ ] **Step 1: Check Git diff**

Run:

```powershell
git -C "C:\Users\rishi\Desktop\work and study\crosspointholdings\crossph" diff --stat
```

Expected: only `markets.html`, `index.html`, `educators.html`, `styles.css`, `script.js`, and `README.md` changed.

- [ ] **Step 2: Run local server**

Run a static server from the repo root and open `/markets.html`.

Expected: all pages render, mobile nav works, no horizontal overflow.

- [ ] **Step 3: Commit and push**

Use the next numbered commit:

```powershell
git add markets.html index.html educators.html styles.css script.js README.md
git commit -m "CrossPH #7"
git push origin main
```

---

## Self-Review

Spec coverage is complete: page structure, navigation, visual direction, backend-ready markup, accessibility, responsive behavior, and scope limits each map to a task above.

No unresolved placeholders remain. The plan intentionally excludes real market data, authentication, broker integration, payments, TradingView widgets, and copied UI.
