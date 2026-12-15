# Portfolio (React + Vite)

A plain **React.js** build of the portfolio — the same site as the Next.js
version (`PortfolioNew`), rebuilt on Vite instead of the Next App Router.

## What changed from the Next.js version

| Next.js                              | React (this project)                              |
| ------------------------------------ | ------------------------------------------------- |
| `app/layout.js` + `app/page.js`      | `index.html` + `src/main.jsx` + `src/App.jsx`     |
| `next/font/local`                    | `@font-face` in `src/styles/fonts.css`            |
| `metadata` / `opengraph-image.js`    | `<meta>` tags in `index.html`                     |
| pre-paint theme script in layout     | inline `<script>` in `index.html`                 |
| `@/*` → project root (jsconfig)      | `@` → `./src` (Vite alias + jsconfig)             |
| `"use client"` directives            | removed (not needed)                              |

All components, styles, `lib/`, and `data/site.js` are otherwise identical.
`framer-motion`, `lenis`, the theme system, the FX layer and the project modal
all carry over unchanged.

## Run

```bash
npm install
npm run dev      # dev server on http://localhost:3008
npm run build    # production build -> dist/
```

Edit `src/data/site.js` to change all site content.
