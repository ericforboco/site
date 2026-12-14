# ericforboco.com page code

Eric Kean's campaign site (Boulder County Commissioner, District 2) runs on Squarespace.
Squarespace has no content API, so custom pages live here and Squarespace Code Blocks load them:

```html
<div data-ek-page="NAME"></div>
<script src="https://ericforboco.github.io/site/loader.js"></script>
```

`loader.js` starts `assets/ek.js`, which loads `assets/ek.css`, draws the site header/menu/footer (settings at the top of assets/ek.js),
hides any other Squarespace sections on the page, and fills the block with `NAME/content.html`.
Pushing to `main` updates the live site within a few minutes.

- Pages: home, affordability, openspace, wildfire (policy + tax credit calculator), faq, contact. See README.md for URLs.
- Draft policy pages (Dec 2026, password-protected, Not Linked, not in the menu until Eric approves): climate, cemex, data-centers, buildings, transportation, home-rule. They load via `pages.js` from Squarespace page header code injection, not a Code Block. Each has a matching Claude Doc where Eric comments; keep page and doc text in sync: climate 366cc3ca-80eb-429c-a838-e28ded5bc221, cemex 6cfb33d7-d687-480c-a15b-44b74caea385, data-centers 3f743141-d1c4-46c8-bdd2-9557d2608efb, buildings 1b7aca0c-3998-492d-b176-df5521d926f2, transportation ff9a0770-a1d9-425b-9cea-02ec964d898a, home-rule f572bbf9-a04a-4115-827d-c5aaf1bb6e4e.
- Design system lives in `assets/ek.css` (prefix `ekwp-` for page parts, `ek-` for site chrome, `ekh-` for home).
  Purple #3121a3, lavender #efedfb, ember #d9572b; Halyard Micro for text, Space Mono for labels (fonts come from Squarespace).
- Each `content.html` is markup plus an optional inline script; shared behavior is `EKSections("rootId")` in assets/ek.js.
- `STANDALONE` in assets/ek.js lists pages shown without the site menu (empty since launch; add a page name here to show it without the menu).
- The Contact page's form is a native Squarespace form block; ek.js and ek.css restyle it.
- Eric writes his own copy in a bold, plain voice. Don't rewrite his wording unless asked; keep edits minimal and not AI-sounding.
- Calculator math: Colorado 2026 residential assessment (10% off first $700k of value, 6.8% rate), 4.5 mills.
- Squarespace disables scripts for logged-in editors, so the editor shows "Script Disabled" in place of the content. That's expected.
- Titles, photos, menus, page on/off, site styles and publishing still need the Squarespace editor.
- SEO (Dec 2026): Squarespace SEO settings use the home title "Eric Kean for Boulder County Commissioner, District 2" and the page title format "%p — Eric Kean for County Commissioner". Site-wide Header Code Injection adds the link-preview image (`assets/share.jpg?v=2`, 1200x630; bump `v` there when the image changes so Facebook/iMessage/Slack refetch it; label reads "Candidate for Boulder County Commissioner, District 2": never the bare office title, so nobody reads Eric as the sitting commissioner) and icons (`assets/favicon-48.png`, `assets/apple-touch-icon.png`). Page descriptions live in each page's Settings > SEO; update them when a page's plan changes. ek.js removes the hidden Squarespace sections after loading (one H1 per page) and adds Person/WebSite structured data on the home page.
- Draft pages are set to "Hide Page from Search Results" (noindex). Turn that off when Eric approves a page and it goes in the menu.

