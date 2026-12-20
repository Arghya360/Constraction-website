'use client';

import React, { useMemo, useState } from 'react';

const BUDGET_OPTIONS = [
  { value: '', label: 'Choose a range' },
  { value: 'Under $25k', label: 'Under $25k' },
  { value: '$25k to $75k', label: '$25k to $75k' },
  { value: '$75k to $150k', label: '$75k to $150k' },
  { value: 'Over $150k', label: 'Over $150k' },
];

const TOPIC_OPTIONS = [
  { value: '', label: 'Choose one' },
  { value: 'Kitchen or bathroom', label: 'Kitchen or bathroom' },
  { value: 'Renovation or remodel', label: 'Renovation or remodel' },
  { value: 'Home extension', label: 'Home extension' },
  { value: 'New build', label: 'New build' },
  { value: 'Roofing or structural repair', label: 'Roofing or structural repair' },
  { value: 'Commercial fit-out', label: 'Commercial fit-out' },
  { value: 'Something else', label: 'Something else' },
];

export function ContactInquiryPanel() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectZip, setProjectZip] = useState('');
  const [budget, setBudget] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'init' | 'invalid' | 'sent'>('init');
  const [feedback, setFeedback] = useState('');

  const progress = useMemo(() => {
    const fields = [fullName.trim(), email.trim(), phone.trim(), projectZip.trim(), budget, topic, message.trim()];
    const done = fields.filter(Boolean).length;
    return Math.round((done / fields.length) * 100);
  }, [fullName, email, phone, projectZip, budget, topic, message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !topic ||
      !message.trim()
    ) {
      setStatus('invalid');
      setFeedback('One or more fields have an error. Please check and try again.');
      return;
    }
    setStatus('sent');
    setFeedback('Thank you for your enquiry. A project planner will reply within one working day.');
  };

  return (
    <div
      className="elementor-element elementor-element-c0a7002 e-con-full e-flex e-con e-parent"
      data-id="c0a7002"
      data-element_type="container"
      data-e-type="container"
      id="inquiry"
    >
      <div
        className="elementor-element elementor-element-c0a7003 elementor-widget elementor-widget-mtfe-rebarra-quote-panel"
        data-id="c0a7003"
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
                <span className="gk-chip gk-chip--kicker">Send a message</span>
                <h2 className="gk-title">Tell us what you have in mind.</h2>
                <p className="gk-intro">
                  A rough idea is enough. The more we know about the house and the timing, the better our first call will be.
                </p>

                <ol className="gk-quote__steps">
                  <li className="rebarra-pat-dots">
                    <span className="gk-quote__n">1</span>
                    <div>
                      <strong>We read it</strong>
                      <span>The same day, by a planner</span>
                    </div>
                    <span className="gk-quote__sico" aria-hidden="true">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-envelope-open-text" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M176 216h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16c0 8.84 7.16 16 16 16zm-16 80c0 8.84 7.16 16 16 16h160c8.84 0 16-7.16 16-16v-16c0-8.84-7.16-16-16-16H176c-8.84 0-16 7.16-16 16v16zm96 121.13c-16.42 0-32.84-5.06-46.86-15.19L0 250.86V464c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V250.86L302.86 401.94c-14.02 10.12-30.44 15.19-46.86 15.19zm237.61-254.18c-8.85-6.94-17.24-13.47-29.61-22.81V96c0-26.51-21.49-48-48-48h-77.55c-3.04-2.2-5.87-4.26-9.04-6.56C312.6 29.17 279.2-.35 256 0c-23.2-.35-56.59 29.17-73.41 41.44-3.17 2.3-6 4.36-9.04 6.56H96c-26.51 0-48 21.49-48 48v44.14c-12.37 9.33-20.76 15.87-29.61 22.81A47.995 47.995 0 0 0 0 200.72v10.65l96 69.35V96h320v184.72l96-69.35v-10.65c0-14.74-6.78-28.67-18.39-37.77z" />
                      </svg>
                    </span>
                  </li>
                  <li className="rebarra-pat-dots">
                    <span className="gk-quote__n">2</span>
                    <div>
                      <strong>We call you</strong>
                      <span>Within one working day</span>
                    </div>
                    <span className="gk-quote__sico" aria-hidden="true">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-phone-volume" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M97.333 506.966c-129.874-129.874-129.681-340.252 0-469.933 5.698-5.698 14.527-6.632 21.263-2.422l64.817 40.513a17.187 17.187 0 0 1 6.849 20.958l-32.408 81.021a17.188 17.188 0 0 1-17.669 10.719l-55.81-5.58c-21.051 58.261-20.612 122.471 0 179.515l55.811-5.581a17.188 17.188 0 0 1 17.669 10.719l32.408 81.022a17.188 17.188 0 0 1-6.849 20.958l-64.817 40.513a17.19 17.19 0 0 1-21.264-2.422zM247.126 95.473c11.832 20.047 11.832 45.008 0 65.055-3.95 6.693-13.108 7.959-18.718 2.581l-5.975-5.726c-3.911-3.748-4.793-9.622-2.261-14.41a32.063 32.063 0 0 0 0-29.945c-2.533-4.788-1.65-10.662 2.261-14.41l5.975-5.726c5.61-5.378 14.768-4.112 18.718 2.581zm91.787-91.187c60.14 71.604 60.092 175.882 0 247.428-4.474 5.327-12.53 5.746-17.552.933l-5.798-5.557c-4.56-4.371-4.977-11.529-.93-16.379 49.687-59.538 49.646-145.933 0-205.422-4.047-4.85-3.631-12.008.93-16.379l5.798-5.557c5.022-4.813 13.078-4.394 17.552.933zm-45.972 44.941c36.05 46.322 36.108 111.149 0 157.546-4.39 5.641-12.697 6.251-17.856 1.304l-5.818-5.579c-4.4-4.219-4.998-11.095-1.285-15.931 26.536-34.564 26.534-82.572 0-117.134-3.713-4.836-3.115-11.711 1.285-15.931l5.818-5.579c5.159-4.947 13.466-4.337 17.856 1.304z" />
                      </svg>
                    </span>
                  </li>
                  <li className="rebarra-pat-dots">
                    <span className="gk-quote__n">3</span>
                    <div>
                      <strong>We visit</strong>
                      <span>Free site survey, usually that week</span>
                    </div>
                    <span className="gk-quote__sico" aria-hidden="true">
                      <svg aria-hidden="true" className="e-font-icon-svg e-fas-ruler-combined" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M160 288h-56c-4.42 0-8-3.58-8-8v-16c0-4.42 3.58-8 8-8h56v-64h-56c-4.42 0-8-3.58-8-8v-16c0-4.42 3.58-8 8-8h56V96h-56c-4.42 0-8-3.58-8-8V72c0-4.42 3.58-8 8-8h56V32c0-17.67-14.33-32-32-32H32C14.33 0 0 14.33 0 32v448c0 2.77.91 5.24 1.57 7.8L160 329.38V288zm320 64h-32v56c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-56h-64v56c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-56h-64v56c0 4.42-3.58 8-8 8h-16c-4.42 0-8-3.58-8-8v-56h-41.37L24.2 510.43c2.56.66 5.04 1.57 7.8 1.57h448c17.67 0 32-14.33 32-32v-96c0-17.67-14.33-32-32-32z" />
                      </svg>
                    </span>
                  </li>
                </ol>
              </div>

              <div className="gk-quote__card-wrap">
                <img
                  className="gk-cut gk-quote__cut"
                  src="/images/contact/clipboard-cutout.webp"
                  alt="Clipboard with a floor plan"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gk-quote__card">
                  <h3 className="gk-quote__card-title">Write to us</h3>
                  <div className="gk-quote__prog" aria-hidden="true">
                    <i style={{ width: `${progress}%` }} />
                  </div>

                  <div className="wpcf7" id="wpcf7-f12415-p6334-o1" lang="en-US" dir="ltr">
                    <form
                      className={`wpcf7-form ${status}`}
                      aria-label="Contact form"
                      noValidate
                      data-status={status}
                      onSubmit={handleSubmit}
                    >
                      <div className="rebarra-inquiry">
                        <p>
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
                          <label className="rebarra-inquiry__field rebarra-inquiry__field--third">
                            Phone{' '}
                            <span className="wpcf7-form-control-wrap" data-name="your-phone">
                              <input
                                size={40}
                                maxLength={400}
                                className="wpcf7-form-control wpcf7-tel wpcf7-text wpcf7-validates-as-tel"
                                autoComplete="tel"
                                aria-invalid="false"
                                placeholder="Optional"
                                type="tel"
                                name="your-phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                              />
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field rebarra-inquiry__field--third">
                            Project ZIP code{' '}
                            <span className="wpcf7-form-control-wrap" data-name="project-zip">
                              <input
                                size={40}
                                maxLength={400}
                                className="wpcf7-form-control wpcf7-text"
                                aria-invalid="false"
                                placeholder="e.g. 98101"
                                type="text"
                                name="project-zip"
                                value={projectZip}
                                onChange={(e) => setProjectZip(e.target.value)}
                              />
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field rebarra-inquiry__field--third">
                            Budget{' '}
                            <span className="wpcf7-form-control-wrap" data-name="budget">
                              <select
                                className="wpcf7-form-control wpcf7-select"
                                aria-invalid="false"
                                name="budget"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                              >
                                {BUDGET_OPTIONS.map((opt) => (
                                  <option key={opt.value || 'empty'} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field rebarra-inquiry__field--full">
                            What do you want to build?{' '}
                            <span className="wpcf7-form-control-wrap" data-name="your-topic">
                              <select
                                className="wpcf7-form-control wpcf7-select wpcf7-validates-as-required"
                                aria-required="true"
                                aria-invalid={status === 'invalid' && !topic}
                                name="your-topic"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                              >
                                {TOPIC_OPTIONS.map((opt) => (
                                  <option key={opt.value || 'empty'} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </span>
                          </label>
                          <br />
                          <label className="rebarra-inquiry__field rebarra-inquiry__field--full">
                            Your project{' '}
                            <span className="wpcf7-form-control-wrap" data-name="your-message">
                              <textarea
                                cols={40}
                                rows={10}
                                maxLength={2000}
                                className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required"
                                aria-required="true"
                                aria-invalid={status === 'invalid' && !message.trim()}
                                placeholder="Tell us about the property, what you want to change and when you would like to start."
                                name="your-message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                              />
                            </span>
                          </label>
                        </p>

                        <div className="rebarra-inquiry__foot">
                          <p className="rebarra-inquiry__note">
                            A project planner replies within one working day. For urgent repairs call (206) 555-0199.
                          </p>
                          <p>
                            <span className="gk-quote__send">
                              <input
                                className="wpcf7-form-control wpcf7-submit has-spinner"
                                type="submit"
                                value="Send enquiry"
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
