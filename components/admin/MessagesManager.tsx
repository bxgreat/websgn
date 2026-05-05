'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { whatsappLink } from '@/lib/site';
import type { ConsultationStatus } from '@/lib/db/schema';

interface MessageItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
  status: ConsultationStatus;
  createdAt: string;
}

const statusLabels: Record<ConsultationStatus, string> = {
  new: 'Baru',
  read: 'Dibaca',
  replied: 'Dibalas',
  archived: 'Arsip',
};

const statusOrder: ConsultationStatus[] = ['new', 'read', 'replied', 'archived'];

const statusBadge: Record<ConsultationStatus, string> = {
  new: 'bg-gold-500 text-navy-900',
  read: 'bg-blue-100 text-blue-700',
  replied: 'bg-green-100 text-green-700',
  archived: 'bg-navy-100 text-navy-600',
};

export default function MessagesManager({ initial }: { initial: MessageItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<'all' | ConsultationStatus>('all');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string | null>(initial[0]?.id ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return items.filter((m) => {
      if (filter !== 'all' && m.status !== filter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !m.name.toLowerCase().includes(q) &&
          !m.email.toLowerCase().includes(q) &&
          !m.message.toLowerCase().includes(q) &&
          !m.topic.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [items, filter, search]);

  const active = items.find((m) => m.id === activeId) ?? null;

  const updateStatus = async (id: string, status: ConsultationStatus) => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal mengubah status');
      setItems((list) => list.map((m) => (m.id === id ? { ...m, status } : m)));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm('Hapus pesan ini secara permanen?')) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menghapus');
      setItems((list) => list.filter((m) => m.id !== id));
      if (activeId === id) setActiveId(null);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus');
    } finally {
      setBusy(false);
    }
  };

  const counts: Record<'all' | ConsultationStatus, number> = {
    all: items.length,
    new: items.filter((m) => m.status === 'new').length,
    read: items.filter((m) => m.status === 'read').length,
    replied: items.filter((m) => m.status === 'replied').length,
    archived: items.filter((m) => m.status === 'archived').length,
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* List */}
      <div className="lg:col-span-2">
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
            {error}
          </div>
        )}
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100">
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy-400">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input
              type="search"
              placeholder="Cari nama, email, atau pesan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field !pl-9 !py-2.5 !text-sm"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(['all', ...statusOrder] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  filter === s
                    ? 'bg-navy-800 text-white'
                    : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                }`}
              >
                {s === 'all' ? 'Semua' : statusLabels[s]} ({counts[s]})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-navy-100">
              <p className="text-sm text-navy-500">Tidak ada pesan yang cocok.</p>
            </div>
          ) : (
            filtered.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setActiveId(m.id);
                  if (m.status === 'new') updateStatus(m.id, 'read');
                }}
                className={`w-full rounded-2xl p-4 text-left shadow-sm ring-1 transition ${
                  activeId === m.id
                    ? 'bg-gold-50 ring-gold-300'
                    : 'bg-white ring-navy-100 hover:bg-navy-50/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-navy-900">{m.name}</p>
                    <p className="truncate text-xs text-navy-500">{m.email}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${statusBadge[m.status]}`}>
                    {statusLabels[m.status]}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-navy-600">{m.message}</p>
                <p className="mt-2 text-[11px] text-navy-400">
                  {new Date(m.createdAt).toLocaleString('id-ID', {
                    day: 'numeric', month: 'short', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Detail */}
      <div className="lg:col-span-3">
        {active ? (
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-100">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-navy-100 pb-4">
              <div>
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusBadge[active.status]}`}>
                  {statusLabels[active.status]}
                </span>
                <h2 className="mt-2 font-serif text-xl font-bold text-navy-900 md:text-2xl">
                  {active.name}
                </h2>
                <p className="mt-1 text-sm text-navy-500">
                  {new Date(active.createdAt).toLocaleString('id-ID', {
                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </p>
              </div>
              <div className="flex gap-2">
                <select
                  value={active.status}
                  onChange={(e) => updateStatus(active.id, e.target.value as ConsultationStatus)}
                  disabled={busy}
                  className="input-field !py-2 !text-xs disabled:opacity-50"
                >
                  {statusOrder.map((s) => (
                    <option key={s} value={s}>{statusLabels[s]}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => remove(active.id)}
                  disabled={busy}
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition hover:bg-red-100 disabled:opacity-40"
                >
                  Hapus
                </button>
              </div>
            </div>

            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <DetailRow label="Email" value={
                <a href={`mailto:${active.email}`} className="text-gold-600 hover:underline">{active.email}</a>
              } />
              <DetailRow label="Telepon" value={
                <a href={`tel:${active.phone}`} className="text-gold-600 hover:underline">{active.phone}</a>
              } />
              <DetailRow label="Topik" value={active.topic || '-'} className="sm:col-span-2" />
            </dl>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">Pesan</p>
              <div className="mt-2 whitespace-pre-wrap rounded-xl bg-navy-50 p-4 text-sm leading-relaxed text-navy-800">
                {active.message}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-navy-100 pt-5">
              <a
                href={whatsappLink(`Halo ${active.name}, terima kasih sudah menghubungi Smart Global Nusantara. Terkait pesan Anda mengenai "${active.topic}"...`)}
                target="_blank"
                rel="noreferrer"
                className="btn-gold !py-2.5 !text-xs"
              >
                Balas via WhatsApp
              </a>
              <a
                href={`mailto:${active.email}?subject=Re: ${encodeURIComponent(active.topic || 'Konsultasi')}`}
                className="btn-outline !py-2.5 !text-xs"
              >
                Balas via Email
              </a>
              {active.status !== 'replied' && (
                <button
                  type="button"
                  onClick={() => updateStatus(active.id, 'replied')}
                  disabled={busy}
                  className="rounded-lg bg-green-50 px-4 py-2.5 text-xs font-semibold text-green-700 ring-1 ring-green-200 transition hover:bg-green-100 disabled:opacity-40"
                >
                  Tandai Dibalas
                </button>
              )}
              {active.status !== 'archived' && (
                <button
                  type="button"
                  onClick={() => updateStatus(active.id, 'archived')}
                  disabled={busy}
                  className="rounded-lg bg-navy-50 px-4 py-2.5 text-xs font-semibold text-navy-700 ring-1 ring-navy-200 transition hover:bg-navy-100 disabled:opacity-40"
                >
                  Arsipkan
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[400px] items-center justify-center rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-navy-100">
            <div>
              <svg className="mx-auto text-navy-300" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <p className="mt-3 font-serif text-lg font-bold text-navy-900">Pilih pesan</p>
              <p className="mt-1 text-sm text-navy-500">Pilih salah satu pesan dari daftar untuk membaca detail.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  className = '',
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl bg-navy-50/60 px-4 py-3 ${className}`}>
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-navy-500">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-navy-900">{value}</dd>
    </div>
  );
}
