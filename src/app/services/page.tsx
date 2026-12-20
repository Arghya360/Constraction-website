import type { Metadata } from 'next';
import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageHeroBand } from '@/components/sections/PageHeroBand';
import { ServicesIndex } from '@/components/sections/ServicesIndex';
import { IconGrid } from '@/components/sections/IconGrid';
import { SignoffReviews } from '@/components/sections/SignoffReviews';
import { QuotePanel } from '@/components/sections/QuotePanel';
import { RebarraMotion } from '@/components/RebarraMotion';

import '@/styles/services/page-hero.css';
import '@/styles/services/reveal.css';
import '@/styles/services/rebarra-services-index.css';
import '@/styles/services/rebarra-icon-grid.css';
import '@/styles/services/post-6317.css';

export const metadata: Metadata = {
  title: 'Services – Rebarra',
  description:
    'Renovations, extensions, new builds and fit-outs from one licensed team. Pick one, or let us run the whole project.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services – Rebarra',
    description:
      'Renovations, extensions, new builds and fit-outs from one licensed team across Seattle and King County.',
    type: 'website',
  },
};

const SERVICES_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: '/services' },
      ],
    },
    {
      '@type': 'Service',
      serviceType: 'General Contracting, Renovations, Extensions, Commercial Fit-Out & Project Management',
      provider: {
        '@type': 'GeneralContractor',
        name: 'Rebarra Build Co.',
        telephone: '+1-206-555-0199',
      },
      areaServed: 'Seattle & King County',
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_JSON_LD) }}
      />
      <div id="top" className="rebarra-page-shell">
        <div id="page" className="hfeed site">
          <a className="skip-link screen-reader-text" href="#rebarra-site-content">
            Skip to content
          </a>

          <Header />

          <PageHeroBand
            title="Services"
            subtitle="Renovations, extensions, new builds and fit-outs from one licensed team. Pick one, or let us run the whole project."
          />

          <main id="rebarra-site-content" className="site-content">
            <div data-elementor-type="wp-page" data-elementor-id="6317" className="elementor elementor-6317">
              <ServicesIndex />
              <IconGrid />
              <SignoffReviews />
              <QuotePanel />
            </div>
          </main>

          <footer className="site-footer footer-custom-layout">
            <Footer />
          </footer>
        </div>
      </div>
      <RebarraMotion />
    </>
  );
}
