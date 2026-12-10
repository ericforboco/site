# ericforboco.com page code

Eric Kean's campaign site (Boulder County Commissioner, District 2) runs on Squarespace.
Squarespace has no content API, so custom pages live here and Squarespace Code Blocks load them:

```html
<div data-ek-page="NAME"></div>
<script src="https://ericforboco.github.io/site/loader.js"></script>
```

`loader.js` fetches `NAME/content.html` from GitHub Pages and runs its scripts.
Pushing to `main` updates the live site within a few minutes.

- Pages: `wildfire/` → ericforboco.com/wildfire (policy page + tax credit calculator).
- Each `content.html` is a self-contained fragment: scoped CSS under one root id, markup, one inline script.
- Eric writes his own copy in a bold, plain voice. Don't rewrite his wording unless asked; keep edits minimal and not AI-sounding.
- Calculator math: Colorado 2026 residential assessment (10% off first $700k of value, 6.8% rate), 4.5 mills.
- Squarespace disables scripts for logged-in editors, so the editor shows "Script Disabled" in place of the content. That's expected.
- Titles, photos, menus, page on/off, site styles and publishing still need the Squarespace editor.
