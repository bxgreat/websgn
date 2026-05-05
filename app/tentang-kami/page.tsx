import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description:
    'Smart Global Nusantara adalah penerbit buku profesional di Indonesia yang berkomitmen menumbuhkan ekosistem literasi nusantara.',
};

const values = [
  {
    title: 'Integritas',
    desc: 'Kontrak adil, royalti transparan, komunikasi terbuka di setiap tahap.',
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
  {
    title: 'Kualitas',
    desc: 'Standar editorial tinggi tanpa kompromi pada setiap karya yang kami terbitkan.',
    iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  },
  {
    title: 'Kolaboratif',
    desc: 'Kami memperlakukan penulis sebagai mitra kreatif, bukan sekadar klien.',
    iconPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  },
  {
    title: 'Berkelanjutan',
    desc: 'Mendukung kelestarian lingkungan dengan opsi cetak ramah lingkungan.',
    iconPath: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z M2 21c0-3 1.85-5.36 5.08-6',
  },
];

const team = [
  { name: 'Andini Larasati', role: 'Founder & Pemimpin Redaksi', initials: 'AL' },
  { name: 'Reza Maulana', role: 'Senior Editor', initials: 'RM' },
  { name: 'Wulan Sari', role: 'Kepala Desain', initials: 'WS' },
  { name: 'Galih Pratama', role: 'Manajer Distribusi', initials: 'GP' },
];

const milestones = [
  { year: '2014', title: 'Awal Perjalanan', desc: 'Smart Global Nusantara berdiri di Jakarta dengan tim kecil berisi 4 orang.' },
  { year: '2017', title: 'Anggota IKAPI', desc: 'Resmi terdaftar sebagai anggota Ikatan Penerbit Indonesia.' },
  { year: '2019', title: '100 Buku Pertama', desc: 'Mencapai 100 judul buku terbit dengan distribusi nasional.' },
  { year: '2022', title: 'Ekspansi Digital', desc: 'Meluncurkan layanan e-book dan distribusi internasional.' },
  { year: '2024', title: '500+ Judul', desc: 'Lebih dari 500 buku terbit dan 300 penulis bergabung.' },
];

export default function TentangKamiPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Menumbuhkan Ekosistem Literasi Nusantara"
        description="Lebih dari satu dekade kami berdedikasi membantu penulis Indonesia mewujudkan karyanya menjadi buku berkualitas yang dibaca dan dibanggakan."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Tentang Kami' }]}
      />

      {/* Visi-Misi */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="badge">Cerita Kami</span>
              <h2 className="mt-4 section-title">
                Lahir dari Cinta pada Kata
              </h2>
              <p className="mt-5 text-base text-navy-600 md:text-lg leading-relaxed">
                Smart Global Nusantara berdiri pada 2014 dari sebuah keprihatinan
                sederhana: terlalu banyak naskah berkualitas yang tidak pernah
                sampai ke tangan pembaca karena hambatan teknis dan finansial.
              </p>
              <p className="mt-4 text-base text-navy-600 md:text-lg leading-relaxed">
                Kami hadir sebagai penerbit hibrida yang memadukan profesionalisme
                penerbit mayor dengan fleksibilitas self publishing — memberi
                penulis kontrol penuh atas karyanya, namun tetap didukung
                infrastruktur dan tim profesional.
              </p>
              <p className="mt-4 text-base text-navy-600 md:text-lg leading-relaxed">
                Hari ini, lebih dari 500 buku dan 300 penulis telah menjadi
                bagian dari perjalanan kami.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="card p-7 bg-gradient-to-br from-gold-50 to-white">
                <span className="font-serif text-3xl font-bold text-gold-600">Visi</span>
                <p className="mt-3 text-navy-700 leading-relaxed">
                  Menjadi penerbit terdepan di Indonesia yang melahirkan karya-karya
                  inspiratif dan menjangkau pembaca di seluruh dunia.
                </p>
              </div>
              <div className="card p-7 bg-gradient-to-br from-navy-50 to-white sm:mt-8">
                <span className="font-serif text-3xl font-bold text-navy-700">Misi</span>
                <ul className="mt-3 space-y-2 text-sm text-navy-700">
                  <li className="flex gap-2"><span className="text-gold-500">•</span> Mendukung penulis dengan layanan berkualitas tinggi.</li>
                  <li className="flex gap-2"><span className="text-gold-500">•</span> Memperluas akses literasi ke seluruh nusantara.</li>
                  <li className="flex gap-2"><span className="text-gold-500">•</span> Menjaga keberagaman karya & suara penulis.</li>
                  <li className="flex gap-2"><span className="text-gold-500">•</span> Menerapkan praktik penerbitan berkelanjutan.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Nilai-Nilai"
            title="Empat Pilar yang Memandu Kami"
            subtitle="Bukan sekadar slogan — ini kompas yang kami gunakan saat mengambil keputusan setiap hari."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-7 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl gradient-navy text-gold-400">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={v.iconPath} />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Perjalanan Kami"
            title="Satu Dekade Mendampingi Penulis"
          />
          <div className="mt-14 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold-200 -translate-x-1/2" aria-hidden />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex flex-col gap-6 md:gap-12 md:flex-row ${
                    i % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="card p-6">
                      <span className="font-serif text-3xl font-bold text-gradient-gold">{m.year}</span>
                      <h3 className="mt-2 font-serif text-xl font-bold text-navy-900">{m.title}</h3>
                      <p className="mt-2 text-navy-600">{m.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10">
                    <span className="flex h-4 w-4 rounded-full bg-gold-500 ring-4 ring-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Tim Inti"
            title="Orang-Orang di Balik Smart Global Nusantara"
            subtitle="Sebuah penerbit hanya sekuat tim editorialnya. Kenali wajah-wajah yang memastikan setiap buku terbit dengan kualitas terbaik."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="card p-6 text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full gradient-navy text-3xl font-serif font-bold text-gold-400 ring-4 ring-gold-100">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-navy-900">{member.name}</h3>
                <p className="text-sm text-gold-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
