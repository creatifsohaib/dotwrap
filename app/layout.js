import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import HideOn from '@/components/HideOn';
import { QuoteSection } from '@/components/Offer';
import { SITE } from '@/lib/site';
import { getHomeContent } from '@/lib/home-data';
import { buildMenu, dotColor } from '@/lib/menu';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'dotwrap Journal — print tips from the press floor', template: '%s · dotwrap Journal' },
  description: SITE.description,
  openGraph: { siteName: 'dotwrap', type: 'website' },
  twitter: { card: 'summary_large_image' },
  alternates: { types: { 'application/rss+xml': '/blog/rss.xml' } },
};

export const viewport = { themeColor: '#121414', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default async function RootLayout({ children }) {
  // Same menu as the homepage, from /admin → Home page → Top menu.
  const { menu, cta } = buildMenu(await getHomeContent());
  const navMenu = menu.map((m) => ({ ...m, items: m.items.map((it) => ({ ...it, color: dotColor(it.color) })) }));
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        {/* one Fontshare link per family: its combined URLs can come back missing a family */}
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@300,400,500,700,900&display=swap" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Chango&display=swap"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav menu={navMenu} cta={cta} />
        <main id="main">{children}</main>
        {/* Category and case-study pages show their own quote form, pre-filled for that page. */}
        <HideOn prefix={['/categories/', '/work/']}>
          <QuoteSection />
        </HideOn>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
