import './globals.css';
import './pages.css';
import Shell from '@/components/Shell';
import { site } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Noven Digital | AI-powered digital marketing agency, Hyderabad', template: '%s | Noven Digital' },
  description: 'AI-powered digital marketing agency in Hyderabad. Ads, SEO, social media, websites, automation and branding, with live dashboards.',
  icons: { icon: '/icon.svg' },
  openGraph: { siteName: site.name, type: 'website', locale: 'en_IN' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FBE6E3' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/anton-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <noscript><style>{'.pre{display:none!important}[data-r]{opacity:1!important;transform:none!important}'}</style></noscript>
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
