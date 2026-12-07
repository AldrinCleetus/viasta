import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Flower2,
  Heart,
  Instagram,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { GalleryImageSlot, PrintMockup } from '../components/EmbroideryPlaceholder';
import { NeedleThreadIcon, StitchDivider } from '../components/StitchMotif';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Upload your photo',
    desc: 'Pick any clear couple, wedding, or family photograph directly from your phone.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Choose size and flowers',
    desc: 'Pick your print size, floral placement, thread colours, frame, and a caption.',
    icon: Flower2,
  },
  {
    step: '03',
    title: 'Pay securely',
    desc: 'Quick checkout via UPI, cards, or net banking with transparent pricing.',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'We stitch and ship',
    desc: 'Hand-embroidered onto your print and delivered gift-wrapped anywhere in India.',
    icon: PackageCheck,
  },
];

const TESTIMONIALS = [
  {
    name: 'Ananya Sharma',
    city: 'Bengaluru',
    item: "Parents' Anniversary Frame",
    quote:
      'Gifted a black-and-white print of my parents’ wedding photo with ivory and rose flowers stitched along the edge. Both of them teared up the moment they unwrapped it.',
  },
  {
    name: 'Rohan & Meera',
    city: 'Pune',
    item: 'Wedding Garland Portrait',
    quote:
      'Seeing our phera photo transformed with a real hand-stitched flower garland right across the print is magical. Easily our favourite anniversary keepsake.',
  },
  {
    name: 'Kavya Nair',
    city: 'Kochi',
    item: 'Forever Love Print',
    quote:
      'Ordered our engagement wedding print in a light wood frame with our names stitched at the bottom. Arrived safely packed and looked straight out of an art gallery.',
  },
];

const GALLERY_SLOTS = [
  { index: 1, placement: 'side-bottom', palette: 'rose', seed: 11, caption: 'Forever ♥' },
  { index: 2, placement: 'garland', palette: 'rose', seed: 22, caption: 'Just married' },
  { index: 3, placement: 'corner', palette: 'ivory', seed: 33, caption: '60 Years Together' },
  { index: 4, placement: 'full-border', palette: 'pastel', seed: 44, caption: 'Family first' },
  { index: 5, placement: 'top', palette: 'lilac', seed: 55, caption: 'Always yours ♥' },
  { index: 6, placement: 'side-bottom', palette: 'ivory', seed: 66, caption: 'Maa & Papa' },
  { index: 7, placement: 'corner', palette: 'pastel', seed: 77, caption: 'Golden hour' },
  { index: 8, placement: 'full-border', palette: 'rose', seed: 88, caption: 'With love' },
];

