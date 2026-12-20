import React from 'react';
import { COMPANY } from '@/data/company';
import {
  CheckCircleIcon,
  ClockIcon,
  EnvelopeIcon,
  InstagramIcon,
  LinkedInIcon,
  MapMarkerIcon,
  ShieldAltIcon,
  YouTubeIcon,
} from '@/components/ui/Icons';

export function TopBar() {
  return (
    <div
      className="elementor-element elementor-element-3ef8c9f elementor-widget elementor-widget-mtfe-rebarra-topbar"
      data-id="3ef8c9f"
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="mtfe-rebarra-topbar.default"
    >
      <div className="elementor-widget-container">
        <div className="gk gk--dark rebarra-pat-blueprint gk-top">
          <div className="gk-wrap gk-top__row">
            <div className="gk-top__group">
              <span className="gk-top__item is-mobile">
                <span className="gk-top__icon" aria-hidden="true">
                  <CheckCircleIcon />
                </span>
                {COMPANY.license}
              </span>
              <span className="gk-top__item">
                <span className="gk-top__icon" aria-hidden="true">
                  <MapMarkerIcon />
                </span>
                {COMPANY.location}
              </span>
              <span className="gk-top__item">
                <span className="gk-top__icon" aria-hidden="true">
                  <ShieldAltIcon />
                </span>
                {COMPANY.warranty}
              </span>
            </div>
            <div className="gk-top__group gk-top__group--right">
              <span className="gk-top__item">
                <span className="gk-top__icon" aria-hidden="true">
                  <ClockIcon />
                </span>
                {COMPANY.hours}
              </span>
              <a className="gk-top__item" href={COMPANY.emailHref}>
                <span className="gk-top__icon" aria-hidden="true">
                  <EnvelopeIcon />
                </span>
                <span>{COMPANY.email}</span>
              </a>
              <span className="gk-top__socials">
                <a href="#" aria-label="Instagram">
                  <InstagramIcon />
                </a>
                <a href="#" aria-label="LinkedIn">
                  <LinkedInIcon />
                </a>
                <a href="#" aria-label="YouTube">
                  <YouTubeIcon />
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
