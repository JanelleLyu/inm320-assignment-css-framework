# INM320 - CSS Framework Assignment

A recreation of the "Dashboard" page from the INM 320 CSS Framework Figma
design, built with **Bootstrap 5.3** and the **Sass** CSS precompiler.

The Headless CMS assignment layer reads dashboard content from a local JSON
file and renders the cards with vanilla JavaScript.

## Assignment changes applied

- `Sales overview` and `Active Users` are **switched**: Sales overview is now
  the first block on the left, Active Users is the second block on the right.
- Both blocks are **50% wide each** from the large breakpoint
  (`col-12 col-lg-6`, stacked on mobile).

## Marks covered

| Requirement | Where |
| --- | --- |
| Consistent code style | 2-space indentation, tag and all attributes on one line, lowercase file names, English comments |
| Bootstrap framework | Grid, cards, table, progress bars, modal, form, offcanvas |
| Modifying default Bootstrap design | `src/assets/scss/main.scss` overrides colours, radius, buttons, sidebar |
| Mobile first responsive | Base rules target small screens, `@media (min-width: 992px)` adds the desktop layout |
| CSS precompiler | Sass source in `src/assets/scss/`, compiled to `src/assets/css/main.css` |
| Advanced Bootstrap components | Modal + form (`Add project`), offcanvas sidebar on mobile |
| Read a JSON file with JS | `fetch("assets/data/dashboard.json")` in `src/assets/js/main.js` |
| Populate info cards from JSON | KPI cards, Projects table and Orders overview list are rendered from the JSON data |
| Loop over the data | `forEach` loops build the KPI cards, project rows and order items |
| Remote repo | `https://github.com/JanelleLyu/inm320-assignment-css-framework` |

## Headless CMS assignment (dynamic JSON content)

- Data source: `src/assets/data/dashboard.json` holds three arrays —
  `kpis`, `projects` and `orders`.
- Loading method: the Fetch API reads the JSON file, `response.json()`
  parses it, and `forEach` loops append the generated markup to the page.
- Rendered sections: the four KPI cards, the Projects table rows and the
  Orders overview list. The modal form still appends an extra project row
  using the same row builder.
- Run through the local server (`npm start`); opening `index.html` directly
  with `file://` blocks the `fetch` request.

## How to run

```bash
npm install
npm start
```

`npm start` runs `lite-server` with `--baseDir="src"`, so the page opens at
`http://localhost:3000`.

## How to rebuild the CSS

```bash
npm run sass
```

The Sass entry point is `src/assets/scss/main.scss` and the compiled file is
`src/assets/css/main.css`.

## Structure

```
src/
├── index.html
└── assets/
    ├── css/
    │   └── main.css
    ├── data/
    │   └── dashboard.json
    ├── img/
    ├── js/
    │   └── main.js
    └── scss/
        └── main.scss
```

## Notes

- Icons are inline SVG from Ionicons, the same set the Figma comp uses. The typeface is Helvetica.
- Charts are drawn with plain CSS and inline SVG, so no chart library is
  required.
