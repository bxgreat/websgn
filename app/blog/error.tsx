'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error('[blog]', error);
  }, [error]);

  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-red-200">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-navy-900">
            Gagal Memuat Blog
          </h2>
          <p className="mt-2 text-navy-600">
            Terjadi kendala saat menampilkan artikel. Mohon coba beberapa saat lagi.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="btn-primary">
              Coba Lagi
            </button>
            <Link href="/" className="btn-outline">
              Ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
