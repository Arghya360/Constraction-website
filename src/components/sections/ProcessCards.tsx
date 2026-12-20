import React from 'react';

const STEPS = [
  {
    num: '01',
    dark: false,
    img: '/images/tools/blueprint-roll-cutout.webp',
    alt: 'Rolled blueprint and pencil',
    title: 'Plan',
    chip: '2–6 weeks',
    chipVariant: 'gk-chip--ink',
    text: 'A free site survey, measured drawings, permits and a line-by-line quote with a week-by-week schedule you sign off.',
    checks: ['Free site survey', 'Drawings & permits', 'Fixed-price quote'],
  },
  {
    num: '02',
    dark: true,
    img: '/images/tools/cordless-drill-cutout.webp',
    alt: 'Cordless drill',
    title: 'Build',
    chip: 'Your schedule',
    chipVariant: 'gk-chip--accent',
    text: 'One site manager runs every trade on site, keeps it safe and tidy, and sends photos and an updated schedule every Friday.',
    checks: ['One site manager', 'Friday photo reports', 'Inspections booked'],
  },
  {
    num: '03',
    dark: false,
    img: '/images/tools/brass-house-keys-cutout.webp',
    alt: 'Brass house keys',
    title: 'Deliver',
    chip: 'Handover week',
    chipVariant: 'gk-chip--ink',
    text: 'A final walk-through, the snag list closed, certificates in your hands and a 10-year workmanship warranty.',
    checks: ['Snag list closed', 'Certificates & manuals', '10-year warranty'],
  },
];

export function ProcessCards() {
  return (
    <div
      className="elementor-element elementor-element-f9243a8 e-con-full e-flex e-con e-parent"
      data-id="f9243a8"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-f506b40 elementor-widget elementor-widget-mtfe-rebarra-process-cards"
        data-id="f506b40"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-process-cards.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--light gk-steps gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">How we work</span>
                  <h2 className="gk-title">Plan. Build. Deliver.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    Three stages, one team and one fixed price. You always know what happens next, what it costs and when it is done.
                  </p>
                </div>
              </div>

              <ol className="gk-steps__grid" style={{ '--gk-cols': 3 } as React.CSSProperties}>
                {STEPS.map((s) => (
                  <li
                    key={s.num}
                    className={`gk-card gk-steps__card${s.dark ? ' gk-card--dark rebarra-pat-dots' : ''}`}
                  >
                    <img className="gk-cut gk-steps__cut" src={s.img} alt={s.alt} loading="lazy" decoding="async" />
                    <span className="gk-steps__num" aria-hidden="true">{s.num}</span>
                    <div className="gk-steps__title">
                      <h3>{s.title}</h3>
                      <span className={`gk-chip ${s.chipVariant}`}>{s.chip}</span>
                    </div>
                    <p className="gk-steps__text">{s.text}</p>
                    <ul className="gk-checks">
                      {s.checks.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
