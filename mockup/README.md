# White Viasta — Clickable Storefront Mockup

A front-end only, mobile-first clickable demo of an online storefront for **White Viasta** (`@white_viasta`), a studio in India that hand-embroiders 3D flowers directly onto printed photographs.

## Run Locally

```bash
npm install && npm run dev
```

To create a production build:

```bash
npm run build
```

## Pages Built

1. **Home (`/`)**: Hero showcase featuring a tilted white-bordered black-and-white print mockup with embroidered rose florals, 4-step "How it works" strip, 5 curated categories, featured 6-product grid, anniversary & wedding testimonials, 8-slot studio gallery (`/gallery/work-1.jpg` to `work-8.jpg` with SVG floral fallbacks), and footer.
2. **Shop / Gallery (`/shop`)**: Category filter chips (`All`, `Couple Portraits`, `Wedding and Garlands`, `Anniversary Gifts`, `Family Portraits`, `Vintage Photos`) and sort dropdown (`Popular`, `Price: Low to High`, `Price: High to Low`).
3. **Product Customiser (`/product/:id`)**: Rectangular print preview with thumbnails, client-side photo upload (`URL.createObjectURL`), live options for print size (`A5`, `A4`, `A3`, `Wide panorama`), orientation (`Portrait`, `Landscape`), photo style (`Black and white`, `Colour`), embroidery placement (`Corner`, `Side and bottom`, `Top`, `Full border`, `Garland over couple`), flower colour swatches (`Rose`, `Pastel`, `Lilac`, `Ivory`), script margin caption with suggestion chips, frame (`No frame`, `Light wood frame`, `White frame`), live ₹ pricing, and FAQ accordion.
4. **Bag Drawer & Cart (`/cart`)**: Slide-over bag drawer and dedicated cart page showing print thumbnails with floral embroidery overlays, full customisation details, quantity controls, and Pan-India shipping calculation.
5. **Checkout (`/checkout`)**: Delivery address form and simulated Razorpay-style payment UI (`UPI`, `Cards`, `Net banking`).
6. **Order Confirmation & Tracking (`/order-confirmation`)**: Generated order ID, item summary, thank-you note, and 5-step progress timeline with `Stitching in progress` active.
7. **About (`/about`) & Contact (`/contact`)**: Brand story, studio details, and interactive contact form demo.

## Recent Edits (Matching Real White Viasta Prints)

- Switched the entire storefront to rectangular white-bordered printed photographs with hand-stitched 3D floral embroidery overlays.
- Built the seeded SVG `EmbroideryBorder` component rendering raised French-knot rose clusters and leaves across 5 placements and 4 palettes (`rose`, `pastel`, `lilac`, `ivory`).
- Updated `src/data/products.js` with 10 print-based products and 5 new categories, plus `Dancing Script` margin captions, monochrome/colour photo toggles, and print framing options (`No frame`, `Light wood frame`, `White frame`).
- Wired the Home gallery strip to 8 image slots (`/public/gallery/work-1.jpg`–`work-8.jpg`) with automatic floral print fallbacks.
