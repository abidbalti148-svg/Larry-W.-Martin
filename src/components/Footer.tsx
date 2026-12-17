import { FormEvent, useState } from 'react';

interface FooterProps {
  onOpenBlog: () => void;
  onOpenPolicy: (policyTitle: string) => void;
}

export function Footer({ onOpenBlog, onOpenPolicy }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#111111] text-white pt-16 pb-7">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
        {/* Top 3-Column Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-0 border-b border-white/10 pb-12">
          {/* Quick Links */}
          <div className="md:col-span-3 md:pr-6">
            <h3 className="text-[14px] font-medium text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-[14px] text-neutral-300">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#author" className="hover:text-white transition-colors">
                  About the Author
                </a>
              </li>
              <li>
                <a href="#books" className="hover:text-white transition-colors">
                  Books
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBlog}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Blog
                </button>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Center Brand Column with Vertical Dividers */}
          <div className="md:col-span-6 md:border-x md:border-white/10 md:px-10 flex flex-col items-center text-center justify-center">
            <h2 className="font-serif text-[28px] sm:text-[32px] uppercase tracking-wide text-white font-normal mb-3">
              LARRY W. MARTIN
            </h2>
            <p className="text-[14px] text-neutral-300 leading-[1.65] max-w-[330px] mb-5">
              Larry W. Martin is a novelist who writes character-driven stories
              rooted in atmosphere, memory, and human consequence.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-[#9A7221]/45 text-[#B8892E] hover:bg-[#9A7221] hover:text-white transition-colors flex items-center justify-center text-[12px] font-serif font-semibold"
              >
                f
              </a>
              <a
                href="#contact"
                aria-label="X"
                className="w-8 h-8 rounded-full border border-[#9A7221]/45 text-[#B8892E] hover:bg-[#9A7221] hover:text-white transition-colors flex items-center justify-center text-[11px] font-semibold"
              >
                𝕏
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#9A7221]/45 text-[#B8892E] hover:bg-[#9A7221] hover:text-white transition-colors flex items-center justify-center text-[11px] font-bold"
              >
                in
              </a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 md:pl-8">
            <h3 className="text-[14px] font-medium text-white mb-2">
              Stay Inside the Story
            </h3>
            <p className="text-[13.5px] text-neutral-300 leading-[1.55] mb-5">
              Get updates on new books, events, and readings.
            </p>

            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full border-b border-white/35 pb-2 text-[14px] text-white placeholder:text-neutral-300 bg-transparent focus:border-[#B8892E] outline-none transition-colors"
              />
              {subscribed && (
                <p className="text-[13px] text-[#C5983A] mt-2">
                  You&apos;re subscribed to literary updates.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright, Payment Badges & Legal Links */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-neutral-300">
          <p>
            © Copyright 2026 -{' '}
            <span className="text-[#B8892E]">Booknality</span>. All Rights
            Reserved.
          </p>

          {/* Payment Method Badges */}
          <div className="flex items-center gap-1.5" aria-label="Accepted payment methods">
            <span className="px-1.5 py-0.5 rounded-[2px] bg-[#006FCF] text-white font-bold text-[9px] tracking-tight">
              AMEX
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] bg-white text-[#111111] font-semibold text-[9px]">
               Pay
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] bg-white text-[#3C4043] font-semibold text-[9px]">
              G Pay
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] bg-white flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B] inline-block -mr-1" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B]/90 inline-block" />
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] bg-[#5A31F4] text-white font-bold text-[9px]">
              Shop
            </span>
            <span className="px-1.5 py-0.5 rounded-[2px] bg-white text-[#1A1F71] font-extrabold italic text-[9px]">
              VISA
            </span>
          </div>

          {/* Policies */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenPolicy('Return Policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Return policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('Privacy Policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('Payment Policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Payment policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
