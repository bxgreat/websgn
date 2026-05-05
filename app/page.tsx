import Link from 'next/link';
import Hero from '@/components/Hero';
import SectionHeader from '@/components/SectionHeader';
import BookCard from '@/components/BookCard';
import ConsultationForm from '@/components/ConsultationForm';
import CTASection from '@/components/CTASection';
import { getPublicBooks } from '@/lib/public-books';
import { getPublishedPosts } from '@/lib/public-blog';
import { services } from '@/data/services';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const allBooks = getPublicBooks();
  // Take up to 4 most recent published books as "featured" on the home page.
  const featured = allBooks.slice(0, 4);
  const latestBlog = getPublishedPosts().slice(0, 3);

  return (
    <>
      <Hero />

      {/* Why us */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Kenapa Kami"
            title="Penerbit yang Tumbuh Bersama Penulis"
            subtitle="Kami percaya, di balik setiap buku berkualitas ada penulis yang didukung penuh — bukan sekadar dilayani."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Kualitas Editorial',
                desc: 'Editor senior berpengalaman memoles naskah tanpa menghilangkan suara Anda.',
                iconPath: 'M12 6v6l4 2 M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z',
              },
              {
                title: 'Distribusi Nasional',
                desc: 'Hadir di Gramedia, Togamas, marketplace, hingga e-book global.',
                iconPath: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
              },
              {
                title: 'Transparan',
                desc: 'Royalti jelas, kontrak adil, laporan penjualan periodik.',
                iconPath: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
              },
              {
                title: 'Dukungan Pemasaran',
                desc: 'Strategi promo, bedah buku, dan paket media sosial siap pakai.',
                iconPath: 'M3 11l18-5v12L3 13z M11.6 16.8a3 3 0 1 1-5.8-1.6',
              },
            ].map((f) => (
              <div key={f.title} className="card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={f.iconPath} />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold text-navy-900">{f.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionHeader
                eyebrow="Layanan"
                title="Solusi Penerbitan dari A sampai Z"
                subtitle="Pilih layanan a la carte atau paket lengkap. Kami menyesuaikan dengan kebutuhan dan anggaran Anda."
                align="left"
              />
            </div>
            <Link href="/layanan" className="btn-outline">
              Lihat Semua Layanan
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <div key={s.id} className="group card p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-navy text-gold-400 transition-transform group-hover:scale-110">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.iconPath} />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{s.short}</p>
                <Link
                  href={`/layanan#${s.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:gap-2 transition-all"
                >
                  Pelajari
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured books */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionHeader
                eyebrow="Katalog Pilihan"
                title="Buku-Buku yang Sedang Banyak Dibicarakan"
                subtitle="Pilihan editor dari berbagai genre — dari sastra, akademik, bisnis, hingga buku anak."
                align="left"
              />
            </div>
            <Link href="/katalog" className="btn-outline">
              Lihat Katalog Lengkap
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Proses Penerbitan"
            title="Lima Langkah, Buku Anda Siap Terbit"
            subtitle="Setiap langkah dipandu oleh tim profesional. Anda fokus berkarya, kami yang mengurus sisanya."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {[
              { num: '01', title: 'Kirim Naskah', desc: 'Submit naskah dan sinopsis melalui formulir.' },
              { num: '02', title: 'Review & Konsultasi', desc: 'Tim editorial mengevaluasi dalam 3–7 hari.' },
              { num: '03', title: 'Editing & Desain', desc: 'Naskah disempurnakan, cover dirancang.' },
              { num: '04', title: 'Cetak & ISBN', desc: 'Cetak buku, daftar ISBN, QRCBN, dan HKI.' },
              { num: '05', title: 'Distribusi', desc: 'Buku didistribusikan ke toko & marketplace.' },
            ].map((step, i) => (
              <div key={step.num} className="relative">
                <div className="card p-6 h-full">
                  <span className="font-serif text-3xl font-bold text-gradient-gold">{step.num}</span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-navy-600">{step.desc}</p>
                </div>
                {i < 4 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 text-gold-500">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Testimoni"
            title="Cerita dari Penulis Kami"
            subtitle="Lebih dari 300 penulis telah menerbitkan karyanya bersama kami. Berikut sebagian cerita mereka."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Dr. Bambang Wirawan',
                role: 'Penulis "Cahaya Nusantara"',
                quote:
                  'Tim editor SGN sangat detail dan komunikatif. Buku saya selesai tepat waktu dan kualitasnya melampaui ekspektasi.',
              },
              {
                name: 'Sinta Maharani',
                role: 'Novelis',
                quote:
                  'Saya menghargai bagaimana SGN memperlakukan penulis sebagai mitra, bukan sekadar klien. Distribusinya juga luas.',
              },
              {
                name: 'Galih Pratama',
                role: 'Penulis Buku Bisnis',
                quote:
                  'Dari naskah berantakan sampai jadi buku yang masuk Gramedia, prosesnya transparan dan menyenangkan.',
              },
            ].map((t) => (
              <div key={t.name} className="card p-7">
                <svg className="text-gold-500" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.51.99-3.995 3.405-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.51.99-3.996 3.405-3.996 5.849h4v10h-10z"/>
                </svg>
                <p className="mt-4 text-navy-700 leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 border-t border-navy-100 pt-4">
                  <p className="font-semibold text-navy-900">{t.name}</p>
                  <p className="text-sm text-navy-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="badge">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                Konsultasi Gratis
              </span>
              <h2 className="mt-4 section-title">
                Punya Pertanyaan? Tim Kami Siap Membantu.
              </h2>
              <p className="mt-4 text-base text-navy-600 md:text-lg">
                Isi formulir di samping atau hubungi kami melalui WhatsApp. Tim
                editor akan merespons dalam 1×24 jam pada hari kerja.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { title: 'Konsultasi naskah & ide', icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
                  { title: 'Estimasi biaya & timeline', icon: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6v4H9z M9 14l2 2 4-4' },
                  { title: 'Pilihan paket penerbitan', icon: 'M16 16l4-4-4-4 M8 8l-4 4 4 4 M14 4l-4 16' },
                  { title: 'Strategi distribusi & promosi', icon: 'M3 11l18-5v12L3 13z M11.6 16.8a3 3 0 1 1-5.8-1.6' },
                ].map((it) => (
                  <div key={it.title} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gold-50 text-gold-600">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={it.icon} />
                      </svg>
                    </span>
                    <span className="font-medium text-navy-800 pt-1.5">{it.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-navy-100 md:p-8">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Latest blog */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionHeader
                eyebrow="Blog & Inspirasi"
                title="Bacaan untuk Penulis & Pembaca"
                subtitle="Tips, panduan, dan kisah seputar dunia penerbitan langsung dari tim editorial kami."
                align="left"
              />
            </div>
            <Link href="/blog" className="btn-outline">
              Lihat Semua Artikel
            </Link>
          </div>
          {latestBlog.length === 0 ? (
            <div className="mt-12 mx-auto max-w-xl rounded-2xl bg-navy-50 p-10 text-center">
              <p className="font-serif text-lg font-bold text-navy-900">
                Artikel sedang disiapkan
              </p>
              <p className="mt-2 text-sm text-navy-600">
                Tim editorial kami sedang menulis artikel-artikel inspiratif.
                Pantau halaman ini secara berkala.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latestBlog.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group card overflow-hidden flex flex-col"
                >
                  <div
                    className="relative aspect-[16/10] flex items-end p-6 transition-transform duration-500 group-hover:scale-105"
                    style={post.coverImage ? undefined : { background: post.coverGradient }}
                  >
                    {post.coverImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                    )}
                    <span
                      className={`relative text-xs font-bold uppercase tracking-wider ${
                        post.coverImage
                          ? 'text-white drop-shadow'
                          : post.coverTextColor === 'light'
                          ? 'text-white'
                          : 'text-navy-900'
                      }`}
                    >
                      {post.category}
                    </span>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="font-serif text-lg font-bold text-navy-900 line-clamp-2 group-hover:text-gold-600 transition">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm text-navy-600 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-3 text-xs text-navy-500">
                      <span>{new Date(post.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      <span>·</span>
                      <span>{post.readMinutes} menit baca</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
