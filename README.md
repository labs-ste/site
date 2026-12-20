# STE Labs website

A plain static website: no frameworks and no build step. Open `index.html` in a browser to preview it.

| File | What it is |
|---|---|
| `index.html` | Home page: hero, featured work (Deen, Helm), UX audit demo, how it works, pricing, about, FAQ |
| `site.css` | Styles for the home page |
| `site.js` | Nav, hero motion, before/after slider, audit demo, process steps, pricing calculator |
| `thanks.html` | Page buyers land on after paying (client brief), styled by `styles.css` |
| `assets/work/deen/`, `assets/work/helm/` | Portfolio screenshots, each in 480px and 860px widths |
| `app-reviews.html` | Old URL, redirects to the home page |

## Payments (Stripe Payment Links)

Live links are in the `BUY` object in `site.js`: review ($75), redesign ($450, 5 screens) and redesignPlus ($450 plus an adjustable "Extra redesign screen" at $60). To change a price, make a new link in Stripe, paste it there and deactivate the old one.

**Extra screens:** Payment Links can't receive a quantity from the website, so when someone picks more than 5 screens the order summary tells them exactly what to set "Extra redesign screen" to at checkout. To fill it in automatically you'd need a small server function (for example a Vercel or Netlify function) that creates a Stripe Checkout Session with `quantity` set, and the Buy button would call it instead of using a Payment Link.

## Adding portfolio screenshots

Export at full phone resolution, then make two sizes so pages stay fast:

    sips -Z 1040 -s format jpeg -s formatOptions 82 in.png --out assets/work/deen/NAME-480.jpg
    sips -Z 1863 -s format jpeg -s formatOptions 82 in.png --out assets/work/deen/NAME-860.jpg

## Deploy

Pushing to `main` on GitHub redeploys the site through GitHub Pages in a minute or two.
