import React from 'react';

const CATEGORY_CHIPS = [
  { label: 'All', href: 'https://demo.modeltheme.com/rebarra/portfolio/', active: true },
  { label: 'Commercial', href: 'https://demo.modeltheme.com/rebarra/portfolio-category/commercial/', active: false },
  { label: 'Extensions', href: 'https://demo.modeltheme.com/rebarra/portfolio-category/extensions/', active: false },
  { label: 'New Build', href: 'https://demo.modeltheme.com/rebarra/portfolio-category/new-build/', active: false },
  { label: 'Renovations', href: 'https://demo.modeltheme.com/rebarra/portfolio-category/renovations/', active: false },
];

const SIDE_PROJECTS = [
  {
    href: 'https://demo.modeltheme.com/rebarra/portfolio/marlowe-house-townhomes/',
    img: '/images/projects/marlowe-house-townhomes-queen-anne-1024x576.jpg',
    alt: 'Row of new townhomes with timber cladding and black window frames',
    cat: 'New Build',
    title: 'Marlowe House Townhomes',
    meta: 'Queen Anne, Seattle · 2025',
  },
  {
    href: 'https://demo.modeltheme.com/rebarra/portfolio/pier-9-lofts-conversion/',
    img: '/images/projects/pier-9-lofts-ballard-1024x576.jpg',
    alt: 'Brick warehouse converted into lofts, with a new glass rooftop level',
    cat: 'Commercial',
    title: 'Pier 9 Lofts Conversion',
    meta: 'Ballard, Seattle · 2025',
  },
  {
    href: 'https://demo.modeltheme.com/rebarra/portfolio/hartley-kitchen-renovation/',
    img: '/images/projects/stone-kitchen-and-scullery-1024x768.jpg',
    alt: 'Renovated kitchen with a stone island, oak cabinets and tall windows',
    cat: 'Renovations',
    title: 'Hartley Kitchen Renovation',
    meta: 'Queen Anne, Seattle · 2025',
  },
];

export function ProjectShowcase() {
  return (
    <div
      className="elementor-element elementor-element-cccc3fc e-con-full e-flex e-con e-parent"
      data-id="cccc3fc"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-1626e53 elementor-widget elementor-widget-mtfe-rebarra-project-showcase"
        data-id="1626e53"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-project-showcase.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--panel gk-proj gk-pad">
            <div className="gk-wrap">
              <div className="gk-proj__head">
                <div className="gk-head">
                  <div className="gk-head__main">
                    <span className="gk-chip gk-chip--kicker">Featured projects</span>
                    <h2 className="gk-title">Recent work across Seattle.</h2>
                  </div>
                </div>
                <div className="gk-proj__chips">
                  {CATEGORY_CHIPS.map((c) => (
                    <a
                      key={c.label}
                      className={`gk-chip ${c.active ? 'gk-chip--ink' : 'gk-chip--white'}`}
                      href={c.href}
                    >
                      {c.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="gk-proj__grid">
                <a className="gk-proj__feature" href="https://demo.modeltheme.com/rebarra/portfolio/cedar-row-townhouses/">
                  <img
                    decoding="async"
                    src="/images/projects/cedar-row-townhouses-fremont-1024x576.jpg"
                    alt="Three-storey cedar-clad townhouses with green roofs"
                  />
                  <div className="gk-proj__panel">
                    <div className="gk-proj__panel-top">
                      <span className="gk-chip gk-chip--soft">New Build · Fremont, Seattle</span>
                      <span className="gk-chip gk-chip--accent">Handed over on schedule</span>
                    </div>
                    <h3 className="gk-proj__feature-title">Cedar Row Townhouses</h3>
                    <div className="gk-proj__facts">
                      <div>
                        <span>Client</span>
                        <strong>Private client</strong>
                      </div>
                      <div>
                        <span>Location</span>
                        <strong>Fremont, Seattle</strong>
                      </div>
                      <div>
                        <span>Completed</span>
                        <strong>2024</strong>
                      </div>
                    </div>
                  </div>
                </a>

                <div className="gk-proj__side">
                  {SIDE_PROJECTS.map((p) => (
                    <a key={p.title} className="gk-card gk-proj__card" href={p.href}>
                      <img decoding="async" src={p.img} alt={p.alt} loading="lazy" />
                      <div className="gk-proj__card-body">
                        <span className="gk-proj__cat">{p.cat}</span>
                        <h3>{p.title}</h3>
                        <span className="gk-proj__meta">{p.meta}</span>
                      </div>
                    </a>
                  ))}

                  <div className="gk-card gk-card--dark rebarra-pat-dots gk-proj__cta">
                    <div className="gk-proj__cta-value">600+</div>
                    <p>projects handed over since 2009. See them by type, place or size.</p>
                    <a className="gk-btn gk-btn--accent" href="https://demo.modeltheme.com/rebarra/portfolio/">
                      All projects →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
