import Link from 'next/link';
import type { Book } from '@/data/books';

interface BookCardProps {
  book: Book & { coverUrl?: string };
}

export default function BookCard({ book }: BookCardProps) {
  const hasCoverImage = !!book.coverUrl;
  return (
    <Link
      href={`/katalog/${book.slug}`}
      className="group card flex flex-col overflow-hidden"
    >
      {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-navy-50">
        {hasCoverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={book.coverUrl}
            alt={book.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-transform duration-500 group-hover:scale-105"
            style={{ background: book.coverGradient }}
          >
            <div
              className={`mb-3 h-1 w-12 ${
                book.coverTextColor === 'light' ? 'bg-white/70' : 'bg-navy-900/70'
              }`}
            />
            <span
              className={`font-serif text-xl font-bold leading-tight ${
                book.coverTextColor === 'light' ? 'text-white' : 'text-navy-900'
              }`}
            >
              {book.title}
            </span>
            <span
              className={`mt-2 text-xs uppercase tracking-wider ${
                book.coverTextColor === 'light' ? 'text-white/80' : 'text-navy-700'
              }`}
            >
              {book.author}
            </span>
            <div
              className={`mt-auto h-1 w-16 ${
                book.coverTextColor === 'light' ? 'bg-white/70' : 'bg-navy-900/70'
              }`}
            />
          </div>
        )}
        {book.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-900 shadow">
            Best Seller
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
          {book.category}
        </span>
        <h3 className="mt-2 line-clamp-2 font-serif text-lg font-bold text-navy-900 group-hover:text-gold-600 transition">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-navy-500">oleh {book.author}</p>
        <p className="mt-3 line-clamp-2 text-sm text-navy-600">
          {book.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4">
          <span className="font-serif text-lg font-bold text-navy-900">
            Rp {book.price.toLocaleString('id-ID')}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 group-hover:gap-2 transition-all">
            Detail
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
