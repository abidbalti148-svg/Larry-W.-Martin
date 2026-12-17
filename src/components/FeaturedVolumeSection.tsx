import { MouseEvent, useState } from 'react';
import { BookItem } from '../data/siteData';

interface FeaturedVolumeSectionProps {
  book: BookItem;
  onBuyNow: (book: BookItem) => void;
}

export function FeaturedVolumeSection({
  book,
  onBuyNow,
}: FeaturedVolumeSectionProps) {
  const [motion, setMotion] = useState({
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleSectionMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const x = px - 0.5;
    const y = py - 0.5;

    setMotion({
      x,
      y,
      rx: Number((-y * 12).toFixed(2)),
      ry: Number((x * 16).toFixed(2)),
      gx: Number((px * 100).toFixed(1)),
      gy: Number((py * 100).toFixed(1)),
      active: true,
    });
  };

  const handleSectionMouseLeave = () => {
    setMotion({
      x: 0,
      y: 0,
      rx: 0,
      ry: 0,
      gx: 50,
      gy: 50,
      active: false,
    });
  };

  return (
    <section
      id="featured"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      style={{ perspective: '1400px' }}
      className="relative z-20 bg-[#101216] pt-12 sm:pt-14 pb-12 sm:pb-14 overflow-visible"
    >
      {/* Background Library Room Image with 3D Depth Parallax (clipped to section bounds) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/aistudio/Rectangle_3323_95524e5b.png"
          alt="Library interior backdrop"
          referrerPolicy="no-referrer"
          style={{
            transform: motion.active
              ? `translate3d(${(-motion.x * 26).toFixed(1)}px, ${(-motion.y * 18).toFixed(1)}px, 0) scale(1.07)`
              : 'translate3d(0px, 0px, 0) scale(1.03)',
            transition: motion.active
              ? 'transform 140ms ease-out'
              : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="w-full h-full object-cover object-center opacity-25 will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C0E12]/90 via-[#0E1117]/82 to-[#0B0D11]/88"
        />
        {/* Dynamic Ambient Spotlight Following Cursor Across Section */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: motion.active ? 1 : 0,
            background: `radial-gradient(600px circle at ${motion.gx}% ${motion.gy}%, rgba(184,137,46,0.12), transparent 65%)`,
          }}
        />
      </div>

      {/* Section Content Stage with Smooth 3D Tilt & Parallax Layers */}
      <div
        className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-8"
        style={{
          transformStyle: 'preserve-3d',
          transform: motion.active
            ? `rotateX(${(motion.rx * 0.35).toFixed(2)}deg) rotateY(${(motion.ry * 0.35).toFixed(2)}deg)`
            : 'rotateX(0deg) rotateY(0deg)',
          transition: motion.active
            ? 'transform 140ms ease-out'
            : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Featured Copy (subtle forward 3D plane) */}
          <div
            className="lg:col-span-6 lg:pr-6"
            style={{
              transform: motion.active
                ? `translate3d(${(motion.x * 10).toFixed(1)}px, ${(motion.y * 8).toFixed(1)}px, 22px)`
                : 'translate3d(0px, 0px, 0px)',
              transition: motion.active
                ? 'transform 140ms ease-out'
                : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="flex items-center gap-3 mb-2.5">
              <span className="w-7 h-[1.5px] bg-[#9A7221]" aria-hidden="true" />
              <span className="font-serif italic text-[#C5983A] text-[16px]">
                Featured Book
              </span>
            </div>

            <h2 className="font-serif text-white text-[36px] sm:text-[42px] leading-[1.1] font-normal mb-2.5">
              Vicissitudes:
              <br />
              An Unexpected Life
            </h2>

            <div className="mb-4">
              <p className="inline-block text-[#C5983A] uppercase tracking-[0.05em] text-[14px] font-medium border-b-[1.5px] border-[#9A7221] pb-1.5">
                BY LARRY W. MARTIN
              </p>
            </div>

            <p className="text-neutral-200 text-[14.5px] sm:text-[15px] leading-[1.65] mb-3.5 max-w-[490px]">
              Vicissitude (noun): a favorable or unfavorable event or situation
              that occurs by chance.
            </p>

            <p className="text-neutral-200 text-[14.5px] sm:text-[15px] leading-[1.65] mb-3.5 max-w-[490px]">
              Originally, I thought about calling this book Vignettes, but that
              seemed a little too vague. I was stuck on the letter “V” that
              day, so Vicissitudes felt like the better choice.
            </p>

            <p className="text-neutral-200 text-[14.5px] sm:text-[15px] leading-[1.65] mb-6 max-w-[490px]">
              Throughout my life, I have stumbled into, or been involved in,
              situations that I now tell as mostly funny stories. They may not
              have been funny at the time. I am amazed that just when you
              believe you have heard it all, you haven&rsquo;t!
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onBuyNow(book)}
                className="bg-[#9A7221] hover:bg-[#856119] text-white text-[14px] font-medium px-7 py-2.5 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Buy on Amazon
              </button>

              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#9A7221] hover:bg-[#856119] text-[#111111] px-7 py-2 rounded-[4px] transition-colors whitespace-nowrap shrink-0 inline-flex flex-col items-center justify-center leading-none"
                aria-label="Buy on Amazon"
              >
                <span className="text-[15px] font-bold tracking-tight">
                  amazon
                </span>
                <svg
                  viewBox="0 0 48 10"
                  className="w-9 h-2 -mt-0.5 text-[#111111]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 2.5C15 8.5 31 8.5 42 3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M39 1.5L43.5 2.8L41.5 6.8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Large 3D Book Mockup Responding to Section Mouse 3D Depth */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end self-end">
            <div
              onClick={() => onBuyNow(book)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onBuyNow(book);
                }
              }}
              aria-label="Vicissitudes: The Unexpected Life hardcover book"
              style={{
                transformStyle: 'preserve-3d',
                transform: motion.active
                  ? `translate3d(${(motion.x * 24).toFixed(1)}px, ${(motion.y * 16 - 10).toFixed(1)}px, 48px) rotateX(${(motion.rx * 1.15).toFixed(2)}deg) rotateY(${(motion.ry * 1.25).toFixed(2)}deg) scale(1.035)`
                  : 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)',
                transition: motion.active
                  ? 'transform 130ms ease-out'
                  : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative z-20 lg:-mt-10 -mb-[72px] sm:-mb-[82px] lg:-mb-[90px] cursor-pointer focus:outline-none will-change-transform"
            >
              <img
                src="/assets/aistudio/image_12__3__d3168b8a.png"
                alt="Vicissitudes: The Unexpected Life hardcover book"
                referrerPolicy="no-referrer"
                className={`h-[380px] sm:h-[440px] lg:h-[510px] w-auto object-contain transition-all duration-300 ${
                  motion.active
                    ? 'drop-shadow-[0_38px_52px_rgba(0,0,0,0.86)]'
                    : 'drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
