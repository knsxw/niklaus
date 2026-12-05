# Laptop Portfolio

Haldoren's single-screen motion portfolio, organized for ongoing development. Images and videos retain the original remote URLs; the three Latin WOFF2 fonts are local. No build step or dependencies are required.

## Run

Requires Node.js 18 or later.

```sh
npm run dev
```

Open http://127.0.0.1:5173. Refresh the browser after edits. Use `PORT=5174 npm run dev` to choose another port.

```sh
npm run check
```

## Files

- `index.html`: document structure, navigation, wordmarks, badge card, accessibility labels.
- `styles/main.css`: colors, layout, responsive styles, masks, and CSS motion.
- `styles/fonts.css`: local font declarations.
- `assets/fonts/`: Anton, Caveat Brush, and variable Inter Tight Latin WOFF2.
- `scripts/config.js`: exact remote asset URLs and the three case records.
- `scripts/app.js`: scene fitting, animation sequencing, video playback, and input handling.
- `scripts/serve.mjs`: local development server.
- `CUSTOMIZATION.md`: staged customization plan and verification checklist.

## Git workflow

The initial version is committed locally. No remote is configured.

```sh
git switch -c customize/branding
# Edit files, preview, and run npm run check.
git add index.html styles scripts assets CUSTOMIZATION.md README.md
git commit -m "Customize portfolio branding"
```

The original single-file deliverable remains unchanged. This project intentionally uses separate files. Keep `config.js` before `app.js` because they share configuration bindings.
