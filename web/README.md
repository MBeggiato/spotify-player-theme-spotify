# Web gallery and editor

Static Vite + React app for browsing the 36 bundled themes and editing them in the browser. Deployed to GitHub Pages from [`../.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml).

- Gallery: `/` (search, category chips, mini terminal previews)
- Editor: `/editor` (preview-first workbench, palette + component styles, TOML export)

Presets are parsed from the repo-root [`theme.toml`](../theme.toml), copied to `public/theme.toml` at build/dev start.

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173/spotify-player-themes/
npm run build    # output in dist/ (includes 404.html SPA fallback)
npm run preview  # serve the production build
npm run lint
```

The Vite `base` is `/spotify-player-themes/` so local URLs match GitHub Pages. Open that path, not `/`.

## Stack

React 19, React Router 7, Zustand, Tailwind v4, Monaco (TOML source). No backend.

Editor drafts live in `localStorage`. Share links encode the theme in the URL hash.
