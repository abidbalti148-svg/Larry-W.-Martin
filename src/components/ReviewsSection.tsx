export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative bg-[#0E0D0C] py-20 sm:py-24 overflow-hidden"
    >
      {/* Background Dark Bookshelves Image */}
      <img
        src="/assets/aistudio/Rectangle_3332_8c5fb270.png"
        alt="Library shelves backdrop"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0C0B0A]/92 via-[#0E0D0C]/82 to-[#0C0B0A]/95"
      />

      <div className="relative z-10 max-w-[1060px] mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-7 h-[1.5px] bg-[#9A7221]" aria-hidden="true" />
            <span className="font-serif italic text-[#C5983A] text-[16px]">
              What Readers Are Saying
            </span>
          </div>
          <h2 className="font-serif text-white text-[34px] sm:text-[42px] leading-[1.15] font-normal">
            Book Reader Reviews
          </h2>
        </div>

        {/* Upcoming Reviews Notice Card */}
        <div className="max-w-[680px] mx-auto">
          <article className="bg-[#222222]/90 border border-white/10 rounded-lg px-7 py-10 sm:px-10 sm:py-12 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <span
              className="inline-block w-10 h-[1.5px] bg-[#9A7221] mb-5"
              aria-hidden="true"
            />
            <p className="font-serif italic text-[19px] sm:text-[22px] leading-[1.55] text-neutral-100">
              “Reader reviews will be shared here as the books are released.”
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
