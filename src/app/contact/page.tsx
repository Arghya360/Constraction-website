import type { Metadata } from 'next';
import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageHeroBand } from '@/components/sections/PageHeroBand';
import { ContactBoard } from '@/components/sections/ContactBoard';
import { ContactInquiryPanel } from '@/components/sections/ContactInquiryPanel';
import { AreaMap } from '@/components/sections/AreaMap';
import { ContactDesksGrid } from '@/components/sections/ContactDesksGrid';
import { RebarraMotion } from '@/components/RebarraMotion';

import '@/styles/services/page-hero.css';
import '@/styles/services/reveal.css';
import '@/styles/services/rebarra-icon-grid.css';
import '@/styles/contact/rebarra-contact-board.css';
import '@/styles/contact/rebarra-area-map.css';
import '@/styles/contact/post-6334.css';

export const metadata: Metadata = {
  title: 'Contact – Rebarra',
  description:
    'A new build, an extension, a renovation or an urgent repair. We reply within one working day.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact – Rebarra',
    description:
      'A new build, an extension, a renovation or an urgent repair. We reply within one working day.',
    type: 'website',
  },
};

const CONTACT_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: '/contact' },
      ],
    },
    {
      '@type': 'ContactPage',
      name: 'Contact – Rebarra',
      description: 'A new build, an extension, a renovation or an urgent repair. We reply within one working day.',
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_JSON_LD) }}
      />
      <div id="top" className="rebarra-page-shell">
        <div id="page" className="hfeed site">
          <a className="skip-link screen-reader-text" href="#rebarra-site-content">
            Skip to content
          </a>

          <Header />

          <PageHeroBand
            title="Contact"
            subtitle="A new build, an extension, a renovation or an urgent repair. We reply within one working day."
          />

          <main id="rebarra-site-content" className="site-content">
            <div data-elementor-type="wp-page" data-elementor-id="6334" className="elementor elementor-6334">
              <ContactBoard />
              <ContactInquiryPanel />
              <AreaMap />
              <ContactDesksGrid />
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
