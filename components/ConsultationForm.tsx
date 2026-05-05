'use client';

import { useState } from 'react';
import { whatsappLink } from '@/lib/site';

interface FormState {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

const initial: FormState = {
  name: '',
  phone: '',
  email: '',
  topic: 'Penerbitan Buku Baru',
  message: '',
};

const topics = [
  'Penerbitan Buku Baru',
  'Cetak Ulang',
  'Editing & Proofreading',
  'Desain Cover & Layout',
  'Distribusi & Pemasaran',
  'Lainnya',
];

export default function ConsultationForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    // Persist to admin DB. We don't block on failure — user can still chat WA.
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Gagal menyimpan');
      }
    } catch (err) {
      // Don't block the user — they may still want to chat WA. Surface a warning.
      setError(
        err instanceof Error
          ? `Catatan: pesan tidak tersimpan ke sistem (${err.message}). Silakan lanjutkan chat WhatsApp.`
          : 'Catatan: pesan tidak tersimpan ke sistem. Silakan lanjutkan chat WhatsApp.',
      );
    } finally {
      setSaving(false);
    }
    const text = `Halo Smart Global Nusantara, saya ingin berkonsultasi.

*Nama:* ${form.name}
*Telepon:* ${form.phone}
*Email:* ${form.email}
*Topik:* ${form.topic}

*Pesan:*
${form.message}`;
    window.open(whatsappLink(text), '_blank');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-gold-50 p-8 text-center ring-1 ring-gold-200">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-white">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 className="font-serif text-xl font-bold text-navy-900">
          Permintaan Konsultasi Terkirim
        </h3>
        <p className="mt-2 text-sm text-navy-600">
          Tim kami akan segera menghubungi Anda melalui WhatsApp atau email.
          Terima kasih telah mempercayai Smart Global Nusantara.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setSubmitted(false);
          }}
          className="btn-outline mt-5"
        >
          Kirim Lagi
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800 ring-1 ring-amber-200">
          {error}
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="c-name">Nama Lengkap</label>
          <input
            id="c-name"
            type="text"
            required
            placeholder="Nama Anda"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="label" htmlFor="c-phone">Nomor WhatsApp</label>
          <input
            id="c-phone"
            type="tel"
            required
            placeholder="08xxxxxxxxxx"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="c-email">Email</label>
        <input
          id="c-email"
          type="email"
          required
          placeholder="email@domain.com"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          className="input-field"
        />
      </div>

      <div>
        <label className="label" htmlFor="c-topic">Topik Konsultasi</label>
        <select
          id="c-topic"
          value={form.topic}
          onChange={(e) => update('topic', e.target.value)}
          className="input-field"
        >
          {topics.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="c-message">Pesan</label>
        <textarea
          id="c-message"
          required
          rows={4}
          placeholder="Ceritakan kebutuhan Anda..."
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          className="input-field resize-none"
        />
      </div>

      <button type="submit" disabled={saving} className="btn-primary w-full disabled:opacity-50">
        {saving ? 'Menyimpan...' : 'Kirim via WhatsApp'}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.992c-.003 5.45-4.437 9.886-9.886 9.886zm8.413-18.299A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </button>
      <p className="text-center text-xs text-navy-500">
        Dengan mengirim, Anda akan diarahkan ke WhatsApp tim kami.
      </p>
    </form>
  );
}
