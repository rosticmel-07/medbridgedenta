import { Tenor_Sans, Montserrat } from 'next/font/google';
import { BRAND } from './client';
import { palette, skinCss } from './skins';
import './globals.css';
import './blocks/blocks.css'; // свайпер набору (app/blocks)

const display = Tenor_Sans({ subsets: ['latin', 'cyrillic'], weight: '400', variable: '--f-display', display: 'swap' });
const body = Montserrat({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '600'], variable: '--f-body', display: 'swap' });

const colors = palette(BRAND.skin, BRAND.colors);

export const metadata = {
  title: BRAND.meta.title,
  description: BRAND.meta.description,
  robots: { index: false, follow: false }, // демо не індексуємо — завжди
  icons: { icon: '/favicon.svg' },
};

export const viewport = { themeColor: '#f8f5f0', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${display.variable} ${body.variable}`}>
      <head><style dangerouslySetInnerHTML={{ __html: skinCss(colors) }} /></head>
      <body>{children}</body>
    </html>
  );
}
