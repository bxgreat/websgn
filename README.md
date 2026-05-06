# Smart Global Nusantara 2

Website resmi penerbit buku **Smart Global Nusantara**, dibangun dengan **Next.js 14 (App Router)**, **TypeScript**, dan **Tailwind CSS**.

Desain mengusung palet warna **biru tua (navy)**, **emas (gold)**, dan **putih** — profesional, modern, dan elegan untuk industri penerbitan.

---

## Halaman

| URL | Halaman | Keterangan |
|-----|---------|------------|
| `/` | Home | Hero, layanan unggulan, katalog pilihan, proses, testimoni, blog terbaru, CTA |
| `/tentang-kami` | Tentang Kami | Visi-misi, nilai, timeline, tim |
| `/layanan` | Layanan Penerbitan | 6 layanan utama, 3 paket, FAQ, formulir konsultasi |
| `/katalog` | Katalog Buku | Filter kategori, pencarian, sorting |
| `/katalog/[slug]` | Detail Buku | Informasi buku, sinopsis, ulasan, buku terkait |
| `/kirim-naskah` | Kirim Naskah | Persyaratan, formulir submit, alur proses |
| `/blog` | Blog | Daftar artikel, filter kategori, featured post |
| `/blog/[slug]` | Detail Artikel | Konten artikel, share, artikel terkait |
| `/kontak` | Kontak | Info kontak, formulir, peta, jam operasional |
| `/[unknown]` | 404 | Halaman tidak ditemukan |

---

## Fitur Utama

- ✅ Navbar responsif dengan menu mobile
- ✅ Hero section animatif dengan ilustrasi tumpukan buku
- ✅ Katalog buku dengan kartu, filter kategori, pencarian, dan sorting
- ✅ Halaman detail buku dengan tata letak dua kolom & cover sticky
- ✅ Formulir konsultasi penerbitan (kirim ke WhatsApp)
- ✅ Formulir kirim naskah (data penulis + naskah, terintegrasi WhatsApp)
- ✅ Formulir kontak umum
- ✅ Tombol WhatsApp melayang dengan animasi ping
- ✅ Footer lengkap (brand, navigasi, layanan, kontak, sosial)
- ✅ Mobile friendly (breakpoint sm/md/lg/xl)
- ✅ SEO metadata per halaman
- ✅ 404 page custom
- ✅ Aksesibilitas dasar (semantic HTML, aria-labels, focus states)

---

## Struktur Folder

```
websgn/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (Navbar + Footer + WA button)
│   ├── page.tsx                  # Home
│   ├── globals.css               # Tailwind + custom utilities
│   ├── not-found.tsx             # 404
│   ├── tentang-kami/page.tsx
│   ├── layanan/page.tsx
│   ├── katalog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx       # Detail buku
│   ├── kirim-naskah/page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx       # Detail artikel
│   └── kontak/page.tsx
│
├── components/                   # Komponen reusable
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   ├── Hero.tsx
│   ├── PageHero.tsx              # Hero untuk halaman dalam
│   ├── SectionHeader.tsx
│   ├── BookCard.tsx
│   ├── CategoryFilter.tsx
│   ├── ConsultationForm.tsx
│   ├── ManuscriptForm.tsx
│   ├── ContactForm.tsx
│   ├── CTASection.tsx
│   └── WhatsAppButton.tsx
│
├── data/                         # Data dummy (bisa diganti CMS/API)
│   ├── books.ts
│   ├── services.ts
│   └── blog.ts
│
├── lib/
│   └── site.ts                   # Konfigurasi site, navLinks, helper WhatsApp
│
├── public/                       # Aset statis (favicon, gambar — opsional)
│
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## Instalasi & Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dev server
npm run dev
# buka http://localhost:3000

# 3. Build production
npm run build

# 4. Jalankan production
npm start
```

---

## Konfigurasi Cepat

Edit `lib/site.ts` untuk mengganti:

- `name`, `tagline`, `description`
- Nomor WhatsApp (`whatsapp` — format internasional tanpa `+`, contoh `6281234567890`)
- Email, telepon, alamat
- Link sosial media (Instagram, Facebook, YouTube, TikTok)

