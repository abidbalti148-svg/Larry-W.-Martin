import { useState } from 'react';
import { HERO_SPINES, PLATFORM_LOGOS } from '../data/siteData';

interface HeroSectionProps {
  onSelectBookId: (bookId: string) => void;
  onExploreBook: () => void;
  onAboutAuthor: () => void;
}

export function HeroSection({
  onSelectBookId,
  onExploreBook,
  onAboutAuthor,
}: HeroSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="home" className="relative bg-[#0E0D0B] overflow-x-clip">
      {/* Dark Candlelit Library Background */}
      <div className="relative pt-8 sm:pt-10 pb-0">
        <img
          src="/assets/aistudio/Rectangle_27_7aa4a56b.png"
          alt="Moody candlelit library shelves"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C0B0A]/80 via-[#0E0D0B]/55 to-[#0C0B0A]/90"
        />

        {/* Hero Main Content Container */}
        <div className="relative z-10 max-w-[1260px] w-full mx-auto px-5 sm:px-8">
          {/* Giant Serif Display Title behind book spines */}
          <h1
            className="font-serif text-white uppercase tracking-[0.04em] leading-[0.9] text-center select-none w-full pointer-events-none whitespace-nowrap"
            style={{
              fontSize: 'clamp(2.35rem, 9.1vw, 7.8rem)',
            }}
          >
            LARRY W. MARTIN
          </h1>

          {/* 6 Book Spines Row Overlapping the Lower Half of Title & Starting Directly From Yellow Strip */}
          <div
            className="relative z-30 -mt-7 sm:-mt-14 md:-mt-[78px] lg:-mt-[96px] -mb-[14px] sm:-mb-[20px] md:-mb-[25px] lg:-mb-[30px] flex items-end justify-center lg:pr-28"
            style={{ perspective: '1400px' }}
          >
            <div className="flex items-end justify-center gap-1.5 sm:gap-2 md:gap-2.5">
              {HERO_SPINES.map((spine) => {
                const isHovered = hoveredId === spine.id;
                const anotherHovered = hoveredId !== null && !isHovered;

                return (
                  <button
                    key={spine.id}
                    type="button"
                    onClick={() => onSelectBookId(spine.bookId)}
                    onMouseEnter={() => setHoveredId(spine.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(spine.id)}
                    onBlur={() => setHoveredId(null)}
                    title="Click to inspect volume"
                    className={`group relative focus:outline-none cursor-pointer block leading-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      spine.tilted
                        ? '-ml-5 sm:-ml-8 md:-ml-10 lg:-ml-12 origin-bottom translate-y-[2px]'
                        : ''
                    } ${isHovered ? 'z-50' : spine.tilted ? 'z-20' : 'z-10'} ${
                      anotherHovered ? 'opacity-55' : 'opacity-100'
                    }`}
                  >
                    {/* Spine View (rotates away on hover) */}
                    <img
                      src={spine.src}
                      alt={spine.alt}
                      referrerPolicy="no-referrer"
                      style={{
                        transform: isHovered
                          ? 'rotateY(-80deg) scale(0.92)'
                          : 'rotateY(0deg) scale(1)',
                        transformStyle: 'preserve-3d',
                      }}
                      className={`block w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.85)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isHovered ? 'opacity-0' : 'opacity-100'
                      } ${
                        spine.tilted
                          ? 'h-[290px] sm:h-[390px] md:h-[480px] lg:h-[562px]'
                          : 'h-[282px] sm:h-[380px] md:h-[468px] lg:h-[550px]'
                      }`}
                    />

                    {/* 3D Front Cover Reveal (full spine height, sitting flush on yellow strip) */}
                    <div
                      aria-hidden={!isHovered}
                      style={{
                        transform: isHovered
                          ? 'translateX(-50%) translateY(0px) rotateY(0deg) scale(1)'
                          : 'translateX(-50%) translateY(8px) rotateY(68deg) scale(0.88)',
                        transformStyle: 'preserve-3d',
                      }}
                      className={`pointer-events-none absolute left-1/2 bottom-[14px] sm:bottom-[18px] md:bottom-[22px] lg:bottom-[26px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={spine.coverSrc}
                        alt={spine.coverAlt}
                        referrerPolicy="no-referrer"
                        className={`block w-auto max-w-none object-contain drop-shadow-[0_28px_42px_rgba(0,0,0,0.92)] ${
                          spine.tilted
                            ? 'h-[282px] sm:h-[380px] md:h-[468px] lg:h-[545px]'
                            : 'h-[274px] sm:h-[370px] md:h-[456px] lg:h-[534px]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom-Right Quote & CTAs */}
          <div className="relative z-20 pt-8 pb-6 lg:py-0 lg:absolute lg:right-8 lg:bottom-12 max-w-[320px] mx-auto lg:mx-0 text-center lg:text-left">
            <p className="font-serif italic text-white text-[18px] sm:text-[20px] leading-[1.35] mb-4 drop-shadow">
              “Stories that explore the
              <br />
              depths of human experience.”
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-2.5">
              <button
                type="button"
                onClick={onExploreBook}
                className="bg-[#9A7221] hover:bg-[#856119] text-white text-[13.5px] font-medium px-4 py-2.5 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore the Books
              </button>
              <button
                type="button"
                onClick={onAboutAuthor}
                className="bg-transparent hover:bg-[#9A7221]/15 text-[#B8892E] border border-[#9A7221]/75 text-[13.5px] font-normal px-4 py-2.5 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                About the Author
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Amber / Gold Publishing Platforms Strip */}
      <div className="relative z-20 w-full bg-[#9A7221] py-4 sm:py-5">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-6 sm:gap-8">
          {PLATFORM_LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center opacity-95 hover:opacity-100 transition-opacity mx-auto sm:mx-0"
            >
              <img
                src={logo.src}
                alt={logo.name}
                referrerPolicy="no-referrer"
                className={`${logo.heightClass} w-auto object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
