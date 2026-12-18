import { Image as ImageIcon } from 'lucide-react';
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
            <PaperTiltFrame className="w-full max-w-[400px] aspect-[551/626]">
              <div
                role="img"
                aria-label="Author photo placeholder"
                className="w-full h-full bg-[#1B1917] border border-dashed border-white/15 rounded-2xl flex flex-col items-center justify-center gap-3 text-center px-6"
              >
                <ImageIcon className="w-10 h-10 text-[#9A7221]/80" strokeWidth={1.5} />
                <span className="font-serif italic text-[17px] text-neutral-300">
                  Author Photo
                </span>
                <span className="text-[13px] text-neutral-500">
                  Placeholder
                </span>
              </div>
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
              author of Vicissitudes: An Unexpected Life, and his next novel,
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
