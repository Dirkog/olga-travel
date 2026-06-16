import type { Metadata } from 'next';
import { Playfair_Display, Inter, Cormorant_Garamond } from 'next/font/google';
import { cn } from '@/lib/utils/cn';
import APP_CONFIG from '@/config/app.config';
import '@/styles/globals.css';

// ═══════════════════════════════════════════
// ШРИФТЫ
// ═══════════════════════════════════════════

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

// ═══════════════════════════════════════════
// МЕТА-ДАННЫЕ
// ═══════════════════════════════════════════

export const metadata: Metadata = {
  metadataBase: new URL(APP_CONFIG.url),
  title: {
    default: APP_CONFIG.seo.globalTitle.ru || 'Города и Реки — Ольга Монаенкова',
    template: `%s ${APP_CONFIG.seo.titleSeparator} ${APP_CONFIG.name}`,
  },
  description: APP_CONFIG.seo.globalDescription.ru || APP_CONFIG.description,
  keywords: APP_CONFIG.meta.keywords,
  authors: [{ name: APP_CONFIG.name }],
  creator: APP_CONFIG.author,
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    alternateLocale: ['en_US', 'zh_CN', 'de_DE'],
    url: APP_CONFIG.url,
    siteName: APP_CONFIG.name,
    title: APP_CONFIG.seo.globalTitle.ru,
    description: APP_CONFIG.seo.globalDescription.ru,
  },
  twitter: {
    card: 'summary_large_image',
    title: APP_CONFIG.seo.globalTitle.ru,
    description: APP_CONFIG.seo.globalDescription.ru,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: APP_CONFIG.analytics.gaId,
    yandex: APP_CONFIG.analytics.ymId,
  },
  alternates: {
    canonical: APP_CONFIG.url,
    languages: {
      'ru': '/',
      'en': '/en',
      'zh': '/zh',
      'de': '/de',
    },
  },
};

// ═══════════════════════════════════════════
// КОРНЕВОЙ ЛЕЙАУТ
// ═══════════════════════════════════════════

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={cn(
        playfair.variable,
        inter.variable,
        cormorant.variable
      )}
    >
      <head>
        <link rel="icon" href="/favicon/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <meta name="theme-color" content="#0B3D4C" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="min-h-screen bg-background text-text font-body antialiased">
        {children}
      </body>
    </html>
  );
}