export interface Book {
  slug: string;
  title: string;
  author: string;
  category: string;
  price: number;
  pages: number;
  isbn: string;
  publishedYear: number;
  language: string;
  size: string;
  description: string;
  synopsis: string;
  reviews?: { name: string; rating: number; comment: string }[];
  coverGradient: string;
  coverTextColor: 'light' | 'dark';
  featured?: boolean;
}

export const bookCategories = [
  'Semua',
  'Fiksi',
  'Non-Fiksi',
  'Anak',
  'Akademik',
  'Religi',
  'Biografi',
  'Puisi',
  'Bisnis',
] as const;

export const books: Book[] = [
  {
    slug: 'jejak-kata-nusantara',
    title: 'Jejak Kata Nusantara',
    author: 'Ratna Permata',
    category: 'Puisi',
    price: 89000,
    pages: 196,
    isbn: '978-623-1234-01-2',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '14 × 20 cm',
    description:
      'Antologi puisi yang mengalir dari Sabang sampai Merauke, merangkai keindahan tanah air dalam bait-bait penuh makna.',
    synopsis:
      'Jejak Kata Nusantara mengajak pembaca menelusuri kembali keindahan Indonesia melalui 100 puisi pilihan. Setiap bait dirangkai dengan cermat oleh Ratna Permata, seorang penyair yang dikenal lewat kepekaannya terhadap budaya lokal. Buku ini cocok bagi pencinta sastra, mahasiswa, maupun pembaca umum yang ingin merenungi kekayaan tanah air dalam balutan kata.',
    reviews: [
      { name: 'Diah Ayu', rating: 5, comment: 'Bahasanya sangat puitis dan menyentuh. Wajib dibaca!' },
      { name: 'Ahmad Fauzi', rating: 4, comment: 'Cocok untuk mahasiswa sastra. Banyak referensi budaya lokal.' },
    ],
    coverGradient: 'linear-gradient(135deg, #d4a017 0%, #b27d10 100%)',
    coverTextColor: 'dark',
    featured: true,
  },
  {
    slug: 'cahaya-nusantara',
    title: 'Cahaya Nusantara',
    author: 'Dr. Bambang Wirawan',
    category: 'Non-Fiksi',
    price: 125000,
    pages: 320,
    isbn: '978-623-1234-02-9',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '15 × 23 cm',
    description:
      'Telaah mendalam tentang sejarah dan budaya kepulauan Indonesia dari masa pra-aksara hingga era modern.',
    synopsis:
      'Cahaya Nusantara adalah hasil riset bertahun-tahun oleh Dr. Bambang Wirawan tentang akar budaya bangsa. Dengan gaya tutur populer-akademik, buku ini memetakan perjalanan peradaban Nusantara — dari migrasi awal manusia, kerajaan-kerajaan maritim, hingga benturan budaya pada masa kolonial dan kebangkitan nasional.',
    reviews: [
      { name: 'Prof. Hartono', rating: 5, comment: 'Referensi penting bagi siapa pun yang mendalami sejarah Indonesia.' },
    ],
    coverGradient: 'linear-gradient(135deg, #f0f4fa 0%, #ffffff 100%)',
    coverTextColor: 'dark',
    featured: true,
  },
  {
    slug: 'jiwa-penulis',
    title: 'Jiwa Penulis',
    author: 'Andini Larasati',
    category: 'Biografi',
    price: 98000,
    pages: 240,
    isbn: '978-623-1234-03-6',
    publishedYear: 2023,
    language: 'Bahasa Indonesia',
    size: '14 × 21 cm',
    description:
      'Memoar perjalanan seorang penulis muda menemukan suaranya di tengah hiruk pikuk industri kreatif.',
    synopsis:
      'Andini Larasati membagikan perjuangannya menjadi penulis profesional, dari penolakan demi penolakan hingga karyanya akhirnya bersanding di rak-rak utama toko buku. Sebuah memoar yang inspiratif dan jujur untuk semua calon penulis.',
    coverGradient: 'linear-gradient(135deg, #16264c 0%, #081024 100%)',
    coverTextColor: 'light',
    featured: true,
  },
  {
    slug: 'matematika-ceria',
    title: 'Matematika Ceria untuk SD',
    author: 'Tim Kurikulum SGN',
    category: 'Anak',
    price: 75000,
    pages: 144,
    isbn: '978-623-1234-04-3',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '17 × 24 cm',
    description:
      'Buku pendamping matematika SD dengan ilustrasi penuh warna dan latihan interaktif.',
    synopsis:
      'Belajar matematika tidak lagi membosankan! Matematika Ceria menyajikan konsep-konsep dasar matematika SD dengan pendekatan visual, cerita, dan permainan. Cocok sebagai buku pendamping di rumah maupun sekolah.',
    coverGradient: 'linear-gradient(135deg, #eec754 0%, #d4a017 100%)',
    coverTextColor: 'dark',
  },
  {
    slug: 'manajemen-bisnis-modern',
    title: 'Manajemen Bisnis Modern',
    author: 'Prof. Dr. Hendra Wijaya',
    category: 'Akademik',
    price: 168000,
    pages: 412,
    isbn: '978-623-1234-05-0',
    publishedYear: 2023,
    language: 'Bahasa Indonesia',
    size: '17 × 24 cm',
    description:
      'Buku ajar manajemen yang memadukan teori klasik dengan studi kasus perusahaan Indonesia.',
    synopsis:
      'Ditulis untuk mahasiswa S1 dan S2 manajemen, buku ini menyajikan kerangka berpikir manajerial yang aplikatif. Setiap bab disertai studi kasus perusahaan-perusahaan Indonesia, sehingga pembaca tidak hanya memahami teori tetapi juga relevansinya dalam konteks lokal.',
    coverGradient: 'linear-gradient(135deg, #1f3567 0%, #0e1a36 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'cerita-malam-hujan',
    title: 'Cerita Malam Hujan',
    author: 'Reza Maulana',
    category: 'Fiksi',
    price: 92000,
    pages: 268,
    isbn: '978-623-1234-06-7',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '13 × 19 cm',
    description:
      'Kumpulan cerita pendek yang berlatar malam-malam panjang di kota tua Bandung.',
    synopsis:
      'Tujuh cerita pendek berlatar Bandung tempo dulu yang memadukan misteri, romansa, dan refleksi tentang kehilangan. Reza Maulana menulis dengan ritme yang lambat namun memikat, membangkitkan nostalgia akan kota dan masa lalu.',
    coverGradient: 'linear-gradient(135deg, #2f4a85 0%, #16264c 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'menapaki-langkah-iman',
    title: 'Menapaki Langkah Iman',
    author: 'Ustaz Faisal Rahman',
    category: 'Religi',
    price: 88000,
    pages: 220,
    isbn: '978-623-1234-07-4',
    publishedYear: 2023,
    language: 'Bahasa Indonesia',
    size: '14 × 20 cm',
    description:
      'Refleksi spiritual harian yang membantu pembaca memperdalam makna ibadah.',
    synopsis:
      'Disusun dalam 60 refleksi singkat, buku ini cocok dibaca setelah subuh atau menjelang tidur. Ustaz Faisal Rahman menyampaikan pesan-pesan keislaman dengan bahasa yang lembut dan kontekstual, jauh dari nada menggurui.',
    coverGradient: 'linear-gradient(135deg, #754815 0%, #391f08 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'startup-tanpa-modal-besar',
    title: 'Startup Tanpa Modal Besar',
    author: 'Galih Pratama',
    category: 'Bisnis',
    price: 115000,
    pages: 288,
    isbn: '978-623-1234-08-1',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '14 × 21 cm',
    description:
      'Panduan praktis membangun startup dari nol dengan strategi bootstrap yang teruji.',
    synopsis:
      'Berdasarkan pengalaman membangun tiga startup tanpa pendanaan luar, Galih Pratama membagikan kerangka kerja praktis: validasi ide, MVP murah, akuisisi pengguna organik, hingga skala. Dilengkapi template dan checklist siap pakai.',
    coverGradient: 'linear-gradient(135deg, #d4a017 0%, #8e5b10 100%)',
    coverTextColor: 'dark',
    featured: true,
  },
  {
    slug: 'embun-pagi-di-tepi-laut',
    title: 'Embun Pagi di Tepi Laut',
    author: 'Sinta Maharani',
    category: 'Fiksi',
    price: 95000,
    pages: 304,
    isbn: '978-623-1234-09-8',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '14 × 20 cm',
    description:
      'Novel romansa yang mengalun lembut di pesisir timur Indonesia, sarat akan harapan dan kehilangan.',
    synopsis:
      'Maya, seorang dokter muda yang baru saja kehilangan ayahnya, memutuskan kembali ke kampung halamannya di Larantuka. Di sana ia bertemu Reno, nelayan pendiam yang menyimpan luka serupa. Kisah keduanya berkelindan dengan budaya pesisir yang kaya dan misteri masa lalu keluarga Maya.',
    coverGradient: 'linear-gradient(135deg, #b1c1df 0%, #4d6aa6 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'panduan-menulis-skripsi',
    title: 'Panduan Praktis Menulis Skripsi',
    author: 'Dr. Lestari Handayani',
    category: 'Akademik',
    price: 110000,
    pages: 256,
    isbn: '978-623-1234-10-4',
    publishedYear: 2023,
    language: 'Bahasa Indonesia',
    size: '17 × 24 cm',
    description:
      'Panduan langkah demi langkah menyusun skripsi berkualitas — dari pemilihan topik hingga sidang.',
    synopsis:
      'Ditujukan bagi mahasiswa tingkat akhir, buku ini mengurai proses penulisan skripsi menjadi 10 tahapan terstruktur. Setiap bab dilengkapi contoh, kesalahan umum, dan tips dari para dosen pembimbing yang berpengalaman.',
    coverGradient: 'linear-gradient(135deg, #ffffff 0%, #dae3f1 100%)',
    coverTextColor: 'dark',
  },
  {
    slug: 'rumah-yang-bercerita',
    title: 'Rumah yang Bercerita',
    author: 'Bagas Santoso',
    category: 'Biografi',
    price: 102000,
    pages: 280,
    isbn: '978-623-1234-11-1',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '14 × 21 cm',
    description:
      'Kisah keluarga lintas generasi yang dirajut melalui setiap sudut rumah peninggalan kakek.',
    synopsis:
      'Bagas Santoso menyusuri sejarah keluarganya melalui rumah peninggalan sang kakek di Yogyakarta. Setiap ruangan menyimpan cerita tentang perjuangan, cinta, dan keputusan-keputusan yang membentuk siapa ia hari ini.',
    coverGradient: 'linear-gradient(135deg, #623c17 0%, #391f08 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'petualangan-si-kancil',
    title: 'Petualangan Si Kancil Modern',
    author: 'Wulan Sari & Tim',
    category: 'Anak',
    price: 68000,
    pages: 96,
    isbn: '978-623-1234-12-8',
    publishedYear: 2024,
    language: 'Bahasa Indonesia',
    size: '20 × 20 cm',
    description:
      'Reinterpretasi cerita Si Kancil yang dibumbui nilai-nilai literasi digital untuk anak masa kini.',
    synopsis:
      'Si Kancil kini hidup di kota besar dan menghadapi tantangan baru: hoaks, gadget, dan pertemanan online. Lewat 12 cerita pendek beserta ilustrasi penuh warna, anak-anak diajak berpikir kritis sambil tetap menghibur.',
    coverGradient: 'linear-gradient(135deg, #faf0c9 0%, #f5df8f 100%)',
    coverTextColor: 'dark',
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getRelatedBooks(slug: string, limit = 4): Book[] {
  const current = getBookBySlug(slug);
  if (!current) return [];
  return books
    .filter((b) => b.slug !== slug && b.category === current.category)
    .slice(0, limit);
}
