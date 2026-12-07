import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Heart, Package, Sparkles, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/products';
import { PrintMockup } from '../components/EmbroideryPlaceholder';
import { NeedleThreadIcon } from '../components/StitchMotif';

const TRACKING_STEPS = [
  { label: 'Order received', desc: 'Your photo and floral choices are logged with our studio.' },
  {
    label: 'Stitching in progress',
    desc: 'Our embroidery artist is hand-stitching 3D flowers directly onto your print.',
  },
  { label: 'Ready', desc: 'Quality checked, framed if selected, and wrapped in our gift box.' },
  { label: 'Shipped', desc: 'Dispatched via insured Pan-India courier with live tracking.' },
  { label: 'Delivered', desc: 'Safely arrived at your doorstep.' },
];

const FALLBACK_ORDER = {
  orderId: 'WV-2026-4829',
  placedAt: 'Today',
  customer: {
    fullName: 'Ananya Sharma',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
  },
  paymentMethod: 'UPI (Google Pay)',
  items: [
    {
      cartItemId: 'sample-1',
      productId: 'couple-portrait-floral-corner',
      name: 'Forever Love Print',
      size: 'A4',
      orientation: 'Portrait',
      photoStyle: 'Black and white',
      placement: 'side-bottom',
      placementLabel: 'Side and bottom',
      palette: 'rose',
      paletteLabel: 'Rose',
      seed: 24,
      caption: 'Forever ♥',
      frame: 'Light wood frame',
      motif: 'couple',
      unitPrice: 2299,
      quantity: 1,
    },
  ],
  subtotal: 2299,
  shipping: 0,
  total: 2299,
  activeStep: 1,
};

export function OrderConfirmationPage() {
  const { lastOrder } = useStore();
  const order = lastOrder || FALLBACK_ORDER;
  const activeStepIndex = 1; // Hardcoded second step ("Stitching in progress") as active

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Thank-you Card */}
      <section className="rounded-[2rem] bg-white border border-[#4A1F2B]/12 p-6 sm:p-10 text-center shadow-xs">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#F5E6C8] text-[#4A1F2B] flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
          Order Confirmed
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#4A1F2B] mt-1">
          Thank you for your order, {order.customer?.fullName?.split(' ')[0] || 'friend'}!
        </h1>
        <p className="text-sm sm:text-base text-[#6E5259] max-w-xl mx-auto mt-3 leading-relaxed">
          We’re honoured to turn your photograph into a floral keepsake print. A handmade piece
          takes patience and care—we’ll keep you updated as every flower is stitched.
        </p>

        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-[#F9F2E6] border border-[#4A1F2B]/12 text-sm">
          <span className="text-[#6E5259]">Order ID:</span>
          <strong className="font-mono text-[#4A1F2B] tracking-wide">{order.orderId}</strong>
          <span className="text-[#C59B5F]" aria-hidden="true">•</span>
          <span className="text-[#6E5259]">Paid via {order.paymentMethod}</span>
        </div>
      </section>

      {/* Status Timeline (Second step active) */}
      <section className="rounded-[2rem] bg-[#F9F2E6] border border-[#4A1F2B]/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A1F2B]">
              Handcraft &amp; Delivery Status
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5259]">
              Estimated delivery in 7 to 10 days across India
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-xs font-medium">
            <NeedleThreadIcon className="w-3.5 h-3.5 text-[#DFC496]" />
            Stitching in progress
          </span>
        </div>

        <ol className="space-y-4">
          {TRACKING_STEPS.map((step, index) => {
            const isCompleted = index < activeStepIndex;
            const isActive = index === activeStepIndex;

            return (
              <li
                key={step.label}
                aria-current={isActive ? 'step' : undefined}
                className={`relative flex items-start gap-4 p-4 rounded-2xl border transition-colors ${
                  isActive
                    ? 'bg-white border-[#4A1F2B] shadow-xs'
                    : isCompleted
                    ? 'bg-white/75 border-[#4A1F2B]/15'
                    : 'bg-white/40 border-[#4A1F2B]/10 opacity-75'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold ${
                    isCompleted
                      ? 'bg-[#1f7a4c] text-white'
                      : isActive
                      ? 'bg-[#4A1F2B] text-[#F5E6C8] ring-4 ring-[#F5E6C8]'
                      : 'bg-[#F5E6C8]/70 text-[#6E5259]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : isActive ? (
                    <Sparkles className="w-4 h-4 text-[#DFC496]" />
                  ) : index === 3 ? (
                    <Truck className="w-4 h-4" />
                  ) : index === 4 ? (
                    <Package className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-[#2D171D]">
                      {step.label}
                    </h3>
                    {isActive && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F2DCE0] text-[#4A1F2B]">
                        Current stage
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#6E5259] mt-0.5">{step.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Order Summary */}
      <section className="rounded-[2rem] bg-white border border-[#4A1F2B]/12 p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">Order Summary</h2>

        <ul className="space-y-3">
          {order.items.map((item) => (
            <li
              key={item.cartItemId}
              className="flex items-center gap-4 p-3 rounded-2xl bg-[#FDF9F3] border border-[#4A1F2B]/10"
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
                <p className="font-medium text-sm text-[#2D171D]">{item.name}</p>
                <p className="text-xs text-[#6E5259]">
                  {item.size} · {item.orientation} · {item.photoStyle} · {item.placementLabel} ·{' '}
                  {item.paletteLabel} · {item.frame} · Qty {item.quantity}
                </p>
                {item.caption && (
                  <p className="text-xs italic text-[#4A1F2B] mt-0.5">
                    Caption: “{item.caption}”
                  </p>
                )}
              </div>
              <span className="text-sm font-semibold text-[#4A1F2B] tabular-nums">
                {formatINR(item.unitPrice * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#4A1F2B]/12">
          <div className="text-xs sm:text-sm text-[#6E5259] inline-flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#C59B5F]" />
            <span>Made with Love by White Viasta</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-[#6E5259] mr-2">Total Paid:</span>
            <span className="text-xl font-semibold text-[#4A1F2B] tabular-nums">
              {formatINR(order.total)}
            </span>
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link
          to="/shop"
          className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm hover:bg-[#35141E] transition-colors"
        >
          Continue Browsing Designs
        </Link>
      </div>
    </div>
  );
}
