import React from 'react';

const SERVICES = [
  {
    num: '01',
    dark: false,
    badge: null,
    img: '/images/tools/bricks-cutout.webp',
    alt: 'Stack of red bricks',
    title: 'New builds',
    text: 'Custom homes and small developments, one contract from plot to keys.',
    rows: [
      { label: 'Timeline', value: '9–14 months', accent: false },
      { label: 'Pricing', value: 'Fixed per phase', accent: false },
    ],
    href: 'https://demo.modeltheme.com/rebarra/service/new-builds/',
    linkLabel: 'Explore new builds →',
  },
  {
    num: '02',
    dark: true,
    badge: 'Most booked',
    img: '/images/tools/paint-roller-cutout.webp',
    alt: 'Paint roller and tray',
    title: 'Renovations',
    text: 'Kitchens, bathrooms and whole homes, planned so you can stay in.',
    rows: [
      { label: 'Timeline', value: '3–12 weeks', accent: false },
      { label: 'From', value: '$9,000', accent: true },
    ],
    href: 'https://demo.modeltheme.com/rebarra/service/renovations/',
    linkLabel: 'Explore renovations →',
  },
  {
    num: '03',
    dark: false,
    badge: null,
    img: '/images/tools/steel-beam-cutout.webp',
    alt: 'Steel I-beam section',
    title: 'Commercial',
    text: 'Offices, shops and cafés fitted out on time for your opening date.',
    rows: [
      { label: 'Timeline', value: '4–12 weeks', accent: false },
      { label: 'From', value: '$85 / sq ft', accent: true },
    ],
    href: 'https://demo.modeltheme.com/rebarra/service/commercial-fit-out/',
    linkLabel: 'Explore commercial →',
  },
  {
    num: '04',
    dark: false,
    badge: null,
    img: '/images/tools/clipboard-cutout.webp',
    alt: 'Clipboard with a floor plan',
    title: 'Project management',
    text: 'One manager for budget, schedule, trades and inspections.',
    rows: [
      { label: 'Reports', value: 'Every Friday', accent: false },
      { label: 'From', value: '6% of build', accent: false },
    ],
    href: 'https://demo.modeltheme.com/rebarra/service/project-management/',
    linkLabel: 'Explore management →',
  },
];

export function ServiceCards() {
  return (
    <div
      className="elementor-element elementor-element-70f5890 e-con-full e-flex e-con e-parent"
      data-id="70f5890"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-4dba41e elementor-widget elementor-widget-mtfe-rebarra-service-cards"
        data-id="4dba41e"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-service-cards.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--light gk-svc gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">What we do</span>
                  <h2 className="gk-title">Four ways we build.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    From an empty plot to a fitted-out office, every project gets the same team, the same fixed-price quote and the same Friday report.
                  </p>
                  <a className="gk-btn gk-btn--ink" href="https://demo.modeltheme.com/rebarra/services/">
                    All services
                  </a>
                </div>
              </div>

              <div className="gk-svc__grid" style={{ '--gk-cols': 4 } as React.CSSProperties}>
                {SERVICES.map((svc) => (
                  <article
                    key={svc.num}
                    className={`gk-card gk-svc__card${svc.dark ? ' gk-card--dark rebarra-pat-dots' : ''}`}
                  >
                    <img className="gk-cut gk-svc__cut" src={svc.img} alt={svc.alt} loading="lazy" decoding="async" />
                    <div className="gk-svc__top">
                      <span className="gk-svc__num">{svc.num}</span>
                      {svc.badge && <span className="gk-chip gk-chip--accent">{svc.badge}</span>}
                    </div>
                    <h3 className="gk-svc__title">{svc.title}</h3>
                    <p className="gk-svc__text">{svc.text}</p>
                    <div className="gk-rows">
                      {svc.rows.map((r) => (
                        <div key={r.label}>
                          <span>{r.label}</span>
                          <strong className={r.accent ? 'is-accent' : undefined}>{r.value}</strong>
                        </div>
                      ))}
                    </div>
                    <a className="gk-link gk-svc__link" href={svc.href}>
                      {svc.linkLabel}
                    </a>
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
