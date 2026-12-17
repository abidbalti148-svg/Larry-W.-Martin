import { FormEvent, useState } from 'react';
import { X, Plus, Minus, Trash2, Search, CheckCircle2 } from 'lucide-react';
import { BookItem, PUBLISHED_BOOKS } from '../data/siteData';

export interface CartEntry {
  book: BookItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-[#161616] h-full shadow-2xl flex flex-col border-l border-transparent dark:border-white/10">
        <div className="px-6 py-5 border-b border-neutral-200 dark:border-white/10 flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#1E1E1E] dark:text-white">Your Book Bag</h2>
          <button
            type="button"
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            aria-label="Close shopping bag"
            className="p-1.5 text-neutral-500 dark:text-neutral-400 hover:text-[#1E1E1E] dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {checkedOut ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#9A7221] mx-auto" />
              <h3 className="font-serif text-2xl text-white">
                Order Confirmed
              </h3>
              <p className="text-[16px] text-neutral-200 max-w-xs mx-auto">
                Thank you for supporting Larry W. Martin&apos;s literary house.
                Your edition details have been prepared.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center text-[16px] text-neutral-300">
              Your shopping bag is currently empty. Select any volume from My
              Published Books to add it here.
            </div>
          ) : (
            items.map(({ book, quantity }) => (
              <div
                key={book.id}
                className="flex gap-4 p-3.5 rounded-lg bg-[#22201D] border border-white/10"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  referrerPolicy="no-referrer"
                  className="w-14 h-20 object-contain shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-sm text-white uppercase truncate">
                    {book.title}
                  </h4>
                  <p className="text-[14px] text-neutral-300 mb-2 tabular-nums">
                    ${book.price.toFixed(2)}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(book.id, -1)}
                      aria-label="Decrease quantity"
                      className="w-6 h-6 rounded border border-white/15 bg-[#161616] flex items-center justify-center text-white cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-[14px] font-medium w-5 text-center tabular-nums text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(book.id, 1)}
                      aria-label="Increase quantity"
                      className="w-6 h-6 rounded border border-white/15 bg-[#161616] flex items-center justify-center text-white cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(book.id)}
                      aria-label="Remove item"
                      className="ml-auto p-1 text-neutral-300 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="p-6 border-t border-white/10 bg-[#111111] space-y-4">
            <div className="flex items-center justify-between text-[16px]">
              <span className="text-neutral-200">Subtotal</span>
              <span className="font-semibold text-white tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-[#9A7221] hover:bg-[#856119] text-white text-[14px] font-medium py-3 rounded-[4px] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectBook: (book: BookItem) => void;
}

export function SearchModal({ open, onClose, onSelectBook }: SearchModalProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const filtered = PUBLISHED_BOOKS.filter((b) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      (b.subtitle && b.subtitle.toLowerCase().includes(q)) ||
      b.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/65 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white dark:bg-[#161616] dark:border dark:border-white/10 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-4 h-4 text-neutral-300 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Larry W. Martin's volumes..."
            className="flex-1 text-[16px] text-white bg-transparent outline-none placeholder:text-neutral-300"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-neutral-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-white/10">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-[16px] text-neutral-300">
              No matching volumes found.
            </p>
          ) : (
            filtered.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => {
                  onSelectBook(book);
                  onClose();
                }}
                className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.06] text-left transition-colors cursor-pointer"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  referrerPolicy="no-referrer"
                  className="w-10 h-14 object-contain shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-[16px] text-white uppercase truncate">
                    {book.title}
                  </p>
                  {book.subtitle && (
                    <p className="text-[13px] text-neutral-300 uppercase">
                      {book.subtitle}
                    </p>
                  )}
                </div>
                <span className="text-[14px] font-medium text-[#C5983A] tabular-nums">
                  ${book.price.toFixed(2)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface BookDetailModalProps {
  book: BookItem | null;
  onClose: () => void;
  onBuyNow: (book: BookItem) => void;
}

export function BookDetailModal({
  book,
  onClose,
  onBuyNow,
}: BookDetailModalProps) {
  if (!book) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-[#F3ECE0] dark:bg-[#1B1917] dark:border dark:border-white/10 rounded-xl shadow-2xl overflow-hidden relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close book preview"
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/80 dark:bg-white/10 text-[#1E1E1E] dark:text-white hover:bg-white dark:hover:bg-white/20 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
          <div className="sm:col-span-5 flex justify-center">
            <img
              src={book.image}
              alt={book.title}
              referrerPolicy="no-referrer"
              className="max-h-[280px] w-auto object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.24)]"
            />
          </div>
          <div className="sm:col-span-7">
            <p className="font-serif italic text-[#C5983A] text-[14px] mb-1">
              Volume Details
            </p>
            <h3 className="font-serif text-2xl text-white uppercase">
              {book.title}
            </h3>
            {book.subtitle && (
              <p className="font-serif text-[14px] text-neutral-300 uppercase mt-0.5">
                {book.subtitle}
              </p>
            )}
            <p className="text-[14px] text-neutral-300 mt-2 tabular-nums">
              {book.format} · {book.pages} pages · ${book.price.toFixed(2)}
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-200 mt-4 mb-6">
              {book.fullSynopsis}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onBuyNow(book);
                  onClose();
                }}
                className="bg-[#9A7221] hover:bg-[#856119] text-white text-[14px] font-medium px-6 py-2.5 rounded-[4px] transition-colors cursor-pointer"
              >
                Buy Now
              </button>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#9A7221] hover:bg-[#856119] text-[#111111] text-[14px] font-bold px-6 py-2.5 rounded-[4px] transition-colors"
              >
                amazon
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [done, setDone] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-[#161616] dark:border dark:border-white/10 rounded-xl shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={() => {
            setDone(false);
            onClose();
          }}
          aria-label="Close sign in dialog"
          className="absolute top-4 right-4 p-1.5 text-neutral-500 dark:text-neutral-400 hover:text-[#1E1E1E] dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {done ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-9 h-9 text-[#9A7221] mx-auto" />
            <h3 className="font-serif text-2xl text-white">
              {mode === 'signin' ? 'Welcome Back' : 'Account Created'}
            </h3>
            <p className="text-[14px] text-neutral-200">
              Signed in as {email}. You now have access to reader updates and
              saved volumes.
            </p>
          </div>
        ) : (
          <>
            <h3 className="font-serif text-2xl text-white mb-1">
              {mode === 'signin' ? 'Reader Sign In' : 'Create Reader Account'}
            </h3>
            <p className="text-[14px] text-neutral-300 mb-5">
              Access manuscript notes, pre-orders, and your saved book bag.
            </p>

            <div className="flex gap-2 p-1 bg-white/[0.06] rounded-md mb-5">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`flex-1 py-1.5 text-[14px] font-medium rounded transition-colors cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-[#262626] text-white shadow-xs'
                    : 'text-neutral-300'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 py-1.5 text-[14px] font-medium rounded transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[#262626] text-white shadow-xs'
                    : 'text-neutral-300'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  required
                  className="w-full border border-white/15 bg-transparent text-white placeholder:text-neutral-300 rounded px-3.5 py-2.5 text-[14px] outline-none focus:border-[#9A7221]"
                />
              )}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="w-full border border-white/15 bg-transparent text-white placeholder:text-neutral-300 rounded px-3.5 py-2.5 text-[14px] outline-none focus:border-[#9A7221]"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full border border-white/15 bg-transparent text-white placeholder:text-neutral-300 rounded px-3.5 py-2.5 text-[14px] outline-none focus:border-[#9A7221]"
              />
              <button
                type="submit"
                className="w-full bg-[#9A7221] hover:bg-[#856119] text-white text-[14px] font-medium py-2.5 rounded-[4px] transition-colors cursor-pointer"
              >
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface InfoModalProps {
  title: string | null;
  content: string;
  onClose: () => void;
}

export function InfoModal({ title, content, onClose }: InfoModalProps) {
  if (!title) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-[#161616] border border-white/10 rounded-xl shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 text-neutral-300 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <h3 className="font-serif text-2xl text-white mb-3">{title}</h3>
        <p className="text-[15.5px] leading-relaxed text-neutral-200 whitespace-pre-line">
          {content}
        </p>
      </div>
    </div>
  );
}
