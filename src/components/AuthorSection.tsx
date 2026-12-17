import { PaperTiltFrame } from './PaperTiltFrame';

interface AuthorSectionProps {
  onReadMore: () => void;
}

export function AuthorSection({ onReadMore }: AuthorSectionProps) {
  return (
    <section id="author" className="bg-white dark:bg-[#121212] py-20 sm:py-24 transition-colors duration-200">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Author Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <PaperTiltFrame className="w-full max-w-[400px]">
              <img
                src="/assets/aistudio/Rectangle_3322__1__ba89fb8d.png"
                alt="Larry W. Martin reading a book in a bookstore"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover block"
              />
            </PaperTiltFrame>
          </div>

          {/* Right Column: Introduction & Bio */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1.5px] bg-[#9A7221]" aria-hidden="true" />
              <span className="font-serif italic text-[#C5983A] text-[16px]">
                About the Author
              </span>
            </div>

            <h2 className="font-serif text-white text-[34px] sm:text-[42px] leading-[1.12] font-normal mb-6">
              The Author Behind
              <br />
              the Stories
            </h2>

            <p className="text-neutral-200 text-[16px] sm:text-[16.5px] leading-[1.7] mb-4">
              <span className="float-left font-serif text-white text-[48px] leading-[0.82] pr-2.5 pt-1 font-normal">
                L
              </span>
              arry W. Martin is a novelist who writes character-driven stories
              rooted in atmosphere, memory, and human consequence. He is the
              author of Vicissitudes: The Unexpected Life, and his next novel,
              Dead Man Driving, is coming soon, with more books in development.
            </p>

            <p className="text-neutral-200 text-[16px] sm:text-[16.5px] leading-[1.7]">
              This website is the home for Larry&rsquo;s books, upcoming
              releases, and news, and a place for readers and publishing
              partners to get in touch.
            </p>

            <div className="border-t border-white/10 my-7" />

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onReadMore}
                className="bg-[#9A7221] hover:bg-[#856119] text-white text-[14px] font-medium px-6 py-3 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read More About Larry
              </button>

              <span
                className="text-[#1D4ED8] dark:text-[#60A5FA] text-[30px] sm:text-[34px] leading-none select-none -rotate-2"
                style={{ fontFamily: 'var(--font-signature)' }}
              >
                Larry Martin
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
