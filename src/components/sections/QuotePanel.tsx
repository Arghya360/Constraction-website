'use client';

import React, { useMemo, useState } from 'react';
import { COMPANY } from '@/data/company';
import { EnvelopeIcon, PhoneIcon } from '@/components/ui/Icons';

const PROJECT_TYPES = [
  {
    value: 'New build',
    icon: (
      <svg aria-hidden="true" className="gk-quote__opt" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
        <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" />
      </svg>
    ),
  },
  {
    value: 'Renovation',
    icon: (
      <svg aria-hidden="true" className="gk-quote__opt" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <path d="M416 128V32c0-17.67-14.33-32-32-32H32C14.33 0 0 14.33 0 32v96c0 17.67 14.33 32 32 32h352c17.67 0 32-14.33 32-32zm32-64v128c0 17.67-14.33 32-32 32H256c-35.35 0-64 28.65-64 64v32c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h64c17.67 0 32-14.33 32-32V352c0-17.67-14.33-32-32-32v-32h160c53.02 0 96-42.98 96-96v-64c0-35.35-28.65-64-64-64z" />
      </svg>
    ),
  },
  {
    value: 'Extension',
    icon: (
      <svg aria-hidden="true" className="gk-quote__opt" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
        <path d="M448 344v112a23.94 23.94 0 0 1-24 24H312c-21.39 0-32.09-25.9-17-41l36.2-36.2L224 295.6 116.77 402.9 153 439c15.09 15.1 4.39 41-17 41H24a23.94 23.94 0 0 1-24-24V344c0-21.4 25.89-32.1 41-17l36.19 36.2L184.46 256 77.18 148.7 41 185c-15.1 15.1-41 4.4-41-17V56a23.94 23.94 0 0 1 24-24h112c21.39 0 32.09 25.9 17 41l-36.2 36.2L224 216.4l107.23-107.3L295 73c-15.09-15.1-4.39-41 17-41h112a23.94 23.94 0 0 1 24 24v112c0 21.4-25.89 32.1-41 17l-36.19-36.2L263.54 256l107.28 107.3L407 327.1c15.1-15.2 41-4.5 41 16.9z" />
      </svg>
    ),
  },
  {
    value: 'Commercial',
    icon: (
      <svg aria-hidden="true" className="gk-quote__opt" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
        <path d="M436 480h-20V24c0-13.255-10.745-24-24-24H56C42.745 0 32 10.745 32 24v456H12c-6.627 0-12 5.373-12 12v20h448v-20c0-6.627-5.373-12-12-12zM128 76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76zm0 96c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40zm52 148h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12zm76 160h-64v-84c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v84zm64-172c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40z" />
      </svg>
    ),
  },
  {
    value: 'Project management',
    icon: (
      <svg aria-hidden="true" className="gk-quote__opt" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <path d="M480 288c0-80.25-49.28-148.92-119.19-177.62L320 192V80a16 16 0 0 0-16-16h-96a16 16 0 0 0-16 16v112l-40.81-81.62C81.28 139.08 32 207.75 32 288v64h448zm16 96H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h480a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z" />
      </svg>
    ),
  },
];

const BUDGET_RANGES = ['Under $50k', '$50k–150k', '$150k–500k', '$500k–1M', 'Over $1M'];

