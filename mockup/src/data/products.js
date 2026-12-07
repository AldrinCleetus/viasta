/*
 * Sample product catalog and illustrative pricing for White Viasta.
 * All ₹ prices below are sample placeholder values for demonstration only.
 * Edit names, descriptions, categories, sizes, and prices directly here.
 */

export const CATEGORIES = [
  'Couple Portraits',
  'Wedding and Garlands',
  'Anniversary Gifts',
  'Family Portraits',
  'Vintage Photos',
];

// Sample print size tiers (base prices in INR for demo purposes)
export const PRINT_SIZES = [
  { id: 'A5', label: 'A5', subtitle: '5.8 × 8.3 in · Desk & gift print', basePrice: 1199 },
  { id: 'A4', label: 'A4', subtitle: '8.3 × 11.7 in · Our most loved size', basePrice: 1599 },
  { id: 'A3', label: 'A3', subtitle: '11.7 × 16.5 in · Statement wall print', basePrice: 2299 },
  {
    id: 'Wide panorama',
    label: 'Wide panorama',
    subtitle: '16 × 9 in · Landscape only',
    basePrice: 2499,
    landscapeOnly: true,
  },
];

export const ORIENTATION_OPTIONS = ['Portrait', 'Landscape'];

export const PHOTO_STYLE_OPTIONS = ['Black and white', 'Colour'];

// Sample embroidery placement add-ons (corner cheapest, full border & garland highest)
export const PLACEMENT_OPTIONS = [
  { id: 'corner', label: 'Corner', subtitle: 'Bottom-right floral cluster', addOn: 0 },
  { id: 'top', label: 'Top', subtitle: 'Floral arch along top edge', addOn: 150 },
  {
    id: 'side-bottom',
    label: 'Side and bottom',
    subtitle: 'Down one side & across bottom',
    addOn: 250,
  },
  { id: 'full-border', label: 'Full border', subtitle: 'All four edges framed in blooms', addOn: 450 },
  {
    id: 'garland',
    label: 'Garland over couple',
    subtitle: 'Hand-stitched floral strand draped over subject',
    addOn: 500,
  },
];

export const PALETTE_OPTIONS = [
  {
    id: 'rose',
    label: 'Rose',
    subtitle: 'Reds, pinks & olive leaves',
    swatches: ['#9E1B32', '#E57A90', '#35522D'],
  },
  {
    id: 'pastel',
    label: 'Pastel',
    subtitle: 'Sky blue, butter yellow & cream',
    swatches: ['#88B8DC', '#EFD17A', '#6D9168'],
  },
  {
    id: 'lilac',
    label: 'Lilac',
    subtitle: 'Purples, lilac & dusty rose',
    swatches: ['#7B529E', '#B393D4', '#4D6E48'],
  },
  {
    id: 'ivory',
    label: 'Ivory',
    subtitle: 'White, cream, gold & sage',
    swatches: ['#FDF9F3', '#C59B5F', '#6C7E5F'],
  },
];

export const CAPTION_SUGGESTIONS = [
  'Forever ♥',
  'Lucky enough to call you mine',
  'Together since ____',
];

// Sample frame add-ons (in INR for demo purposes)
export const FRAME_OPTIONS = [
  { id: 'No frame', label: 'No frame', subtitle: 'White-bordered archival print', addOn: 0 },
  { id: 'Light wood frame', label: 'Light wood frame', subtitle: 'Natural oak gallery frame', addOn: 350 },
  { id: 'White frame', label: 'White frame', subtitle: 'Clean matte white frame', addOn: 300 },
];

export const CAPTION_ADDON_PRICE = 100;

