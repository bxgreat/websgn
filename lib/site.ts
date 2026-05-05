export const siteConfig = {
  name: 'Smart Global Nusantara',
  shortName: 'SGN',
  tagline: 'Penerbit Buku Profesional Indonesia',
  description:
    'Wujudkan buku impian Anda bersama penerbit terpercaya. Dari naskah hingga distribusi, kami menemani perjalanan literasi Anda.',
  url: 'https://smartglobalnusantara.id',
  /**
   * Logo brand.
   *
   * Untuk MENGGANTI LOGO:
   *   1. Taruh file logo di folder `public/`, misalnya: public/logo.png
   *   2. Set `logo.src` di bawah ke "/logo.png" (atau path file Anda).
   *   3. Atur `showText: false` jika logo sudah berisi nama brand,
   *      atau biarkan `true` untuk menampilkan teks di samping logo.
   *
   * Set `src: null` untuk pakai icon SVG default (buku navy + dot emas).
   */
  logo: {
    src: '/logo.png', // contoh: '/logo.png' atau '/logo.svg'
    alt: 'Smart Global Nusantara',
    showText: true, // tampilkan teks brand di samping logo
    /**
     * Teks brand yang muncul di samping logo (Navbar & Footer).
     * `primary` = baris atas (font serif besar)
     * `secondary` = baris bawah (uppercase, kecil, tracking lebar)
     * Set salah satunya ke string kosong jika tidak ingin ditampilkan.
     */
    brandPrimary: 'Smart Global Nusantara',
    brandSecondary: 'Wujudkan Karya Sebarkan Inspirasi',
  },
  whatsapp: '6281238555600', // ganti dengan nomor asli (format internasional tanpa +)
  whatsappMessage:
    'Halo Smart Global Nusantara, saya tertarik untuk berkonsultasi mengenai penerbitan buku.',
  email: 'smartglnusantara@gmail.com',
  phone: '+62 812-3855-5600',
  address: 'Jl. Kapas Gading Madya I/21 Surabaya',
  social: {
    instagram: 'https://instagram.com/smartglobalnusantara',
    facebook: 'https://facebook.com/smartglobalnusantara',
    youtube: 'https://youtube.com/@smartglobalnusantara',
    tiktok: 'https://tiktok.com/@smartglobalnusantara',
  },
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/tentang-kami', label: 'Tentang Kami' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/kirim-naskah', label: 'Kirim Naskah' },
  { href: '/blog', label: 'Blog' },
  { href: '/kontak', label: 'Kontak' },
];

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}
