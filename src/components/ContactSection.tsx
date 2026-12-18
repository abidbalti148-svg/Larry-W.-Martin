import { FormEvent, useState } from 'react';
import { Mail, MapPin, Phone, Check } from 'lucide-react';
import { PaperTiltFrame } from './PaperTiltFrame';

interface ContactSectionProps {
  onOpenTerms: () => void;
  onOpenPrivacy?: () => void;
}

export function ContactSection({
  onOpenTerms,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }
    if (!agreed) {
      setErrorMsg('Please agree to the terms & conditions before sending.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setAgreed(false);
  };

  return (
    <section id="contact" className="bg-white dark:bg-[#121212] py-20 sm:py-24 transition-colors duration-200">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Get In Touch Info (Cols 1-3) */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-[#1E1E1E] dark:text-white text-[32px] sm:text-[36px] leading-tight font-normal mb-7">
              Get in Touch
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full border border-[#9A7221]/60 text-[#C5983A] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-normal text-white mb-0.5">
                    Office location
                  </h3>
                  <p className="text-[13.5px] text-neutral-200 leading-[1.55]">
                    Abc Place
                    <br />
                    123 Street 63021 United States
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full border border-[#9A7221]/60 text-[#C5983A] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-normal text-white mb-0.5">
                    Sent a message
                  </h3>
                  <p className="text-[13.5px] text-neutral-200 leading-[1.55]">
                    <a
                      href="mailto:Info@yourdomain.com"
                      className="hover:text-[#C5983A] transition-colors"
                    >
                      Info@yourdomain.com
                    </a>
                    <br />
                    <a
                      href="mailto:info@Example.com"
                      className="hover:text-[#C5983A] transition-colors"
                    >
                      info@Example.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full border border-[#9A7221]/60 text-[#C5983A] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-normal text-white mb-0.5">
                    Call us directly
                  </h3>
                  <p className="text-[13.5px] text-neutral-200 leading-[1.55] tabular-nums">
                    Phone: (123)-456-7890
                    <br />
                    Fax: (000)-231-654-987
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column: Full-height Vertical LARRY MARTIN + Library Portrait (Cols 4-8) */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex items-stretch">
              {/* Vertical Rotated Editorial Text spanning full photo height */}
              <span
                aria-hidden="true"
                className="font-serif uppercase text-[#E6E3DF] dark:text-white/15 tracking-[0.06em] select-none leading-none flex items-center justify-center mr-[-8px] z-0"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  fontSize: 'clamp(40px, 4.2vw, 54px)',
                }}
              >
                LARRY MARTIN
              </span>

              <PaperTiltFrame className="relative z-10 w-[260px] sm:w-[310px] lg:w-[340px] h-[400px] sm:h-[445px]">
                <img
                  src="/assets/aistudio/Rectangle_27_7aa4a56b.png"
                  alt="Warm library study desk and bookshelves"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </PaperTiltFrame>
            </div>
          </div>

          {/* Right Column: Let's talk with us Form (Cols 9-12) */}
          <div className="lg:col-span-4 lg:pl-4">
            <h2 className="font-serif text-[#1E1E1E] dark:text-white text-[32px] sm:text-[36px] leading-tight font-normal mb-6">
              Let&rsquo;s talk.
            </h2>

            {submitted && (
              <div className="mb-5 p-3.5 rounded bg-[#1E1B16] border border-[#9A7221]/40 text-[14.5px] text-neutral-100 flex items-center gap-2">
                <Check className="w-4 h-4 text-[#9A7221] shrink-0" />
                <span>
                  Thank you for reaching out. Your message has been received by
                  the literary house.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="mb-4 p-3 rounded bg-red-950/60 border border-red-800/60 text-[14px] text-red-200">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full border-b border-white/25 py-2.5 text-[14.5px] text-white placeholder:text-neutral-300 focus:border-[#9A7221] outline-none bg-transparent transition-colors"
                />
              </div>

              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="w-full border-b border-white/25 py-2.5 text-[14.5px] text-white placeholder:text-neutral-300 focus:border-[#9A7221] outline-none bg-transparent transition-colors"
                />
              </div>

              <div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone number (optional)"
                  aria-label="Your phone number (optional)"
                  className="w-full border-b border-white/25 py-2.5 text-[14.5px] text-white placeholder:text-neutral-300 focus:border-[#9A7221] outline-none bg-transparent transition-colors"
                />
              </div>

              <div>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message"
                  aria-label="Your message"
                  className="w-full border-b border-white/25 pt-2.5 pb-4 text-[14.5px] text-white placeholder:text-neutral-300 focus:border-[#9A7221] outline-none bg-transparent transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex items-center gap-2.5">
                <input
                  id="agree-terms"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-3.5 h-3.5 accent-[#9A7221] rounded-xs cursor-pointer"
                />
                <label
                  htmlFor="agree-terms"
                  className="text-[13.5px] text-neutral-200 cursor-pointer"
                >
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={onOpenTerms}
                    className="underline text-white hover:text-[#C5983A] cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy || onOpenTerms}
                    className="underline text-white hover:text-[#C5983A] cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  .
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#9A7221] hover:bg-[#856119] text-white text-[14px] font-medium px-6 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
