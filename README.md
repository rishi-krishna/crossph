# CrossPoint Holdings

Static company website for **CrossPoint Holdings** and its education company, **CrossPoint Educators**.

## Pages

- `/` - CrossPoint Holdings parent-company homepage
- `/educators.html` - CrossPoint Educators U.S. university admissions page
- `/markets.html` - CrossPoint Markets product page
- [CrossPoint Markets App](https://cross-ph-markets.vercel.app/) - separate React application deployed on Vercel

CrossPoint Educators supports undergraduate, master's, PhD, and DBA applicants through profile evaluation, university shortlisting, application strategy, written materials, interviews, funding guidance, visa preparation, and enrollment transition.

## Stack

- Semantic HTML
- Handcrafted responsive CSS
- JavaScript

## Local development

Open `index.html` directly, or serve the repository with any static file server.

Hero images are stored in `images/` so the pages render locally and on GitHub Pages without depending on remote hotlinks. The current photography is sourced from Unsplash.

The Holdings homepage and Markets product page use `images/crosspoint-markets-terminal.png` as the current application preview. Markets calls to action and the linked preview open the separately deployed React application.

## GitHub Pages

Configure Pages to deploy from the `main` branch and the repository root. No build step or GitHub Actions workflow is required.

## Contact configuration

The public contact address is `hello@crossph.com`. To change it, update the contact links in the HTML pages and `CONTACT_EMAIL` in `script.js`.

The contact form does not store or transmit information to a server. It opens the visitor's default email application with a prefilled message.
