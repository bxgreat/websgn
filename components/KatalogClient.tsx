'use client';

import { useMemo, useState } from 'react';
import BookCard from '@/components/BookCard';
import CategoryFilter from '@/components/CategoryFilter';
import type { Book } from '@/data/books';

type SortKey = 'terbaru' | 'harga-rendah' | 'harga-tinggi' | 'judul';

interface KatalogClientProps {
  books: Book[];
  categories: string[];
}

export default function KatalogClient({ books, categories }: KatalogClientProps) {
  const [activeCat, setActiveCat] = useState<string>('Semua');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('terbaru');

  const filtered = useMemo(() => {
    let list = [...books];
    if (activeCat !== 'Semua') {
      list = list.filter((b) => b.category === activeCat);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case 'harga-rendah':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'harga-tinggi':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'judul':
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'terbaru':
      default:
        list.sort((a, b) => b.publishedYear - a.publishedYear);
        break;
    }
    return list;
  }, [books, activeCat, search, sort]);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input
              type="search"
              placeholder="Cari judul, penulis, atau kata kunci..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field !pl-11"
            />
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm font-medium text-navy-700">
              Urutkan:
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="input-field !py-2.5 !pr-10"
            >
              <option value="terbaru">Terbaru</option>
              <option value="judul">Judul (A–Z)</option>
              <option value="harga-rendah">Harga Terendah</option>
              <option value="harga-tinggi">Harga Tertinggi</option>
            </select>
          </div>
        </div>
        <CategoryFilter
          categories={categories}
          active={activeCat}
          onChange={setActiveCat}
        />
        <p className="text-sm text-navy-500">
          Menampilkan <strong className="text-navy-900">{filtered.length}</strong> dari {books.length} buku
          {activeCat !== 'Semua' && (
            <>
              {' '}pada kategori <strong className="text-gold-600">{activeCat}</strong>
            </>
          )}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-2xl bg-navy-50 p-12 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy-400">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </span>
          <h3 className="font-serif text-xl font-bold text-navy-900">
            Tidak Ada Hasil
          </h3>
          <p className="mt-2 text-sm text-navy-600">
            Coba kata kunci lain atau ubah filter kategori Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCat('Semua');
            }}
            className="btn-outline mt-5"
          >
            Reset Filter
          </button>
        </div>
      )}
    </>
  );
}
