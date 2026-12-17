import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Great_Vibes } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AmbientBackdrop from '@/components/AmbientBackdrop';

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const greatVibes = Great_Vibes({
  variable: '--font-script',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Casamento de Inês & António | 2027',
  description: 'Celebração do casamento de Inês & António na Igreja Antiga da Senhora da Hora e na Quinta O Campo.',
  keywords: ['casamento', 'Inês e António', 'Senhora da Hora', 'Igreja Antiga da Senhora da Hora', 'Quinta O Campo', 'RSVP'],
  authors: [{ name: 'Inês & António' }],
  icons: {
    icon: [
      { url: '/images/monograma-icon.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/images/monograma-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-PT"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jakarta.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1D211C] antialiased selection:bg-[#E4E9DC] selection:text-[#153B1D]">
        <AmbientBackdrop />
        <Navbar />
        <main className="flex-1 w-full flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