export function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5E6C8]/55 via-[#FDF9F3] to-[#FDF9F3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-6">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2DCE0]/75 border border-[#4A1F2B]/15 text-xs font-medium text-[#4A1F2B]">
                  <Heart className="w-3.5 h-3.5 fill-[#4A1F2B] text-[#4A1F2B]" />
                  Handcrafted Embroidery Gifts
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 border border-[#4A1F2B]/15 text-xs font-medium text-[#4A1F2B]">
                  Pan-India Shipping
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F5E6C8]/75 border border-[#C59B5F]/35 text-xs font-medium text-[#4A1F2B]">
                  Made with Love
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#4A1F2B] leading-[1.08] tracking-tight">
                Turn your favourite photo into a{' '}
                <span className="italic font-medium text-[#6B3242]">stitched keepsake</span>
              </h1>

              <p className="text-base sm:text-lg text-[#6E5259] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Send us a cherished photograph and our artisans hand-embroider flowers into it,
                framed and gift-ready for the people you love.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/product/couple-portrait-floral-corner"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm sm:text-base hover:bg-[#35141E] transition-colors shadow-sm"
                >
                  <span>Create yours</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full border border-[#4A1F2B]/30 bg-white/80 text-[#4A1F2B] font-medium text-sm sm:text-base hover:bg-[#F5E6C8]/60 transition-colors"
                >
                  Browse designs
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-5 pt-2 text-xs sm:text-sm text-[#6E5259]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#C59B5F]" />
                  Live print preview
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <NeedleThreadIcon className="w-4 h-4 text-[#C59B5F]" />
                  3D French-knot florals
                </span>
              </div>
            </div>

            {/* Hero Portrait Print Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md rounded-[2rem] bg-[#F9F2E6] border border-[#4A1F2B]/12 p-6 sm:p-8 shadow-sm">
                <div className="stitch-border rounded-[1.5rem] p-5 sm:p-7 bg-[#FDF9F3]/85 flex flex-col items-center">
                  <PrintMockup
                    sizeLabel="A4"
                    orientation="Portrait"
                    photoStyle="Black and white"
                    placement="side-bottom"
                    palette="rose"
                    seed={19}
                    caption="Forever ♥"
                    frame="No frame"
                    motif="couple"
                    rotated
                  />
                  <div className="mt-6 flex items-center justify-center w-full text-xs font-medium text-[#4A1F2B]">
                    <span>A4 Print · Stitched in 7 to 10 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Strip */}
      <section
        id="how-it-works"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 scroll-mt-20"
      >
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
            Simple &amp; Personal
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1">
            How your memory gets stitched
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-3xl bg-white border border-[#4A1F2B]/10 p-5 sm:p-6 flex flex-col gap-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#F5E6C8]/70 text-[#4A1F2B] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-2xl font-semibold text-[#C59B5F]">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2D171D]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6E5259] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <StitchDivider />
      </div>

      {/* Categories Row */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Explore by Occasion
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1">
              Curated Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A1F2B] hover:underline underline-offset-4 min-h-[44px]"
          >
            <span>View all designs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {CATEGORIES.map((category, idx) => {
            const bgColors = ['#F2DCE0', '#EED9C4', '#F5E6C8', '#F3DFC1', '#EAE2D6'];
            return (
              <Link
                key={category}
                to={`/shop?category=${encodeURIComponent(category)}`}
                className="group rounded-2xl p-4 border border-[#4A1F2B]/10 bg-white hover:border-[#4A1F2B]/35 hover:shadow-sm transition-all flex flex-col items-center text-center gap-3 min-h-[120px] justify-center"
              >
                <span
                  className="w-12 h-12 rounded-full flex items-center justify-center border border-dashed border-[#4A1F2B]/30 group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: bgColors[idx % bgColors.length] }}
                >
                  <NeedleThreadIcon className="w-5 h-5 text-[#4A1F2B]" />
                </span>
                <span className="font-medium text-sm text-[#2D171D] group-hover:text-[#4A1F2B]">
                  {category}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Grid (6 items) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Most Gifted
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1">
              Featured Embroidered Prints
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A1F2B] hover:underline underline-offset-4 min-h-[44px]"
          >
            <span>See all 10 keepsakes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F5E6C8]/45 border-y border-[#4A1F2B]/10 py-14 sm:py-16 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Loved Across India
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1">
              Notes from our gift-givers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="rounded-3xl bg-[#FDF9F3] border border-[#4A1F2B]/10 p-6 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div>
                  <div className="flex gap-1 text-[#C59B5F] mb-3" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C59B5F]" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#2D171D] leading-relaxed">
                    “{t.quote}”
                  </p>
                </div>

                <footer className="pt-3 border-t border-[#4A1F2B]/10">
                  <p className="font-medium text-sm text-[#4A1F2B]">
                    {t.name} • <span className="font-normal text-[#6E5259]">{t.city}</span>
                  </p>
                  <p className="text-xs text-[#6E5259] mt-0.5">{t.item}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery Strip (8 image slots ready for /public/gallery/work-1..8.jpg) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Fresh Off The Studio Desk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1">
              From our studio on Instagram
            </h2>
          </div>

          <a
            href="https://instagram.com/white_viasta"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium hover:bg-[#35141E] transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @white_viasta</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY_SLOTS.map((slot) => (
            <Link key={slot.index} to="/shop" aria-label={`Browse ${slot.caption}`}>
              <GalleryImageSlot
                index={slot.index}
                placement={slot.placement}
                palette={slot.palette}
                seed={slot.seed}
                caption={slot.caption}
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
