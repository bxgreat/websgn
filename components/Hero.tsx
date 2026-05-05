import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-navy text-white">
      <div className="absolute inset-0 pattern-dots opacity-40" aria-hidden />
      <div
        className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative container-custom grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-8">
        <div className="animate-slide-up">
          <span className="badge !bg-white/10 !text-gold-300 !ring-gold-500/30">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Penerbit Resmi · Anggota IKAPI
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
            Wujudkan Buku Impian Anda{' '}
            <span className="text-gradient-gold">Bersama Kami</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-100 md:text-lg">
            Smart Global Nusantara membantu penulis dari seluruh Indonesia
            menerbitkan karya berkualitas — mulai dari editing, desain, ISBN,
            cetak, hingga distribusi nasional.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/kirim-naskah" className="btn-gold">
              Kirim Naskah Sekarang
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <Link
              href="/layanan"
              className="btn border-2 border-white/30 text-white hover:bg-white hover:text-navy-900"
            >
              Lihat Layanan
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <Stat value="500+" label="Buku Terbit" />
            <Stat value="300+" label="Penulis" />
            <Stat value="10+" label="Tahun" />
          </div>
        </div>

        {/* Book stack illustration */}
        <div className="relative hidden lg:block">
          <div className="relative mx-auto h-[480px] w-[420px]">
            {/* Floating book 1 */}
            <div className="absolute left-0 top-8 h-72 w-52 rotate-[-8deg] animate-float rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 shadow-2xl ring-1 ring-gold-300/50">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-3 h-1 w-12 bg-navy-900" />
                <span className="font-serif text-xl font-bold text-navy-900">
                  Jejak Kata
                </span>
                <span className="mt-2 text-xs text-navy-800">
                  Antologi Puisi Nusantara
                </span>
                <div className="mt-auto h-1 w-16 bg-navy-900" />
              </div>
            </div>
            {/* Floating book 2 */}
            <div
              className="absolute right-0 top-0 h-80 w-56 rotate-[6deg] animate-float rounded-lg bg-gradient-to-br from-navy-100 to-white shadow-2xl ring-1 ring-navy-200"
              style={{ animationDelay: '1.2s' }}
            >
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-3 h-1 w-12 bg-gold-500" />
                <span className="font-serif text-xl font-bold text-navy-900">
                  Cahaya Nusantara
                </span>
                <span className="mt-2 text-xs text-navy-600">
                  Sejarah & Budaya
                </span>
                <div className="mt-auto h-1 w-16 bg-gold-500" />
              </div>
            </div>
            {/* Floating book 3 */}
            <div
              className="absolute bottom-0 left-12 h-64 w-48 rotate-[-3deg] animate-float rounded-lg bg-gradient-to-br from-navy-700 to-navy-900 shadow-2xl ring-1 ring-navy-500/30"
              style={{ animationDelay: '2.4s' }}
            >
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-3 h-1 w-12 bg-gold-400" />
                <span className="font-serif text-lg font-bold text-white">
                  Jiwa Penulis
                </span>
                <span className="mt-2 text-xs text-navy-200">
                  Memoar & Refleksi
                </span>
                <div className="mt-auto h-1 w-16 bg-gold-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-3xl font-bold text-gold-400 md:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-navy-200 md:text-sm">
        {label}
      </div>
    </div>
  );
}
