import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTASection from '@/components/CTASection';
import ConsultationForm from '@/components/ConsultationForm';
import { services, packages } from '@/data/services';

export const metadata: Metadata = {
  title: 'Layanan Penerbitan',
  description:
    'Layanan penerbitan lengkap: editing, layout, ISBN, cetak, distribusi, hingga e-book. Pilih paket yang sesuai dengan kebutuhan Anda.',
};

export default function LayananPage() {
  return (
    <>
      <PageHero
        eyebrow="Layanan"
        title="Layanan Penerbitan dari Naskah hingga Pembaca"
        description="Pilih layanan a la carte atau paket lengkap. Kami menyesuaikan ruang lingkup dengan kebutuhan dan anggaran Anda."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Layanan' }]}
      />

      {/* Services list */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Layanan Lengkap"
            title="Enam Layanan Utama"
            subtitle="Dipoles oleh tim profesional yang sudah menerbitkan ratusan buku berkualitas."
          />
          <div className="mt-14 grid gap-8">
            {services.map((s, i) => (
              <article
                id={s.id}
                key={s.id}
                className={`card overflow-hidden grid gap-8 p-8 md:p-10 lg:grid-cols-5 lg:gap-12 ${
                  i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div className="lg:col-span-2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-navy text-gold-400 shadow-lg">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={s.iconPath} />
                    </svg>
                  </div>
                  <span className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-gold-600">
                    Layanan {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-navy-900 md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-navy-600 leading-relaxed">
                    {s.description}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:border-l lg:border-navy-100 lg:pl-12">
                  <h4 className="font-semibold text-navy-900 mb-4">
                    Yang Anda Dapatkan
                  </h4>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gold-500 text-white">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        </span>
                        <span className="text-sm text-navy-700">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/kirim-naskah"
                    className="btn-outline mt-7"
                  >
                    Diskusikan Kebutuhan
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Paket Penerbitan"
            title="Pilih Paket yang Sesuai"
            subtitle="Tiga paket fleksibel untuk berbagai kebutuhan dan anggaran. Tetap bisa di-custom."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl bg-white p-8 transition ${
                  p.highlight
                    ? 'shadow-xl ring-2 ring-gold-500 lg:scale-105'
                    : 'shadow-sm ring-1 ring-navy-100 hover:shadow-lg'
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-navy-900 shadow">
                    Paling Populer
                  </span>
                )}
                <h3 className="font-serif text-2xl font-bold text-navy-900">{p.name}</h3>
                <p className="mt-2 font-serif text-3xl font-bold text-gold-600">
                  {p.price}
                </p>
                <p className="mt-3 text-sm text-navy-600">{p.description}</p>
                <ul className="mt-6 space-y-3 border-t border-navy-100 pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gold-500 text-white">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </span>
                      <span className="text-navy-700">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/kirim-naskah"
                  className={`mt-7 w-full ${p.highlight ? 'btn-gold' : 'btn-primary'}`}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-navy-500">
            Butuh paket khusus? <Link href="/kontak" className="font-semibold text-gold-600 hover:underline">Hubungi tim kami</Link> untuk penawaran personal.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="FAQ"
            title="Pertanyaan yang Sering Ditanyakan"
          />
          <div className="mt-12 mx-auto max-w-3xl space-y-3">
            {[
              {
                q: 'Berapa lama proses dari naskah hingga buku terbit?',
                a: 'Rata-rata 6–10 minggu, tergantung tingkat kompleksitas naskah, paket yang dipilih, dan jumlah revisi yang dibutuhkan.',
              },
              {
                q: 'Apakah hak cipta tetap milik penulis?',
                a: 'Ya. Hak cipta sepenuhnya milik penulis. Kami hanya memperoleh hak distribusi sesuai yang disepakati dalam kontrak.',
              },
              {
                q: 'Bagaimana skema royalti?',
                a: 'Royalti standar kami antara 10–25% tergantung paket dan jenis distribusi. Detail lengkap akan dijelaskan saat konsultasi.',
              },
              {
                q: 'Bisakah saya hanya menggunakan satu layanan, misalnya editing saja?',
                a: 'Tentu. Layanan kami fleksibel dan bisa dipilih a la carte sesuai kebutuhan Anda.',
              },
              {
                q: 'Apakah saya bisa ikut menentukan desain cover?',
                a: 'Sangat bisa. Desainer kami akan berdiskusi dengan Anda hingga 3 revisi untuk mendapatkan cover yang Anda sukai.',
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group rounded-xl bg-navy-50/60 p-5 transition hover:bg-navy-50"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy-900">
                  <span>{item.q}</span>
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white text-navy-700 transition group-open:rotate-45">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"/>
                      <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-sm text-navy-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="badge">Konsultasi Gratis</span>
              <h2 className="mt-4 section-title">Belum Yakin Paket Mana?</h2>
              <p className="mt-4 text-navy-600 md:text-lg">
                Ceritakan rencana buku Anda dan tim kami akan merekomendasikan
                pendekatan terbaik — gratis, tanpa komitmen.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-navy-100 md:p-8">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
