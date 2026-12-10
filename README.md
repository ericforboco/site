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

The menu, footer, email address and "Paid for by" line are set at the top of `assets/ek.js`.

Squarespace Code Block for a page (change the name for each page):

```html
<div data-ek-page="home"></div>
<script src="https://ericforboco.github.io/site/loader.js"></script>
```
