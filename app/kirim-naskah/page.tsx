import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ManuscriptForm from '@/components/ManuscriptForm';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Kirim Naskah',
  description:
    'Kirimkan naskah Anda dan biarkan tim editorial Smart Global Nusantara membantu mewujudkannya menjadi buku berkualitas.',
};

const requirements = [
  {
    title: 'Naskah Orisinal',
    desc: 'Karya asli yang belum pernah diterbitkan & bebas plagiarisme.',
    iconPath: 'M9 12l2 2 4-4 M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c1.45 0 2.82.34 4.04.95',
  },
  {
    title: 'Format Standar',
    desc: 'Microsoft Word (.docx), font Times/Garamond 12pt, spasi 1.5.',
    iconPath: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6',
  },
  {
    title: 'Sinopsis Lengkap',
    desc: 'Ringkasan isi 1–2 halaman serta target pembaca.',
    iconPath: 'M11 4H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4 M14.5 2.5a2.121 2.121 0 0 1 3 3L8 15l-4 1 1-4 9.5-9.5z',
  },
  {
    title: 'Profil Penulis',
    desc: 'Biodata singkat, foto, dan riwayat menulis (jika ada).',
    iconPath: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  },
];

const steps = [
  { title: 'Kirim Formulir', desc: 'Lengkapi formulir di halaman ini dan kirim sinopsis.' },
  { title: 'Review Editorial', desc: 'Tim editor mengevaluasi naskah dalam 3–7 hari kerja.' },
  { title: 'Diskusi & Penawaran', desc: 'Konsultasi paket dan jadwal yang sesuai untuk Anda.' },
  { title: 'Tanda Tangan Kontrak', desc: 'Kontrak adil dan transparan, hak cipta tetap milik penulis.' },
  { title: 'Proses Produksi', desc: 'Editing, layout, desain cover, hingga ISBN dan cetak.' },
  { title: 'Buku Terbit', desc: 'Distribusi ke toko buku, marketplace, dan platform digital.' },
];

export default function KirimNaskahPage() {
  return (
    <>
      <PageHero
        eyebrow="Kirim Naskah"
        title="Saatnya Naskah Anda Dibaca Dunia"
        description="Kami percaya, setiap penulis layak mendapat kesempatan menerbitkan karyanya. Mulai prosesnya dengan mengirim naskah hari ini."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Kirim Naskah' }]}
      />

      {/* Requirements */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <span className="badge">Sebelum Mengirim</span>
            <h2 className="mt-4 section-title">Pastikan Naskah Anda Memenuhi Syarat Berikut</h2>
            <p className="section-subtitle mt-4">
              Empat hal sederhana yang akan mempercepat proses review naskah Anda.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {requirements.map((r) => (
              <div key={r.title} className="card p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={r.iconPath} />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-base font-bold text-navy-900">{r.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Steps */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-navy-100 md:p-10">
                <h2 className="font-serif text-2xl font-bold text-navy-900 md:text-3xl">
                  Formulir Kirim Naskah
                </h2>
                <p className="mt-2 text-navy-600">
                  Isi data di bawah ini. Tim kami akan menghubungi Anda untuk
                  diskusi lanjutan dan pengiriman file naskah lengkap.
                </p>
                <div className="mt-7">
                  <ManuscriptForm />
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-28">
                <span className="badge">Proses</span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-navy-900">
                  Apa yang Terjadi Setelah Anda Kirim?
                </h3>
                <ol className="mt-6 space-y-5">
                  {steps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full gradient-navy font-serif text-sm font-bold text-gold-400 ring-4 ring-white">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h4 className="font-semibold text-navy-900">{step.title}</h4>
                        <p className="mt-1 text-sm text-navy-600">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 rounded-xl bg-gold-50 p-5 ring-1 ring-gold-200">
                  <h4 className="font-serif text-lg font-bold text-navy-900">
                    💡 Tips dari Editor
                  </h4>
                  <p className="mt-2 text-sm text-navy-700">
                    Sertakan satu paragraf tentang siapa target pembaca dan keunggulan
                    buku Anda. Ini membantu tim editorial memahami posisi karya Anda di pasar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
