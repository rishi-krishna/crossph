# CrossPoint Markets App Preview Design

## Goal

Replace the illustrative terminal in the CrossPoint Markets product-page hero with a real screenshot of the separately deployed React application.

## Visual treatment

- Use the existing original CrossPoint Markets desktop screenshot at `images/crosspoint-markets-terminal.png`.
- Present it inside a restrained browser frame that matches the dark Markets identity.
- Keep the screenshot fully visible on desktop so the chart, tools, watchlist, and paper-trading workspace communicate the product clearly.
- Use a deliberate left-side crop on narrow mobile screens so the brand, chart, and drawing toolbar remain legible instead of shrinking the full desktop UI.
- Make the entire preview a link to `https://cross-ph-markets.vercel.app/`.

## Accessibility and behavior

- Provide descriptive alternative text.
- Preserve a visible keyboard focus state on the linked preview.
- Label the preview as a static-demo capture; do not imply live market data.
- Keep the existing launch buttons and all other Markets sections unchanged.

## Verification

- Confirm the image loads from the local repository.
- Confirm the preview and both existing App launch links open the Vercel application.
- Inspect desktop and mobile viewport screenshots for clipping, overflow, and legibility.

