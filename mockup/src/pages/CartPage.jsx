import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { PrintMockup } from '../components/EmbroideryPlaceholder';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export function CartPage() {
  const {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    freeShippingThreshold,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  const amountRemaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
          Shopping Bag
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#4A1F2B] mt-1">
          Your Bag ({cartCount})
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#4A1F2B]/12 p-10 text-center max-w-xl mx-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F5E6C8]/75 text-[#4A1F2B] flex items-center justify-center mb-4">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">
            Your bag is currently empty
          </h2>
          <p className="text-sm text-[#6E5259] mt-2">
            Start by uploading a favourite photo to preview with hand-stitched flowers.
          </p>
          <Link
            to="/product/couple-portrait-floral-corner"
            className="mt-6 inline-flex items-center justify-center min-h-[46px] px-7 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium hover:bg-[#35141E] transition-colors"
          >
            Create Your Print
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {cart.map((item) => (
              <div
                key={item.cartItemId}
                className="flex gap-4 p-4 sm:p-5 rounded-3xl bg-white border border-[#4A1F2B]/10 shadow-xs"
              >
                <div className="shrink-0">
                  <PrintMockup
                    photoUrl={item.photoUrl}
                    sizeLabel={item.size}
                    orientation={item.orientation}
                    photoStyle={item.photoStyle}
                    placement={item.placement}
                    palette={item.palette}
                    seed={item.seed}
                    frame={item.frame}
                    motif={item.motif}
                    size="sm"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-display text-xl font-semibold text-[#2D171D] hover:text-[#4A1F2B]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs sm:text-sm text-[#6E5259] mt-0.5">
                        {item.size} · {item.orientation} · {item.photoStyle} ·{' '}
                        {item.placementLabel} · {item.paletteLabel} · {item.frame}
                      </p>
                      {item.caption && (
                        <p className="text-xs italic text-[#4A1F2B] mt-1">
                          Caption: “{item.caption}”
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#6E5259] hover:text-[#b42318] hover:bg-[#fef3f2]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#4A1F2B]/8">
                    <div className="inline-flex items-center rounded-full border border-[#4A1F2B]/20 bg-[#FDF9F3]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-10 h-10 inline-flex items-center justify-center text-[#4A1F2B]"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-10 h-10 inline-flex items-center justify-center text-[#4A1F2B]"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="text-base font-semibold text-[#4A1F2B] tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-[#F9F2E6] border border-[#4A1F2B]/12 p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">
              Order Summary
            </h2>

            <div className="rounded-xl bg-white/80 border border-[#C59B5F]/35 px-3.5 py-2.5 text-xs text-[#4A1F2B]">
              {amountRemaining === 0
                ? 'Your order qualifies for Free Pan-India Shipping.'
                : `Add ${formatINR(amountRemaining)} more for Free Pan-India Shipping.`}
            </div>

            <div className="space-y-2 text-sm pt-2">
              <div className="flex justify-between text-[#6E5259]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6E5259]">
                <span>Pan-India Shipping</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-[#4A1F2B] pt-3 border-t border-[#4A1F2B]/12">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full min-h-[48px] rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-[#35141E] transition-colors cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
