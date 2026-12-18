import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import StyledComponentsRegistry from '@/lib/registry';
import { GlobalStyle } from '@/styles/GlobalStyle';
import { getSiteUrl, site } from '@/lib/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const pixelFont = localFont({
  src: './fonts/press-start-2p.woff2',
  variable: '--font-pixel',
  display: 'swap',
  weight: '400',
  preload: true,
});

const url = getSiteUrl();
export const metadata: Metadata = {
  ...(url ? { metadataBase: url, alternates: { canonical: '/' } } : {}),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  robots: { index: Boolean(url), follow: Boolean(url) },
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: site.locale,
    type: 'website',
    ...(url ? { url: '/', images: [{ url: '/og-big-time.png', width: 1200, height: 630, alt: 'Big Time, quatro relógios digitais da coleção de 1996' }] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    ...(url ? { images: ['/og-big-time.png'] } : {}),
  },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#d62300' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={pixelFont.variable}>
        <StyledComponentsRegistry>
          <GlobalStyle />
          <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
          <Header />
          {children}
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
