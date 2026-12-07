import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { SwipeDrawer } from './SwipeDrawer';
import { PrintMockup } from './EmbroideryPlaceholder';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    freeShippingThreshold,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleProceedToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <SwipeDrawer
      open={isCartOpen}
      onClose={closeCart}
      side="right"
      ariaLabel="Your shopping bag"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#4A1F2B]/12 bg-[#FDF9F3]">
        <div className="flex items-center gap-2.5">
          <ShoppingBag className="w-5 h-5 text-[#4A1F2B]" />
          <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">
            Your Bag ({cartCount})
          </h2>
        </div>
        <button
          type="button"
          onClick={closeCart}
          autoFocus
          aria-label="Close bag"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-[#4A1F2B] hover:bg-[#F5E6C8]/70 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <div className="p-5 overflow-y-auto space-y-4">
        {cart.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#F5E6C8]/70 flex items-center justify-center text-[#4A1F2B] mb-4">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <p className="font-display text-2xl font-semibold text-[#4A1F2B]">
              Your bag is empty
            </p>
            <p className="text-sm text-[#6E5259] mt-2 max-w-xs mx-auto">
              Upload a treasured photograph and customise your floral embroidered print.
            </p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium hover:bg-[#35141E] transition-colors"
            >
              Browse Designs
            </Link>
          </div>
        ) : (
          <>
            <div className="rounded-xl bg-[#F5E6C8]/55 border border-[#C59B5F]/35 px-3.5 py-2.5 text-xs text-[#4A1F2B]">
              {amountToFreeShipping === 0 ? (
                <span className="font-medium">
                  Yay! Your order qualifies for Free Pan-India Shipping.
                </span>
              ) : (
                <span>
                  Add <strong>{formatINR(amountToFreeShipping)}</strong> more for Free Pan-India
                  Shipping.
                </span>
              )}
            </div>

            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.cartItemId}
                  className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#4A1F2B]/10 shadow-xs"
                >
                  <div className="shrink-0 pt-0.5">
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
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={closeCart}
                        className="font-medium text-sm text-[#2D171D] hover:text-[#4A1F2B] leading-snug line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] -mt-1 -mr-1 rounded-full text-[#6E5259] hover:text-[#b42318] hover:bg-[#fef3f2] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#6E5259] mt-1 leading-relaxed">
                      {item.size} · {item.orientation} · {item.photoStyle} ·{' '}
                      {item.placementLabel} · {item.paletteLabel} · {item.frame}
                    </p>
                    {item.caption && (
                      <p className="text-xs italic text-[#4A1F2B] mt-0.5 truncate">
                        Caption: “{item.caption}”
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-full border border-[#4A1F2B]/20 bg-[#FDF9F3]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartItemId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-l-full text-[#4A1F2B] hover:bg-[#F5E6C8]/60"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartItemId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-r-full text-[#4A1F2B] hover:bg-[#F5E6C8]/60"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#4A1F2B] tabular-nums">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Footer summary */}
      {cart.length > 0 && (
        <div className="p-5 border-t border-[#4A1F2B]/12 bg-[#F9F2E6] space-y-3">
          <div className="space-y-1.5 text-sm">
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
            <div className="flex justify-between text-base font-semibold text-[#4A1F2B] pt-1.5 border-t border-[#4A1F2B]/12">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleProceedToCheckout}
            className="w-full min-h-[48px] rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-[#35141E] transition-colors shadow-sm cursor-pointer"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            to="/cart"
            onClick={closeCart}
            className="block text-center text-xs font-medium text-[#4A1F2B] underline underline-offset-4 py-1"
          >
            View full bag page
          </Link>
        </div>
      )}
    </SwipeDrawer>
  );
}
