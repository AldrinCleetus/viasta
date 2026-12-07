import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Instagram, Mail, MapPin, Clock } from 'lucide-react';
import { attachFormValidationAria } from '../utils/formValidation';

export function ContactPage() {
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted && formRef.current) {
      return attachFormValidationAria(formRef.current);
    }
  }, [submitted]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formRef.current.checkValidity()) {
      formRef.current.querySelector(':invalid')?.focus();
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
          Get in Touch
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#4A1F2B] mt-1">
          Say hello to White Viasta
        </h1>
        <p className="text-sm sm:text-base text-[#6E5259] mt-2">
          Questions about photo selection, rush anniversary orders, or custom hampers? Drop us a
          note below or message us on Instagram.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-[#F9F2E6] border border-[#4A1F2B]/12 p-6 space-y-5">
            <div className="flex items-start gap-3">
              <Instagram className="w-5 h-5 text-[#4A1F2B] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-medium text-sm text-[#2D171D]">Instagram DM</h2>
                <a
                  href="https://instagram.com/white_viasta"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-[#4A1F2B] underline underline-offset-4"
                >
                  @white_viasta
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#4A1F2B] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-medium text-sm text-[#2D171D]">Email</h2>
                <p className="text-sm text-[#6E5259]">hello@whiteviasta.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#4A1F2B] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-medium text-sm text-[#2D171D]">Studio &amp; Shipping</h2>
                <p className="text-sm text-[#6E5259]">Jaipur Studio • Pan-India Delivery</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#4A1F2B] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-medium text-sm text-[#2D171D]">Studio Hours</h2>
                <p className="text-sm text-[#6E5259]">Mon – Sat, 10:00 AM to 6:30 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-3xl bg-white border border-[#4A1F2B]/15 p-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F5E6C8] text-[#4A1F2B] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#4A1F2B]">
                Message received!
              </h2>
              <p className="text-sm text-[#6E5259] max-w-md mx-auto">
                Thank you for reaching out. This is a clickable demo—on your live storefront, this
                message goes straight to your inbox.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="min-h-[44px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm font-medium cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white border border-[#4A1F2B]/12 p-6 sm:p-8 space-y-5 shadow-xs"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#2D171D]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  data-error="contact-name-error"
                  placeholder="Meera Kulkarni"
                  className="wv-input mt-1.5"
                />
                <div id="contact-name-error" className="wv-error-msg">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Please enter your name.</span>
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#2D171D]">
                  Email Address
                </label>
                <span id="contact-email-hint" className="block text-xs text-[#6E5259] mb-1.5">
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-describedby="contact-email-hint"
                  data-error="contact-email-error"
                  placeholder="meera@example.com"
                  className="wv-input"
                />
                <div id="contact-email-error" className="wv-error-msg">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Enter an email address in the format you@example.com.</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#2D171D]"
                >
                  How can we help?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  data-error="contact-message-error"
                  placeholder="Tell us about your gift idea, occasion date, or question..."
                  className="wv-input mt-1.5 resize-y"
                />
                <div id="contact-message-error" className="wv-error-msg">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Please write a short message before sending.</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-full bg-[#4A1F2B] text-[#F5E6C8] text-sm sm:text-base font-medium hover:bg-[#35141E] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
