# Jouri Almohib · Portfolio: how to edit and publish

## What's in this folder

| File or folder | What it is | Do you edit it? |
|---|---|---|
| `content.js` | **All the words, links, pictures and projects** | **Yes. This is the one you edit.** |
| `images/` | Every picture on the site | Yes: add or replace pictures here |
| `files/resume.pdf` | Your résumé | Yes: replace it when you update your CV |
| `fonts/` | Where your own font files go | Only when your fonts are ready |
| `styles.css` | Design (sizes, positions, colours, fonts) | Only the marked block at the top |
| `index.html`, `portfolio.html`, `athleta.html`, `jal.html`, `contact.html`, `site.js` | The pages (Home + About, Portfolio, the Athleta and JAL project pages, Contact) and the code that fills them | No |
| `work.html` | Forwards the old Work address to Portfolio, so old links keep working | No |

To preview on your own computer, double-click `index.html`. It opens in your browser.

**How the site is laid out:** `index.html` is Home, and scrolling down reaches About. Clicking **portfolio** or **contact** on Home opens their own pages (`yoursite/portfolio.html`, `yoursite/contact.html`). On Portfolio, clicking anything in the Athleta project (logo, text or photo) opens the blue Athleta page (`yoursite/athleta.html`), and anything in the JAL project opens the JAL page (`yoursite/jal.html`). Every page has a small **← home** link in the bottom-left corner.

---

## Put the site online at one permanent address (GitHub Pages, free)

You only do this once. Afterwards the address never changes. Every edit updates the same page.

1. Go to **github.com** and create a free account. Your username becomes part of the address, so pick it carefully, for example `jourialmohib`.
2. Click the **+** in the top-right corner and choose **New repository**.
   - **Repository name:** type exactly `yourusername.github.io` (your own username, e.g. `jourialmohib.github.io`).
   - Choose **Public**, then click **Create repository**.
3. On the next page, click the link **"uploading an existing file"**.
4. Open the `jouri-portfolio` folder on your computer. Select **everything inside it** (`content.js`, `index.html`, `portfolio.html`, `athleta.html`, `jal.html`, `work.html`, `contact.html`, `site.js`, `styles.css`, `README.md`, and the `images`, `files` and `fonts` folders) and drag it all into the browser window. Wait until every file is listed, then click **Commit changes**.
5. Open **Settings** (top of the repository), then **Pages** (left menu). Under **Build and deployment**, set **Source** to *Deploy from a branch* and **Branch** to *main* and */ (root)*. Click **Save**.
6. Wait 1–2 minutes and refresh that page. It shows **"Your site is live at https://yourusername.github.io/"**. That is your permanent link to share.

> If you ever want your own domain (like `jourialmohib.com`), set it up **before** you share the link widely. Changing the domain later changes the link.

---

## Edit the site later (the link stays the same)

### Change text, links or contact details
1. On github.com, open your repository and click **content.js**.
2. Click the **pencil icon** ("Edit this file").
3. Change only the text **inside the quotes**. Leave commas and brackets alone.
4. Click **Commit changes…** and then **Commit changes** again.
5. Wait about a minute and refresh your site. If you still see the old version, do a hard refresh: **Cmd + Shift + R** on Mac or **Ctrl + Shift + R** on Windows.

### Replace a picture (easiest way)
1. Rename your new picture to the **exact same file name** as the one you're replacing, for example `work-athleta.jpg`.
2. On github.com, open the `images` folder, then click **Add file → Upload files**, drag the picture in, and click **Commit changes**. It replaces the old one.

*Or* upload it under a new name, such as `about-texture.png`, then edit `content.js` and change the path to `"images/about-texture.png"`. Use this approach to drop the word PLACEHOLDER from file names.

### Replace the résumé
Open the `files` folder, click **Add file → Upload files**, upload your PDF named exactly `resume.pdf`, and commit.

### Add a new project to Portfolio
1. Upload the project's photo and logo into `images/`.
2. Edit `content.js`. In the `projects:` list, copy one whole block from `{` to its closing `},`, then paste it after the last block.
3. Change `name`, `logo`, `photo`, `description`, and so on. Check that there is a comma between blocks: `},` then `{`.
4. Use `photoStyle: "tape"` for a wide photo (one torn-paper print held with tape, like Athleta) or `"stack"` for a tall photo (a pile of torn-paper prints, like JAL). The photo is cropped to fit the paper automatically.
5. Commit. The new project appears below the others with the same styling. Every second project is offset, like JAL in the design.
6. Optional: to make the project open its own page (like Athleta), add `page: "yourpage.html",` to its block.

### Edit the Athleta page
All its words and pictures are in `content.js`, under `athleta:`. Each paragraph is one line in quotes. The pictures are in `images/athleta/`. Replace one by uploading a picture with the same file name. `palette:` holds the four colour squares as colour codes.

### Edit the JAL page
Its text and pictures are in `content.js`, under `jal:`. The pictures are in `images/jal/`. Replace one by uploading a picture with the same file name. The Kufic borders are `border-white`/`border-black` (down the side) and `border-white-across`/`border-black-across` (across the bottom section).

### Home page layout
Home is drawn exactly like the design at any screen size: the photo, both floral panels, the lily and the pink flowers sit at the positions measured from your design. If you replace one of those pictures, keep the same canvas size and framing so it still lines up.

### Handwritten titles and the "← home" link
The titles on Home (about, portfolio, contact) are images: `images/title-about.png`, `title-portfolio.webp` and `title-contact.webp`. The small **← home** link uses `title-home.png` too. To change one, upload a new picture with the same name (white lettering on a transparent background). In `content.js`, `links:` says where each title goes.

Your name across Home and About is `images/signature-hq.webp`.

### Add an About paragraph
In `content.js`, under `paragraphs:`, add a new line in quotes followed by a comma: `"Your new paragraph.",`

### If the page goes blank after an edit
You most likely deleted a quote or a comma. The page shows a red message saying so. On github.com, open `content.js`, click **History**, compare with the previous version, and fix the line you changed.

---

## Using your own fonts
1. Upload your font files (`.woff2` is best) into the `fonts` folder.
2. Edit `styles.css`. At the very top there is a commented-out `@font-face` block. Remove the `/*` and `*/` around it, change the file names to yours, and put your font name first in `--font-serif` or `--font-sans`.

| Where it's used | Current stand-in (free Google Font) |
|---|---|
| About and Portfolio body text | Playfair Display |
| Athleta page text (**The Seasons**) | Cormorant Garamond. Upload your licensed font as `fonts/TheSeasons.woff2` (or `.otf`/`.ttf`) and it is used automatically |
| Athleta page titles | **Alex Brush** (already the real font) |
| Contact details | Hanken Grotesk |
| JAL page text | Poppins Light (taken from your JAL design) |

The handwritten titles, the "← home" link, your name, the "contact" heading, "Résumé" label, "About"/"Portfolio" frames and the "All we do is play" stamp use **your own image files**, so they already match your design exactly.

---

## Placeholders to replace

Add `?placeholders` to the end of your site address (e.g. `https://yourusername.github.io/?placeholders`) to see every placeholder picture outlined in yellow.

| Placeholder | Where | What to supply |
|---|---|---|
| `images/about-texture-PLACEHOLDER.png` | About, top-right damask and lace | Transparent PNG of the damask/lace texture |
| Fonts | see the table above | Your font files |
| Text in `content.js` | About and Work | Your final copy. The current text is taken from your design screens. |

