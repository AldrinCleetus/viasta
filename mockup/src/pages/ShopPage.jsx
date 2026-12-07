import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const activeSort = searchParams.get('sort') || 'popular';

  const setCategory = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const setSort = (sortValue) => {
    const next = new URLSearchParams(searchParams);
    if (sortValue === 'popular') {
      next.delete('sort');
    } else {
      next.set('sort', sortValue);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === 'All'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (activeSort === 'price-asc') {
      list.sort((a, b) => a.basePrice - b.basePrice);
    } else if (activeSort === 'price-desc') {
      list.sort((a, b) => b.basePrice - a.basePrice);
    } else {
      list.sort((a, b) => a.popularRank - b.popularRank);
    }
    return list;
  }, [activeCategory, activeSort]);

  const filterChips = ['All', ...CATEGORIES];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Title */}
      <div className="max-w-2xl mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
          Handcrafted Collection
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#4A1F2B] mt-1">
          Shop Embroidery Keepsakes
        </h1>
        <p className="text-sm sm:text-base text-[#6E5259] mt-2">
          Select any floral print design to upload your photograph and preview how your stitched
          keepsake will look.
        </p>
      </div>

      {/* Filter chips + Sort controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#4A1F2B]/12">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
        >
          {filterChips.map((chip) => {
            const isSelected = activeCategory === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setCategory(chip)}
                aria-pressed={isSelected}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#4A1F2B] text-[#F5E6C8] shadow-xs'
                    : 'bg-white text-[#4A1F2B] border border-[#4A1F2B]/20 hover:bg-[#F5E6C8]/60'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
          <span className="text-xs text-[#6E5259]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'design' : 'designs'}
          </span>

          <label className="inline-flex items-center gap-2 text-sm text-[#4A1F2B]">
            <SlidersHorizontal className="w-4 h-4 text-[#6E5259]" aria-hidden="true" />
            <span className="sr-only">Sort products</span>
            <select
              value={activeSort}
              onChange={(e) => setSort(e.target.value)}
              className="min-h-[44px] pl-3 pr-8 rounded-full bg-white border border-[#4A1F2B]/20 text-sm font-medium text-[#2D171D] focus:border-[#4A1F2B]"
            >
              <option value="popular">Sort: Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white border border-[#4A1F2B]/10">
          <p className="font-display text-2xl text-[#4A1F2B]">No designs found in this category</p>
          <button
            type="button"
            onClick={() => setCategory('All')}
            className="mt-4 min-h-[44px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium"
          >
            Show all designs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