- Climate & the Environment (Dec 12, 2026): /climate is the hub (h1 "Climate & the Environment", in the Issues menu). It holds cards (`[cards] Title|text|href|link text ;; ...` in build.py) for Buildings, Transportation, CEMEX and Data Centers, plus outlinks to Wildfire and Open Space. Subpages show a breadcrumb back to /climate (`eye: Label|/href` as line 2 of the page's markdown). The menu highlights Issues on subpages through `subs` in ISSUES (assets/ek.js). Home Rule is parked: not linked, not part of the hub.

- Dec 12, 2026: Climate, CEMEX, Data Centers, Electrification (/buildings-electrification, title "Electrification") and Transportation are live, in search, with SEO descriptions set. The Home Rule page is disabled in Squarespace (404).

- Starter Homes (Dec 12, 2026): live at /starter-homes (`starter-homes/content.html`, root id `eksh`, built from Claude Doc 40f512d6-6dfb-426f-80d0-d3d676048c7e; charts are the campaign's own inline SVGs with sources under each). It's a subpage of /affordability (breadcrumb back to /affordability, `subs` in ISSUES), sits under Not Linked in Squarespace, loads through pages.js header injection, and is in search. The revised /affordability page (matching Claude Doc 3ba2aae7-6118-4b43-9aac-ee3ab798ffdc) went live the same day; the /affordability-draft Squarespace page is disabled. Terms on the page get a quiet dotted underline on first use with a hover/tap definition, plus a collapsed "Terms used on this page" list beside Sources; definitions live in the page's inline script and match the "Terms used in this plan" section of the Claude Doc.

- Menu (Dec 13, 2026): each ISSUES entry in assets/ek.js can list `subs` (label + href). Subpages show in a fly-out beside their main page in the desktop Issues dropdown (hover with a mouse, the arrow button on touch; opens to the left, or right if there's no room), behind a +/− button in the phone menu (the group holding the current page starts open), and indented under their main page in the footer. A new subpage only needs adding to `subs`.

- Press (Dec 13, 2026): op-eds, letters and news coverage live in `assets/press.json` (date, outlet, kind, title, url, tags). Any page can show them with `<div class="ekwp-press" data-ek-press="tag1 tag2" hidden></div>` (options: `data-ek-limit`, `data-ek-min`, `data-ek-nav` + `data-ek-nav-before` to add an on-this-page link; add class `is-hero` for the card under a hero lead). A `<section hidden>` around it stays hidden until there are enough items. /affordability lists its "housing" items in an "In the press" section just above the FAQs (Eric moved it there from under the hero, Dec 13, 2026). The home page structured data lists every press item (opinion pieces as written by Eric, news as about him). To add a new piece, add one entry to press.json with the right tags.

- Donate (Dec 13, 2026): /donate (`donate/content.html`, root id `ekdn`) is live but under Not Linked, hidden from search (noindex) and not in the menu. It loads through pages.js header injection. The amount buttons stay greyed out with an "opening soon" note until `DONATE_URL` in assets/ek.js holds the ActBlue form link; then each button links to it with `amount=` and `refcode=website`. `DONATE_LIMIT` (1425, per person per election, CPI-adjusted in 2027) fills every limit on the page. Before it goes public: set the ActBlue link, add an SEO description (Squarespace hides that field while noindex is on), turn off "Hide Page from Search Results", (Donate buttons are already in the header, phone header, phone menu and footer, in ember; `donateHref()` in ek.js sends them to /donate now and to ActBlue with refcode website-header / website-menu / website-footer once DONATE_URL is set.) The check-by-mail address is the committee's TRACER address (741 Baker St). Page copy lives in Claude Doc 8328ec1e-4a62-4a56-aafb-f82a28ca6c8b ("Donate page copy") where Eric comments; keep the page and the doc in sync.
- Newer Squarespace pages (Dec 13, 2026): pages added recently (e.g. Donate) use a "page-regions" layout with no #sections, and Squarespace can take #page apart and put it back while loading. That made /donate load empty at random. Fixes: ek.js retries for up to 10 s when it finds no mount, and pages.js puts its section back (keeping whichever copy has the content) for the first 15 s. Test new pages with several fresh loads, not one. pages.js is cached up to 10 minutes by browsers (GitHub Pages max-age=600), so pages.js changes reach visitors slower than ek.js changes.
