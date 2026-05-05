import Link from 'next/link';
import { whatsappLink } from '@/lib/site';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-custom py-16 md:py-20">
        <div className="relative overflow-hidden rounded-3xl gradient-navy p-10 md:p-16">
          <div className="absolute inset-0 pattern-dots opacity-30" aria-hidden />
          <div
            className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-8 md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
              <span className="badge !bg-white/10 !text-gold-300 !ring-gold-500/30">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                Konsultasi Gratis
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
                Siap Menerbitkan Buku Pertama Anda?
              </h2>
              <p className="mt-3 max-w-2xl text-navy-100">
                Tim editorial kami siap membantu mewujudkan karya Anda menjadi
                buku berkualitas yang bisa dibanggakan dan didistribusikan
                secara luas.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Link href="/kirim-naskah" className="btn-gold w-full md:w-auto">
                Kirim Naskah
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="btn border-2 border-white/30 text-white hover:bg-white hover:text-navy-900 w-full md:w-auto"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
