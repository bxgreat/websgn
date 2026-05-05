'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/admin';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login gagal');
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}
      <div>
        <label className="label" htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input-field"
          placeholder="admin"
          autoFocus
        />
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-field"
          placeholder="••••••••"
        />
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
        {loading ? 'Memverifikasi...' : 'Masuk'}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center gradient-navy overflow-hidden p-4">
      <div className="absolute inset-0 pattern-dots opacity-30" aria-hidden />
      <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" aria-hidden />
      <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" aria-hidden />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="group mb-8 inline-flex items-center gap-2 text-sm text-navy-200 transition hover:text-gold-400"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-0.5">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Kembali ke website
        </Link>

        <div className="rounded-2xl bg-white p-8 shadow-2xl ring-1 ring-white/10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-navy text-gold-400 shadow-lg">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h1 className="mt-4 font-serif text-2xl font-bold text-navy-900">
              Admin Panel
            </h1>
            <p className="mt-1 text-sm text-navy-500">
              Smart Global Nusantara
            </p>
          </div>

          <div className="mt-7">
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          </div>

          <div className="mt-6 rounded-lg bg-gold-50 p-4 text-xs text-navy-700 ring-1 ring-gold-200">
            <p className="font-semibold text-gold-700">Default Login</p>
            <p className="mt-1">Username: <code className="font-mono">admin</code></p>
            <p>Password: <code className="font-mono">admin123</code></p>
            <p className="mt-2 text-navy-500">Ganti kredensial setelah login pertama via <code>data/db/admins.json</code> (atau buat fitur ganti password).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