export function QuotePanel() {
  const [projectType, setProjectType] = useState('New build');
  const [budgetRange, setBudgetRange] = useState('$150k–500k');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'init' | 'invalid' | 'sent'>('init');
  const [feedback, setFeedback] = useState('');

  const progress = useMemo(() => {
    const fields = [projectType, budgetRange, location.trim(), startDate.trim(), fullName.trim(), email.trim(), message.trim()];
    const done = fields.filter(Boolean).length;
    return Math.round((done / fields.length) * 100);
  }, [projectType, budgetRange, location, startDate, fullName, email, message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !fullName.trim() || !email.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('invalid');
      setFeedback('One or more fields have an error. Please check and try again.');
      return;
    }
    setStatus('sent');
    setFeedback('Thank you for your message. A project planner will call you within one working day.');
  };

  return (
    <div
      className="elementor-element elementor-element-8697a8d e-con-full e-flex e-con e-parent"
      data-id="8697a8d"
      data-element_type="container"
      data-e-type="container"
      id="quote"
    >
      <div
        className="elementor-element elementor-element-41bed44 elementor-widget elementor-widget-mtfe-rebarra-quote-panel"
        data-id="41bed44"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-quote-panel.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--panel gk-quote gk-pad">
            <svg
              className="gk-quote__plan"
              width="560"
              height="420"
              viewBox="0 0 560 420"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="20" y="20" width="520" height="380" strokeWidth="6" />
              <path d="M260 20v150M260 230v170M20 220h120M190 220h180M420 220h120M380 220v180" strokeWidth="4" />
              <path d="M140 220a50 50 0 0 1 50-50M190 220v-50M260 170a60 60 0 0 1 60 60" strokeWidth="1.5" />
              <path d="M80 16h120M80 24h120M330 16h150M330 24h150" className="gk-quote__plan-win" />
              <path d="M20 412h520M20 404v16M540 404v16" strokeWidth="1" />
            </svg>

            <div className="gk-wrap gk-quote__grid">
              <div className="gk-quote__info">
                <span className="gk-chip gk-chip--kicker">Free quote</span>
                <h2 className="gk-title">Tell us about your project.</h2>
                <p className="gk-intro">
                  A project planner calls you within one working day to book a free site survey. Your fixed-price quote follows the survey.
                </p>

                <ol className="gk-quote__steps">
                  <li className="rebarra-pat-dots">
                    <span className="gk-quote__n">1</span>
                    <div>
                      <strong>We call you back</strong>
                      <span>Within one working day</span>
                    </div>
                    <span className="gk-quote__sico" aria-hidden="true">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-phone-volume" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M97.333 506.966c-129.874-129.874-129.681-340.252 0-469.933 5.698-5.698 14.527-6.632 21.263-2.422l64.817 40.513a17.187 17.187 0 0 1 6.849 20.958l-32.408 81.021a17.188 17.188 0 0 1-17.669 10.719l-55.81-5.58c-21.051 58.261-20.612 122.471 0 179.515l55.811-5.581a17.188 17.188 0 0 1 17.669 10.719l32.408 81.022a17.188 17.188 0 0 1-6.849 20.958l-64.817 40.513a17.19 17.19 0 0 1-21.264-2.422zM247.126 95.473c11.832 20.047 11.832 45.008 0 65.055-3.95 6.693-13.108 7.959-18.718 2.581l-5.975-5.726c-3.911-3.748-4.793-9.622-2.261-14.41a32.063 32.063 0 0 0 0-29.945c-2.533-4.788-1.65-10.662 2.261-14.41l5.975-5.726c5.61-5.378 14.768-4.112 18.718 2.581zm91.787-91.187c60.14 71.604 60.092 175.882 0 247.428-4.474 5.327-12.53 5.746-17.552.933l-5.798-5.557c-4.56-4.371-4.977-11.529-.93-16.379 49.687-59.538 49.646-145.933 0-205.422-4.047-4.85-3.631-12.008.93-16.379l5.798-5.557c5.022-4.813 13.078-4.394 17.552.933zm-45.972 44.941c36.05 46.322 36.108 111.149 0 157.546-4.39 5.641-12.697 6.251-17.856 1.304l-5.818-5.579c-4.4-4.219-4.998-11.095-1.285-15.931 26.536-34.564 26.534-82.572 0-117.134-3.713-4.836-3.115-11.711 1.285-15.931l5.818-5.579c5.159-4.947 13.466-4.337 17.856 1.304z" />
                      </svg>
                    </span>
                  </li>
                  <li className="rebarra-pat-dots">
                    <span className="gk-quote__n">2</span>
                    <div>
                      <strong>Free site survey</strong>
                      <span>We measure and listen</span>
                    </div>
                    <span className="gk-quote__sico" aria-hidden="true">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-ruler-combined" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M160 288h-56c-4.42 0-8-3.58-8-8v-16c0-4.42 3.58-8 8-8h56v-64h-56c-4.42 0-8-3.58-8-8v-16c0-4.42 3.58-8 8-8h56V96h-56c-4.42 0-8-3.58-8-8V72c0-4.42 3.58-8 8-8h56V32c0-17.67-14.33-32-32-32H32C14.33 0 0 14.33 0 32v448c0 2.77.91 5.24 1.57 7.8L160 329.38V288zm320 64h-32v56c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-56h-64v56c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-56h-64v56c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-56h-41.37L24.2 510.43c2.56.66 5.04 1.57 7.8 1.57h448c17.67 0 32-14.33 32-32v-96c0-17.67-14.33-32-32-32z" />
                      </svg>
                    </span>
                  </li>
                  <li className="rebarra-pat-dots">
                    <span className="gk-quote__n">3</span>
                    <div>
                      <strong>Fixed-price quote</strong>
                      <span>Line by line, with a schedule</span>
                    </div>
                    <span className="gk-quote__sico" aria-hidden="true">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-file-signature" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M218.17 424.14c-2.95-5.92-8.09-6.52-10.17-6.52s-7.22.59-10.02 6.19l-7.67 15.34c-6.37 12.78-25.03 11.37-29.48-2.09L144 386.59l-10.61 31.88c-5.89 17.66-22.38 29.53-41 29.53H80c-8.84 0-16-7.16-16-16s7.16-16 16-16h12.39c4.83 0 9.11-3.08 10.64-7.66l18.19-54.64c3.3-9.81 12.44-16.41 22.78-16.41s19.48 6.59 22.77 16.41l13.88 41.64c19.75-16.19 54.06-9.7 66 14.16 1.89 3.78 5.49 5.95 9.36 6.26v-82.12l128-127.09V160H248c-13.2 0-24-10.8-24-24V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24v-40l-128-.11c-16.12-.31-30.58-9.28-37.83-23.75zM384 121.9c0-6.3-2.5-12.4-7-16.9L279.1 7c-4.5-4.5-10.6-7-17-7H256v128h128v-6.1zm-96 225.06V416h68.99l161.68-162.78-67.88-67.88L288 346.96zm280.54-179.63l-31.87-31.87c-9.94-9.94-26.07-9.94-36.01 0l-27.25 27.25 67.88 67.88 27.25-27.25c9.95-9.94 9.95-26.07 0-36.01z" />
                      </svg>
                    </span>
                  </li>
                </ol>

                <div className="gk-quote__contacts">
                  <a href={COMPANY.phoneHref}>
                    <span className="gk-quote__cico" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    {COMPANY.phoneDisplay}
                  </a>
                  <a href={COMPANY.emailHref}>
                    <span className="gk-quote__cico" aria-hidden="true">
                      <EnvelopeIcon />
                    </span>
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
              </div>

              <div className="gk-quote__card-wrap">
                <img
                  className="gk-cut gk-quote__cut"
                  src="/images/tools/toolbox-cutout.webp"
                  alt="Open toolbox with hand tools"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gk-quote__card">
                  <h3 className="gk-quote__card-title">Request a quote</h3>
                  <div className="gk-quote__prog" aria-hidden="true">
                    <i style={{ width: `${progress}%` }} />
                  </div>

                  <div className="wpcf7" id="wpcf7-f12644-p12645-o1" lang="en-US" dir="ltr">
                    <form
                      className={`wpcf7-form ${status}`}
                      aria-label="Contact form"
                      noValidate
                      data-status={status}
                      onSubmit={handleSubmit}
                    >
                      <div className="rebarra-inquiry">
                        <div className="rebarra-inquiry__field rebarra-inquiry__field--full">
                          <p>
                            Project type{' '}
                            <span className="wpcf7-form-control-wrap" data-name="project-type">
                              <span className="wpcf7-form-control wpcf7-radio">
                                {PROJECT_TYPES.map((pt, i) => (
                                  <span
                                    key={pt.value}
                                    className={`wpcf7-list-item${i === 0 ? ' first' : ''}${i === PROJECT_TYPES.length - 1 ? ' last' : ''}`}
                                  >
                                    <label>
                                      <input
                                        type="radio"
                                        name="project-type"
                                        value={pt.value}
                                        checked={projectType === pt.value}
                                        onChange={() => setProjectType(pt.value)}
                                      />
                                      <span className="wpcf7-list-item-label">
                                        {pt.icon}
                                        {pt.value}
                                      </span>
                                    </label>
                                  </span>
                                ))}
                              </span>
                            </span>
                          </p>
                        </div>

                        <div className="rebarra-inquiry__field rebarra-inquiry__field--full gk-budget">
                          <p>
                            Budget range{' '}
                            <span className="wpcf7-form-control-wrap" data-name="budget-range">
                              <span className="wpcf7-form-control wpcf7-radio">
                                {BUDGET_RANGES.map((b, i) => (
                                  <span
                                    key={b}
                                    className={`wpcf7-list-item${i === 0 ? ' first' : ''}${i === BUDGET_RANGES.length - 1 ? ' last' : ''}`}
                                  >
                                    <label>
                                      <input
                                        type="radio"
                                        name="budget-range"
                                        value={b}
                                        checked={budgetRange === b}
                                        onChange={() => setBudgetRange(b)}
                                      />
                                      <span className="wpcf7-list-item-label">{b}</span>
                                    </label>
                                  </span>
                                ))}
                              </span>
                            </span>
                          </p>
                        </div>

                        <p>
                          <label className="rebarra-inquiry__field">
                            Project location{' '}
                            <span className="wpcf7-form-control-wrap" data-name="project-location">
                              <input
                                size={40}
                                maxLength={400}
                                className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                                aria-required="true"
                                aria-invalid={status === 'invalid' && !location.trim()}
                                placeholder="Neighborhood or ZIP code"
                                type="text"
                                name="project-location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                              />
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field">
                            Preferred start date{' '}
                            <span className="wpcf7-form-control-wrap" data-name="start-date">
                              <input
                                className="wpcf7-form-control wpcf7-date wpcf7-validates-as-date"
                                min="2026-12-15"
                                aria-invalid="false"
                                type="date"
                                name="start-date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                              />
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field">
                            Full name{' '}
                            <span className="wpcf7-form-control-wrap" data-name="your-name">
                              <input
                                size={40}
                                maxLength={400}
                                className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                                autoComplete="name"
                                aria-required="true"
                                aria-invalid={status === 'invalid' && !fullName.trim()}
                                placeholder="Your name"
                                type="text"
                                name="your-name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                              />
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field">
                            Email{' '}
                            <span className="wpcf7-form-control-wrap" data-name="your-email">
                              <input
                                size={40}
                                maxLength={400}
                                className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email"
                                autoComplete="email"
                                aria-required="true"
                                aria-invalid={status === 'invalid' && !email.trim()}
                                placeholder="you@example.com"
                                type="email"
                                name="your-email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                              />
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field rebarra-inquiry__field--full">
                            About your project{' '}
                            <span className="wpcf7-form-control-wrap" data-name="your-message">
                              <textarea
                                cols={40}
                                rows={3}
                                maxLength={2000}
                                className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required"
                                aria-required="true"
                                aria-invalid={status === 'invalid' && !message.trim()}
                                placeholder="What do you want to build, and what is there now?"
                                name="your-message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                              />
                            </span>
                          </label>
                        </p>

                        <div className="rebarra-inquiry__foot">
                          <p className="rebarra-inquiry__note">We reply within one working day. No spam, ever.</p>
                          <p>
                            <span className="gk-quote__send">
                              <input
                                className="wpcf7-form-control wpcf7-submit has-spinner"
                                type="submit"
                                value="Request my quote"
                              />
                              <svg aria-hidden="true" className="gk-quote__plane e-font-icon-svg e-fas-paper-plane" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                                <path d="M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z" />
                              </svg>
                            </span>
                          </p>
                        </div>
                      </div>
                      {feedback && (
                        <div className="wpcf7-response-output" role="status" aria-live="polite" style={{ display: 'block' }}>
                          {feedback}
                        </div>
                      )}
                    </form>
                  </div>

                  <ul className="gk-quote__trust">
                    <li>
                      <span className="gk-quote__tico" aria-hidden="true">
                        <svg aria-hidden="true" className="e-font-icon-svg e-fas-shield-alt" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                          <path d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z" />
                        </svg>
                      </span>
                      Licensed &amp; bonded
                    </li>
                    <li>
                      <span className="gk-quote__tico" aria-hidden="true">
                        <svg aria-hidden="true" className="e-font-icon-svg e-fas-file-invoice-dollar" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                          <path d="M377 105L279.1 7c-4.5-4.5-10.6-7-17-7H256v128h128v-6.1c0-6.3-2.5-12.4-7-16.9zm-153 31V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24V160H248c-13.2 0-24-10.8-24-24zM64 72c0-4.42 3.58-8 8-8h80c4.42 0 8 3.58 8 8v16c0 4.42-3.58 8-8 8H72c-4.42 0-8-3.58-8-8V72zm0 80v-16c0-4.42 3.58-8 8-8h80c4.42 0 8 3.58 8 8v16c0 4.42-3.58 8-8 8H72c-4.42 0-8-3.58-8-8zm144 263.88V440c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-24.29c-11.29-.58-22.27-4.52-31.37-11.35-3.9-2.93-4.1-8.77-.57-12.14l11.75-11.21c2.77-2.64 6.89-2.76 10.13-.73 3.87 2.42 8.26 3.72 12.82 3.72h28.11c6.5 0 11.8-5.92 11.8-13.19 0-5.95-3.61-11.19-8.77-12.73l-45-13.5c-18.59-5.58-31.58-23.42-31.58-43.39 0-24.52 19.05-44.44 42.67-45.07V232c0-4.42 3.58-8 8-8h16c4.42 0 8 3.58 8 8v24.29c11.29.58 22.27 4.51 31.37 11.35 3.9 2.93 4.1 8.77.57 12.14l-11.75 11.21c-2.77 2.64-6.89 2.76-10.13.73-3.87-2.43-8.26-3.72-12.82-3.72h-28.11c-6.5 0-11.8 5.92-11.8 13.19 0 5.95 3.61 11.19 8.77 12.73l45 13.5c18.59 5.58 31.58 23.42 31.58 43.39 0 24.53-19.05 44.44-42.67 45.07z" />
                        </svg>
                      </span>
                      Fixed-price quote
                    </li>
                    <li>
                      <span className="gk-quote__tico" aria-hidden="true">
                        <svg aria-hidden="true" className="e-font-icon-svg e-fas-award" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                          <path d="M97.12 362.63c-8.69-8.69-4.16-6.24-25.12-11.85-9.51-2.55-17.87-7.45-25.43-13.32L1.2 448.7c-4.39 10.77 3.81 22.47 15.43 22.03l52.69-2.01L105.56 507c8 8.44 22.04 5.81 26.43-4.96l52.05-127.62c-10.84 6.04-22.87 9.58-35.31 9.58-19.5 0-37.82-7.59-51.61-21.37zM382.8 448.7l-45.37-111.24c-7.56 5.88-15.92 10.77-25.43 13.32-21.07 5.64-16.45 3.18-25.12 11.85-13.79 13.78-32.12 21.37-51.62 21.37-12.44 0-24.47-3.55-35.31-9.58L252 502.04c4.39 10.77 18.44 13.4 26.43 4.96l36.25-38.28 52.69 2.01c11.62.44 19.82-11.27 15.43-22.03zM263 340c15.28-15.55 17.03-14.21 38.79-20.14 13.89-3.79 24.75-14.84 28.47-28.98 7.48-28.4 5.54-24.97 25.95-45.75 10.17-10.35 14.14-25.44 10.42-39.58-7.47-28.38-7.48-24.42 0-52.83 3.72-14.14-.25-29.23-10.42-39.58-20.41-20.78-18.47-17.36-25.95-45.75-3.72-14.14-14.58-25.19-28.47-28.98-27.88-7.61-24.52-5.62-44.95-26.41-10.17-10.35-25-14.4-38.89-10.61-27.87 7.6-23.98 7.61-51.9 0-13.89-3.79-28.72.25-38.89 10.61-20.41 20.78-17.05 18.8-44.94 26.41-13.89 3.79-24.75 14.84-28.47 28.98-7.47 28.39-5.54 24.97-25.95 45.75-10.17 10.35-14.15 25.44-10.42 39.58 7.47 28.36 7.48 24.4 0 52.82-3.72 14.14.25 29.23 10.42 39.59 20.41 20.78 18.47 17.35 25.95 45.75 3.72 14.14 14.58 25.19 28.47 28.98C104.6 325.96 106.27 325 121 340c13.23 13.47 33.84 15.88 49.74 5.82a39.676 39.676 0 0 1 42.53 0c15.89 10.06 36.5 7.65 49.73-5.82zM97.66 175.96c0-53.03 42.24-96.02 94.34-96.02s94.34 42.99 94.34 96.02-42.24 96.02-94.34 96.02-94.34-42.99-94.34-96.02z" />
                        </svg>
                      </span>
                      10-year warranty
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
