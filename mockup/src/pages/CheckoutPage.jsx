import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatINR } from '../data/products';
import { PrintMockup } from '../components/EmbroideryPlaceholder';
import { attachFormValidationAria } from '../utils/formValidation';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const PAYMENT_TABS = [
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'cards', label: 'Cards', icon: CreditCard },
  { id: 'netbanking', label: 'Net banking', icon: Building2 },
];

export function CheckoutPage() {
  const { cart, subtotal, shipping, total, placeOrder, addToCart } = useStore();
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [step, setStep] = useState('address'); // 'address' | 'payment'
  const [paymentTab, setPaymentTab] = useState('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isPaying, setIsPaying] = useState(false);

  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    pincode: '',
    state: '',
  });

  useEffect(() => {
    if (step === 'address' && formRef.current) {
      return attachFormValidationAria(formRef.current);
    }
  }, [step, cart.length]);

  const handleFieldChange = (field) => (e) => {
    setCustomer((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!formRef.current.checkValidity()) {
      const firstInvalid = formRef.current.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSimulatedPay = () => {
    setIsPaying(true);
    const methodLabel =
      paymentTab === 'upi'
        ? `UPI (${selectedUpiApp})`
        : paymentTab === 'cards'
        ? 'Credit / Debit Card (Demo)'
        : `Net Banking (${selectedBank})`;

    window.setTimeout(() => {
      placeOrder({
        customer,
        paymentMethod: methodLabel,
      });
      setIsPaying(false);
      navigate('/order-confirmation');
    }, 1300);
  };

  const handleLoadSampleItem = () => {
    const sample = PRODUCTS[0];
    addToCart(
      {
        productId: sample.id,
        name: sample.name,
        size: 'A4',
        orientation: 'Portrait',
        photoStyle: 'Black and white',
        placement: 'side-bottom',
        placementLabel: 'Side and bottom',
        palette: 'rose',
        paletteLabel: 'Rose',
        seed: sample.defaultSeed,
        caption: 'Forever ♥',
        frame: 'Light wood frame',
        photoUrl: null,
        photoName: '',
        motif: sample.motif,
        unitPrice: 2299,
        quantity: 1,
      },
      { openDrawer: false }
    );
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 text-center">
        <div className="rounded-3xl bg-white border border-[#4A1F2B]/12 p-8 sm:p-12 space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B]">
            Your bag is empty
          </h1>
          <p className="text-sm sm:text-base text-[#6E5259] max-w-md mx-auto">
            Add an embroidered photo print to preview the full checkout and simulated Razorpay-style
            payment flow.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleLoadSampleItem}
              className="min-h-[46px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium cursor-pointer"
            >
              Add Sample Print to Test Checkout
            </button>
            <Link
              to="/shop"
              className="min-h-[46px] px-6 rounded-full border border-[#4A1F2B]/25 text-[#4A1F2B] text-sm font-medium inline-flex items-center justify-center"
            >
              Browse Designs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Step Indicator */}
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
          Secure Checkout
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1">
          {step === 'address' ? 'Delivery Details' : 'Payment'}
        </h1>

        <div className="flex items-center gap-3 mt-4 text-xs sm:text-sm">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-medium ${
              step === 'address'
                ? 'bg-[#4A1F2B] text-[#F5E6C8]'
                : 'bg-[#F5E6C8] text-[#4A1F2B]'
            }`}
          >
            {step === 'payment' && <CheckCircle2 className="w-3.5 h-3.5" />}
            1. Delivery Address
          </span>
          <span className="h-px w-6 bg-[#4A1F2B]/25" aria-hidden="true" />
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-medium ${
              step === 'payment'
                ? 'bg-[#4A1F2B] text-[#F5E6C8]'
                : 'bg-white border border-[#4A1F2B]/20 text-[#6E5259]'
            }`}
          >
            2. Payment
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Area */}
        <div className="lg:col-span-7">
          {step === 'address' ? (
            <form
              ref={formRef}
              onSubmit={handleAddressSubmit}
              noValidate
              className="rounded-3xl bg-white border border-[#4A1F2B]/12 p-5 sm:p-8 space-y-5 shadow-xs"
            >
              <div>
                <label htmlFor="checkout-name" className="block text-sm font-medium text-[#2D171D]">
                  Full Name
                </label>
                <span id="checkout-name-hint" className="block text-xs text-[#6E5259] mb-1.5">
                  Recipient name for courier delivery
                </span>
                <input
                  id="checkout-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  aria-describedby="checkout-name-hint"
                  data-error="checkout-name-error"
                  value={customer.fullName}
                  onChange={handleFieldChange('fullName')}
                  placeholder="e.g. Ananya Sharma"
                  className="wv-input"
                />
                <div id="checkout-name-error" className="wv-error-msg">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Please enter the recipient’s full name.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-sm font-medium text-[#2D171D]"
                  >
                    Phone Number
                  </label>
                  <span id="checkout-phone-hint" className="block text-xs text-[#6E5259] mb-1.5">
                    10-digit Indian mobile number
                  </span>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    pattern="[0-9+\s\-]{10,15}"
                    autoComplete="tel"
                    aria-describedby="checkout-phone-hint"
                    data-error="checkout-phone-error"
                    value={customer.phone}
                    onChange={handleFieldChange('phone')}
                    placeholder="98765 43210"
                    className="wv-input"
                  />
                  <div id="checkout-phone-error" className="wv-error-msg">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter a valid 10-digit mobile number for delivery updates.</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-sm font-medium text-[#2D171D]"
                  >
                    Email Address
                  </label>
                  <span id="checkout-email-hint" className="block text-xs text-[#6E5259] mb-1.5">
                    Format: you@example.com
                  </span>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-describedby="checkout-email-hint"
                    data-error="checkout-email-error"
                    value={customer.email}
                    onChange={handleFieldChange('email')}
                    placeholder="ananya@example.com"
                    className="wv-input"
                  />
                  <div id="checkout-email-error" className="wv-error-msg">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter an email address in the format you@example.com.</span>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-sm font-medium text-[#2D171D]"
                >
                  Street Address &amp; Landmark
                </label>
                <span id="checkout-address-hint" className="block text-xs text-[#6E5259] mb-1.5">
                  House/flat number, building, street, and nearby landmark
                </span>
                <textarea
                  id="checkout-address"
                  name="address"
                  rows={3}
                  required
                  autoComplete="street-address"
                  aria-describedby="checkout-address-hint"
                  data-error="checkout-address-error"
                  value={customer.address}
                  onChange={handleFieldChange('address')}
                  placeholder="Flat 402, Roseate Residency, Indiranagar 12th Main"
                  className="wv-input resize-y"
                />
                <div id="checkout-address-error" className="wv-error-msg">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Please enter your complete street address.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-pincode"
                    className="block text-sm font-medium text-[#2D171D]"
                  >
                    PIN Code
                  </label>
                  <span id="checkout-pincode-hint" className="block text-xs text-[#6E5259] mb-1.5">
                    6-digit postal PIN code (e.g. 560038)
                  </span>
                  <input
                    id="checkout-pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    required
                    pattern="\d{6}"
                    maxLength={6}
                    autoComplete="postal-code"
                    aria-describedby="checkout-pincode-hint"
                    data-error="checkout-pincode-error"
                    value={customer.pincode}
                    onChange={handleFieldChange('pincode')}
                    placeholder="560038"
                    className="wv-input"
                  />
                  <div id="checkout-pincode-error" className="wv-error-msg">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Enter a valid 6-digit Indian PIN code.</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-state"
                    className="block text-sm font-medium text-[#2D171D]"
                  >
                    State / UT
                  </label>
                  <span id="checkout-state-hint" className="block text-xs text-[#6E5259] mb-1.5">
                    Select your delivery state
                  </span>
                  <select
                    id="checkout-state"
                    name="state"
                    required
                    autoComplete="address-level1"
                    aria-describedby="checkout-state-hint"
                    data-error="checkout-state-error"
                    value={customer.state}
                    onChange={handleFieldChange('state')}
                    className="wv-input"
                  >
                    <option value="">Choose state…</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <div id="checkout-state-error" className="wv-error-msg">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Please select your state.</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[50px] rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm sm:text-base hover:bg-[#35141E] transition-colors cursor-pointer"
              >
                Proceed to Payment
              </button>
            </form>
          ) : (
            /* Simulated Razorpay-style Payment UI */
            <div className="rounded-3xl bg-white border border-[#4A1F2B]/15 overflow-hidden shadow-sm">
              {/* Simulated Gateway Header */}
              <div className="bg-[#4A1F2B] text-[#F5E6C8] p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#DFC496]">
                    Simulated Payment Preview
                  </p>
                  <h2 className="font-display text-2xl font-semibold">White Viasta Studio</h2>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#F5E6C8]/75 block">Payable</span>
                  <span className="text-xl font-semibold tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              {/* Delivery summary strip */}
              <div className="px-5 py-3 bg-[#F9F2E6] border-b border-[#4A1F2B]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E5259]">
                <span>
                  Delivering to <strong className="text-[#2D171D]">{customer.fullName}</strong>,{' '}
                  {customer.state} ({customer.pincode})
                </span>
                <button
                  type="button"
                  onClick={() => setStep('address')}
                  className="font-medium text-[#4A1F2B] underline underline-offset-2 min-h-[36px] px-2"
                >
                  Edit address
                </button>
              </div>

              <div className="p-5 sm:p-7 space-y-6">
                {/* Payment Tabs */}
                <div
                  role="tablist"
                  aria-label="Payment methods"
                  className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-[#F9F2E6] border border-[#4A1F2B]/10"
                >
                  {PAYMENT_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = paymentTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPaymentTab(tab.id)}
                        className={`min-h-[46px] px-3 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          active
                            ? 'bg-white text-[#4A1F2B] shadow-xs border border-[#4A1F2B]/15'
                            : 'text-[#6E5259] hover:text-[#4A1F2B]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panels */}
                {paymentTab === 'upi' && (
                  <div className="space-y-4">
                    <p className="text-xs font-medium text-[#6E5259]">
                      Choose a simulated UPI app or enter a sample UPI ID
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {['Google Pay', 'PhonePe', 'Paytm'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setSelectedUpiApp(app)}
                          aria-pressed={selectedUpiApp === app}
                          className={`min-h-[48px] px-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            selectedUpiApp === app
                              ? 'border-[#4A1F2B] bg-[#F5E6C8]/65 text-[#4A1F2B]'
                              : 'border-[#4A1F2B]/18 bg-white text-[#2D171D]'
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                    <div className="rounded-xl bg-[#FDF9F3] border border-[#4A1F2B]/15 p-3.5 text-xs text-[#6E5259]">
                      Demo UPI ID: <strong className="text-[#2D171D]">demo@okaxis</strong> — no
                      real payment or OTP is requested in this mockup.
                    </div>
                  </div>
                )}

                {paymentTab === 'cards' && (
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-gradient-to-br from-[#4A1F2B] to-[#6B3242] text-[#F5E6C8] p-4 space-y-4">
                      <div className="flex justify-between text-xs text-[#DFC496]">
                        <span>DEMO CARD</span>
                        <span>RuPay / Visa / Mastercard</span>
                      </div>
                      <p className="font-mono text-base sm:text-lg tracking-widest">
                        4242 •••• •••• 4242
                      </p>
                      <div className="flex justify-between text-xs">
                        <span>{customer.fullName || 'WHITE VIASTA GUEST'}</span>
                        <span>EXP 12/29</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#6E5259]">
                      Demo mode only — no real card numbers are collected or processed.
                    </p>
                  </div>
                )}

                {paymentTab === 'netbanking' && (
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#6E5259]">
                      Select a sample Indian bank
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map(
                        (bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setSelectedBank(bank)}
                            aria-pressed={selectedBank === bank}
                            className={`min-h-[46px] px-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                              selectedBank === bank
                                ? 'border-[#4A1F2B] bg-[#F5E6C8]/65 text-[#4A1F2B]'
                                : 'border-[#4A1F2B]/18 bg-white text-[#2D171D]'
                            }`}
                          >
                            {bank}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  disabled={isPaying}
                  onClick={handleSimulatedPay}
                  className="w-full min-h-[52px] rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-base inline-flex items-center justify-center gap-2 hover:bg-[#35141E] disabled:opacity-75 transition-colors shadow-sm cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {isPaying
                      ? 'Confirming your simulated payment…'
                      : `Pay ${formatINR(total)}`}
                  </span>
                </button>

                <p className="text-center text-xs text-[#6E5259] inline-flex items-center justify-center gap-1.5 w-full">
                  <ShieldCheck className="w-4 h-4 text-[#C59B5F]" />
                  <span>Mock checkout demo • Click Pay to preview the order confirmation page</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Order Summary */}
        <aside className="lg:col-span-5 rounded-3xl bg-[#F9F2E6] border border-[#4A1F2B]/12 p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#4A1F2B]">
            Your Custom Items
          </h2>

          <ul className="space-y-3">
            {cart.map((item) => (
              <li
                key={item.cartItemId}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#4A1F2B]/10"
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
                  <p className="text-sm font-medium text-[#2D171D] truncate">{item.name}</p>
                  <p className="text-xs text-[#6E5259]">
                    {item.size} · {item.orientation} · {item.photoStyle} · {item.placementLabel} ·{' '}
                    {item.paletteLabel} · {item.frame} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#4A1F2B] tabular-nums">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-1.5 text-sm pt-2 border-t border-[#4A1F2B]/12">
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
            <div className="flex justify-between text-base font-semibold text-[#4A1F2B] pt-2 border-t border-[#4A1F2B]/12">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
