# site

Page code for ericforboco.com (Eric Kean for Boulder County Commissioner).

Each Squarespace page holds one small Code Block. It loads the shared design (`assets/ek.css`),
draws the site header, menu and footer, and fills the page from that page's `content.html`.
Edit a file here and the live site updates within a few minutes.

| Page | Squarespace URL | File |
|---|---|---|
| Home | / | `home/content.html` |
| Housing & Affordability | /affordability | `affordability/content.html` |
| Open Space & Access | /openspace | `openspace/content.html` |
| Wildfire Mitigation | /wildfire | `wildfire/content.html` |
| FAQs | /faq | `faq/content.html` |
| Contact | /contact-us | `contact/content.html` (the form itself stays a Squarespace form block) |
| Climate (draft, password) | /climate | `climate/content.html` |
| CEMEX (draft, password) | /cemex | `cemex/content.html` |
| Data Centers (draft, password) | /data-centers | `data-centers/content.html` |
| Electrification | /buildings-electrification | `buildings/content.html` |
| Transportation (draft, password) | /transportation | `transportation/content.html` |
| Home Rule (draft, password) | /home-rule | `home-rule/content.html` |
| Starter Homes (draft, password) | /starter-homes | `starter-homes/content.html` |
| Housing & Affordability, revised (draft, password) | /affordability-draft | `affordability-draft/content.html` (copy over `affordability/content.html` once approved) |

The six draft pages sit under Not Linked in Squarespace, behind a page password, and load through
`pages.js` from each page's Settings > Advanced > Page Header Code Injection instead of a Code Block:

```html
<script defer src="https://ericforboco.github.io/site/pages.js" data-page="climate"></script>
```

The menu, footer, email address and "Paid for by" line are set at the top of `assets/ek.js`.

Squarespace Code Block for a page (change the name for each page):

```html
<div data-ek-page="home"></div>
<script src="https://ericforboco.github.io/site/loader.js"></script>
```

- Climate & the Environment (Dec 12, 2026): /climate is the hub (h1 "Climate & the Environment", in the Issues menu). It holds cards (`[cards] Title|text|href|link text ;; ...` in build.py) for Buildings, Transportation, CEMEX and Data Centers, plus outlinks to Wildfire and Open Space. Subpages show a breadcrumb back to /climate (`eye: Label|/href` as line 2 of the page's markdown). The menu highlights Issues on subpages through `also` in ISSUES (assets/ek.js). Home Rule is parked: not linked, not part of the hub.

- Dec 12, 2026: Climate, CEMEX, Data Centers, Electrification (/buildings-electrification, title "Electrification") and Transportation are live, in search, with SEO descriptions set. The Home Rule page is disabled in Squarespace (404).
