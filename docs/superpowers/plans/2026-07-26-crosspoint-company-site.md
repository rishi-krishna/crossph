# CrossPoint Company Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish a responsive two-page CrossPoint Holdings and CrossPoint Educators website on GitHub Pages.

**Architecture:** Vite builds two HTML entry points that share one CSS system and one TypeScript behavior module. The pages remain static and portable, with contact submission delegated to the visitor's configured email client.

**Tech Stack:** HTML5, CSS, TypeScript, Vite, GitHub Pages

---

### Task 1: Establish the static build

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `.gitignore`

- [ ] **Step 1: Define package scripts**

Create `dev`, `build`, and `preview` scripts using Vite, set the package to private, and add Vite and TypeScript as development dependencies.

- [ ] **Step 2: Configure multi-page output**

Use `resolve(__dirname, "index.html")` and `resolve(__dirname, "educators.html")` as Rollup inputs, with `base: "./"` for portable GitHub Pages assets.

- [ ] **Step 3: Install and verify**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is generated.

### Task 2: Build both page documents

**Files:**
- Create: `index.html`
- Create: `educators.html`
- Create: `public/monogram.svg`

- [ ] **Step 1: Write the Holdings page**

Use semantic `header`, `main`, `section`, and `footer` landmarks. Include hero, purpose, featured company, principles, and contact sections.

- [ ] **Step 2: Write the Educators page**

Include the four study levels, admissions-support scope, five-step method, ethical guidance, and consultation contact section.

- [ ] **Step 3: Add shared identity**

Use the CrossPoint monogram as favicon and repeat the same navigation structure on both pages.

### Task 3: Implement the editorial visual system

**Files:**
- Create: `src/styles.css`

- [ ] **Step 1: Define tokens and typography**

Create CSS variables for ivory, green, rust, gold, ink, type scale, spacing, and easing.

- [ ] **Step 2: Compose responsive sections**

Implement full-bleed heroes, split editorial layouts, numbered service lists, contact panels, and mobile layouts without a card-grid aesthetic.

- [ ] **Step 3: Add accessible states**

Add `:focus-visible`, reduced-motion overrides, menu-open behavior, and sufficient text contrast.

### Task 4: Add TypeScript behavior

**Files:**
- Create: `src/main.ts`

- [ ] **Step 1: Add navigation behavior**

Toggle the mobile menu through `aria-expanded`, close it after link selection, and update header state after scrolling.

- [ ] **Step 2: Add page motion**

Use one `IntersectionObserver` to reveal annotated elements and update a CSS scroll-progress variable.

- [ ] **Step 3: Add contact composition**

Validate name and email fields, then open a `mailto:hello@crossph.com` URL with an encoded subject and message.

### Task 5: Document and validate

**Files:**
- Modify: `README.md`
- Generated: `package-lock.json`
- Generated: `dist/`

- [ ] **Step 1: Document local and GitHub Pages usage**

Explain `npm install`, `npm run dev`, `npm run build`, output location, page routes, and where the public contact email is configured.

- [ ] **Step 2: Build**

Run: `npm run build`

Expected: Vite reports a successful build and emits both `dist/index.html` and `dist/educators.html`.

- [ ] **Step 3: Browser verification**

Serve the production build and verify desktop and mobile navigation, both page links, no horizontal overflow, contact behavior, and zero console errors.

- [ ] **Step 4: Commit and publish**

Run: `git add .gitignore README.md package.json package-lock.json tsconfig.json vite.config.ts index.html educators.html public src docs`

Run: `git commit -m "CrossPH #1"`

Run: `git push origin main`

