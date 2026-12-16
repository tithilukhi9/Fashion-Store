# LUXE WOMEN

A responsive, front-end-only women's fashion storefront built with HTML, CSS and vanilla JavaScript. No build step or framework is required.

## Run locally

Use the VS Code Live Server extension (or another static HTTP server) to serve this folder, then open `index.html`. All page links are relative, so the project can also be hosted on GitHub Pages.

## Pages and features

- `index.html` — editorial homepage, collections, featured products and newsletter demo.
- `products.html` — category, price, size, colour, brand and rating filters plus sorting and search.
- `product-details.html` — product gallery, variants, quantity, delivery notes and related products.
- `cart.html` and `wishlist.html` — persistent browser-local shopping bag and saved styles.
- `checkout.html` — validated demo checkout and confirmation; no payment is collected and no real order is created.

## Make it yours

- Change the brand name and currency in `js/products.js` (`STORE_BRAND` and `STORE_CURRENCY`).
- Edit product names, descriptions, categories, prices, sizes, colours and image URLs in `js/products.js`.
- Replace the editorial and category image URLs in `index.html`; replace product image URLs in `js/products.js`. The supplied images use Unsplash image URLs and require an internet connection.
- Adjust typography, colours and layout in `css/style.css`.

Cart, wishlist and demo order confirmation data are stored only in the visitor's browser using `localStorage` / `sessionStorage`. This is a front-end demonstration, not an order-management system. Do not collect real customer or payment information without a secure backend and a compliant payment provider.
