import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AuthorSection } from './components/AuthorSection';
import { FeaturedVolumeSection } from './components/FeaturedVolumeSection';
import { BookCollectionSection } from './components/BookCollectionSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  AuthModal,
  BookDetailModal,
  CartDrawer,
  CartEntry,
  InfoModal,
  SearchModal,
} from './components/ModalsAndDrawer';
import { BookItem, PUBLISHED_BOOKS } from './data/siteData';

const POLICY_COPY: Record<string, string> = {
  'Return Policy':
    'Hardcover and paperback editions purchased directly from Larry Martin’s Literary House may be returned in unread condition within 30 days of delivery for a full refund or replacement copy.',
  'Privacy Policy':
    'We respect your privacy. Email addresses submitted through contact forms or newsletter sign-ups are used solely to respond to inquiries and share upcoming book announcements.',
  'Payment Policy':
    'All major credit cards, Apple Pay, Google Pay, and Shop Pay are securely processed at checkout. Orders ship within 3–5 business days with tracking confirmation.',
  'Terms & Conditions':
    'By submitting correspondence through this literary house, you consent to receive a direct reply regarding manuscript inquiries, readings, or book orders.',
  'Author Biography':
    'Larry W. Martin is a novelist currently developing a body of six distinct book projects—crafting character-driven narratives rooted in atmosphere, memory, and human consequence.\n\nLed by his upcoming release Dead Man Driving and his collection Vicissitudes: The Unexpected Life, his work explores the humor, tension, and unexpected turns that shape ordinary lives.',
  'Literary Notes & Blog':
    'Welcome to the manuscript archive and literary dispatches of Larry W. Martin.\n\n• Upcoming Release: Dead Man Driving — editorial preparations and cover reveal notes.\n• Featured Volume: Vicissitudes: The Unexpected Life — reflections on the stories and chance encounters behind the collection.',
};

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [infoTitle, setInfoTitle] = useState<string | null>(null);

  const featuredBook = PUBLISHED_BOOKS[0];

  const handleAddToCart = (book: BookItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.book.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { book, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.book.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.book.id !== id));
  };

  const handleSelectBookId = (bookId: string) => {
    const found = PUBLISHED_BOOKS.find((b) => b.id === bookId);
    if (found) {
      setSelectedBook(found);
    }
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0D0D] text-neutral-100">
      <Navbar
        cartCount={totalCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenBlog={() => setInfoTitle('Literary Notes & Blog')}
      />

      <main className="flex-1">
        <HeroSection
          onSelectBookId={handleSelectBookId}
          onExploreBook={() => scrollToSection('#featured')}
          onAboutAuthor={() => scrollToSection('#author')}
        />

        <AuthorSection onReadMore={() => setInfoTitle('Author Biography')} />

        <FeaturedVolumeSection
          book={featuredBook}
          onBuyNow={handleAddToCart}
        />

        <BookCollectionSection
          onBuyNow={handleAddToCart}
          onInspectBook={(book) => setSelectedBook(book)}
        />

        <ReviewsSection />

        <ContactSection
          onOpenTerms={() => setInfoTitle('Terms & Conditions')}
          onOpenPrivacy={() => setInfoTitle('Privacy Policy')}
        />
      </main>

      <Footer
        onOpenBlog={() => setInfoTitle('Literary Notes & Blog')}
        onOpenPolicy={(policy) => setInfoTitle(policy)}
      />

      {/* Interactive Modals & Drawers */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectBook={(book) => setSelectedBook(book)}
      />

      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onBuyNow={handleAddToCart}
      />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />

      <InfoModal
        title={infoTitle}
        content={infoTitle ? POLICY_COPY[infoTitle] || '' : ''}
        onClose={() => setInfoTitle(null)}
      />
    </div>
  );
}
