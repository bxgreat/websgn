export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[]; // paragraphs
  category: string;
  author: string;
  publishedAt: string; // ISO
  readMinutes: number;
  coverGradient: string;
  coverTextColor: 'light' | 'dark';
}

export const blogCategories = ['Semua', 'Tips Menulis', 'Industri Buku', 'Inspirasi', 'Self Publishing'];

export const blogPosts: BlogPost[] = [
  {
    slug: '7-langkah-mulai-menulis-buku-pertama',
    title: '7 Langkah Memulai Menulis Buku Pertama Anda',
    excerpt:
      'Bingung memulai dari mana? Ikuti tujuh langkah praktis ini untuk menyusun naskah pertama Anda dari nol hingga siap dikirim ke penerbit.',
    content: [
      'Menulis buku pertama sering kali terasa seperti pekerjaan raksasa. Padahal jika dipecah menjadi tahapan-tahapan kecil, prosesnya jauh lebih mudah dikelola.',
      'Pertama, tentukan ide besar buku Anda. Apa pesan utama yang ingin disampaikan? Siapa pembaca yang Anda bayangkan? Pertanyaan-pertanyaan ini akan menjadi fondasi seluruh naskah.',
      'Kedua, susun outline atau kerangka tulisan. Jangan langsung menulis bab demi bab tanpa peta. Outline membantu Anda melihat keseluruhan struktur buku sekaligus mendeteksi celah lebih awal.',
      'Ketiga, tetapkan target harian. Bahkan 300 kata per hari konsisten lebih baik daripada 5.000 kata sekali sebulan. Konsistensi mengalahkan ledakan inspirasi yang sporadis.',
      'Keempat, izinkan draf pertama berantakan. Tugas draf pertama hanyalah ada — bukan sempurna. Anda akan memperbaikinya nanti pada tahap revisi.',
      'Kelima, lakukan revisi mandiri. Endapkan naskah seminggu, lalu baca ulang dengan mata segar. Anda akan kaget seberapa banyak yang ingin Anda ubah.',
      'Keenam, minta umpan balik dari beta reader. Pilih 2–3 orang yang mewakili target pembaca Anda dan minta masukan jujur.',
      'Ketujuh, kirim ke penerbit profesional. Tim editorial akan membantu menyempurnakan naskah sebelum diterbitkan ke publik.',
    ],
    category: 'Tips Menulis',
    author: 'Tim Redaksi SGN',
    publishedAt: '2026-04-22',
    readMinutes: 6,
    coverGradient: 'linear-gradient(135deg, #d4a017 0%, #b27d10 100%)',
    coverTextColor: 'dark',
  },
  {
    slug: 'self-publishing-vs-penerbit-mayor',
    title: 'Self Publishing vs Penerbit Mayor: Mana yang Tepat?',
    excerpt:
      'Memahami kelebihan dan kekurangan kedua jalur penerbitan akan membantu Anda memilih yang paling sesuai dengan tujuan karier kepenulisan.',
    content: [
      'Banyak penulis pemula bingung memilih antara self publishing dan penerbit mayor. Sebenarnya, keduanya tidak saling meniadakan — pilih yang paling cocok dengan tujuan Anda saat ini.',
      'Penerbit mayor menawarkan kredibilitas, tim profesional, dan distribusi luas. Namun proses seleksi naskah biasanya panjang dan royalti per eksemplar relatif kecil.',
      'Self publishing memberi kontrol penuh atas proses kreatif, jadwal terbit, dan struktur keuntungan. Tantangannya, semua aspek — editing, desain, pemasaran — menjadi tanggung jawab penulis.',
      'Penerbit hibrida seperti Smart Global Nusantara memadukan keuntungan keduanya: penulis tetap memegang kontrol, namun didukung tim profesional untuk editing, desain, hingga distribusi nasional.',
    ],
    category: 'Industri Buku',
    author: 'Andini Larasati',
    publishedAt: '2026-04-15',
    readMinutes: 5,
    coverGradient: 'linear-gradient(135deg, #16264c 0%, #081024 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'kebiasaan-penulis-produktif',
    title: '5 Kebiasaan Penulis Paling Produktif',
    excerpt:
      'Apa yang membedakan penulis yang menerbitkan satu buku setahun dengan yang menerbitkan satu dekade sekali? Lima kebiasaan ini.',
    content: [
      'Produktivitas dalam menulis bukan tentang bakat, tetapi tentang kebiasaan. Berikut lima yang paling sering muncul pada penulis-penulis produktif.',
      'Pertama, mereka menulis pada jam yang sama setiap hari. Otak kita menyukai ritme. Menulis di jam yang sama membentuk semacam saklar otomatis yang membuat fase pemanasan jauh lebih cepat.',
      'Kedua, mereka memisahkan menulis dan mengedit. Mencoba menyempurnakan kalimat saat draf membuat tulisan macet. Tulis dulu, sempurnakan kemudian.',
      'Ketiga, mereka membaca lebih banyak daripada menulis. Bahan bakar tulisan berkualitas adalah bacaan berkualitas.',
      'Keempat, mereka mencatat ide kapan pun datang. Buku saku, aplikasi catatan, atau perekam suara — apa pun, asal ide tidak menguap.',
      'Kelima, mereka menyelesaikan apa yang dimulai. Terlalu banyak naskah setengah jadi adalah racun bagi kepercayaan diri penulis.',
    ],
    category: 'Inspirasi',
    author: 'Reza Maulana',
    publishedAt: '2026-04-08',
    readMinutes: 4,
    coverGradient: 'linear-gradient(135deg, #4d6aa6 0%, #1f3567 100%)',
    coverTextColor: 'light',
  },
  {
    slug: 'memilih-judul-buku-yang-menjual',
    title: 'Cara Memilih Judul Buku yang Menjual',
    excerpt:
      'Judul yang tepat bisa melipatgandakan peluang buku Anda diambil dari rak. Pelajari prinsip-prinsipnya di sini.',
    content: [
      'Judul adalah salesman pertama buku Anda. Sebelum pembaca membaca satu kalimat pun, mereka sudah menilai berdasarkan judul.',
      'Judul yang baik biasanya memenuhi tiga syarat: spesifik, memikat, dan janji yang jelas. Hindari judul yang terlalu umum seperti "Tentang Cinta" — kalah dengan ratusan buku serupa.',
      'Untuk non-fiksi, sertakan manfaat konkret. "Selesaikan Skripsi dalam 90 Hari" lebih menarik daripada "Panduan Skripsi".',
      'Untuk fiksi, mainkan emosi dan rasa penasaran. Judul-judul terbaik sering kali memunculkan pertanyaan di kepala pembaca.',
      'Uji coba beberapa kandidat judul ke calon pembaca sebelum mengunci satu pilihan. Data sederhana ini sangat berharga.',
    ],
    category: 'Tips Menulis',
    author: 'Galih Pratama',
    publishedAt: '2026-03-30',
    readMinutes: 5,
    coverGradient: 'linear-gradient(135deg, #eec754 0%, #d4a017 100%)',
    coverTextColor: 'dark',
  },
  {
    slug: 'panduan-isbn-untuk-penulis-pemula',
    title: 'Panduan Lengkap ISBN untuk Penulis Pemula',
    excerpt:
      'Apa itu ISBN, bagaimana cara mendapatkannya, dan mengapa penting bagi setiap buku yang Anda terbitkan?',
    content: [
      'ISBN (International Standard Book Number) adalah kode 13 digit yang menjadi identitas unik sebuah buku di seluruh dunia.',
      'Tanpa ISBN, buku Anda sulit terdaftar di toko buku besar maupun marketplace tertentu. ISBN juga menjadi syarat pendaftaran ke Perpustakaan Nasional.',
      'Untuk mendapatkan ISBN, Anda perlu menerbitkan buku melalui penerbit yang terdaftar di Perpustakaan Nasional. Proses ini biasanya memakan waktu 3–7 hari kerja.',
      'Smart Global Nusantara mengurus ISBN, QRCBN, hingga sertifikat hak cipta dalam satu paket layanan, sehingga penulis dapat fokus pada karyanya.',
    ],
    category: 'Self Publishing',
    author: 'Tim Redaksi SGN',
    publishedAt: '2026-03-22',
    readMinutes: 4,
    coverGradient: 'linear-gradient(135deg, #ffffff 0%, #dae3f1 100%)',
    coverTextColor: 'dark',
  },
  {
    slug: 'membangun-personal-branding-penulis',
    title: 'Membangun Personal Branding sebagai Penulis',
    excerpt:
      'Buku bagus saja tidak cukup. Personal branding yang konsisten akan membantu Anda menjangkau pembaca yang tepat.',
    content: [
      'Di era media sosial, penulis bukan hanya pencipta karya — ia juga komunikator yang membangun relasi langsung dengan pembacanya.',
      'Mulailah dengan menentukan tema atau niche yang konsisten. Apakah Anda dikenal sebagai penulis fiksi sejarah? Atau pakar self-improvement?',
      'Pilih satu atau dua platform yang paling sesuai dengan target pembaca Anda. Tidak perlu hadir di semua tempat — fokus pada kualitas, bukan jumlah platform.',
      'Bagikan proses kreatif Anda. Pembaca menyukai cerita di balik buku. Behind the scenes sering kali lebih menarik daripada promosi langsung.',
      'Konsistensi mengalahkan intensitas. Posting tiga kali seminggu selama setahun lebih efektif daripada satu burst lalu hilang berbulan-bulan.',
    ],
    category: 'Inspirasi',
    author: 'Sinta Maharani',
    publishedAt: '2026-03-15',
    readMinutes: 6,
    coverGradient: 'linear-gradient(135deg, #b27d10 0%, #623c17 100%)',
    coverTextColor: 'light',
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
