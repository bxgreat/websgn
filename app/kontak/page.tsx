import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { siteConfig, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontak',
  description:
    'Hubungi tim Smart Global Nusantara untuk pertanyaan, kerja sama, atau konsultasi penerbitan buku.',
};

const contactItems = [
  {
    label: 'Alamat',
    value: siteConfig.address,
    iconPath: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  },
  {
    label: 'Telepon / WhatsApp',
    value: siteConfig.phone,
    href: whatsappLink(),
    iconPath: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  },
  {
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    iconPath: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6L12 13 2 6',
  },
  {
    label: 'WhatsApp',
    value: 'Chat langsung tim editor',
    href: whatsappLink(),
    iconPath: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z',
  },
];

const officeHours = [
  { day: 'Senin – Jumat', hours: '09.00 – 18.00 WIB' },
  { day: 'Sabtu', hours: '09.00 – 14.00 WIB' },
  { day: 'Minggu & Hari Libur', hours: 'Tutup' },
];

export default function KontakPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Mari Berbincang Tentang Buku Anda"
        description="Tim kami siap membantu menjawab pertanyaan, mendiskusikan kerja sama, atau memberikan konsultasi penerbitan."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Kontak' }]}
      />

      {/* Contact info cards */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-custom">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((it) => {
              const Inner = (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-navy text-gold-400">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={it.iconPath} />
                    </svg>
                  </div>
                  <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {it.label}
                  </span>
                  <p className="mt-1 font-medium text-navy-900">{it.value}</p>
                </>
              );
              return it.href ? (
                <a
                  key={it.label}
                  href={it.href}
                  target={it.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="card p-6 transition hover:bg-gold-50"
                >
                  {Inner}
                </a>
              ) : (
                <div key={it.label} className="card p-6">{Inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section bg-navy-50/50">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Form */}
            <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-navy-100 md:p-10">
              <span className="badge">Kirim Pesan</span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-navy-900 md:text-3xl">
                Punya Pertanyaan Spesifik?
              </h2>
              <p className="mt-3 text-navy-600">
                Isi formulir di bawah dan tim kami akan merespons dalam 1×24 jam pada hari kerja.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>

            {/* Side info */}
            <div className="space-y-6">
              <div className="card overflow-hidden">
                <div className="aspect-video w-full bg-navy-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.249069234478!2d106.81862!3d-6.244893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTQnNDEuNiJTIDEwNsKwNDknMDcuMCJF!5e0!3m2!1sid!2sid!4v0000000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Kantor Smart Global Nusantara"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold text-navy-900">
                    Kunjungi Kantor Kami
                  </h3>
                  <p className="mt-2 text-sm text-navy-600">{siteConfig.address}</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:gap-2 transition-all"
                  >
                    Petunjuk Arah
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </a>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="font-serif text-lg font-bold text-navy-900">
                  Jam Operasional
                </h3>
                <ul className="mt-4 space-y-3">
                  {officeHours.map((h) => (
                    <li key={h.day} className="flex items-center justify-between border-b border-navy-100 pb-2 last:border-0 last:pb-0">
                      <span className="text-sm font-medium text-navy-700">{h.day}</span>
                      <span className="text-sm text-navy-600">{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl gradient-navy p-6 text-white">
                <h3 className="font-serif text-lg font-bold">Konsultasi Cepat?</h3>
                <p className="mt-2 text-sm text-navy-100">
                  Chat langsung dengan tim kami via WhatsApp untuk respons paling cepat.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold mt-5"
                >
                  Chat WhatsApp
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.992c-.003 5.45-4.437 9.886-9.886 9.886zm8.413-18.299A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
