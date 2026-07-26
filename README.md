# CrossPoint Holdings

Static company website for **CrossPoint Holdings** and its education company, **CrossPoint Educators**.

## Pages

- `/` — CrossPoint Holdings parent-company homepage
- `/educators.html` — CrossPoint Educators U.S. university admissions page

CrossPoint Educators supports undergraduate, master's, PhD, and DBA applicants through profile evaluation, university shortlisting, application strategy, written materials, interviews, funding guidance, visa preparation, and enrollment transition.

## Stack

- Semantic HTML
- Handcrafted responsive CSS
- TypeScript
- Vite

## Local development

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal. Open `/` for Holdings and `/educators.html` for Educators.

## Production build

```bash
npm run build
npm run preview
```

The production-ready static site is written to `dist/`. Vite uses relative asset URLs so the output works with the repository's GitHub Pages configuration and the `crossph.com` custom domain.

## Contact configuration

The public contact address is `hello@crossph.com`. To change it, update the contact links in the HTML pages and `CONTACT_EMAIL` in `src/main.ts`.

The contact form does not store or transmit information to a server. It opens the visitor's default email application with a prefilled message.

## Deployment

GitHub Pages should build from the repository's configured workflow or from the generated `dist/` directory. Keep `CNAME` at the repository root so the custom domain remains associated with the project.
