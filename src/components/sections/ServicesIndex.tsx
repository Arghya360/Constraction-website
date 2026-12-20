import React from 'react';
import { PhoneIcon } from '@/components/ui/Icons';

type ServiceIconType =
  | 'home'
  | 'roller'
  | 'expand'
  | 'bath'
  | 'hardhat'
  | 'building'
  | 'clipboard';

interface ServiceDetailItem {
  id: string;
  label: string;
  icon: ServiceIconType;
  image: string;
  alt: string;
  title: string;
  description: string;
  checks: string[];
  duration: string;
  price: string;
  href: string;
}

const SERVICES_LIST: ServiceDetailItem[] = [
  {
    id: 'new-builds',
    label: 'New builds',
    icon: 'home',
    image: '/images/services/service-new-build-dusk-1024x576.jpg',
    alt: 'New timber house lit at dusk',
    title: 'A custom home, from bare ground to keys.',
    description:
      'Design, permits, groundwork, frame and finishes under one contract. You get one site manager, one schedule and a fixed price for every phase before it starts.',
    checks: [
      'Architect and engineer included',
      'Permits and inspections handled',
      'Fixed price per phase',
      '10-year structural warranty',
    ],
    duration: '9 to 14 months',
    price: 'Quoted per phase',
    href: 'https://demo.modeltheme.com/rebarra/service/new-builds/',
  },
  {
    id: 'renovations',
    label: 'Renovations',
    icon: 'roller',
    image: '/images/services/service-renovation-staircase-1024x768.jpg',
    alt: 'Renovated stairwell with oak treads and glass',
    title: 'A new home without changing your address.',
    description:
      'Whole houses or one floor at a time. We plan the rooms in an order that lets you stay at home, seal off the dust and sweep up every evening.',
    checks: [
      'Room-by-room plan',
      'Dust walls and daily clean-up',
      'Old wiring and plumbing checked',
      'Designer visit included',
    ],
    duration: '3 to 12 weeks',
    price: 'From $9,000',
    href: 'https://demo.modeltheme.com/rebarra/service/renovations/',
  },
  {
    id: 'home-extensions',
    label: 'Home extensions',
    icon: 'expand',
    image: '/images/services/service-extension-deck-1024x683.jpg',
    alt: 'Cedar extension opening onto a garden deck',
    title: 'More room, dead level with the old.',
    description:
      'Rear, side or upward. Our engineer sizes the steel, we pour the footings and tie the new roof, floors and windows into the house you already have.',
    checks: [
      'Structural engineering',
      'Matched floors and facades',
      'Decks and terraces',
      'Watertight in four weeks',
    ],
    duration: '12 to 20 weeks',
    price: 'From $120,000',
    href: 'https://demo.modeltheme.com/rebarra/service/home-extensions/',
  },
  {
    id: 'kitchens-bathrooms',
    label: 'Kitchens & bathrooms',
    icon: 'bath',
    image: '/images/services/service-bathroom-1024x768.jpg',
    alt: 'Stone bathroom with a bath by the window',
    title: 'Plumbed, wired and tiled by one team.',
    description:
      'No gaps between trades. One crew takes out the old room and builds the new one, down to the last tile cut, with every sample shown before we order.',
    checks: [
      '3D layout before demolition',
      'Tile, stone and fixture samples',
      'Heated floors on request',
      'One crew, start to finish',
    ],
    duration: '3 to 8 weeks',
    price: 'From $9,000',
    href: 'https://demo.modeltheme.com/rebarra/service/kitchens-bathrooms/',
  },
  {
    id: 'roofing-structural-repair',
    label: 'Roofing & structural repair',
    icon: 'hardhat',
    image: '/images/services/service-roof-framing-1024x649.jpg',
    alt: 'Builders setting roof rafters',
    title: 'Fixed at the cause, not the stain.',
    description:
      "Leaks, sagging beams and tired roofs. We open it up, find the reason, and send you an engineer's drawing with the price before any work begins.",
    checks: [
      "Engineer's report",
      'Roof replacement and framing',
      'Steel beams and posts',
      'Emergency cover in 24 hours',
    ],
    duration: '1 to 6 weeks',
    price: 'From $4,500',
    href: 'https://demo.modeltheme.com/rebarra/service/roofing-structural-repair/',
  },
  {
    id: 'commercial-fit-out',
    label: 'Commercial fit-out',
    icon: 'building',
    image: '/images/services/service-commercial-fit-out-1024x576.jpg',
    alt: 'Crew fitting out an open office with exposed ducts',
    title: 'Open on the day we said.',
    description:
      'Offices, shops, cafés and clinics. We work around your hours, phase noisy jobs at night and hand over with every certificate your landlord asks for.',
    checks: [
      'Night and weekend shifts',
      'Landlord and code sign-off',
      'Joinery, lighting and data',
      'Opening date in the contract',
    ],
    duration: '4 to 12 weeks',
    price: 'From $85 per sq ft',
    href: 'https://demo.modeltheme.com/rebarra/service/commercial-fit-out/',
  },
  {
    id: 'project-management',
    label: 'Project management',
    icon: 'clipboard',
    image: '/images/services/service-project-managers-1024x594.jpg',
    alt: 'Two managers in hard hats checking plans',
    title: 'One call, every trade.',
    description:
      'Already have drawings or your own builders? We run the budget, schedule, trades and inspections for you and send one clear report every Friday.',
    checks: [
      'Live schedule you can open',
      'Tenders compared line by line',
      'Site checks every week',
      'One number to call',
    ],
    duration: 'Whole project',
    price: 'From 6% of build cost',
    href: 'https://demo.modeltheme.com/rebarra/service/project-management/',
  },
];

