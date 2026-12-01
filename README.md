<div align="center">

# SHOWCASE

**My portfolio, designed and built from scratch: editorial typography, a token-based design system and a dark case study mode.**

Angular 22 · TypeScript · SCSS

[Live site](https://www.stefanstraeter.dev) · [LinkedIn](https://www.linkedin.com/in/stefanstraeter/)

Lighthouse: Performance 99 · Accessibility 99 · Best Practices 100 · SEO 100

<br />

![Showcase preview](public/img/showcase/hero.webp)

</div>

---

## About

Showcase is my personal portfolio. After eight years as a photographer and in marketing, I wanted a site that shows both sides: how I design and how I write code. So instead of using a template, I designed it myself and built it with Angular.

The look is editorial: large serif headlines with single italic words in the accent color, thin lines instead of boxes, small mono labels like `(01)`, and my own photographs.

---

## Highlights

- **Design system** – Colors, type, spacing and component sizes are SCSS tokens in two layers: raw values (`$sand-200`) and roles (`$color-text`). Components only use roles, so a dark section only switches roles.
- **Layout variants** – Header and footer change with the page: full on the home page, minimal on legal pages and case studies, dark on case studies. A small service holds this state as signals, layout and color are kept separate.
- **Data-driven work section** – All projects live in one JSON file, loaded with `httpResource`. The work section and every case study read the same data. Numbers like `(01)` or `Fig. 02` come from the order.
- **Case studies per route** – `/work/:slug` with the slug bound as a component input. Unknown slugs show the 404 page.
- **Hover preview** – On devices with a mouse, a screenshot follows the cursor over the project list.
- **Photo strip** – A horizontal strip of my photographs with a custom scroll indicator, arrow buttons and keyboard support.
- **URL follows the scroll** – While scrolling, the address changes to `/#tools`, `/#work` … via `replaceState`, so the back button is not flooded.
- **Responsive and accessible** – Mobile first, semantic HTML, labelled sections, visible focus states, `prefers-reduced-motion` respected and click targets of at least 44 px.
- **Fast** – Self-hosted fonts, WebP images, lazy loading and no tracking.

---

## Tech Stack

- **Angular 22** with Standalone Components, Signals (`input()`, `output()`, `signal()`), `httpResource` and Router
- **TypeScript**
- **SCSS** with design tokens, mixins and mobile-first breakpoints
- **Instrument Serif**, **Satoshi** and **JetBrains Mono** as fonts, self-hosted

---

## Getting Started

```bash
git clone https://github.com/stefanstraeter/showcase.git && cd showcase
npm install
npm start                             # opens http://localhost:4200
```

For a production build use `npm run build`. No backend and no environment variables are needed.

<details>
<summary><strong>Project structure</strong></summary>

<br />

```text
src/app/
├── core/services/        # App-wide services (LayoutVariant, ActiveSection, LocalTime, PageTitle)
├── layout/               # App shell (Header, Footer, Mobile menu) and its link data
├── shared/components/    # Button, ArrowButton, IconButton, TextLink, SectionHeader, CopyEmail
└── features/
    ├── home/             # Home page: hero, tools, work, about (with photo strip), contact
    ├── work/             # Case study page and the ProjectCatalog service
    ├── legal/            # Imprint and privacy with a shared layout
    └── not-found/        # 404 page
```

| Route         | Page                         |
| ------------- | ---------------------------- |
| `/`           | Home                         |
| `/work/:slug` | Case study of one project    |
| `/imprint`    | Imprint                      |
| `/privacy`    | Privacy policy               |
| `**`          | 404                          |

All design values live in `src/styles/_variables.scss`, shared mixins in `src/styles/_mixins.scss`.

</details>

<details>
<summary><strong>Adding a project</strong></summary>

<br />

1. Add an entry to `public/data/projects.json`. `liveUrl` is optional, without it only the GitHub link is shown.
2. Put the images into `public/img/<slug>/`:

| File                 | Used for                                   | Size       |
| -------------------- | ------------------------------------------ | ---------- |
| `card.webp`          | Work card, hover preview, next project     | 900 × 600  |
| `hero.webp`          | Large image at the top of the case study   | 1600 × 900 |
| `detail-01.webp` ff. | Detail gallery in the case study           | 415 × 900  |

The project number, the case study route and the "Next project" link are created automatically.

</details>

<details>
<summary><strong>Deployment</strong></summary>

<br />

The site runs on a classic Apache web host.

1. Run `npm run build`.
2. Upload the **contents** of `dist/showcase/browser/` to the web root, including the hidden `.htaccess`.
3. Remove old `main-….js` and `styles-….css` files from earlier builds.

The `.htaccess` (from `public/`) sends every path that is not a real file to `index.html`, so the Angular router can handle routes like `/imprint` on a reload.

</details>

---

## Credits & rights

- **Code** – Written by me. No license is granted, the code is public for reference.
- **Photographs** – All photos on the site are my own. All rights reserved.
- **Fonts** – Instrument Serif and JetBrains Mono under the SIL Open Font License, Satoshi under the Fontshare (Indian Type Foundry) free font license.

---

## Author

**Stefan Sträter** · [stefanstraeter.dev](https://www.stefanstraeter.dev) · [github.com/stefanstraeter](https://github.com/stefanstraeter/)
