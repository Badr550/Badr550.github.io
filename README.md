# Badr Ahmed - portfolio site

## The four files

- `index.html` - the page structure and the written text. Links `style.css` and `script.js`.
- `style.css` - every colour, size, spacing and animation.
- `script.js` - the five project cards, the skill cards, the "How I Work" steps and the filter chips.
- `README.md` - this file. It does not affect the site.

Keep all four in the same folder. Open `index.html` in a browser and it runs. No framework, no build step, no server.

## Files the page expects next to index.html

- `photo.jpg` - the portrait in the hero. 3:4 or taller. If it is missing, the frame shows the "YOUR PHOTO" panel instead.
- `Badr-Ahmed-CV.pdf` - the file the two "Download CV" buttons point at.
- `project-policypulse.png` - the PolicyPulse screenshot. If it is missing, that card shows its gradient tile with the project name instead of a broken image.

The other screenshots are not stored in this folder. They load from the project repositories:

- RealEstate: `RealEstate-Price-Prediction/images/Investment_Opportunity_and_Comparative_Market_Screen.png`
- Restaurant Database: `project_database/ERD_after_normlazaion.png`
- LUGX Store: `wep_Store/images/banner-image.jpg`

The links are built from `RAW_BASE` at the top of `script.js`, so if a repository is renamed, change the path there. To keep a copy in this folder instead, save the image next to `index.html` and replace the whole URL with the file name.

## How the cards work

All card content lives in the `projects` array in `script.js`. Each object has:

- `title` - the project name.
- `stack` - the small uppercase line above the title.
- `categories` - the same tokens as `filters`. Not used by the filter buttons, kept for reference.
- `filters` - which filter chips show this card. Tokens: `py`, `ml`, `sql`, `pbi`, `app`, `web`.
- `image` - one screenshot, either a file name or a full URL. For a gallery, use an array of `{ src, alt }` objects and the card renders a 2x2 grid.
- `description` - one line under the title.
- `bullets` - the "What I did" list.
- `question` - the business question.
- `finding` - the "What I found" line. Leave it as `""` and the block disappears.
- `tags` - the small tool pills.
- `github` - the repository name, used for the GitHub link.
- `link` - `{ label, href }`, the main button and the link on the screenshot.

The screenshot itself is a link: clicking it opens the same place as the main button.

The main button shows the `label` you set. "View on GitHub" only appears when `link.href` points somewhere other than the repository, so a card never shows two buttons that go to the same page.

To add a project, copy one object, change the text and put it in the array. To remove one, delete its object. If you change how many cards there are, update the number in the first stat card in `index.html` (currently 5).

## When a card has no screenshot

Leave `image` as `""`. The card draws a gradient tile with the project initials, the title and the stack line. It looks deliberate on purpose, so a project without a screenshot does not leave a broken image icon. If an image file is missing or blocked, the same tile shows behind it.

## Filters

The buttons above the cards are in `index.html`. Each one carries `data-filter="py"` and so on, and hides every card whose `filters` list does not contain that token. "All" shows everything. To add a filter, add a button with a new `data-filter` value and put that token in the `filters` of the cards it should show.

## Colours and type

`style.css` starts with variables in `:root`:

- `--bg` #0B1220 page, `--bg-alt` #0F172A alternate sections, `--card` #111B2E cards, `--border` #1E2D4A borders
- `--text`, `--text-soft`, `--muted` text at three strengths
- `--accent` #22D3EE, the cyan. Change this one value and the whole site changes colour.

Fonts are Space Grotesk for headings, Inter for body text and JetBrains Mono for the small uppercase labels, all loaded from Google Fonts in `index.html`.

The layout is a centred 1160px column (`.container`). Media queries at 920px, 640px and 380px stack the hero, the cards, the skills grid and the contact grid.

## Preview and publish

Locally: open `index.html`, or in VS Code install the "Live Server" extension and right-click `index.html` then "Open with Live Server".

Published: the folder is served by GitHub Pages from the `Badr550.github.io` repository, branch `main`, folder `/ (root)`. To update the site, upload the changed file to the repository root and refresh. Pages caches for a minute or two, so a hard refresh may be needed. If a CSS or JS change does not appear, add `?v=2` to the end of the file link in `index.html` to bust the cache.
