# 🛍️ LUMA store demo

A storefront for a small clothing and home brand: product grid, filters, search, a bag drawer, saved items, and an Arabic and English switch. Plain HTML, CSS and JavaScript. No frameworks and no build step, and every photo and font sits inside the folder, so it runs offline.

**LUMA is a made-up store.** All names, prices and photos are placeholders. Use it as a portfolio sample or as a starting point for a real client.

## ✨ Key Features

- **Product grid**: twelve pieces with category filters, search and price sorting.
- **Bag drawer**: add a piece, change the quantity, remove it, and the bag stays after a refresh.
- **Saved items**: a heart on each card keeps a list of pieces for later.
- **Quick view**: pick a size and a quantity in a modal before adding to the bag.
- **Free delivery bar**: fills up as the bag total grows.
- **Arabic and English**: one button switches the whole page, flips the layout to RTL and loads the Arabic fonts.
- **Responsive**: works from a 360px phone up to a wide desktop.
- **Small touches**: sticky header, scroll reveal, toasts, and a checkout button that says it is a demo.

## 🧰 Tech Stack

- **HTML5**: the page structure, with the products rendered from JavaScript.
- **CSS3**: Grid, Flexbox, logical properties for the RTL layout, and transitions.
- **JavaScript (ES6)**: the product list, the bag, the filters, the search and the language switch.
- **Local Storage**: the bag, the saved list and the chosen language.
- **Fonts**: Fraunces, Inter, Amiri and IBM Plex Sans Arabic, kept in `assets/fonts`.

## 📁 What's inside

```
luma-store/
├── index.html
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/main.js
    ├── img/     product and section photos
    └── fonts/   latin and arabic woff2 files
```

## ▶️ Run it

Open `index.html` in a browser. There is nothing to install.

## 🌐 Live demo

Add the GitHub Pages link here after publishing, it will look like:

```
https://mahetabhafez.github.io/<repo-name>/
```

To publish: new repo, upload the folder contents with `index.html` in the root, then Settings > Pages > Deploy from a branch > main > / (root).

## 📝 Notes

- Prices, delivery rules and links are placeholders.
- Checkout is turned off on purpose, this is a demo store.
- Photos are from Pexels and free to use.
- The Arabic copy is written in Egyptian Arabic, so swap it for the client's own words before going live.

Developed by Mahetab Mohamed, electronics and communication engineer.
