'use client';

import { useState } from 'react';
import { whatsappLink } from '@/lib/site';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initial: FormState = { name: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);

  const update = (k: keyof FormState, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo Smart Global Nusantara!

*Nama:* ${form.name}
*Email:* ${form.email}
*Subjek:* ${form.subject}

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
        <h3 className="font-serif text-xl font-bold text-navy-900">Pesan Terkirim</h3>
        <p className="mt-2 text-sm text-navy-600">
          Terima kasih telah menghubungi kami. Tim akan merespons dalam 1×24 jam pada hari kerja.
        </p>
        <button
          type="button"
          onClick={() => { setForm(initial); setSubmitted(false); }}
          className="btn-outline mt-5"
        >
          Kirim Pesan Lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="k-name">Nama</label>
          <input
            id="k-name" type="text" required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="input-field" placeholder="Nama Anda"
          />
        </div>
        <div>
          <label className="label" htmlFor="k-email">Email</label>
          <input
            id="k-email" type="email" required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="input-field" placeholder="email@domain.com"
          />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="k-subject">Subjek</label>
        <input
          id="k-subject" type="text" required
          value={form.subject}
          onChange={(e) => update('subject', e.target.value)}
          className="input-field" placeholder="Pertanyaan tentang..."
        />
      </div>
      <div>
        <label className="label" htmlFor="k-message">Pesan</label>
        <textarea
          id="k-message" required rows={5}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          className="input-field resize-none"
          placeholder="Tulis pesan Anda..."
        />
      </div>
      <button type="submit" className="btn-primary w-full">
        Kirim Pesan
      </button>
    </form>
  );
}
