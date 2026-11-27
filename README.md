# arhodaditya.github.io

Portfolio of **Aditya Sen Gupta**, a Computer Science undergraduate and full-stack web developer based in Chattogram, Bangladesh. I design, build, and operate production web platforms with Next.js, React, Tailwind CSS, and Supabase.

**Live site:** https://arhodaditya.github.io/

## What's on the page

| Section | Contents |
| --- | --- |
| Hero | Availability status, typed roles, intro, CV download, social links, holographic portrait with a live Chattogram clock |
| 01 / Selected Work | [Maéir Trinkets](https://maeirtrinkets.com/) (e-commerce), [The Whites Stories](https://twsbd.page/) (media, community & merch) and [Helia](https://heliashop.site.je/) (PHP/MySQL e-commerce, CSE coursework, [source](https://github.com/ArhodAditya/helia-ecommerce)): live screenshots, key features, stack |
| 02 / Technical Stack | Frontend & UI · Backend, Data & Cloud · Core CS & Workflow (including PHP, MySQL and Chart.js) |
| 03 / Education | B.Sc. in Computer Science & Engineering (East Delta University), AIUB credit transfer, certifications |
| 04 / Featured Writing | *The Necessary Antidote: Madrid's Mourinho Era* |
| 05 / Contact & Socials | Send email button, social links, local time |

## Design

The site uses a futuristic, dark-first look with a sky blue palette on near-black: luminous sky (`#38BDF8`), electric sky (`#0EA5E9`) and cobalt / azure (`#3B82F6` / `#60A5FA`). In the light theme the blues deepen to `#0284C7` / `#0369A1`, with soft `#E0F2FE` tints, so text and badges stay crisp. Green marks anything live, and a soft ice blue (slate in light mode) marks work in progress. A light theme is one click away in the navbar, and the site remembers the visitor's choice.

- **Hand cursor everywhere.** Over anything clickable it switches to a sky blue gradient hand.
- **Ambient effects:** an aurora background, a grid that brightens under the cursor, card spotlights and animated borders, a scanning portrait frame, and a horizon grid.
- **Project cards** show real desktop and phone screenshots of each live site, and end with the live domain as a large link.
- **Motion:** scroll reveals, typed roles and decoding readouts. All motion is turned off for visitors who prefer reduced motion.
- **Fonts:** Plus Jakarta Sans and JetBrains Mono, loaded from Google Fonts.

## How it's built

Everything lives in one self-contained `index.html`: semantic HTML5, modern CSS (custom properties, grid, container queries, `@property`) and vanilla JavaScript. There are no frameworks, no dependencies and no build step. The layout is responsive and has been checked at 390 × 844, 412 × 915 and 1440 × 900 (plus 360, 768, 1024 and 1280 widths).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: markup, styles and scripts |
| `adityapfp.png` | Hero portrait |
| `ADITYA SEN GUPTA-Resume.pdf` | CV, linked from the navbar, mobile menu and hero |
| `maeir-desktop.jpg`, `maeir-mobile.jpg` | Maéir Trinkets screenshots (repository root) |
| `tws-desktop.jpg`, `tws-mobile.jpg` | The Whites Stories screenshots (repository root) |
| `helia-desktop.jpg`, `helia-mobile.jpg` | Helia screenshots (repository root) |
| `mt.png` | Maéir Trinkets brand image (not currently used on the page) |

## Editing

- **Social links and email:** open `index.html` and search for `SOCIAL_LINKS` in the script at the bottom of the file. The hero icons, the mobile menu and the Contact tiles are all built from that list, so each link only needs changing once. LinkedIn and Facebook are placeholders, so add your handle to each. The `EMAIL` constant next to the list drives both "Send email" links.
- **CV:** replace `ADITYA SEN GUPTA-Resume.pdf` with a new file of the same name. You don't need to change any HTML. The link is written as `ADITYA%20SEN%20GUPTA-Resume.pdf` because spaces in URLs have to be encoded, but it points to the same file.
- **Project screenshots:** replace `maeir-desktop.jpg`, `maeir-mobile.jpg`, `tws-desktop.jpg`, `tws-mobile.jpg`, `helia-desktop.jpg` and `helia-mobile.jpg` in the repository root, keeping the same lowercase names. GitHub Pages file names are case-sensitive. Use JPEGs at about 1200 × 750 for desktop and 440 × 952 for phone.
- **Colours:** the theme colours are CSS custom properties under "Design tokens" at the top of the `<style>` block. `:root` holds the dark theme and `:root[data-theme="light"]` holds the light theme. `--sky`, `--electric`, `--cobalt` and `--azure` are the accent blues, `--accent-fill` and `--accent-text` are the gradients, and `--glow-rgb` drives every glow.

## Run locally

Open `index.html` directly in a browser, or serve the folder with either of these:

```bash
npx serve .                 # Node.js
python -m http.server 8000  # Python 3
```

Then open the address the command prints.

## Deploy

GitHub Pages serves the root of the default branch, so pushing to `main` publishes the site. Commit the six screenshot JPEGs in the root alongside `index.html`.

---

© 2026 Aditya Sen Gupta · Chattogram, Bangladesh
