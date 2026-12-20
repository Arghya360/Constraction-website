import React from 'react';

const STATS = [
  {
    variant: 'gk-card--white',
    img: '/images/tools/tape-measure-cutout.webp',
    alt: 'Tape measure',
    value: '17',
    smallValue: false,
    label: 'Years in business',
    line: 'Building in Seattle since 2009',
  },
  {
    variant: 'gk-card--dark rebarra-pat-dots',
    img: '/images/tools/claw-hammer-cutout.webp',
    alt: 'Claw hammer',
    value: '600+',
    smallValue: false,
    label: 'Completed projects',
    line: 'Homes, extensions and fit-outs',
  },
  {
    variant: 'gk-card--white',
    img: '/images/tools/hi-vis-vest-cutout.webp',
    alt: 'High-visibility safety vest',
    value: 'Licensed & insured',
    smallValue: true,
    label: 'Bonded general contractor',
    line: '10-year workmanship warranty',
  },
  {
    variant: 'gk-card--white',
    img: '/images/tools/safety-cone-cutout.webp',
    alt: 'Safety cone',
    value: 'Seattle & King County',
    smallValue: true,
    label: 'Service area',
    line: 'From Everett to Tacoma',
  },
];

export function StatCards() {
  return (
    <div
      className="elementor-element elementor-element-228f219 e-con-full e-flex e-con e-parent"
      data-id="228f219"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-e9cb0eb elementor-widget elementor-widget-mtfe-rebarra-stat-cards"
        data-id="e9cb0eb"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-stat-cards.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--accent gk-stats">
            <div className="gk-wrap">
              <div className="gk-stats__grid" style={{ '--gk-cols': 4 } as React.CSSProperties}>
                {STATS.map((s) => (
                  <div key={s.label} className={`gk-card gk-stats__card ${s.variant}`}>
                    <img className="gk-cut gk-stats__cut" src={s.img} alt={s.alt} loading="lazy" decoding="async" />
                    <div className={`gk-stats__value${s.smallValue ? ' is-small' : ''}`}>{s.value}</div>
                    <div className="gk-stats__label">{s.label}</div>
                    <div className="gk-stats__line">{s.line}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
