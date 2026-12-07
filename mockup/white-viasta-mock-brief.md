# Task: Build a clickable mock website for White Viasta

## Goal
Build a **front-end only, clickable mockup** of an online storefront for **White Viasta**, a handcrafted embroidery business in India. This is a visual demo to show the owner how her website will look and feel. It is not production code.

- No backend, database, real payments or auth.
- All data is hardcoded. Interactions are simulated in the browser.
- Prioritise visual polish and a believable flow over code completeness.

## About the business
- Brand: **White Viasta** (Instagram: @white_viasta)
- Sells: handcrafted embroidery gifts, **photo embroidery frames** (customer sends a photo, it is stitched into a frame)
- Tagline points: Handcrafted Embroidery Gifts, Photo Embroidery Frames, Made with Love, Pan India Shipping
- Audience: mostly Indian customers coming from Instagram on **mobile phones**. Design **mobile first**, then scale up to desktop.

## Brand and design direction
- Palette taken from the logo: deep **maroon** (approx `#4A1F2B`) and warm **cream** (approx `#F5E6C8`). Add a softer blush and a muted gold accent for highlights. Keep backgrounds mostly cream or white, with maroon for headers, buttons and the footer.
- Typography: an elegant serif for headings (e.g. Cormorant Garamond or Playfair Display), a clean sans for body (e.g. Inter or DM Sans).
- Mood: warm, personal, handmade, gift-worthy. Generous whitespace, large imagery, soft rounded corners, subtle thread/stitch motifs (dashed stitch-line dividers, small needle-and-thread icon).
- Logo: use a text wordmark "WHITE VIASTA" in the serif font as a placeholder. If `/assets/logo.png` exists, use it instead.
- Images: do **not** hotlink external images. Use tasteful placeholders (gradient or SVG blocks with a small embroidery-hoop or frame icon and a caption such as "Photo embroidery frame") so the owner can imagine her real photos there. Structure image slots so real images can be dropped in later.

## Tech
- Vite + React + Tailwind CSS (or plain HTML/CSS/JS if simpler). Client-side routing with React Router.
- Must run with `npm install && npm run dev`.
- Keep the product data in one file (`src/data/products.js`) so it is easy to edit.

## Pages and behaviour

### 1. Home
- Sticky header: wordmark, nav (Shop, How it works, About, Contact), cart icon with item count.
- Hero: headline like "Turn your favourite photo into a stitched keepsake", short subtext, primary button "Create yours" and secondary "Browse designs".
- "How it works" strip, 4 steps: Upload your photo, Pick size and frame, Pay securely, We stitch and ship.
- Featured products grid (6 items).
- Categories row: Photo Frames, Couple Gifts, Name and Date Frames, Festive Gifts, Custom Hoops.
- Testimonials (3 hardcoded, invented names).
- Instagram-style gallery strip with a "Follow @white_viasta" button.
- Footer: Pan India Shipping note, contact, social links, policies.

### 2. Shop / Gallery
- Category filter chips and a sort dropdown (Popular, Price low to high, Price high to low).
- Responsive product grid. Card: image placeholder, name, "From ₹X", quick "Customise" button.
- Filters work on the hardcoded data.

### 3. Product page (the key screen)
- Image gallery placeholder with thumbnails.
- Name, description, price that **updates live** based on selections.
- **Photo upload box** (drag and drop or tap): shows a **live preview of the uploaded photo inside the chosen frame style** (use CSS to simulate the frame and a subtle stitched-border overlay on the image). Handle it entirely client-side with `URL.createObjectURL`.
- Options:
  - Size (e.g. 6x6 in, 8x8 in, 10x12 in, 12x16 in)
  - Frame style (e.g. Round hoop, Wooden square, Oval, Floral border)
  - Embroidery style (e.g. Outline sketch, Full colour, Minimal line art)
  - Optional personal note / name text (short input)
- Price table (illustrative): base price per size, small add-ons per frame style. Use realistic placeholder values in ₹ and mark them as sample prices in a small code comment only, not on the UI.
- "Add to cart" and "Buy now" buttons. Delivery estimate line ("Delivers in 7 to 10 days, Pan India").
- Short FAQ accordion (photo quality tips, turnaround time, returns).

### 4. Cart and Checkout
- Cart drawer or page: item thumbnail (uses the uploaded photo preview), options summary, quantity, remove, subtotal, shipping, total.
- Checkout form: name, phone, email, address, PIN code, state.
- Payment step: **simulated** UI showing UPI, Cards and Net banking tabs (Razorpay-style look but clearly fake, no real fields processing anything). "Pay ₹X" button leads to the confirmation page after a short fake loading state.

### 5. Order confirmation and tracking
- Success page with a generated order ID, a summary and a thank-you note.
- A simple status timeline: Order received, Stitching in progress, Ready, Shipped, Delivered (hardcode the second step as active).

### 6. Static pages
- About (short brand story, placeholder text), Contact (form, no submission needed).

## Sample data (put in `src/data/products.js`)
Create about 10 products, for example:
- Classic Photo Embroidery Frame
- Couple Portrait Hoop
- Family Portrait Frame
- Pet Portrait Embroidery
- Name and Date Anniversary Frame
- Wedding Memory Frame
- Baby Announcement Hoop
- Floral Name Frame
- Festive Gift Hamper Frame
- Custom Line-art Hoop

Each has: id, name, category, description, base price, available sizes, available frame styles, and a placeholder image colour.

## Quality bar
- Fully responsive. Test at 375px, 768px and 1280px widths.
- Smooth, subtle hover and transition effects. No jarring animation.
- Accessible: alt text, focus states, sufficient contrast, tap targets of at least 44px.
- No lorem ipsum in headings or buttons. Use believable copy in a warm, friendly tone.
- Clean component structure and no console errors.

## Out of scope
- Admin panel (will be discussed and designed separately)
- Real payments, real uploads, accounts, emails, WhatsApp
- Any server code

## Deliverable
A runnable project plus a short README with the run command and a list of the pages built.
