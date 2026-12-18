import { MouseEvent, useState } from 'react';
import { BookItem, PUBLISHED_BOOKS } from '../data/siteData';

interface BookCollectionSectionProps {
  onBuyNow: (book: BookItem) => void;
  onInspectBook: (book: BookItem) => void;
}

interface SectionParallax {
  x: number;
  y: number;
  active: boolean;
}

interface BookCardProps {
  book: BookItem;
  sectionMotion: SectionParallax;
  onBuyNow: (book: BookItem) => void;
  onInspectBook: (book: BookItem) => void;
}

function BookCard({
  book,
  sectionMotion,
  onBuyNow,
  onInspectBook,
}: BookCardProps) {
  const [cardTilt, setCardTilt] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    hovered: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCardTilt({
      rx: Number(((0.5 - py) * 16).toFixed(2)),
      ry: Number(((px - 0.5) * 18).toFixed(2)),
      gx: Number((px * 100).toFixed(1)),
      gy: Number((py * 100).toFixed(1)),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  const effectiveRx = cardTilt.hovered
    ? cardTilt.rx
    : sectionMotion.active
      ? Number((-sectionMotion.y * 7).toFixed(2))
      : 0;
  const effectiveRy = cardTilt.hovered
    ? cardTilt.ry
    : sectionMotion.active
      ? Number((sectionMotion.x * 8).toFixed(2))
      : 0;

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1100px',
        transformStyle: 'preserve-3d',
        transform: cardTilt.hovered
          ? `rotateX(${(effectiveRx * 0.45).toFixed(2)}deg) rotateY(${(effectiveRy * 0.45).toFixed(2)}deg) translateY(-6px) translateZ(18px)`
          : sectionMotion.active
            ? `rotateX(${(effectiveRx * 0.35).toFixed(2)}deg) rotateY(${(effectiveRy * 0.35).toFixed(2)}deg)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px) translateZ(0px)',
        transition:
          cardTilt.hovered || sectionMotion.active
            ? 'transform 140ms ease-out, box-shadow 240ms ease-out, border-color 240ms ease-out'
            : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease-out, border-color 300ms ease-out',
      }}
      className="group relative bg-[#1B1917] border border-white/10 hover:border-[#9A7221]/55 rounded-xl p-6 flex flex-col shadow-[0_14px_32px_rgba(0,0,0,0.45)] hover:shadow-[0_28px_52px_rgba(0,0,0,0.72)] overflow-hidden"
    >
      {/* Dynamic 3D Specular Light Sheen on Card Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cardTilt.hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${cardTilt.gx}% ${cardTilt.gy}%, rgba(184,137,46,0.14), transparent 65%)`,
        }}
      />

      {/* 3D Mouse-Tilt Book Stage & Hover Action Buttons */}
      <div
        className="relative h-[272px] flex items-center justify-center mb-5"
        style={{ perspective: '1000px' }}
      >
        <button
          type="button"
          onClick={() => onInspectBook(book)}
          aria-label={`View details for ${book.title}`}
          style={{
            transformStyle: 'preserve-3d',
            transform: cardTilt.hovered
              ? `rotateX(${effectiveRx}deg) rotateY(${effectiveRy}deg) translateY(-10px) translateZ(26px) scale(1.07)`
              : sectionMotion.active
                ? `rotateX(${effectiveRx}deg) rotateY(${effectiveRy}deg) translate3d(${(sectionMotion.x * 10).toFixed(1)}px, ${(sectionMotion.y * 8).toFixed(1)}px, 10px)`
                : 'rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px) scale(1)',
            transition:
              cardTilt.hovered || sectionMotion.active
                ? 'transform 130ms ease-out'
                : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="focus:outline-none cursor-pointer h-full flex items-center justify-center will-change-transform"
        >
          <img
            src={book.image}
            alt={`${book.title} book cover`}
            referrerPolicy="no-referrer"
            className={`max-h-[252px] w-auto object-contain transition-all duration-300 ${
              cardTilt.hovered
                ? 'drop-shadow-[0_28px_36px_rgba(0,0,0,0.75)]'
                : 'drop-shadow-[0_14px_22px_rgba(0,0,0,0.52)]'
            }`}
          />
        </button>

        {/* Action Overlay Buttons (appear cleanly on card hover) */}
        <div className="z-30 absolute bottom-1 left-0 right-0 flex items-center justify-center gap-2.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
          {book.comingSoon ? (
            <button
              type="button"
              onClick={() => onInspectBook(book)}
              className="bg-[#9A7221] hover:bg-[#856119] text-white text-[13px] font-medium px-5 py-2 rounded-[4px] shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Coming Soon
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onBuyNow(book)}
              className="bg-[#9A7221] hover:bg-[#856119] text-white text-[13px] font-medium px-5 py-2 rounded-[4px] shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Buy Now
            </button>
          )}
          <a
            href={book.amazonUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-[#9A7221] hover:bg-[#856119] text-[#111111] text-[14px] font-bold px-6 py-2 rounded-[4px] shadow-lg transition-colors whitespace-nowrap shrink-0"
          >
            amazon
          </a>
        </div>
      </div>

      {/* Card Text Metadata */}
      <div className="relative z-10 flex flex-col">
        <h3 className="font-serif text-[16px] leading-snug text-white tracking-[0.02em]">
          <button
            type="button"
            onClick={() => onInspectBook(book)}
            className="text-left hover:text-[#C5983A] transition-colors cursor-pointer"
          >
            {book.title}
          </button>
        </h3>
        <p className="font-serif text-[14.5px] leading-[1.4] min-h-[21px] text-neutral-300 tracking-[0.02em] mt-0.5">
          {book.subtitle || '\u00A0'}
        </p>
        <p className="text-[13.5px] leading-[1.6] text-neutral-200 mt-2.5">
          {book.description}
        </p>
      </div>
    </article>
  );
}

export function BookCollectionSection({
  onBuyNow,
  onInspectBook,
}: BookCollectionSectionProps) {
  const [sectionMotion, setSectionMotion] = useState<SectionParallax>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleSectionMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setSectionMotion({ x, y, active: true });
  };

  const handleSectionMouseLeave = () => {
    setSectionMotion({ x: 0, y: 0, active: false });
  };

  return (
    <section
      id="books"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      style={{ perspective: '1600px' }}
      className="relative z-10 bg-[#121212] pt-28 sm:pt-32 pb-20 sm:pb-24 overflow-hidden"
    >
      <div
        className="max-w-[1060px] mx-auto px-5 sm:px-8"
        style={{
          transformStyle: 'preserve-3d',
          transform: sectionMotion.active
            ? `rotateX(${(-sectionMotion.y * 3).toFixed(2)}deg) rotateY(${(sectionMotion.x * 3.5).toFixed(2)}deg)`
            : 'rotateX(0deg) rotateY(0deg)',
          transition: sectionMotion.active
            ? 'transform 160ms ease-out'
            : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Centered Header */}
        <div
          className="text-center mb-12 sm:mb-14"
          style={{
            transform: sectionMotion.active
              ? `translate3d(${(sectionMotion.x * 10).toFixed(1)}px, ${(sectionMotion.y * 8).toFixed(1)}px, 16px)`
              : 'translate3d(0px, 0px, 0px)',
            transition: sectionMotion.active
              ? 'transform 160ms ease-out'
              : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-7 h-[1.5px] bg-[#9A7221]" aria-hidden="true" />
            <span className="font-serif italic text-[#C5983A] text-[16px]">
              The Book Collection
            </span>
          </div>
          <h2 className="font-serif text-white text-[34px] sm:text-[42px] leading-[1.15] font-normal">
            Published and Upcoming Books
          </h2>
        </div>

        {/* 3x2 Dark Cards Grid with Section-Wide & Per-Card 3D Mouse Effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {PUBLISHED_BOOKS.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              sectionMotion={sectionMotion}
              onBuyNow={onBuyNow}
              onInspectBook={onInspectBook}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
