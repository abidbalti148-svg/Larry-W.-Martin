import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenBlog: () => void;
}

export function Navbar({
  cartCount,
  onOpenSearch,
  onOpenCart,
  onOpenAuth,
  onOpenBlog,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string, isBlog?: boolean) => {
    setMobileMenuOpen(false);
    if (isBlog) {
      onOpenBlog();
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#111111]/95 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="font-serif text-lg sm:text-xl tracking-wide text-white font-medium whitespace-nowrap shrink-0 uppercase"
        >
          LARRY W. MARTIN
        </a>

        {/* Zone 2: Primary Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-normal text-neutral-200">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="text-white hover:text-[#B8892E] transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#author"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#author');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Author
          </a>
          <a
            href="#books"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#books');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Books Collections
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('#blog', true)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Blog
          </button>
          <a
            href="#reviews"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#reviews');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Reviews
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Icons & Primary CTA */}
        <div className="flex items-center gap-3 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search books"
            className="p-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <Search className="w-[17px] h-[17px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping bag"
            className="relative p-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#9A7221] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex items-center justify-center bg-[#9A7221] hover:bg-[#856119] text-white font-medium text-[14px] px-4 py-2 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign In / Sign Up
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-1.5 text-neutral-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#141414] border-t border-white/10 px-6 py-4 space-y-3 text-[16px] text-neutral-200">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="block py-1.5 hover:text-white"
          >
            Home
          </a>
          <a
            href="#author"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#author');
            }}
            className="block py-1.5 hover:text-white"
          >
            Author
          </a>
          <a
            href="#books"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#books');
            }}
            className="block py-1.5 hover:text-white"
          >
            Books Collections
          </a>
          <button
            type="button"
            onClick={() => handleNavClick('#blog', true)}
            className="block py-1.5 hover:text-white text-left w-full"
          >
            Blog
          </button>
          <a
            href="#reviews"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#reviews');
            }}
            className="block py-1.5 hover:text-white"
          >
            Reviews
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="block py-1.5 hover:text-white"
          >
            Contact Us
          </a>
          <div className="pt-2 border-t border-white/10 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full bg-[#9A7221] hover:bg-[#856119] text-white font-medium text-[14px] px-4 py-2.5 rounded-[4px] transition-colors"
            >
              Sign In / Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