```ts
export const siteConfig = {
  name: 'Smart Global Nusantara',
  whatsapp: '6281234567890', // ⬅ Ganti dengan nomor asli
  email: 'redaksi@smartglobalnusantara.id',
  // ...
};
```

---

## Palet Warna

Warna disetel di `tailwind.config.ts`:

| Token | Warna | Penggunaan |
|-------|-------|------------|
| `navy-800` / `navy-900` | Biru tua | Background gelap, heading, CTA primer |
| `gold-500` / `gold-400` | Emas | Aksen, CTA gold, highlight |
| `white` | Putih | Background utama, kontras |
| `navy-50` / `navy-100` | Biru muda | Background section ringan |

Class utility custom: `gradient-navy`, `gradient-gold`, `text-gradient-gold`, `pattern-dots`.

---

## Mengganti Data

- **Buku**: edit `data/books.ts` — tambah/ubah array `books` (cover dibuat dengan CSS gradient, tidak perlu file gambar).
- **Layanan**: edit `data/services.ts`.
- **Blog**: edit `data/blog.ts`.

Semua data terstruktur dan diberi tipe TypeScript, sehingga IDE akan memberi auto-complete saat menambah entri.

---

## Admin Panel

Akses panel admin di **http://localhost:3000/admin** (otomatis redirect ke login bila belum sign-in).

### Default kredensial

```
Username: admin
Password: admin123
```

> **Penting**: Ganti password setelah login pertama. Hash bcrypt-nya disimpan di `data/db/admins.json`. Untuk mengganti: hapus file tersebut (akan di-seed ulang) atau update field `passwordHash` dengan bcrypt hash baru.

### Kapabilitas admin

| Halaman | URL | Fitur |
|---------|-----|-------|
| Login | `/admin/login` | Auth via username/password |
| Dashboard | `/admin` | Statistik buku, kategori, pesan; aktivitas terbaru |
| Kelola Buku | `/admin/books` | List + filter status/kategori + search; aksi edit/hapus |
| Tambah Buku | `/admin/books/new` | Form lengkap + upload cover |
| Edit Buku | `/admin/books/[id]/edit` | Form edit + zona berbahaya untuk hapus |
| Kategori | `/admin/categories` | CRUD kategori dengan proteksi (kategori terpakai tak bisa dihapus) |
| Pesan Konsultasi | `/admin/messages` | Inbox dengan status (baru/dibaca/dibalas/arsip), reply WA/email |

### Arsitektur

- **Database**: JSON file store di `data/db/*.json` (lihat `lib/db/store.ts`). File-based, atomic writes, no native deps.
- **Auth**: JWT (HS256, jose) di HttpOnly cookie `sgn_session` (TTL 7 hari). Password di-hash dengan bcryptjs.
- **Middleware**: `middleware.ts` melindungi `/admin/*` dan `/api/admin/*`. Hanya `/admin/login` yang publik.
- **Upload**: File tersimpan di `/public/uploads/covers/`. Validasi tipe & ukuran (max 4 MB).

### Environment variables (opsional)

```bash
# Override session JWT secret (production wajib)
ADMIN_JWT_SECRET=ganti-dengan-random-string-min-32-karakter
```

Tanpa env, akan pakai default dev secret — JANGAN dipakai di production.

### Reset data

```bash
# Hapus semua data admin & seed ulang dari data/books.ts
rm -rf data/db public/uploads
```

---

## Pengembangan Lanjutan (Saran)

- Integrasi CMS (Sanity, Contentful, atau Payload) untuk konten dinamis
- Backend formulir (API route) atau layanan seperti Formspree/Resend
- E-commerce (Snipcart, Shopify Storefront, atau custom + Midtrans/Xendit)
- Newsletter (ConvertKit, Mailchimp)
- Analytics (Vercel Analytics, GA4)
- Sitemap & robots.txt

---

© Smart Global Nusantara. Dibuat dengan Next.js & Tailwind CSS.
