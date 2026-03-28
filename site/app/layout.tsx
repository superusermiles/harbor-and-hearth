import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/site-chrome';

const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-heading',
});

const bodyFont = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
});

const siteUrl = 'https://harbor-and-hearth.vercel.app';
const siteTitle = 'Harbor & Hearth';
const siteDescription =
  'Live-fire restaurant and oyster bar in Portland, Maine. Harbor & Hearth serves oysters, hearth-led seafood, cocktails, and private dining in the Old Port.';

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: siteTitle,
  description: siteDescription,
  url: siteUrl,
  image: `${siteUrl}/og.svg`,
  telephone: '+1-207-555-0148',
  email: 'hello@harborandhearth.com',
  servesCuisine: ['Seafood', 'Oyster Bar', 'Live-Fire Dining', 'Cocktails'],
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '18 Wharf Lantern Lane',
    addressLocality: 'Portland',
    addressRegion: 'ME',
    postalCode: '04101',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday'],
      opens: '17:00',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Friday', 'Saturday'],
      opens: '17:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '16:30',
      closes: '20:30',
    },
  ],
  areaServed: ['Portland, Maine', 'Old Port, Portland, Maine', 'Casco Bay'],
  sameAs: [siteUrl],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Live-Fire Restaurant Portland Maine | Harbor & Hearth',
  description: siteDescription,
  keywords: [
    'live-fire restaurant Portland Maine',
    'oyster bar Portland Maine',
    'seafood restaurant Old Port Portland',
    'private dining Portland Maine',
    'Portland Maine date night restaurant',
    'Casco Bay oysters Portland',
    'restaurant in Old Port Portland Maine',
    'Harbor and Hearth',
  ],
  applicationName: siteTitle,
  robots: { index: true, follow: true },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Live-Fire Restaurant Portland Maine | Harbor & Hearth',
    description:
      'Discover Harbor & Hearth, a Portland, Maine live-fire restaurant and oyster bar in the Old Port with seafood, cocktails, and private dining.',
    siteName: siteTitle,
    locale: 'en_US',
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: 'Harbor & Hearth live-fire restaurant and oyster bar in Portland, Maine',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live-Fire Restaurant Portland Maine | Harbor & Hearth',
    description:
      'Portland, Maine live-fire restaurant and oyster bar with Casco Bay oysters, hearth-led seafood, cocktails, and private dining.',
    images: ['/og.svg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
