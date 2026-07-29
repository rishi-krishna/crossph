# CrossPoint Markets Design

## Summary

CrossPoint Markets will be a new static product page inside the existing CrossPoint Holdings site. It will present an original dark-mode market analytics product concept with static content now and backend-ready structure later.

This page should not copy TradingView branding, layout, copy, visual identity, icons, charts, screenshots, or community content. It can use common financial platform concepts such as charts, watchlists, market summaries, research feeds, calendars, alerts, screeners, and portfolio modules.

## User Goal

Add another product tab to the CrossPoint portal alongside CrossPoint Educators. The first version should be static HTML, CSS, and JavaScript. Later, the page can be connected to real market data APIs, authentication, watchlists, and backend services.

## Product Name

CrossPoint Markets

## Site Integration

The existing navigation should gain a link to `markets.html`.

Recommended top-level navigation:

- Holdings
- Educators
- Markets
- Contact

Existing pages should be updated so the new Markets page is discoverable from the parent site and from CrossPoint Educators.

## Page Structure

### 1. Hero Dashboard

A first-viewport dark dashboard section with the CrossPoint Markets name, a concise product statement, a market ticker strip, and a large custom chart workspace preview. The goal is to immediately communicate that this is a market research and analytics product.

### 2. Market Overview

A compact set of static market cards for major asset categories:

- Stocks
- Crypto
- Futures
- Forex
- Economic Events

Each card should contain realistic placeholder values, small movement indicators, and enough structure to later replace the values with live data.

### 3. Chart Workspace Preview

A custom, original terminal-like interface showing:

- Main chart region
- Watchlist panel
- Tool rail
- Timeframe controls
- Price axis
- Volume bars
- Bottom metrics strip

This must be created with HTML/CSS/SVG/canvas-like markup, not TradingView screenshots or copied assets.

### 4. Screeners

Static tables for discovery workflows:

- Top movers
- High volume
- Trending symbols
- Upcoming events

The markup should use classes and data attributes that make it easy to hydrate later from backend/API data.

### 5. Research Feed

Original market note cards with placeholder author/time/category metadata. These should read like internal research snippets, not copied community posts from another platform.

### 6. Product Modules

A section explaining the future modules:

- Charts
- Watchlists
- Alerts
- Calendars
- Screeners
- Portfolios
- Research

### 7. Contact / Waitlist CTA

A final call-to-action that reuses the existing CrossPoint contact pattern and links to `hello@crossph.com`.

## Visual Direction

The page should be dark, compact, and data-forward. Use a black/charcoal base with controlled green/cyan/rust accents so it still belongs to the CrossPoint brand while feeling distinct from the education page.

Preferred feel:

- Serious market terminal
- Dense but readable information
- Crisp borders and grids
- Subtle motion for ticker, chart line, and reveal states
- No copied TradingView colors, product names, screenshots, icons, or wording

## Technical Architecture

Files to update or add:

- `markets.html` - new static page
- `styles.css` - new Markets-specific sections and responsive styling
- `script.js` - optional static interactions for tabs, ticker animation, and mobile nav reuse
- `README.md` - add the new page to the project documentation

No backend, npm build, TypeScript compiler, GitHub Actions, or deployment workflow should be introduced in this phase.

## Backend-Ready Markup

Use stable class names and `data-*` attributes for sections that will later receive live data. Examples:

- `data-symbol`
- `data-price`
- `data-change`
- `data-market-card`
- `data-screener-table`

The static version should still render fully without JavaScript.

## Accessibility and Responsiveness

The page should work on mobile and desktop. Tables should become scrollable or stacked where needed. Interactive controls should remain keyboard-accessible. Text must not overlap or overflow its containers.

## Testing

Before shipping implementation, verify:

- `index.html`, `educators.html`, and `markets.html` all load locally
- Navigation links work between pages
- Mobile menu still works
- No console errors
- No horizontal overflow at mobile widths
- Image and static visual assets render from local paths only

## Scope Limits

This phase will not include:

- Real market data
- Login/accounts
- Broker integration
- Trading execution
- Payments/subscriptions
- User-generated posts
- Backend APIs
- TradingView widgets or embedded TradingView charts

## Open Decisions Resolved

- Product name: CrossPoint Markets
- First version: static page only
- Theme: dark mode
- Relationship: another CrossPoint product under the Holdings portal
