import type { Metadata } from 'next';
import { Archivo_Black, Inter_Tight, Unbounded } from 'next/font/google';
import './globals.css';

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-unbounded',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter-tight',
});

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-archivo-black',
});

export const metadata: Metadata = {
  title: 'Rebarra – Construction & Renovation',
  description:
    'Licensed, bonded and insured general contractor for new builds, renovations and commercial fit-outs across Seattle and King County. One team, one fixed price, one site manager.',
  metadataBase: new URL('https://demo.modeltheme.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Rebarra – Construction & Renovation',
    description:
      'New builds, renovations and commercial projects run by one licensed team across Seattle and King County.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Rebarra',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rebarra – Construction & Renovation',
    description:
      'New builds, renovations and commercial projects run by one licensed team across Seattle and King County.',
  },
  icons: {
    icon: [
      { url: '/images/logo/rebarra-site-icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo/rebarra-site-icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/images/logo/rebarra-site-icon-180x180.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      className={`${unbounded.variable} ${interTight.variable} ${archivoBlack.variable}`}
      style={
        {
          '--font-display': 'var(--font-unbounded), sans-serif',
          '--font-body': 'var(--font-inter-tight), sans-serif',
        } as React.CSSProperties
      }
    >
      <body
        suppressHydrationWarning
        className="home wp-singular page-template page-template-elementor_header_footer page page-id-12645 wp-embed-responsive wp-theme-rebarra theme-rebarra menu_sidebar_dropdown elementor-default elementor-template-full-width elementor-kit-26 elementor-page elementor-page-12645"
      >
        {children}
      </body>
    </html>
  );
}
