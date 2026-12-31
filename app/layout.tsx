import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://orbitalscar.com'),
  title: 'Orbital Scar Studios — Worlds worth getting lost in',
  description:
    'Orbital Scar Studios is an independent New Zealand game studio creating original worlds with atmosphere and intention.',
  applicationName: 'Orbital Scar Studios',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Orbital Scar Studios',
    title: 'Orbital Scar Studios — Worlds worth getting lost in',
    description:
      'An independent New Zealand game studio creating original worlds with atmosphere and intention.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Orbital Scar Studios — Worlds worth getting lost in',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orbital Scar Studios — Worlds worth getting lost in',
    description:
      'An independent New Zealand game studio creating original worlds with atmosphere and intention.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#090b10',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
