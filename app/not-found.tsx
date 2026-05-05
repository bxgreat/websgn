import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden gradient-navy text-white">
      <div className="absolute inset-0 pattern-dots opacity-30" aria-hidden />
      <div className="relative container-custom py-20 text-center">
        <p className="font-serif text-7xl font-bold text-gold-400 md:text-9xl">404</p>
        <h1 className="mt-4 font-serif text-3xl font-bold md:text-5xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-navy-200">
          Sepertinya halaman yang Anda cari sudah berpindah atau tidak pernah ada.
          Mari kembali ke beranda atau jelajahi katalog buku kami.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-gold">
            Kembali ke Beranda
          </Link>
          <Link
            href="/katalog"
            className="btn border-2 border-white/30 text-white hover:bg-white hover:text-navy-900"
          >
            Lihat Katalog
          </Link>
        </div>
      </div>
    </section>
  );
}
