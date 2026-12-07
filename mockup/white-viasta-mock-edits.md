# Task: Edit the existing White Viasta mock to match what she actually sells

The mock storefront already exists. **Do not rebuild it.** Read the current codebase first, keep the layout, palette (maroon and cream), typography, routing and checkout flow, and make targeted edits only. The problem is that the product is wrong: the mock is built around **embroidery hoops**. White Viasta does not sell hoops.

## What she actually sells
Based on her real Instagram work:

- A **printed photograph** (very often converted to **black and white**, sometimes left in colour) on a white-bordered print.
- **Hand-embroidered 3D flowers** stitched directly onto the print: dense clusters of small French-knot style roses and buds with leaves and stems. Typical colours: red and pink roses with olive and dark green leaves; also pastel blue and yellow, purple and lilac, and white and cream.
- The embroidery sits on the **edges of the photo**: along one corner, down one side and across the bottom, along the top, or around the full border. Sometimes it wraps around a person, for example a flower **garland stitched over a couple**.
- Often a **handwritten-style caption** in the white margin at the bottom, e.g. "Forever ♥", "Lucky enough to call you mine ♥", "60 Years of Togetherness", or the couple's names with a heart.
- Most are shown as **unframed rectangular prints** (portrait, and some wide or landscape). Some are in a **light wooden frame**.
- Typical subjects: couples, weddings, parents' anniversaries, family portraits, old vintage photos.

## Global changes
1. **Remove every hoop reference**: hoop illustration, hoop product names, the "Custom Hoops" category, "Floral Hoop", "8×8 in" style labels, and any copy that implies fabric or a round frame.
2. **Fix the hero copy.** Remove "pure cotton". Suggested subtext: "Send us a cherished photograph and our artisans hand-embroider flowers into it, framed and gift-ready for the people you love." Keep the headline "Turn your favourite photo into a stitched keepsake".
3. Keep the tagline chips (Handcrafted Embroidery Gifts, Pan-India Shipping, Made with Love).

## Hero visual (replace the hoop)
Replace the hoop card with a **portrait print mockup**: a white-bordered rectangle, slightly rotated (about 3 to 4 degrees) with a soft shadow, containing a greyscale placeholder photo area (soft grey gradient with a simple couple silhouette icon) and an **embroidered floral border** along the right edge and bottom. Caption in the white margin, in a script font, e.g. "Forever ♥". Footer line under the card: "A4 Print · Stitched in 7 to 10 days" (replace "8×8 in Floral Hoop").

## New reusable component: `EmbroideryBorder`
Build one SVG component that draws the 3D flower stitching, used in the hero, product cards and the live preview.

- Generates clusters of small overlapping circles (French knots) in a chosen palette, with a few leaf shapes in greens, using a **seeded pseudo-random layout** so it is stable between renders.
- Props: `placement`, `palette`, `density`, `seed`.
- `placement` options: `corner` (bottom-right), `side-bottom` (right edge and bottom), `top`, `full-border`, `garland` (a diagonal or vertical flower strand over the subject).
- `palette` options:
  - `rose` (reds and pinks, olive and dark green leaves)
  - `pastel` (light blue, yellow, cream, soft green)
  - `lilac` (purples, lilac, pink, green)
  - `ivory` (white, cream, gold, sage)
- Add subtle highlights and shadows on each knot so it reads as raised thread, not flat dots.

## Product page: replace the live preview
The current preview shows the photo inside a hoop. Replace it with a **rectangular print preview**:

- Uploaded photo (client-side via `URL.createObjectURL`) shown inside a white-bordered print with the correct aspect ratio for the selected size and orientation.
- **Black and white / Colour toggle** applied to the photo with a CSS grayscale filter.
- `EmbroideryBorder` overlaid on the photo edges according to the options below, updating live.
- **Caption text** rendered in the bottom white margin in a script font (Dancing Script, Great Vibes or similar) as the customer types.
- If a frame is chosen, wrap the print in a light wood frame or a plain white frame. "No frame" shows the print alone with a shadow.
- A small note under the preview: "Preview is illustrative. Final embroidery is hand-stitched and may vary slightly."

### Replace the options with these
1. **Print size**: A5, A4, A3, Wide panorama. (Placeholder sizes, the owner will confirm.)
2. **Orientation**: Portrait, Landscape. Panorama is landscape only.
3. **Photo style**: Black and white, Colour.
4. **Embroidery placement**: Corner, Side and bottom, Top, Full border, Garland over couple.
5. **Flower colours**: Rose, Pastel, Lilac, Ivory (shown as colour swatches).
6. **Caption** (optional, max 40 characters), with a few suggestion chips: "Forever ♥", "Lucky enough to call you mine", "Together since ____".
7. **Frame**: No frame, Light wood frame, White frame.

Price updates live. Structure: base price by size, plus an add-on by embroidery coverage (corner cheapest, full border and garland highest), plus an add-on for frame and a small add-on for a caption. Keep amounts as placeholders in the data file.

## Products and categories (`src/data/products.js`)
Replace the hoop-based catalogue with about 10 items, for example:

- Couple Portrait with Floral Corner
- Forever Love Print (couple, caption)
- Wedding Garland Portrait (garland over the couple)
- Parents' Anniversary Frame ("60 Years of Togetherness" style)
- Family Portrait with Floral Border
- Vintage Photo Revival (old photo, black and white, floral edge)
- Name and Heart Caption Print
- Wide Panorama Couple Print
- Pastel Blossom Portrait
- Lilac Garden Frame

Categories (replace the old chips): **Couple Portraits, Wedding and Garlands, Anniversary Gifts, Family Portraits, Vintage Photos**.

Each product: id, name, category, description, base price, default placement, default palette, default seed, available sizes. Product cards should render a placeholder print using `EmbroideryBorder` with that product's placement and palette, instead of a flat colour block.

## Homepage sections to adjust
- **How it works**: Upload your photo, Choose size and flowers, Pay securely, We stitch and ship. Keep the four-step layout.
- **Featured products**: use the new products and their embroidered placeholder prints.
- **Gallery strip**: build it as a grid of 6 to 8 image slots, each already wired to load `/public/gallery/work-1.jpg` through `work-8.jpg` with the `EmbroideryBorder` placeholder as the fallback. The owner's real photos will be dropped in later.
- **Testimonials**: update the text to mention anniversary gifts, wedding prints and parents' photos.

## Cart, checkout and confirmation
Keep the structure. Update only the cart item summary to show: size, orientation, photo style, placement, flower colours, caption and frame. The cart thumbnail should show the uploaded photo with the embroidery overlay. Remove any hoop or fabric wording from the order summary and the status timeline.

## Do not change
- Brand palette, fonts, header, footer, routing, simulated payment UI, responsive behaviour.
- No admin panel in this pass.

## Quality bar
- No remaining occurrences of "hoop", "cotton" or "8×8" anywhere in the code or UI. Search the project to confirm.
- Works at 375px, 768px and 1280px widths.
- No console errors. `npm run dev` still runs cleanly.
- Update the README with a short list of what changed.
