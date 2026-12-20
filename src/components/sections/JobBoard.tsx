'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FILTERS = [
  { key: '', label: 'All', count: 6 },
  { key: 'trades', label: 'Trades', count: 3 },
  { key: 'site-team', label: 'Site team', count: 1 },
  { key: 'office', label: 'Office', count: 2 },
];

const JOBS = [
  {
    cats: 'trades',
    type: 'Full-time',
    trade: 'Carpentry',
    title: 'Finish Carpenter',
    href: 'https://demo.modeltheme.com/rebarra/careers/finish-carpenter/',
    desc: 'Doors, trim, stairs and built-ins on custom homes, working under our lead carpenter.',
    location: 'Ballard, Seattle',
    pay: '$34–$42 / hour',
    deadline: 'Apply by Jan 31',
  },
  {
    cats: 'site-team',
    type: 'Full-time',
    trade: 'Site management',
    title: 'Site Manager, New Builds',
    href: 'https://demo.modeltheme.com/rebarra/careers/site-manager-new-builds/',
    desc: 'Run two to three new homes from groundwork to handover, with one clear plan per week.',
    location: 'Seattle & King County',
    pay: '$98k–$118k / year',
    deadline: 'Apply by Jan 15',
  },
  {
    cats: 'trades',
    type: 'Full-time',
    trade: 'Masonry',
    title: 'Bricklayer',
    href: 'https://demo.modeltheme.com/rebarra/careers/bricklayer/',
    desc: 'New brickwork and careful restoration on homes and warehouse conversions.',
    location: 'Fremont, Seattle',
    pay: '$36–$44 / hour',
    deadline: 'Apply by Feb 15',
  },
  {
    cats: 'trades',
    type: 'Apprenticeship',
    trade: 'Electrical',
    title: 'Electrical Apprentice',
    href: 'https://demo.modeltheme.com/rebarra/careers/electrical-apprentice/',
    desc: 'Learn the trade beside our lead electrician, with paid classes and tools provided.',
    location: 'Seattle, WA',
    pay: '$22 / hour + training',
    deadline: 'Apply by Feb 28',
  },
  {
    cats: 'office',
    type: 'Full-time',
    trade: 'Estimating',
    title: 'Project Estimator',
    href: 'https://demo.modeltheme.com/rebarra/careers/project-estimator/',
    desc: 'Turn drawings and site visits into fixed prices our clients can trust.',
    location: 'Western Avenue office',
    pay: '$85k–$102k / year',
    deadline: 'Apply by Jan 31',
  },
  {
    cats: 'office',
    type: 'Part-time',
    trade: 'Design',
    title: 'Interior Designer, Part-Time',
    href: 'https://demo.modeltheme.com/rebarra/careers/interior-designer-part-time/',
    desc: 'Kitchens, bathrooms and finishes for renovation clients, three days a week.',
    location: 'Western Avenue office',
    pay: '$40–$48 / hour',
    deadline: 'Apply by Feb 15',
  },
];

