# Verso — Design Portfolio

Static site: HTML + CSS + vanilla JS, with GSAP for motion. All artwork is custom-generated SVG (see `art()` in `js/main.js`).

## Run in VS Code
1. Open the folder in VS Code.
2. Install the **Live Server** extension → right-click `index.html` → *Open with Live Server*.
   Or in a terminal: `npm install` then `npm start` → http://localhost:3000
   (Opening `index.html` directly also works.)

## Structure
- `index.html` shell · `css/styles.css` · `js/main.js` (data, views, router, lightbox, form)
- `vendor/gsap.min.js` (local copy; `npm install` refreshes `node_modules/gsap`)

## Pages (hash routes)
`#/` Home · `#/identity` · `#/graphic` · `#/social` · `#/type` · `#/case/<id>` (7-part case study) · `#/about` (about, capabilities, software, résumé, contact)

## Customise
- Edit projects in the `P` array and discipline copy in `cats` (`js/main.js`).
- Accent colour: `--ac` in `css/styles.css`.
- Add `resume.pdf` to the root for the résumé link.
- **Contact form:** validates, then opens the visitor's mail client addressed to `hello@verso.studio` — change that address in `main.js`. For server-side delivery, point it at Formspree/Netlify Forms.
- Fonts load from Google Fonts (fallbacks included for offline use).
