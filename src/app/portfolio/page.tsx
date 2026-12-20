import type { Metadata } from 'next';
import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageHeroBand } from '@/components/sections/PageHeroBand';
import { PortfolioArchive } from '@/components/sections/PortfolioArchive';

import '@/styles/services/page-hero.css';
import '@/styles/services/reveal.css';
import '@/styles/projects/mt-portfolio.css';

export const metadata: Metadata = {
  title: 'Projects – Rebarra',
  description:
    'Homes, extensions and workplaces across Seattle. Every one had one site manager, one price and one page signed at the end.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Projects – Rebarra',
    description:
      'Built, handed over, lived in. Homes, extensions and workplaces across Seattle.',
    type: 'website',
  },
};

const PORTFOLIO_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Our Work', item: '/portfolio' },
      ],
    },
    {
      '@type': 'CollectionPage',
      name: 'Our Work – Rebarra',
      description: 'Homes, extensions and workplaces across Seattle.',
    },
  ],
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PORTFOLIO_JSON_LD) }}
      />
      <div id="top" className="rebarra-page-shell">
        <div id="page" className="hfeed site">
          <a className="skip-link screen-reader-text" href="#rebarra-site-content">
            Skip to content
          </a>

          <Header />

          <PageHeroBand
            title="Our Work"
            titleNode={
              <>
                Our <span className="mtfe-ph__grad">Work</span>
              </>
            }
          />

          <main id="rebarra-site-content" className="site-content">
            <PortfolioArchive />
          </main>

          <footer className="site-footer footer-custom-layout">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
