import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { TrackClicks } from '@/components/site/TrackClicks';
import { BRAND } from '@/content/site';
import { SITE_URL } from '@/lib/site-url';
import { golos } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: BRAND, template: `%s · ${BRAND}` },
  applicationName: BRAND,
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#eeecfb',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={golos.variable}>
      <body>
        <a className="skip-link" href="#main">
          К содержанию
        </a>
        {/* Когда появится вход, сюда придёт состояние мамы: signedIn — «Моё» вместо «Войти». */}
        <Header />
        <main id="main" className="page">
          {children}
        </main>
        <Footer />
        <TrackClicks />
      </body>
    </html>
  );
}
