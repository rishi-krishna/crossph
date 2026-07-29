# CrossPoint Holdings

Static company website for **CrossPoint Holdings** and its education company, **CrossPoint Educators**.

## Pages

- `/` - CrossPoint Holdings parent-company homepage
- `/educators.html` - CrossPoint Educators U.S. university admissions page
- `/markets.html` - CrossPoint Markets static market analytics product page
- `/markets-app.html` - CrossPoint Markets static dashboard app preview

CrossPoint Educators supports undergraduate, master's, PhD, and DBA applicants through profile evaluation, university shortlisting, application strategy, written materials, interviews, funding guidance, visa preparation, and enrollment transition.

## Stack

- Semantic HTML
- Handcrafted responsive CSS
- JavaScript

## Local development

Open `index.html` directly, or serve the repository with any static file server.

Hero images are stored in `images/` so the pages render locally and on GitHub Pages without depending on remote hotlinks. The current photography is sourced from Unsplash.

CrossPoint Markets is static in this version and uses backend-ready HTML attributes for future API integration. The Markets App is a full static platform shell inspired by common market analytics categories; it does not copy TradingView code, brand assets, screenshots, or embedded widgets.

## GitHub Pages

Configure Pages to deploy from the `main` branch and the repository root. No build step or GitHub Actions workflow is required.

## Contact configuration

The public contact address is `hello@crossph.com`. To change it, update the contact links in the HTML pages and `CONTACT_EMAIL` in `script.js`.

The contact form does not store or transmit information to a server. It opens the visitor's default email application with a prefilled message.


CrossPoint Markets App currently includes static views for charts, watchlists, stock/ETF/bond/crypto-pair/script screeners, heatmaps, economic/earnings/dividend/IPO-style calendars, news, ideas, indicators, script lab, portfolio, options, macro maps, fundamental graphs, yield curves, market data, apps, community, broker/trading placeholders, widgets, and plans.

The Markets App uses TradingView Lightweight Charts, an open-source charting library, for the interactive static chart surface. It does not use TradingView Advanced Charts, Charting Library, proprietary source code, or live market data.

CrossPoint Markets App now includes static live-sample chart updates, an original SVG drawing overlay, selectable pattern tools, OHLC calculations, and collapsible module navigation. Drawing tools are custom CrossPoint code layered over Lightweight Charts, not copied TradingView drawing code.
