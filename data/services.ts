export interface Service {
  id: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  iconPath: string; // SVG path data
}

export const services: Service[] = [
  {
    id: 'editing',
    title: 'Editing & Proofreading',
    short: 'Naskah Anda dipoles oleh editor profesional.',
    description:
      'Tim editor berpengalaman akan menyempurnakan naskah Anda dari sisi tata bahasa, struktur, alur, hingga konsistensi gaya — tanpa menghilangkan suara khas penulis.',
    features: [
      'Editing substantif & developmental',
      'Copy editing & proofreading',
      'Pemeriksaan EYD terbaru',
      'Konsultasi alur dan struktur',
    ],
    iconPath:
      'M11 4H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4 M14.5 2.5a2.121 2.121 0 0 1 3 3L8 15l-4 1 1-4 9.5-9.5z',
  },
  {
    id: 'layout',
    title: 'Layout & Desain Cover',
    short: 'Desain profesional yang menjual sekaligus berkarakter.',
    description:
      'Desainer kami merancang tata letak isi buku yang nyaman dibaca dan cover yang memikat di rak toko maupun thumbnail e-commerce.',
    features: [
      'Layout isi (interior) profesional',
      'Desain cover original',
      'Tipografi yang dikurasi',
      'Mockup 3D untuk promosi',
    ],
    iconPath:
      'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  },
  {
    id: 'isbn',
    title: 'Pengurusan ISBN & Legalitas',
    short: 'Buku Anda terdaftar resmi di Perpustakaan Nasional.',
    description:
      'Kami mengurus pendaftaran ISBN, QRCBN, dan hak cipta agar karya Anda tercatat dan terlindungi secara hukum.',
    features: [
      'Pendaftaran ISBN/E-ISBN',
      'Sertifikat QRCBN',
      'Pendaftaran hak cipta (HKI)',
      'Sertifikat resmi penerbit',
    ],
    iconPath:
      'M9 12l2 2 4-4 M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c1.45 0 2.82.34 4.04.95',
  },
  {
    id: 'cetak',
    title: 'Cetak Buku Berkualitas',
    short: 'Cetak satuan hingga ribuan eksemplar dengan harga bersahabat.',
    description:
      'Bekerja sama dengan percetakan terbaik, kami menyediakan opsi cetak Print on Demand maupun cetak massal dengan kontrol kualitas ketat.',
    features: [
      'Print on Demand mulai 1 eksemplar',
      'Offset printing untuk volume besar',
      'Pilihan kertas berkualitas',
      'Finishing soft/hard cover',
    ],
    iconPath:
      'M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z',
  },
  {
    id: 'distribusi',
    title: 'Distribusi & Pemasaran',
    short: 'Buku Anda hadir di toko buku besar dan marketplace.',
    description:
      'Jaringan distribusi kami menjangkau toko buku besar, marketplace, dan platform digital — disertai strategi pemasaran agar buku Anda terlihat oleh pembaca yang tepat.',
    features: [
      'Distribusi ke Gramedia, Togamas, dll',
      'Marketplace: Shopee, Tokopedia, TikTok Shop',
      'Strategi promosi media sosial',
      'Bedah buku dan booklaunch',
    ],
    iconPath:
      'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
  },
  {
    id: 'ebook',
    title: 'Konversi E-book',
    short: 'Format digital siap di Google Play, iPusnas, dan platform global.',
    description:
      'Naskah Anda dikonversi ke format ePub, mobi, dan PDF interaktif untuk dijual di toko digital nasional maupun internasional.',
    features: [
      'Format ePub & Mobi terstandardisasi',
      'PDF interaktif & terindeks',
      'Distribusi ke Google Play Books',
      'iPusnas & marketplace lokal',
    ],
    iconPath:
      'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  },
];

export interface PublishingPackage {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export const packages: PublishingPackage[] = [
  {
    name: 'Paket Hemat',
    price: 'Mulai Rp 1.500.000',
    description:
      'Cocok untuk penulis pemula yang ingin menerbitkan karya pertamanya secara mandiri.',
    features: [
      'Editing dasar (proofread)',
      'Layout standar',
      'Desain cover template',
      'ISBN & QRCBN',
      'Cetak 5 eksemplar',
      'E-book PDF',
    ],
    cta: 'Pilih Paket',
  },
  {
    name: 'Paket Reguler',
    price: 'Mulai Rp 3.500.000',
    description:
      'Pilihan terpopuler dengan keseimbangan antara kualitas dan harga.',
    features: [
      'Editing substantif & proofread',
      'Layout custom',
      'Desain cover original',
      'ISBN, QRCBN & HKI',
      'Cetak 25 eksemplar',
      'E-book ePub & PDF',
      'Listing marketplace',
    ],
    highlight: true,
    cta: 'Pilih Paket',
  },
  {
    name: 'Paket Premium',
    price: 'Mulai Rp 7.500.000',
    description:
      'Layanan paripurna dengan distribusi nasional dan dukungan promosi.',
    features: [
      'Editing premium oleh senior editor',
      'Layout & cover eksklusif',
      'ISBN, QRCBN & HKI',
      'Cetak 100 eksemplar',
      'E-book multi-platform',
      'Distribusi Gramedia & marketplace',
      'Bedah buku online',
      'Paket promo media sosial',
    ],
    cta: 'Pilih Paket',
  },
];
