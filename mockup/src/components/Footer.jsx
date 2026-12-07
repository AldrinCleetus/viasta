import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { BrandLogo, StitchDivider } from './StitchMotif';

export function Footer() {
  return (
    <footer className="bg-[#4A1F2B] text-[#F5E6C8] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm text-[#F5E6C8]/80 leading-relaxed">
              Handcrafted photo embroidery prints &amp; heirloom keepsakes stitched with care in
              India. Every memory, threaded by hand.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5E6C8]/10 border border-[#F5E6C8]/20 text-xs text-[#DFC496]">
              <Truck className="w-3.5 h-3.5" />
              <span>Pan-India Insured Shipping</span>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5E6C8] tracking-wide mb-3">
              Shop Keepsakes
            </h3>
            <ul className="space-y-2 text-sm text-[#F5E6C8]/80">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category)}`}
                    className="hover:text-white inline-block py-1"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Info */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5E6C8] tracking-wide mb-3">
              Care &amp; Policies
            </h3>
            <ul className="space-y-2 text-sm text-[#F5E6C8]/80">
              <li>
                <Link to="/about" className="hover:text-white inline-block py-1">
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/product/couple-portrait-floral-corner#faq"
                  className="hover:text-white inline-block py-1"
                >
                  Photo Quality Guide
                </Link>
              </li>
              <li>
                <Link to="/order-confirmation" className="hover:text-white inline-block py-1">
                  Sample Order Tracker
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white inline-block py-1">
                  Shipping &amp; Return Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5E6C8] tracking-wide mb-3">
              Connect With Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5E6C8]/80">
              <li>
                <a
                  href="https://instagram.com/white_viasta"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white py-1"
                >
                  <Instagram className="w-4 h-4 text-[#DFC496]" />
                  <span>@white_viasta</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 py-1">
                <Mail className="w-4 h-4 text-[#DFC496]" />
                <span>hello@whiteviasta.in</span>
              </li>
              <li className="inline-flex items-center gap-2 py-1">
                <MapPin className="w-4 h-4 text-[#DFC496]" />
                <span>Jaipur Studio • Ships Pan India</span>
              </li>
              <li className="inline-flex items-center gap-2 py-1 text-xs text-[#DFC496]">
                <ShieldCheck className="w-4 h-4" />
                <span>7–10 days handcrafted dispatch</span>
              </li>
            </ul>
          </div>
        </div>

        <StitchDivider className="my-8 opacity-30" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5E6C8]/70">
          <p>© {new Date().getFullYear()} White Viasta. Handcrafted in India with love.</p>
          <p>Interactive Storefront Mockup • Clickable Demo</p>
        </div>
      </div>
    </footer>
  );
}
