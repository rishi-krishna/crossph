# CrossPoint Company Website Design

## Purpose

Build a polished static website that establishes CrossPoint Holdings as the parent company and presents CrossPoint Educators as its first operating company. The education business focuses on end-to-end U.S. university admissions guidance for undergraduate, master's, PhD, and DBA applicants.

## Information Architecture

The site has two first-class pages:

- `index.html`: CrossPoint Holdings purpose, approach, operating-company feature, and contact invitation.
- `educators.html`: CrossPoint Educators audience, admissions services, working process, and consultation invitation.

The shared navigation always exposes both brands. Selecting CrossPoint Educators changes pages rather than simulating a single-page application, which keeps GitHub Pages hosting simple and makes each page directly linkable.

## Visual Direction

The approved “Editorial Institution” direction uses warm ivory, deep green, rust, and muted gold. A characterful serif carries major statements while a compact sans-serif handles navigation and body copy. The layouts prioritize large type, rules, numbered sections, and strong photography over generic card grids.

## Page Content

### Holdings

1. Full-viewport brand hero with a clear parent-company statement.
2. Purpose section explaining how CrossPoint builds focused ventures.
3. CrossPoint Educators feature with a direct route to its page.
4. Principles section covering clarity, integrity, and long-term progress.
5. Contact panel using `hello@crossph.com`.

### Educators

1. U.S. admissions hero for undergraduate through doctoral applicants.
2. Four applicant pathways: undergraduate, master's, PhD, and DBA.
3. End-to-end service journey covering profile evaluation, university selection, positioning, essays and statements, recommendations, interviews, funding guidance, visa preparation, and enrollment transition.
4. Five-step working method: Discover, Design, Prepare, Apply, Transition.
5. Ethical guidance statement that avoids admissions guarantees and invented proof.
6. Contact panel that opens a prefilled email in the visitor's mail client.

## Interaction and Accessibility

- TypeScript controls the mobile menu, scroll progress, entrance reveals, active-page navigation, current year, and contact-form mail composition.
- Semantic landmarks, keyboard-visible focus states, descriptive alternative text, and adequate color contrast are required.
- Motion respects `prefers-reduced-motion`.
- The layout supports mobile widths from 320px and desktop widths above 1440px.

## Technical Design

Vite builds a multi-page static site from semantic HTML, shared CSS, and a single TypeScript entry. Production output is written to `dist/` and uses relative asset paths so it works both at the custom domain and GitHub Pages project URLs. No runtime framework or backend is required.

## Validation

- `npm run build` must complete without TypeScript or bundling errors.
- Both built HTML pages must exist in `dist/`.
- Desktop and mobile browser passes must verify navigation, menu behavior, contact mail composition, overflow, and console errors.

