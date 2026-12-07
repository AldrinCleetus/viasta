import { Link } from 'react-router-dom';
import { Heart, Sparkles, Truck } from 'lucide-react';
import { PrintMockup } from '../components/EmbroideryPlaceholder';
import { NeedleThreadIcon, StitchDivider } from '../components/StitchMotif';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
            Our Story
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#4A1F2B] leading-tight">
            Slow, thoughtful needlework stitched directly onto life’s favourite photographs.
          </h1>
          <p className="text-sm sm:text-base text-[#6E5259] leading-relaxed">
            White Viasta began at a sunlit wooden desk with a simple wish: to turn fleeting phone
            snapshots and treasured family album prints into tactile, floral keepsakes people can
            hold onto for decades.
          </p>
          <p className="text-sm sm:text-base text-[#6E5259] leading-relaxed">
            Every photograph is printed on archival white-bordered paper and hand-embroidered with
            raised French-knot roses, buds, and olive leaves—from subtle floral corners to full
            wedding garlands draped across a couple’s portrait.
          </p>
          <Link
            to="/product/couple-portrait-floral-corner"
            className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium hover:bg-[#35141E] transition-colors"
          >
            Start Your Custom Print
          </Link>
        </div>

        <div className="md:col-span-5 flex justify-center">
          <div className="rounded-[2rem] bg-[#F9F2E6] border border-[#4A1F2B]/12 p-6 sm:p-8 w-full flex justify-center">
            <PrintMockup
              sizeLabel="A4"
              orientation="Portrait"
              photoStyle="Black and white"
              placement="side-bottom"
              palette="rose"
              seed={42}
              caption="60 Years of Togetherness"
              frame="Light wood frame"
              motif="couple"
              size="lg"
            />
          </div>
        </div>
      </section>

      <StitchDivider />

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-white border border-[#4A1F2B]/10 p-6 space-y-2.5">
          <NeedleThreadIcon className="w-6 h-6 text-[#C59B5F]" />
          <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">3D Floral Stitching</h2>
          <p className="text-sm text-[#6E5259] leading-relaxed">
            Every rose, bud, and leaf is hand-stitched directly into the photograph using raised
            French-knot techniques.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#4A1F2B]/10 p-6 space-y-2.5">
          <Heart className="w-6 h-6 text-[#C59B5F]" />
          <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">Gift-Ready</h2>
          <p className="text-sm text-[#6E5259] leading-relaxed">
            Arrives wrapped in butter paper, maroon satin ribbon, and your personal note card.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#4A1F2B]/10 p-6 space-y-2.5">
          <Truck className="w-6 h-6 text-[#C59B5F]" />
          <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">Pan-India Delivery</h2>
          <p className="text-sm text-[#6E5259] leading-relaxed">
            Safely cushioned and shipped across every serviceable Indian PIN code in 7–10 days.
          </p>
        </div>
      </section>

      <div className="rounded-3xl bg-[#F5E6C8]/60 border border-[#C59B5F]/35 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#4A1F2B] shrink-0" />
          <p className="text-sm sm:text-base font-medium text-[#4A1F2B]">
            Have a custom wedding or anniversary print idea in mind?
          </p>
        </div>
        <Link
          to="/contact"
          className="min-h-[44px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium inline-flex items-center justify-center shrink-0"
        >
          Talk to Us
        </Link>
      </div>
    </div>
  );
}
