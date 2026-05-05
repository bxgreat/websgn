import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import ChromeFrame from '@/components/ChromeFrame';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Smart Global Nusantara — Penerbit Buku Profesional',
    template: '%s | Smart Global Nusantara',
  },
  description:
    'Smart Global Nusantara adalah penerbit buku profesional di Indonesia. Kami membantu penulis menerbitkan buku berkualitas, dari naskah hingga distribusi nasional.',
  keywords: [
    'penerbit buku',
    'penerbit indonesia',
    'jasa penerbitan',
    'kirim naskah',
    'ISBN',
    'self publishing',
    'Smart Global Nusantara',
  ],
  authors: [{ name: 'Smart Global Nusantara' }],
  openGraph: {
    title: 'Smart Global Nusantara — Penerbit Buku Profesional',
    description:
      'Wujudkan buku impian Anda bersama penerbit terpercaya di Indonesia.',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <ChromeFrame>{children}</ChromeFrame>
      </body>
    </html>
  );
}
