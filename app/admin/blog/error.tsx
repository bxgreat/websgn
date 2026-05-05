'use client';

import { useEffect } from 'react';

export default function AdminBlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error('[admin/blog]', error);
  }, [error]);

  return (
    <div className="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-red-200">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      </div>
      <h2 className="mt-4 font-serif text-xl font-bold text-navy-900">
        Gagal memuat data blog
      </h2>
      <p className="mt-2 text-sm text-navy-600">
        Terjadi kesalahan saat mengambil data. Silakan coba lagi atau periksa log server.
      </p>
      {error?.message && (
        <p className="mx-auto mt-3 max-w-md rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {error.message}
        </p>
      )}
      <button type="button" onClick={reset} className="btn-primary mt-6 !text-xs">
        Muat Ulang
      </button>
    </div>
  );
}