function ServiceIcon({ type }: { type: ServiceIconType }) {
  switch (type) {
    case 'home':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-home" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" />
        </svg>
      );
    case 'roller':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-paint-roller" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M416 128V32c0-17.67-14.33-32-32-32H32C14.33 0 0 14.33 0 32v96c0 17.67 14.33 32 32 32h352c17.67 0 32-14.33 32-32zm32-64v128c0 17.67-14.33 32-32 32H256c-35.35 0-64 28.65-64 64v32c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h64c17.67 0 32-14.33 32-32V352c0-17.67-14.33-32-32-32v-32h160c53.02 0 96-42.98 96-96v-64c0-35.35-28.65-64-64-64z" />
        </svg>
      );
    case 'expand':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-expand-arrows-alt" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M448 344v112a23.94 23.94 0 0 1-24 24H312c-21.39 0-32.09-25.9-17-41l36.2-36.2L224 295.6 116.77 402.9 153 439c15.09 15.1 4.39 41-17 41H24a23.94 23.94 0 0 1-24-24V344c0-21.4 25.89-32.1 41-17l36.19 36.2L184.46 256 77.18 148.7 41 185c-15.1 15.1-41 4.4-41-17V56a23.94 23.94 0 0 1 24-24h112c21.39 0 32.09 25.9 17 41l-36.2 36.2L224 216.4l107.23-107.3L295 73c-15.09-15.1-4.39-41 17-41h112a23.94 23.94 0 0 1 24 24v112c0 21.4-25.89 32.1-41 17l-36.19-36.2L263.54 256l107.28 107.3L407 327.1c15.1-15.2 41-4.5 41 16.9z" />
        </svg>
      );
    case 'bath':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-bath" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M32,384a95.4,95.4,0,0,0,32,71.09V496a16,16,0,0,0,16,16h32a16,16,0,0,0,16-16V480H384v16a16,16,0,0,0,16,16h32a16,16,0,0,0,16-16V455.09A95.4,95.4,0,0,0,480,384V336H32ZM496,256H80V69.25a21.26,21.26,0,0,1,36.28-15l19.27,19.26c-13.13,29.88-7.61,59.11,8.62,79.73l-.17.17A16,16,0,0,0,144,176l11.31,11.31a16,16,0,0,0,22.63,0L283.31,81.94a16,16,0,0,0,0-22.63L272,48a16,16,0,0,0-22.62,0l-.17.17c-20.62-16.23-49.83-21.75-79.73-8.62L150.22,20.28A69.25,69.25,0,0,0,32,69.25V256H16A16,16,0,0,0,0,272v16a16,16,0,0,0,16,16H496a16,16,0,0,0,16-16V272A16,16,0,0,0,496,256Z" />
        </svg>
      );
    case 'hardhat':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-hard-hat" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M480 288c0-80.25-49.28-148.92-119.19-177.62L320 192V80a16 16 0 0 0-16-16h-96a16 16 0 0 0-16 16v112l-40.81-81.62C81.28 139.08 32 207.75 32 288v64h448zm16 96H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h480a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z" />
        </svg>
      );
    case 'building':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-building" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M436 480h-20V24c0-13.255-10.745-24-24-24H56C42.745 0 32 10.745 32 24v456H12c-6.627 0-12 5.373-12 12v20h448v-20c0-6.627-5.373-12-12-12zM128 76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76zm0 96c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40zm52 148h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12zm76 160h-64v-84c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v84zm64-172c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40z" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg aria-hidden="true" className="e-font-icon-svg e-fas-clipboard-check" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M336 64h-80c0-35.3-28.7-64-64-64s-64 28.7-64 64H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48zM192 40c13.3 0 24 10.7 24 24s-10.7 24-24 24-24-10.7-24-24 10.7-24 24-24zm121.2 231.8l-143 141.8c-4.7 4.7-12.3 4.6-17-.1l-82.6-83.3c-4.7-4.7-4.6-12.3.1-17L99.1 285c4.7-4.7 12.3-4.6 17 .1l46 46.4 106-105.2c4.7-4.7 12.3-4.6 17 .1l28.2 28.4c4.7 4.8 4.6 12.3-.1 17z" />
        </svg>
      );
  }
}