export function JobBoard() {
  const [activeCat, setActiveCat] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!listRef.current || calm) return;
    const shown = Array.from(listRef.current.querySelectorAll('.gk-jobs__job')).filter(
      (el) => !(el as HTMLElement).hidden
    );
    if (shown.length) {
      gsap.killTweensOf(shown);
      gsap.fromTo(
        shown,
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
      );
    }
    ScrollTrigger.refresh();
  }, [activeCat]);

  return (
    <div
      className="elementor-element elementor-element-90bb0a0 e-con-full e-flex e-con e-parent"
      data-id="90bb0a0"
      data-element_type="container"
      data-e-type="container"
      id="jobs"
    >
      <div
        className="elementor-element elementor-element-90bb0a1 elementor-widget elementor-widget-mtfe-rebarra-job-board"
        data-id="90bb0a1"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-job-board.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--light gk-jobs gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">Careers</span>
                  <h2 className="gk-title">Join the crew.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    Steady work, planned a week ahead, with people who care how the corner joint looks.
                  </p>
                  <a className="gk-btn gk-btn--ink" href="https://demo.modeltheme.com/rebarra/our-jobs/">
                    See all jobs
                  </a>
                </div>
              </div>

              <div className="gk-jobs__grid">
                <div className="gk-jobs__main">
                  <div className="gk-jobs__filters" role="group" aria-label="Filter jobs">
                    {FILTERS.map((f) => (
                      <button
                        key={f.key || 'all'}
                        type="button"
                        aria-pressed={activeCat === f.key}
                        data-cat={f.key}
                        onClick={() => setActiveCat(f.key)}
                      >
                        {f.label} <span>{f.count}</span>
                      </button>
                    ))}
                  </div>

                  <div className="gk-jobs__list" ref={listRef}>
                    {JOBS.map((job) => {
                      const visible = !activeCat || job.cats.split(' ').includes(activeCat);
                      return (
                        <article key={job.title} className="gk-jobs__job" data-cats={job.cats} hidden={!visible}>
                          <div className="gk-jobs__stub">
                            <span>{job.type}</span>
                            <strong>{job.trade}</strong>
                          </div>
                          <div className="gk-jobs__body">
                            <h3 className="gk-jobs__title">
                              <a href={job.href}>{job.title}</a>
                            </h3>
                            <div className="gk-jobs__more">
                              <p>{job.desc}</p>
                            </div>
                            <ul className="gk-jobs__meta">
                              <li>
                                <span className="gk-jobs__ico" aria-hidden="true">
                                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-map-marker-alt" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
                                  </svg>
                                </span>
                                {job.location}
                              </li>
                              <li>
                                <span className="gk-jobs__ico" aria-hidden="true">
                                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-coins" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 405.3V448c0 35.3 86 64 192 64s192-28.7 192-64v-42.7C342.7 434.4 267.2 448 192 448S41.3 434.4 0 405.3zM320 128c106 0 192-28.7 192-64S426 0 320 0 128 28.7 128 64s86 64 192 64zM0 300.4V352c0 35.3 86 64 192 64s192-28.7 192-64v-51.6c-41.3 34-116.9 51.6-192 51.6S41.3 334.4 0 300.4zm416 11c57.3-11.1 96-31.7 96-55.4v-42.7c-23.2 16.4-57.3 27.6-96 34.5v63.6zM192 160C86 160 0 195.8 0 240s86 80 192 80 192-35.8 192-80-86-80-192-80zm219.3 56.3c60-10.8 100.7-32 100.7-56.3v-42.7c-35.5 25.1-96.5 38.6-160.7 41.8 29.5 14.3 51.2 33.5 60 57.2z" />
                                  </svg>
                                </span>
                                {job.pay}
                              </li>
                              <li>
                                <span className="gk-jobs__ico" aria-hidden="true">
                                  <svg aria-hidden="true" className="e-font-icon-svg e-fas-calendar-alt" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z" />
                                  </svg>
                                </span>
                                {job.deadline}
                              </li>
                            </ul>
                          </div>
                          <span className="gk-jobs__go" aria-hidden="true">
                            <span className="gk-jobs__ico" aria-hidden="true">
                              <svg aria-hidden="true" className="e-font-icon-svg e-fas-arrow-right" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                                <path d="M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z" />
                              </svg>
                            </span>
                          </span>
                        </article>
                      );
                    })}
                  </div>
                </div>

                <aside className="gk-jobs__card rebarra-pat-blueprint">
                  <img
                    className="gk-cut gk-jobs__cut"
                    src="/images/tools/toolbox-cutout.webp"
                    alt="Open toolbox with hand tools"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gk-chip gk-chip--accent">We are hiring</span>
                  <h3 className="gk-title gk-jobs__ctitle">No job that fits? Send us your trade.</h3>
                  <p className="gk-jobs__ctext">Tell us what you do and where you work. We call back within two days.</p>
                  <ul className="gk-jobs__checks">
                    <li>Paid vacation and health cover</li>
                    <li>Tools and boots every year</li>
                    <li>Paid training and licenses</li>
                  </ul>
                  <a className="gk-btn gk-btn--accent" href="https://demo.modeltheme.com/rebarra/contact/">
                    Send your details
                  </a>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
