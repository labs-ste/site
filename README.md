# SalwaTheEngineer website

A plain HTML and CSS site. No frameworks, no build step, no JavaScript.

```
index.html         Home page
app-reviews.html   App Reviews page
styles.css         All colors, fonts and layout
favicon.svg        Browser tab icon
images/            helm-logo.png, sample-before.png, sample-after.png
```

## Preview on your computer

Easiest: double-click `index.html` and it opens in your browser.
To get a more realistic preview, open Terminal in this folder and run:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000. Press Ctrl+C in Terminal to stop it.
After editing a file, save it and refresh the browser.

## Edit the text

Open `index.html` or `app-reviews.html` in any text editor (VS Code is good).
Text sits between tags, like `<p>Your text here</p>`. Change only the words, not the `<` `>` parts.
Comments like `<!-- ===== 3. PRICING ===== -->` mark each section.

## Fill in the [BRACKETED] placeholders

Search each file for `[` to find them all:

| Placeholder | File |
| --- | --- |
| `[ADD APP STORE LINK]` | index.html (put the real link in `href="#"` too) |
| `[ADD PORTFOLIO LINK]` | index.html (inside `href="..."`) |
| `[ADD ONE LINE ABOUT WHAT CHANGED IN THIS SAMPLE]` | app-reviews.html |
| `[TESTIMONIAL ...]`, `[CLIENT NAME]`, `[APP NAME]` | app-reviews.html (two of each) |
| `[ADD GOOGLE FORM LINK]` | app-reviews.html (inside `href="..."`) |

## Add your Google Form link

In Google Forms click Send, then the link icon, then Copy.
In `app-reviews.html` find `href="[ADD GOOGLE FORM LINK]"` and replace the whole bracketed part with your link:

```
href="https://forms.gle/yourlink"
```

## Swap images

Replace the files in `images/` and keep the same names:

- `helm-logo.png`: square, about 256 x 256
- `sample-before.png` and `sample-after.png`: 4:3 shape, such as 1200 x 900

Different file name? Update the `src="images/..."` in the HTML too.
Always keep the `alt="..."` text describing the picture.

## Change colors and fonts

Open `styles.css`. The color variables are in the `:root` block at the top, for example `--accent: #2F45D8;`.
Change a value there and it updates on every page.
If you change the accent color, change the `fill` in `favicon.svg` too.

## Deploy to GitHub Pages

1. Create a free account at github.com if you don't have one.
2. Click **New repository**. Name it (for example `salwatheengineer-site`), set it to **Public**, and click **Create repository**.
3. On the new repo page click **uploading an existing file**. Drag in everything in this folder: the two HTML files, `styles.css`, `favicon.svg`, and the whole `images` folder. Click **Commit changes**.
4. Go to **Settings**, then **Pages** in the left menu.
5. Under **Build and deployment**, set Source to **Deploy from a branch**. Choose branch **main** and folder **/ (root)**, then click **Save**.
6. Wait a minute or two and refresh. GitHub shows your site address at the top, like `https://yourusername.github.io/salwatheengineer-site/`.
7. To update later, edit a file on GitHub (pencil icon) or upload a new version, then commit. The site refreshes in a minute or two.

Optional custom domain: in Settings, Pages, enter your domain under **Custom domain** and follow GitHub's DNS instructions.

## Deploy to Netlify instead

Go to app.netlify.com/drop and drag this whole folder onto the page. You get a live link right away.
