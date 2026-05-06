import Link from 'next/link';
import { getPublicBooks } from '@/lib/public-books';

interface HeroSlot {
  /** Position/rotation classes for the floating card. */
  position: string;
  /** Inline style overrides (animation delay). */
  style?: React.CSSProperties;
  /** Fallback gradient + text colour when a book has no uploaded cover. */
  gradient: string;
  textColor: 'light' | 'dark';
  textColorMuted: string;
  accentBar: string;
}

const SLOTS: HeroSlot[] = [
  {
    position:
      'absolute left-0 top-8 h-72 w-52 rotate-[-8deg] animate-float rounded-lg shadow-2xl ring-1 ring-gold-300/50',
    gradient: 'linear-gradient(135deg, #e6b133 0%, #b27d10 100%)',
    textColor: 'dark',
    textColorMuted: 'text-navy-800',
    accentBar: 'bg-navy-900',
  },
  {
    position:
      'absolute right-0 top-0 h-80 w-56 rotate-[6deg] animate-float rounded-lg shadow-2xl ring-1 ring-navy-200',
    style: { animationDelay: '1.2s' },
    gradient: 'linear-gradient(135deg, #dae3f1 0%, #ffffff 100%)',
    textColor: 'dark',
    textColorMuted: 'text-navy-600',
    accentBar: 'bg-gold-500',
  },
  {
    position:
      'absolute bottom-0 left-12 h-64 w-48 rotate-[-3deg] animate-float rounded-lg shadow-2xl ring-1 ring-navy-500/30',
    style: { animationDelay: '2.4s' },
    gradient: 'linear-gradient(135deg, #16264c 0%, #081024 100%)',
    textColor: 'light',
    textColorMuted: 'text-navy-200',
    accentBar: 'bg-gold-400',
  },
];

/**
 * Static fallback shown when the admin has not uploaded any books yet
 * (e.g. fresh install before seed). Keeps the hero looking polished.
 */
const FALLBACK_BOOKS = [
  { title: 'Jejak Kata', author: 'Antologi Puisi Nusantara', coverUrl: '' },
  { title: 'Cahaya Nusantara', author: 'Sejarah & Budaya', coverUrl: '' },
  { title: 'Jiwa Penulis', author: 'Memoar & Refleksi', coverUrl: '' },
];

export default function Hero() {
  const allBooks = getPublicBooks();
  // Prefer books that already have an uploaded cover image; fall back to the
  // newest published books otherwise. This way as soon as an admin uploads a
  // cover in /admin/books, the hero automatically picks it up.
  const withCovers = allBooks.filter((b) => (b as any).coverUrl);
  const picked = (withCovers.length >= 3 ? withCovers : allBooks).slice(0, 3);
  const heroBooks = picked.length > 0
    ? picked.map((b) => ({
        title: b.title,
        author: b.author,
        coverUrl: (b as any).coverUrl as string,
      }))
    : FALLBACK_BOOKS;

  return (
    <section className="relative overflow-hidden gradient-navy text-white">
      <div className="absolute inset-0 pattern-dots opacity-40" aria-hidden />
      <div
        className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative container-custom grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-8">
        <div className="animate-slide-up">
          <span className="badge !bg-white/10 !text-gold-300 !ring-gold-500/30">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Penerbit Resmi · Anggota IKAPI
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
            Wujudkan Buku Impian Anda{' '}
            <span className="text-gradient-gold">Bersama Kami</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100 md:text-lg">
            Smart Global Nusantara membantu penulis dari seluruh Indonesia
            menerbitkan karya berkualitas — mulai dari editing, desain, ISBN,
            cetak, hingga distribusi nasional.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/kirim-naskah" className="btn-gold">
              Kirim Naskah Sekarang
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <Link
              href="/layanan"
              className="btn border-2 border-white/30 text-white hover:bg-white hover:text-navy-900"
            >
              Lihat Layanan
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <Stat value="500+" label="Buku Terbit" />
            <Stat value="300+" label="Penulis" />
            <Stat value="10+" label="Tahun" />
          </div>
        </div>

        {/* Book stack illustration */}
        <div className="relative hidden lg:block">
          <div className="relative mx-auto h-[480px] w-[420px]">
            {SLOTS.map((slot, i) => {
              const book = heroBooks[i] ?? heroBooks[heroBooks.length - 1];
              return (
                <FloatingBook
                  key={i}
                  slot={slot}
                  title={book.title}
                  author={book.author}
                  coverUrl={book.coverUrl}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingBook({
  slot,
  title,
  author,
  coverUrl,
}: {
  slot: HeroSlot;
  title: string;
  author: string;
  coverUrl?: string;
}) {
  const titleColor = slot.textColor === 'light' ? 'text-white' : 'text-navy-900';

  return (
    <div
      className={`${slot.position} overflow-hidden`}
      style={{
        ...slot.style,
        background: coverUrl ? undefined : slot.gradient,
      }}
    >
      {coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={coverUrl}
          alt={`Cover ${title}`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          <div className={`mb-3 h-1 w-12 ${slot.accentBar}`} />
          <span className={`font-serif text-xl font-bold ${titleColor}`}>
            {title}
          </span>
          <span className={`mt-2 text-xs ${slot.textColorMuted}`}>{author}</span>
          <div className={`mt-auto h-1 w-16 ${slot.accentBar}`} />
        </div>
      )}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-3xl font-bold text-gold-400 md:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-navy-200 md:text-sm">
        {label}
      </div>
    </div>
  );
}
