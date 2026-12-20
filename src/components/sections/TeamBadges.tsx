import React from 'react';
import { EnvelopeIcon, PhoneIcon } from '@/components/ui/Icons';

const TEAM = [
  {
    name: 'Owen Barrett',
    role: 'Site Foreman',
    img: '/images/team/owen-barrett-cutout.webp',
    bio: 'Opens the site at 7am, runs the toolbox talk and keeps every trade safe and on plan.',
    exp: '26 years on site',
    profileHref: 'https://demo.modeltheme.com/rebarra/team/owen-barrett/',
    email: 'mailto:owen@rebarra.com',
  },
  {
    name: 'Marta Silva',
    role: 'Lead Carpenter',
    img: '/images/team/marta-silva-cutout.webp',
    bio: 'Frames walls, hangs doors and fits the joinery that you touch every day.',
    exp: '13 years in carpentry',
    profileHref: 'https://demo.modeltheme.com/rebarra/team/marta-silva/',
    email: 'mailto:marta@rebarra.com',
  },
  {
    name: 'Samir Haddad',
    role: 'Master Bricklayer',
    img: '/images/team/samir-haddad-cutout.webp',
    bio: 'Lays new brickwork and restores old facades, matching mortar and bond by hand.',
    exp: '18 years in masonry',
    profileHref: 'https://demo.modeltheme.com/rebarra/team/samir-haddad/',
    email: 'mailto:samir@rebarra.com',
  },
  {
    name: 'Tessa Nguyen',
    role: 'Lead Electrician',
    img: '/images/team/tessa-nguyen-cutout.webp',
    bio: 'Plans and installs power, lighting and smart controls, then tests every circuit.',
    exp: '8 years as an electrician',
    profileHref: 'https://demo.modeltheme.com/rebarra/team/tessa-nguyen/',
    email: 'mailto:tessa@rebarra.com',
  },
];

export function TeamBadges() {
  return (
    <div
      className="elementor-element elementor-element-7ea3b10 e-con-full e-flex e-con e-parent"
      data-id="7ea3b10"
      data-element_type="container"
      data-e-type="container"
      id="team"
    >
      <div
        className="elementor-element elementor-element-7ea3b11 elementor-widget elementor-widget-mtfe-rebarra-team-badges"
        data-id="7ea3b11"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-team-badges.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--panel gk-team gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">Our team</span>
                  <h2 className="gk-title">The people on your site.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    The trades who build your project, from the first dig to the final walk-through. You get their direct numbers on day one.
                  </p>
                  <a className="gk-btn gk-btn--ink" href="https://demo.modeltheme.com/rebarra/our-team/">
                    Meet the whole team
                  </a>
                </div>
              </div>

              <div className="gk-team__grid" style={{ '--gk-cols': 4 } as React.CSSProperties}>
                {TEAM.map((m) => (
                  <article key={m.name} className="gk-team__card">
                    <div className="gk-team__back rebarra-pat-blueprint" aria-hidden="true" />
                    <div className="gk-team__figure">
                      <img
                        className="gk-cut gk-team__person"
                        src={m.img}
                        alt={`Portrait of ${m.name}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="gk-team__plate">
                      <h3 className="gk-team__name">
                        <a href={m.profileHref}>{m.name}</a>
                      </h3>
                      <span className="gk-team__role">{m.role}</span>
                      <div className="gk-team__more">
                        <div className="gk-team__in">
                          <p className="gk-team__text">{m.bio}</p>
                          <span className="gk-team__exp">
                            <span className="gk-team__ico" aria-hidden="true">
                              <svg aria-hidden="true" className="e-font-icon-svg e-fas-hard-hat" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                                <path d="M480 288c0-80.25-49.28-148.92-119.19-177.62L320 192V80a16 16 0 0 0-16-16h-96a16 16 0 0 0-16 16v112l-40.81-81.62C81.28 139.08 32 207.75 32 288v64h448zm16 96H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h480a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z" />
                              </svg>
                            </span>
                            {m.exp}
                          </span>
                          <div className="gk-team__foot">
                            <a className="gk-link" href={m.profileHref} tabIndex={-1} aria-hidden="true">
                              View profile →
                            </a>
                            <a className="gk-team__btn" href="tel:2065550199" aria-label={`Call ${m.name}`}>
                              <span className="gk-team__ico" aria-hidden="true">
                                <PhoneIcon />
                              </span>
                            </a>
                            <a className="gk-team__btn" href={m.email} aria-label={`Email ${m.name}`}>
                              <span className="gk-team__ico" aria-hidden="true">
                                <EnvelopeIcon />
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
