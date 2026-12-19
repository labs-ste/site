# STE Labs website

A plain static website: no frameworks and no build step. Open `index.html` in a browser to preview it.

| File | What it is |
|---|---|
| `index.html` | Home page |
| `app-reviews.html` | App Reviews page: pricing, Buy buttons, how it works |
| `thanks.html` | Page buyers land on after paying |
| `styles.css` | Shared animations and hover effects |
| `favicon.svg` | Browser tab icon |

Layout styles are written inline in each HTML file. The script at the bottom of `app-reviews.html` runs the animations and the package picker.

## Payments (Stripe Payment Links)

There are two packages, a $75 UX review and a redesign from $450 (up to 5 screens). Each button goes to a Stripe Payment Link. They live in the `BUY` object near the bottom of `app-reviews.html` and in the two buttons in the "Ready when you are" section. To change a price, create a new link in the Stripe dashboard, paste its URL in both places, and deactivate the old link.

## Deploy

Pushing to `main` on GitHub redeploys the site through GitHub Pages in a minute or two.
