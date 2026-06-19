# Ahmed Tarek Portfolio

Personal portfolio website for Ahmed Tarek, focused on data science, football analytics, product analysis, and selected project/report work.

## Stack

- React 19
- Vite 8
- Plain CSS per component
- Vercel deployment config

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

- `src/App.jsx` wires the page sections together.
- `src/main.jsx` mounts the React app.
- `src/index.css` defines global theme tokens, base styles, shared section/card/button styles, and responsive defaults.
- `src/components/` contains the portfolio sections and their matching CSS files.
- `public/` stores static assets served from the site root, including ScoutEdge PDF reports, favicon, and icons.
- `vercel.json` contains the SPA rewrite rule for Vercel.

## Current Notes

- The site is a single-page portfolio with anchor-based navigation.
- ScoutEdge report links expect the PDF files in `public/`.
- There is no CV PDF in `public/` yet, so the hero currently links to the GitHub profile instead of offering a CV download.
- `dist/` is generated output from `npm run build` and is ignored by Git.
