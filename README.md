# Minhas Charitable Trust website

The website for [www.minhastrust.org](https://www.minhastrust.org): a single-page, responsive site built with plain HTML, CSS and JavaScript. There is no build step; the files in this folder are the website.

## Before going live

Open `js/config.js` and fill in two things:

1. **`formAccessKey`** so the enquiry form delivers to the trustees' inbox. Get a free key at [web3forms.com](https://web3forms.com) by entering the email address that should receive enquiries, then paste the key in. Until this is set, the form tells visitors to phone instead.
2. **`charityNumber`**, the registered charity number. Until this is set, the footer says "Registered charity in the UK".

## Viewing it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publishing

Any static host works. Upload the folder as-is to GitHub Pages, Netlify or Cloudflare Pages (all free), then point the `www.minhastrust.org` domain at it in your domain provider's DNS settings.

## Editing

| What | Where |
| --- | --- |
| Text, sections, contact details | `index.html` |
| Colours, fonts, layout | `css/styles.css` (colours are at the top under `:root`) |
| The illustrations inside the arches | `js/scene.js` |
| Form key and charity number | `js/config.js` |
| Logo, favicon, share image | `assets/` |

Fonts (Fraunces and Figtree, SIL Open Font Licence) are hosted with the site, so no visitor data goes to third-party font services.
