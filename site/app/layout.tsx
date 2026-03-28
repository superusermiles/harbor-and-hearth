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
  'Harbor & Hearth is a boutique live-fire restaurant and oyster bar in Portland’s Old Port, serving Maine ingredients with restraint, smoke, and coastal polish.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Harbor & Hearth | Live-Fire Restaurant & Oyster Bar in Portland, Maine',
    template: '%s',
  },
  description: siteDescription,
  applicationName: siteTitle,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Harbor & Hearth | Live-Fire Restaurant & Oyster Bar in Portland, Maine',
    description: siteDescription,
    siteName: siteTitle,
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: 'Harbor & Hearth social preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harbor & Hearth | Live-Fire Restaurant & Oyster Bar in Portland, Maine',
    description: siteDescription,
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
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
