import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, X, Instagram } from 'lucide-react';
import { BrandLogo, StitchDivider } from './StitchMotif';
import { SwipeDrawer } from './SwipeDrawer';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'How it works', to: '/#how-it-works', isHash: true },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { cartCount, openCart, isNavOpen, openNav, closeNav, isCartOpen } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const handleHowItWorks = (e) => {
    e.preventDefault();
    closeNav();
    if (location.pathname === '/') {
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#how-it-works');
      setTimeout(() => {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <>
      {/* Top announcement ribbon */}
      <div className="bg-[#4A1F2B] text-[#F5E6C8] text-xs sm:text-[13px] py-2 px-4 text-center tracking-wide">
        <span className="inline-flex items-center gap-2 flex-wrap justify-center">
          <span>Handcrafted Photo Embroidery</span>
          <span aria-hidden="true" className="text-[#C59B5F]">•</span>
          <span>Made with Love</span>
          <span aria-hidden="true" className="text-[#C59B5F]">•</span>
          <span>Free Pan-India Shipping above ₹1,499</span>
        </span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FDF9F3]/95 backdrop-blur-md border-b border-[#4A1F2B]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-3">
          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={openNav}
            aria-label="Open navigation menu"
            aria-expanded={isNavOpen}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-full text-[#4A1F2B] hover:bg-[#F5E6C8]/60 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Wordmark / Logo */}
          <Link
            to="/"
            className="inline-flex items-center min-h-[44px] focus-visible:rounded-lg"
            aria-label="White Viasta Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((item) =>
              item.isHash ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={handleHowItWorks}
                  className="px-4 py-2 min-h-[44px] inline-flex items-center rounded-full text-sm font-medium text-[#2D171D] hover:text-[#4A1F2B] hover:bg-[#F5E6C8]/50 transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-2 min-h-[44px] inline-flex items-center rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#4A1F2B] text-[#F5E6C8]'
                        : 'text-[#2D171D] hover:text-[#4A1F2B] hover:bg-[#F5E6C8]/50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Cart button */}
          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            aria-expanded={isCartOpen}
            className="relative inline-flex items-center gap-2 min-w-[44px] min-h-[44px] px-3 sm:px-4 rounded-full bg-[#F5E6C8]/70 hover:bg-[#F5E6C8] text-[#4A1F2B] font-medium text-sm transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Bag</span>
            <span
              className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-semibold ${
                cartCount > 0
                  ? 'bg-[#4A1F2B] text-[#F5E6C8]'
                  : 'bg-[#4A1F2B]/15 text-[#4A1F2B]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <SwipeDrawer
        open={isNavOpen}
        onClose={closeNav}
        side="left"
        ariaLabel="Navigation menu"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#4A1F2B]/12">
          <BrandLogo />
          <button
            type="button"
            onClick={closeNav}
            autoFocus
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-[#4A1F2B] hover:bg-[#F5E6C8]/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="p-5 space-y-1.5">
          {NAV_LINKS.map((item) =>
            item.isHash ? (
              <a
                key={item.label}
                href={item.to}
                onClick={handleHowItWorks}
                className="flex items-center min-h-[48px] px-4 rounded-xl text-base font-medium text-[#2D171D] hover:bg-[#F5E6C8]/60 transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={closeNav}
                className={({ isActive }) =>
                  `flex items-center min-h-[48px] px-4 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#4A1F2B] text-[#F5E6C8]'
                      : 'text-[#2D171D] hover:bg-[#F5E6C8]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}

          <StitchDivider className="my-4" />

          <Link
            to="/product/couple-portrait-floral-corner"
            onClick={closeNav}
            className="flex items-center justify-center min-h-[48px] px-4 rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm shadow-sm"
          >
            Create Your Photo Print
          </Link>
        </nav>

        <div className="p-5 border-t border-[#4A1F2B]/12 bg-[#F9F2E6]">
          <a
            href="https://instagram.com/white_viasta"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#4A1F2B] font-medium min-h-[44px]"
          >
            <Instagram className="w-4 h-4" />
            <span>@white_viasta</span>
          </a>
          <p className="text-xs text-[#6E5259] mt-1">
            Handcrafted in India • Pan-India shipping
          </p>
        </div>
      </SwipeDrawer>
    </>
  );
}