export function ServicesIndex() {
  return (
    <div
      className="elementor-element elementor-element-5e71ce0 e-con-full e-flex e-con e-parent"
      data-id="5e71ce0"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-5e71ce1 elementor-widget elementor-widget-mtfe-rebarra-services-index"
        data-id="5e71ce1"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-services-index.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--panel gk-sx gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">What we build</span>
                  <h2 className="gk-title">Seven services, one team.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    Pick the job that sounds like yours. Every one starts with a free site survey and ends with a signed walk-through.
                  </p>
                </div>
              </div>

              <div className="gk-sx__grid">
                <aside className="gk-sx__side">
                  <nav className="gk-sx__nav" aria-label="Services">
                    {SERVICES_LIST.map((s) => (
                      <a key={s.id} href={`#${s.id}`}>
                        <span className="gk-sx__nico" aria-hidden="true">
                          <ServiceIcon type={s.icon} />
                        </span>
                        <span>{s.label}</span>
                      </a>
                    ))}
                  </nav>
                  <a className="gk-sx__call" href="tel:2065550199">
                    <span className="gk-sx__cico" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span>
                      <em>Not sure which one fits?</em>
                      <strong>(206) 555-0199</strong>
                    </span>
                  </a>
                </aside>

                <div className="gk-sx__list">
                  {SERVICES_LIST.map((s) => (
                    <article key={s.id} className="gk-sx__item" id={s.id}>
                      <div className="gk-sx__pic">
                        <img src={s.image} alt={s.alt} loading="lazy" decoding="async" />
                        <span className="gk-sx__badge" aria-hidden="true">
                          <ServiceIcon type={s.icon} />
                        </span>
                      </div>
                      <div className="gk-sx__body">
                        <span className="gk-chip gk-chip--soft">{s.label}</span>
                        <h3 className="gk-sx__title">{s.title}</h3>
                        <p className="gk-sx__text">{s.description}</p>
                        <ul className="gk-sx__checks">
                          {s.checks.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                        <div className="gk-sx__foot">
                          <div className="gk-sx__fact">
                            <span className="gk-sx__fico" aria-hidden="true">
                              <svg aria-hidden="true" className="e-font-icon-svg e-fas-calendar-alt" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z" />
                              </svg>
                            </span>
                            <span>
                              <em>Usually takes</em>
                              <strong>{s.duration}</strong>
                            </span>
                          </div>
                          <div className="gk-sx__fact">
                            <span className="gk-sx__fico" aria-hidden="true">
                              <svg aria-hidden="true" className="e-font-icon-svg e-fas-tag" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 252.118V48C0 21.49 21.49 0 48 0h204.118a48 48 0 0 1 33.941 14.059l211.882 211.882c18.745 18.745 18.745 49.137 0 67.882L293.823 497.941c-18.745 18.745-49.137 18.745-67.882 0L14.059 286.059A48 48 0 0 1 0 252.118zM112 64c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48z" />
                              </svg>
                            </span>
                            <span>
                              <em>Price</em>
                              <strong>{s.price}</strong>
                            </span>
                          </div>
                          <a className="gk-btn gk-btn--ink" href={s.href}>
                            View service →
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
