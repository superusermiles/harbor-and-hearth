import type { Metadata } from 'next';
import { Cormorant_Garamond, Public_Sans } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/site-chrome';

const headingFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-heading',
});

const bodyFont = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
});

const siteUrl = 'https://harbor-and-hearth.vercel.app';
const siteTitle = 'Harbor & Hearth';
const siteDescription =
  'Boutique bed and breakfast in Rockport, Maine with harbor-close rooms, seasonal breakfasts, and intimate coastal stays at Harbor & Hearth.';

const lodgingSchema = {
  '@context': 'https://schema.org',
  '@type': 'BedAndBreakfast',
  '@id': `${siteUrl}/#inn`,
  name: siteTitle,
  description: siteDescription,
  url: siteUrl,
  image: `${siteUrl}/og.svg`,
  logo: `${siteUrl}/favicon.svg`,
  telephone: '+1-207-555-0188',
  email: 'hello@harborandhearth.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '12 Harbor Lane',
    addressLocality: 'Rockport',
    addressRegion: 'ME',
    postalCode: '04856',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 44.1842,
    longitude: -69.0767,
  },
  priceRange: '$$$',
  checkinTime: '15:00',
  checkoutTime: '11:00',
  amenityFeature: [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Seasonal breakfast included',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Free on-site parking',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Free Wi-Fi',
      value: true,
    },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '19:00',
    },
  ],
  areaServed: [
    {
      '@type': 'City',
      name: 'Rockport, Maine',
    },
    {
      '@type': 'Place',
      name: 'Midcoast Maine',
    },
    {
      '@type': 'Place',
      name: 'Rockport Harbor',
    },
  ],
  sameAs: [],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Boutique Bed and Breakfast in Rockport, Maine | Harbor & Hearth',
  description: siteDescription,
  keywords: [
    'boutique bed and breakfast Rockport Maine',
    'Rockport Maine bed and breakfast',
    'boutique inn Rockport Maine',
    'places to stay in Rockport Maine',
    'harbor hotel Rockport Maine',
    'coastal Maine getaway',
    'romantic getaway Rockport Maine',
    'small inn Midcoast Maine',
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
    title: 'Boutique Bed and Breakfast in Rockport, Maine | Harbor & Hearth',
    description:
      'Book a harbor-close boutique B&B stay in Rockport, Maine with thoughtful rooms, seasonal breakfast, and a restored captain’s house atmosphere.',
    siteName: siteTitle,
    locale: 'en_US',
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: 'Harbor & Hearth boutique bed and breakfast in Rockport, Maine',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boutique Bed and Breakfast in Rockport, Maine | Harbor & Hearth',
    description:
      'Stay near Rockport Harbor in a restored captain’s house with seasonal breakfast and intimate coastal rooms.',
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingSchema) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
