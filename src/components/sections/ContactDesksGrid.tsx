import React from 'react';
import { COMPANY } from '@/data/company';

export function ContactDesksGrid() {
  return (
    <div
      className="elementor-element elementor-element-c0a7006 e-con-full e-flex e-con e-parent"
      data-id="c0a7006"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-c0a7007 elementor-widget elementor-widget-mtfe-rebarra-icon-grid"
        data-id="c0a7007"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-icon-grid.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--panel gk-igrid gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">Straight to the right desk</span>
                  <h2 className="gk-title">Who to ask for.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    All of these reach a person. If you pick the wrong one, they will walk it over.
                  </p>
                  <a className="gk-btn gk-btn--ink" href="https://demo.modeltheme.com/rebarra/our-team/">
                    Meet the team
                  </a>
                </div>
              </div>

              <div className="gk-igrid__grid">
                <div className="gk-igrid__item">
                  <span className="gk-igrid__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-tint" viewBox="0 0 352 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M205.22 22.09c-7.94-28.78-49.44-30.12-58.44 0C100.01 179.85 0 222.72 0 333.91 0 432.35 78.72 512 176 512s176-79.65 176-178.09c0-111.75-99.79-153.34-146.78-311.82zM176 448c-61.75 0-112-50.25-112-112 0-8.84 7.16-16 16-16s16 7.16 16 16c0 44.11 35.89 80 80 80 8.84 0 16 7.16 16 16s-7.16 16-16 16z" />
                    </svg>
                  </span>
                  <h3 className="gk-igrid__title">Urgent repair</h3>
                  <p>Call (206) 555-0199 any time. Structural and roof cover within 24 hours.</p>
                </div>

                <div className="gk-igrid__item">
                  <span className="gk-igrid__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-home" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" />
                    </svg>
                  </span>
                  <h3 className="gk-igrid__title">New project</h3>
                  <p>
                    Ask for Sofia, our planner, at <a href={COMPANY.emailHref}>{COMPANY.email}</a>.
                  </p>
                </div>

                <div className="gk-igrid__item">
                  <span className="gk-igrid__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-shield-alt" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z" />
                    </svg>
                  </span>
                  <h3 className="gk-igrid__title">Warranty</h3>
                  <p>Send your project name and a photo. Owen or his crew will come and look.</p>
                </div>

                <div className="gk-igrid__item">
                  <span className="gk-igrid__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-hard-hat" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M480 288c0-80.25-49.28-148.92-119.19-177.62L320 192V80a16 16 0 0 0-16-16h-96a16 16 0 0 0-16 16v112l-40.81-81.62C81.28 139.08 32 207.75 32 288v64h448zm16 96H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h480a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z" />
                    </svg>
                  </span>
                  <h3 className="gk-igrid__title">Jobs</h3>
                  <p>See open roles on our careers page, or write to Grace.</p>
                </div>

                <div className="gk-igrid__item">
                  <span className="gk-igrid__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-truck" viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z" />
                    </svg>
                  </span>
                  <h3 className="gk-igrid__title">Suppliers</h3>
                  <p>Deliveries before 10am at the Ballard workshop, please.</p>
                </div>

                <div className="gk-igrid__item">
                  <span className="gk-igrid__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-handshake" viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M434.7 64h-85.9c-8 0-15.7 3-21.6 8.4l-98.3 90c-.1.1-.2.3-.3.4-16.6 15.6-16.3 40.5-2.1 56 12.7 13.9 39.4 17.6 56.1 2.7.1-.1.3-.1.4-.2l79.9-73.2c6.5-5.9 16.7-5.5 22.6 1 6 6.5 5.5 16.6-1 22.6l-26.1 23.9L504 313.8c2.9 2.4 5.5 5 7.9 7.7V128l-54.6-54.6c-5.9-6-14.1-9.4-22.6-9.4zM544 128.2v223.9c0 17.7 14.3 32 32 32h64V128.2h-96zm48 223.9c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zM0 384h64c17.7 0 32-14.3 32-32V128.2H0V384zm48-63.9c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16c0-8.9 7.2-16 16-16zm435.9 18.6L334.6 217.5l-30 27.5c-29.7 27.1-75.2 24.5-101.7-4.4-26.9-29.4-24.8-74.9 4.4-101.7L289.1 64h-83.8c-8.5 0-16.6 3.4-22.6 9.4L128 128v223.9h18.3l90.5 81.9c27.4 22.3 67.7 18.1 90-9.3l.2-.2 17.9 15.5c15.9 13 39.4 10.5 52.3-5.4l31.4-38.6 5.4 4.4c13.7 11.1 33.9 9.1 45-4.7l9.5-11.7c11.2-13.8 9.1-33.9-4.6-45.1z" />
                    </svg>
                  </span>
                  <h3 className="gk-igrid__title">Developers</h3>
                  <p>Malik handles multi-home and commercial bids.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
