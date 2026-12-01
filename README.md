# Tarek El Sherbiny portfolio

A bilingual (English and Arabic) photography, film and advertising portfolio. This is a static GitHub Pages site; no build or package installation is required.

## Structure

- `index.html` — semantic page layout and initial theme setup.
- `src/css/style.css` — responsive layout, themes, typography and motion styles.
- `src/js/work.js` — portfolio projects, image metadata and categories.
- `src/js/app.js` — rendering, language/theme controls, viewer and scroll motion.
- `assets/images/` — project covers, photographs, thumbnails, showreel poster and icon.
- `assets/video/` — hero showreel.
- `assets/fonts/` — self-hosted typefaces and their licenses.
- `assets/docs/` — downloadable CV.
- `scripts/check-assets.mjs` — checks every local HTML/CSS asset, dynamic gallery image, anchor and CV link.

## Verify locally

```sh
node scripts/check-assets.mjs
python3 -m http.server 8000
```

Open `http://localhost:8000/` and check English/Arabic, light/dark, gallery filters, image viewer, mobile menu and CV download. GitHub Pages publishes `main` from the repository root. Keep asset paths relative to `index.html` for both local preview and Pages.
