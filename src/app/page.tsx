import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BlueprintHero } from '@/components/sections/BlueprintHero';
import { StatCards } from '@/components/sections/StatCards';
import { AboutSplit } from '@/components/sections/AboutSplit';
import { CraneBays } from '@/components/sections/CraneBays';
import { ServiceCards } from '@/components/sections/ServiceCards';
import { ProjectShowcase } from '@/components/sections/ProjectShowcase';
import { VideoBand } from '@/components/sections/VideoBand';
import { ProcessCards } from '@/components/sections/ProcessCards';
import { TeamBadges } from '@/components/sections/TeamBadges';
import { JobBoard } from '@/components/sections/JobBoard';
import { SignoffReviews } from '@/components/sections/SignoffReviews';
import { BlogWall } from '@/components/sections/BlogWall';
import { QuotePanel } from '@/components/sections/QuotePanel';
import { RebarraMotion } from '@/components/RebarraMotion';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'GeneralContractor',
      name: 'Rebarra Build Co.',
      description:
        'Licensed, bonded and insured general contractor for new builds, renovations and commercial fit-outs across Seattle and King County.',
      telephone: '+1-206-555-0199',
      email: 'hello@rebarra.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1180 Western Avenue',
        addressLocality: 'Seattle',
        addressRegion: 'WA',
        postalCode: '98101',
        addressCountry: 'US',
      },
      areaServed: 'Seattle & King County',
      openingHours: 'Mo-Fr 07:30-17:30, Sa 09:00-13:00',
    },
    {
      '@type': 'WebSite',
      name: 'Rebarra',
      url: '/',
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <div id="top" className="rebarra-page-shell">
        <div id="page" className="hfeed site">
          <a className="skip-link screen-reader-text" href="#rebarra-site-content">
            Skip to content
          </a>

          <Header />

          <main id="rebarra-site-content" className="site-content">
            <div data-elementor-type="wp-post" data-elementor-id="12645" className="elementor elementor-12645">
              <div
                className="elementor-element elementor-element-6f0f70e e-con-full e-flex e-con e-parent"
                data-id="6f0f70e"
                data-element_type="container"
                data-e-type="container"
              >
                <BlueprintHero />
              </div>
              <StatCards />
              <AboutSplit />
              <CraneBays />
              <ServiceCards />
              <ProjectShowcase />
              <VideoBand />
              <ProcessCards />
              <TeamBadges />
              <JobBoard />
              <SignoffReviews />
              <BlogWall />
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
