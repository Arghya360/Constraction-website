import React from 'react';
import Link from 'next/link';

const MAP_PINS = [
  { name: 'Everett', detail: 'Homes and extensions', left: '45%', top: '8%', isOffice: false },
  { name: 'Ballard', detail: 'Workshop and Pier 9 Lofts', left: '36%', top: '22%', isOffice: false },
  { name: 'Fremont', detail: 'Cedar Row Townhouses', left: '48%', top: '30%', isOffice: false },
  { name: 'Queen Anne', detail: 'Marlowe House, Hartley Kitchen', left: '34%', top: '40%', isOffice: false },
  { name: 'Capitol Hill', detail: 'Alder Apartments', left: '47%', top: '48%', isOffice: false },
  { name: 'Our office', detail: '1180 Western Avenue', left: '36%', top: '58%', isOffice: true },
  { name: 'Bellevue', detail: 'Renovations and fit-outs', left: '84%', top: '46%', isOffice: false },
  { name: 'West Seattle', detail: 'Okafor Bathroom', left: '35%', top: '72%', isOffice: false },
  { name: 'Renton', detail: 'New builds', left: '83%', top: '72%', isOffice: false },
  { name: 'Tacoma', detail: 'Commercial work', left: '45%', top: '91%', isOffice: false },
];

export function AreaMap() {
  return (
    <div
      className="elementor-element elementor-element-c0a7004 e-con-full e-flex e-con e-parent"
      data-id="c0a7004"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-c0a7005 elementor-widget elementor-widget-mtfe-rebarra-area-map"
        data-id="c0a7005"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-area-map.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--dark gk-area gk-pad">
            <div className="gk-wrap gk-area__grid">
              <div className="gk-area__text">
                <span className="gk-chip gk-chip--kicker">Where we work</span>
                <h2 className="gk-title">If you can see the Sound, we can be there.</h2>
                <p className="gk-intro">
                  From Everett to Tacoma and across the lake. Crews live in the neighborhoods they build in, so nobody spends your budget on the highway.
                </p>
                <Link className="gk-btn gk-btn--accent" href="/portfolio">
                  See our projects
                </Link>
              </div>

              <div className="gk-area__map">
                <svg viewBox="0 0 700 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <g className="gk-area__water">
                    <path d="M0 0H214C196 52 236 96 218 150 204 196 246 214 238 262 230 306 196 330 214 378 232 424 206 470 226 560H0Z" />
                    <path d="M452 96C486 110 478 168 492 214 504 260 486 306 498 356 508 400 478 420 462 392 444 356 458 300 446 252 436 208 420 92 452 96Z" />
                    <path d="M286 196C318 188 352 196 384 190 400 188 420 204 444 206L446 226C416 226 396 216 372 222 340 230 312 214 284 218Z" />
                  </g>
                  <g className="gk-area__roads">
                    <path d="M352 0C340 90 372 160 362 250 354 340 384 430 372 560" />
                    <path d="M560 0C548 120 572 230 560 340 552 430 570 500 564 560" />
                    <path d="M262 296C330 286 420 300 500 288 580 280 640 296 700 284" />
                    <path d="M236 432C320 424 440 440 560 426 620 420 660 428 700 422" />
                  </g>
                </svg>

                {MAP_PINS.map((pin) => (
                  <button
                    key={pin.name}
                    type="button"
                    className={`gk-area__pin${pin.isOffice ? ' is-office' : ''}`}
                    style={{ left: pin.left, top: pin.top }}
                  >
                    <i aria-hidden="true" />
                    <span>
                      <strong>{pin.name}</strong>
                      <em>{pin.detail}</em>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
