# STE Labs website

A plain static website: no frameworks and no build step. Open `index.html` in a browser to preview it.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page |
| `app-reviews.html` | App Reviews page (typing headline, before/after switch, price builder) |
| `styles.css` | Shared animations and hover effects |
| `favicon.svg` | Browser tab icon |

Each page's layout styles are written inline in its HTML. The small script at the bottom of each page runs the animations and the price calculator.

## Before you publish

1. **Order form link:** in `app-reviews.html`, find `[ADD GOOGLE FORM LINK TO THIS BUTTON]`. Put your Google Form link in the `href="#"` of the "Open the order form" button just above it. Then delete the placeholder line.
2. **Portfolio link:** in `index.html`, find `Portfolio [ADD LINK]`. Put your link in its `href="#"` and remove `[ADD LINK]`.
3. **Prices or delivery times:** edit the `pk` list near the bottom of `app-reviews.html`.

## Deploy (free)

**Easiest: Netlify Drop**
1. Go to app.netlify.com/drop.
2. Drag this whole folder onto the page.
3. You get a live link right away. Sign up (free) to keep it and to connect a custom domain later.

**GitHub Pages**
1. Create a new public repository on GitHub, for example `stelabs`.
2. Upload all the files in this folder (Add file › Upload files), then commit.
3. Go to Settings › Pages, set Source to "Deploy from a branch", pick `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://<your-username>.github.io/stelabs/`.

## Custom domain

After you buy a domain (for example `stelabs.dev`), add it in Netlify (Domain settings) or GitHub Pages (Settings › Pages › Custom domain), then follow the DNS steps they show.
