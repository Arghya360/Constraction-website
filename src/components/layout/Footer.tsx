'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY } from '@/data/company';
import {
  ClockIcon,
  EnvelopeIcon,
  HouzzIcon,
  InstagramIcon,
  LinkedInIcon,
  MapMarkerIcon,
  PhoneIcon,
  YouTubeIcon,
} from '@/components/ui/Icons';

export function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div data-elementor-type="footer" data-elementor-id="12404" className="elementor elementor-12404">
      <div
        className="elementor-element elementor-element-8f6d232 elementor-widget elementor-widget-mtfe-rebarra-site-footer"
        data-id="8f6d232"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-site-footer.default"
      >
        <div className="elementor-widget-container">
          <footer className="gk gk--dark rebarra-pat-blueprint gk-foot">
            <div className="rebarra-hazard" aria-hidden="true" />
            <div className="gk-wrap">
              <div className="gk-foot__upper">
                <div className="gk-foot__brandcol">
                  <Link className="gk-foot__brand" href="/" rel="home">
                    <img src={COMPANY.logoLight} alt={COMPANY.name} />
                  </Link>
                  <p className="gk-foot__about">
                    Licensed, bonded and insured general contractor for new builds, renovations and commercial fit-outs across Seattle and King County. One team, one fixed price, one site manager.
                  </p>
                </div>
                <div className="gk-foot__contacts">
                  <a className="gk-foot__contact" href={COMPANY.phoneHref}>
                    <span className="gk-foot__cicon" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span className="gk-foot__ctext">
                      <span>Call us</span>
                      <strong>{COMPANY.phoneDisplay}</strong>
                    </span>
                  </a>
                  <a className="gk-foot__contact" href={COMPANY.emailHref}>
                    <span className="gk-foot__cicon" aria-hidden="true">
                      <EnvelopeIcon />
                    </span>
                    <span className="gk-foot__ctext">
                      <span>Email</span>
                      <strong>{COMPANY.email}</strong>
                    </span>
                  </a>
                  <div className="gk-foot__contact">
                    <span className="gk-foot__cicon" aria-hidden="true">
                      <MapMarkerIcon />
                    </span>
                    <span className="gk-foot__ctext">
                      <span>Office</span>
                      <strong>1180 Western Avenue, Seattle, WA 98101</strong>
                    </span>
                  </div>
                  <div className="gk-foot__contact">
                    <span className="gk-foot__cicon" aria-hidden="true">
                      <ClockIcon />
                    </span>
                    <span className="gk-foot__ctext">
                      <span>Hours</span>
                      <strong>{COMPANY.hours}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="gk-foot__middle">
                <nav className="gk-foot__cols" aria-label="Footer">
                  <div className="gk-foot__col">
                    <h3>Services</h3>
                    <ul>
                      <li><a href="https://demo.modeltheme.com/rebarra/service/new-builds/">New builds</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/service/renovations/">Renovations</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/service/home-extensions/">Home extensions</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/service/commercial-fit-out/">Commercial fit-out</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/service/project-management/">Project management</a></li>
                    </ul>
                  </div>
                  <div className="gk-foot__col">
                    <h3>Company</h3>
                    <ul>
                      <li><a href="https://demo.modeltheme.com/rebarra/about/">About us</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/our-team/">Our team</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/portfolio/">Projects</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/blog/">News</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/faq/">FAQ</a></li>
                    </ul>
                  </div>
                  <div className="gk-foot__col">
                    <h3>Clients</h3>
                    <ul>
                      <li><a href="https://demo.modeltheme.com/rebarra/pricing-plans/">Packages &amp; pricing</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/contact/">Get a quote</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/my-account/">My account</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/shop/">Shop</a></li>
                      <li><a href="https://demo.modeltheme.com/rebarra/contact/">Contact</a></li>
                    </ul>
                  </div>
                </nav>
                <div className="gk-foot__cta">
                  <img
                    className="gk-cut gk-foot__cut"
                    src="/images/tools/tape-measure-cutout.webp"
                    alt="Tape measure"
                    loading="lazy"
                    decoding="async"
                  />
                  <h3>Free site survey</h3>
                  <p>We measure, listen and send a fixed-price quote, usually within 48 hours.</p>
                  <a className="gk-btn gk-btn--ink" href={COMPANY.quoteHref}>Book a visit →</a>
                </div>
              </div>
            </div>

            <div className="gk-foot__word" aria-hidden="true">Rebarra</div>

            <div className="gk-foot__bar">
              <div className="gk-wrap gk-foot__barrow">
                <span className="gk-foot__copy">© 2026 Rebarra Build Co. All rights reserved.</span>
                <nav className="gk-foot__legal" aria-label="Legal">
                  <a href="#">Privacy</a>
                  <a href="#">Terms</a>
                  <a href="#">Cookies</a>
                  <a href="#">Accessibility</a>
                  <a href="#">Licenses</a>
                </nav>
                <div className="gk-foot__end">
                  <a className="gk-foot__social" href="#" aria-label="Instagram"><InstagramIcon /></a>
                  <a className="gk-foot__social" href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
                  <a className="gk-foot__social" href="#" aria-label="YouTube"><YouTubeIcon /></a>
                  <a className="gk-foot__social" href="#" aria-label="Houzz"><HouzzIcon /></a>
                  <a className="gk-foot__top" href="#top" onClick={scrollToTop}>
                    <span>Back to top</span>
                    <span aria-hidden="true">↑</span>
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
