'use client';

import { useState } from 'react';
import { whatsappLink } from '@/lib/site';

interface FormState {
  name: string;
  phone: string;
  email: string;
  title: string;
  genre: string;
  pages: string;
  synopsis: string;
  package: string;
  agreed: boolean;
}

const initial: FormState = {
  name: '',
  phone: '',
  email: '',
  title: '',
  genre: 'Fiksi',
  pages: '',
  synopsis: '',
  package: 'Paket Reguler',
  agreed: false,
};

const genres = [
  'Fiksi',
  'Non-Fiksi',
  'Anak',
  'Akademik / Buku Ajar',
  'Religi',
  'Biografi / Memoar',
  'Puisi & Sastra',
  'Bisnis & Self-Improvement',
  'Lainnya',
];

const packages = [
  'Paket Hemat',
  'Paket Reguler',
  'Paket Premium',
  'Konsultasi Dulu',
];

export default function ManuscriptForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agreed) return;
    const text = `Halo Smart Global Nusantara, saya ingin mengirim naskah.

*DATA PENULIS*
Nama: ${form.name}
Telepon: ${form.phone}
Email: ${form.email}

*DATA NASKAH*
Judul: ${form.title}
Genre: ${form.genre}
Jumlah halaman: ${form.pages}
Paket diminati: ${form.package}

*Sinopsis:*
${form.synopsis}`;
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
          Naskah Berhasil Dikirim
        </h3>
        <p className="mt-2 text-sm text-navy-600">
          Tim editorial akan meninjau naskah Anda dalam 3–7 hari kerja dan
          menghubungi Anda untuk diskusi lebih lanjut. Kirim file naskah lengkap
          melalui WhatsApp atau email <strong>redaksi@smartglobalnusantara.id</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setSubmitted(false);
          }}
          className="btn-outline mt-5"
        >
          Kirim Naskah Lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset className="space-y-4">
        <legend className="font-serif text-lg font-bold text-navy-900">
          Data Penulis
        </legend>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="m-name">Nama Lengkap</label>
            <input
              id="m-name" type="text" required
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              className="input-field" placeholder="Nama Anda"
            />
          </div>
          <div>
            <label className="label" htmlFor="m-phone">WhatsApp</label>
            <input
              id="m-phone" type="tel" required
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              className="input-field" placeholder="08xxxxxxxxxx"
            />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="m-email">Email</label>
          <input
            id="m-email" type="email" required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="input-field" placeholder="email@domain.com"
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-navy-100 pt-5">
        <legend className="font-serif text-lg font-bold text-navy-900">
          Detail Naskah
        </legend>
        <div>
          <label className="label" htmlFor="m-title">Judul Naskah</label>
          <input
            id="m-title" type="text" required
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            className="input-field" placeholder="Judul buku Anda"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="m-genre">Genre / Kategori</label>
            <select
              id="m-genre" value={form.genre}
              onChange={(e) => update('genre', e.target.value)}
              className="input-field"
            >
              {genres.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="m-pages">Estimasi Jumlah Halaman</label>
            <input
              id="m-pages" type="number" min="1" required
              value={form.pages}
              onChange={(e) => update('pages', e.target.value)}
              className="input-field" placeholder="contoh: 150"
            />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="m-synopsis">Sinopsis Singkat</label>
          <textarea
            id="m-synopsis" required rows={5}
            value={form.synopsis}
            onChange={(e) => update('synopsis', e.target.value)}
            className="input-field resize-none"
            placeholder="Ringkasan isi naskah, target pembaca, dan keunggulan buku Anda..."
          />
        </div>
        <div>
          <label className="label" htmlFor="m-package">Paket yang Diminati</label>
          <select
            id="m-package" value={form.package}
            onChange={(e) => update('package', e.target.value)}
            className="input-field"
          >
            {packages.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </fieldset>

      <label className="flex items-start gap-3 rounded-lg bg-navy-50 p-4">
        <input
          type="checkbox"
          required
          checked={form.agreed}
          onChange={(e) => update('agreed', e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-navy-300 text-navy-700 focus:ring-navy-500"
        />
        <span className="text-sm text-navy-700">
          Saya menyatakan bahwa naskah ini adalah karya orisinal saya dan bersedia
          mengikuti proses editorial Smart Global Nusantara.
        </span>
      </label>

      <button type="submit" className="btn-gold w-full" disabled={!form.agreed}>
        Kirim Naskah
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"/>
          <polyline points="12 5 19 12 12 19"/>
        </svg>
      </button>
      <p className="text-center text-xs text-navy-500">
        Setelah submit, kami akan memandu Anda mengirim file naskah lengkap melalui WhatsApp atau email.
      </p>
    </form>
  );
}
