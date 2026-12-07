import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { PrintMockup } from './EmbroideryPlaceholder';
import { formatINR } from '../data/products';

export function ProductCard({ product }) {
  return (
    <article className="group flex flex-col rounded-3xl bg-white border border-[#4A1F2B]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-[4/4.3] overflow-hidden bg-[#F9F2E6] flex items-center justify-center p-5"
        aria-label={`View ${product.name}`}
      >
        <PrintMockup
          sizeLabel={product.availableSizes?.[0] || 'A4'}
          orientation={product.defaultOrientation || 'Portrait'}
          photoStyle={product.defaultPhotoStyle || 'Black and white'}
          placement={product.defaultPlacement}
          palette={product.defaultPalette}
          seed={product.defaultSeed}
          caption={product.defaultCaption}
          frame={product.defaultFrame || 'No frame'}
          motif={product.motif}
          size="md"
          className="group-hover:scale-[1.03] transition-transform duration-500"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium bg-[#4A1F2B] text-[#F5E6C8] shadow-xs">
            <Sparkles className="w-3 h-3 text-[#DFC496]" />
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E5259] font-medium">
            {product.category}
          </p>
          <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#2D171D] leading-snug mt-0.5">
            <Link to={`/product/${product.id}`} className="hover:text-[#4A1F2B] transition-colors">
              {product.name}
            </Link>
          </h3>
          <p className="text-xs sm:text-sm text-[#6E5259] mt-1 line-clamp-2">
            {product.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#4A1F2B]/8">
          <div>
            <span className="text-[11px] text-[#6E5259] block">From</span>
            <span className="text-base font-semibold text-[#4A1F2B] tabular-nums">
              {formatINR(product.basePrice)}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[#F5E6C8]/80 hover:bg-[#4A1F2B] text-[#4A1F2B] hover:text-[#F5E6C8] text-xs sm:text-sm font-medium transition-colors"
          >
            Customise
          </Link>
        </div>
      </div>
    </article>
  );
}