export const PRODUCTS = [
  {
    id: 'couple-portrait-floral-corner',
    name: 'Couple Portrait with Floral Corner',
    category: 'Couple Portraits',
    tagline: 'Black-and-white couple print accented with a 3D rose corner',
    description:
      'Your favourite couple photograph printed on archival white-bordered paper and hand-embroidered with raised French-knot roses and olive leaves tucked into the bottom corner.',
    basePrice: 1199,
    defaultPlacement: 'corner',
    defaultPalette: 'rose',
    defaultSeed: 12,
    defaultCaption: 'Forever ♥',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'No frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'couple',
    featured: true,
    popularRank: 1,
    badge: 'Bestseller',
  },
  {
    id: 'forever-love-print',
    name: 'Forever Love Print',
    category: 'Couple Portraits',
    tagline: 'Side-and-bottom rose vines with your handwritten caption',
    description:
      'A classic monochrome print framed by lush hand-stitched blooms down one side and across the bottom, finished with a heartfelt caption in the white margin.',
    basePrice: 1399,
    defaultPlacement: 'side-bottom',
    defaultPalette: 'rose',
    defaultSeed: 24,
    defaultCaption: 'Lucky enough to call you mine ♥',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'No frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'couple',
    featured: true,
    popularRank: 2,
    badge: 'Gift favourite',
  },
  {
    id: 'wedding-garland-portrait',
    name: 'Wedding Garland Portrait',
    category: 'Wedding and Garlands',
    tagline: 'Hand-embroidered floral varmala garland draped right over your photo',
    description:
      'Inspired by wedding phera and varmala moments, our artists stitch a dimensional floral garland directly across the printed portrait for an unforgettable heirloom.',
    basePrice: 1699,
    defaultPlacement: 'garland',
    defaultPalette: 'rose',
    defaultSeed: 37,
    defaultCaption: 'Together Forever ♥',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'Light wood frame',
    availableSizes: ['A4', 'A3'],
    motif: 'wedding',
    featured: true,
    popularRank: 3,
    badge: 'Signature',
  },
  {
    id: 'parents-anniversary-frame',
    name: "Parents' Anniversary Frame",
    category: 'Anniversary Gifts',
    tagline: 'Celebrate 25th, 50th, or 60th milestones with timeless blooms',
    description:
      'Honour your parents’ journey with a restored or candid anniversary photograph stitched with ivory, gold, and rose buds and framed ready to display.',
    basePrice: 1599,
    defaultPlacement: 'side-bottom',
    defaultPalette: 'ivory',
    defaultSeed: 45,
    defaultCaption: '60 Years of Togetherness',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'Light wood frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'anniversary',
    featured: true,
    popularRank: 4,
    badge: 'Most gifted',
  },
  {
    id: 'family-portrait-floral-border',
    name: 'Family Portrait with Floral Border',
    category: 'Family Portraits',
    tagline: 'Full four-sided floral border surrounding your family memory',
    description:
      'Delicate clusters of French-knot roses and leaves frame all four edges of your family portrait, turning a cherished gathering into a keepsake print.',
    basePrice: 1649,
    defaultPlacement: 'full-border',
    defaultPalette: 'rose',
    defaultSeed: 58,
    defaultCaption: 'Home is wherever we are',
    defaultPhotoStyle: 'Colour',
    defaultOrientation: 'Landscape',
    defaultFrame: 'Light wood frame',
    availableSizes: ['A4', 'A3', 'Wide panorama'],
    motif: 'family',
    featured: true,
    popularRank: 5,
  },
  {
    id: 'vintage-photo-revival',
    name: 'Vintage Photo Revival',
    category: 'Vintage Photos',
    tagline: 'Old black-and-white family prints brought to life with stitched flowers',
    description:
      'Send us a photograph of an old album print—grandparents’ wedding photos or childhood snapshots—and we print it crisply in monochrome with delicate ivory and rose embroidery.',
    basePrice: 1399,
    defaultPlacement: 'top',
    defaultPalette: 'ivory',
    defaultSeed: 63,
    defaultCaption: 'With love, always',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'No frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'vintage',
    featured: true,
    popularRank: 6,
    badge: 'Heirloom',
  },
  {
    id: 'name-and-heart-caption-print',
    name: 'Name and Heart Caption Print',
    category: 'Anniversary Gifts',
    tagline: 'Minimal floral corner paired with your names & milestone date',
    description:
      'Clean archival print layout featuring generous white margins, a handwritten-style couple caption with a heart, and raised floral stitches in your chosen palette.',
    basePrice: 1199,
    defaultPlacement: 'corner',
    defaultPalette: 'rose',
    defaultSeed: 71,
    defaultCaption: 'Aarav & Diya ♥',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'White frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'couple',
    featured: false,
    popularRank: 7,
  },
  {
    id: 'wide-panorama-couple-print',
    name: 'Wide Panorama Couple Print',
    category: 'Wedding and Garlands',
    tagline: 'Wide landscape print stitched across the edges for scenic portraits',
    description:
      'Tailored for sweeping pre-wedding, beach, or mandap photographs. Landscape orientation with hand-embroidered blooms trailing along the wide bottom margin.',
    basePrice: 2499,
    defaultPlacement: 'side-bottom',
    defaultPalette: 'pastel',
    defaultSeed: 84,
    defaultCaption: 'To a lifetime of adventures ♥',
    defaultPhotoStyle: 'Colour',
    defaultOrientation: 'Landscape',
    defaultFrame: 'Light wood frame',
    availableSizes: ['Wide panorama', 'A3', 'A4'],
    motif: 'wedding',
    featured: false,
    popularRank: 8,
  },
  {
    id: 'pastel-blossom-portrait',
    name: 'Pastel Blossom Portrait',
    category: 'Family Portraits',
    tagline: 'Soft blue, butter yellow & cream French knots for airy keepsakes',
    description:
      'A gentle pastel palette of sky blue, soft yellow, and cream stitches around colour or monochrome portraits—ideal for birthdays, new parents, and warm gifts.',
    basePrice: 1299,
    defaultPlacement: 'top',
    defaultPalette: 'pastel',
    defaultSeed: 92,
    defaultCaption: 'Sunshine & smiles',
    defaultPhotoStyle: 'Colour',
    defaultOrientation: 'Portrait',
    defaultFrame: 'White frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'family',
    featured: false,
    popularRank: 9,
  },
  {
    id: 'lilac-garden-frame',
    name: 'Lilac Garden Frame',
    category: 'Vintage Photos',
    tagline: 'Purple, lilac & blush roses stitched in a soft botanical border',
    description:
      'Dreamy lilac and deep plum thread clusters paired with mossy green leaves, elevating black-and-white portraits or cherished old photographs.',
    basePrice: 1349,
    defaultPlacement: 'full-border',
    defaultPalette: 'lilac',
    defaultSeed: 108,
    defaultCaption: 'Always in bloom ♥',
    defaultPhotoStyle: 'Black and white',
    defaultOrientation: 'Portrait',
    defaultFrame: 'White frame',
    availableSizes: ['A5', 'A4', 'A3'],
    motif: 'vintage',
    featured: false,
    popularRank: 10,
  },
];

export function calculateCustomPrice({ sizeLabel, placementId, frameLabel, caption }) {
  const sizeObj = PRINT_SIZES.find((s) => s.label === sizeLabel) || PRINT_SIZES[0];
  const placementObj =
    PLACEMENT_OPTIONS.find((p) => p.id === placementId) || PLACEMENT_OPTIONS[0];
  const frameObj = FRAME_OPTIONS.find((f) => f.label === frameLabel) || FRAME_OPTIONS[0];
  const captionFee = caption && caption.trim().length > 0 ? CAPTION_ADDON_PRICE : 0;

  return sizeObj.basePrice + placementObj.addOn + frameObj.addOn + captionFee;
}

export function getPlacementLabel(placementId) {
  return PLACEMENT_OPTIONS.find((p) => p.id === placementId)?.label || 'Corner';
}

export function getPaletteLabel(paletteId) {
  return PALETTE_OPTIONS.find((p) => p.id === paletteId)?.label || 'Rose';
}

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}
