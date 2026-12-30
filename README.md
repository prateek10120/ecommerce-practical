# ShopEase — React E-commerce Demo

A small multi-page shopping demo built with React, Vite and React Router.

## Features
- Home, product catalogue and shopping cart routes
- Reusable product-card component and shared cart context
- Add products to the cart
- Search the product catalogue by product name
- Show the live cart item count in navigation
- Persist cart contents in browser local storage
- Remove individual items and clear the cart
- Automatic cart total calculation

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Project structure
- `src/pages/` — home, products and cart pages
- `src/components/` — shared navigation and product components
- `src/context/CartContext.jsx` — shared cart state and persistence
- `src/data/products.js` — sample product catalogue

## Limitations
This is a frontend demonstration. It does not connect to a real store, payment gateway, authentication service or backend database. Cart data is stored only in the current browser.
