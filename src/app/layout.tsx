import type { Metadata } from 'next';
import { Inter, Playfair_Display, Montserrat, Lato } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });
const lato = Lato({ weight: ['300', '400', '700'], subsets: ['latin'], variable: '--font-lato' });

export const metadata: Metadata = {
  title: 'Het Makelaarshuys - Makelaar in Arnhem, Tiel & Nijmegen',
  description: 'Het Makelaarshuys is uw betrouwbare makelaar in Arnhem, Tiel en Nijmegen. Specialist in aan- en verkoop, verhuur en taxaties van woningen en bedrijfsonroerend goed.',
  keywords: 'makelaar Arnhem, makelaar Tiel, huizen te koop Arnhem, woning verkopen Tiel, gratis waardebepaling Arnhem, makelaar Nijmegen, vastgoedadvies Gelderland, NVM makelaar Arnhem, woning kopen Arnhem',
  openGraph: {
    title: 'Het Makelaarshuys - Makelaar in Arnhem, Tiel & Nijmegen',
    description: 'Jong en gedreven makelaarskantoor in Arnhem en Tiel. Specialist in aan- en verkoop, verhuur en taxaties.',
    type: 'website',
    locale: 'nl_NL',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${lato.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
