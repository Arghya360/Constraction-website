'use client';

import React, { useSyncExternalStore } from 'react';
import { COMPANY } from '@/data/company';
import { ClockIcon, EnvelopeIcon, MapMarkerIcon, PhoneIcon } from '@/components/ui/Icons';

function mins(t: string) {
  const [h, m] = t.split(':');
  return Number(h) * 60 + (Number(m) || 0);
}

const HOURS_SPEC = '1-5|07:30|17:30;6|09:00|13:00';

function checkOfficeOpen(): boolean | null {
  try {
    const parts: Record<string, string> = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .forEach((p) => {
        parts[p.type] = p.value;
      });
    const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(parts.weekday) + 1;
    const now = Number(parts.hour) * 60 + Number(parts.minute);
    return HOURS_SPEC.split(';').some((line) => {
      const f = line.split('|').map((x) => x.trim());
      const d = f[0].split('-');
      return day >= Number(d[0]) && day <= Number(d[1] || d[0]) && now >= mins(f[1]) && now < mins(f[2]);
    });
  } catch {
    return null;
  }
}

const subscribeNoop = () => () => {};

export function ContactBoard() {
  const isOpen = useSyncExternalStore(
    subscribeNoop,
    () => checkOfficeOpen(),
    () => null
  );

  return (
    <div
      className="elementor-element elementor-element-c0a7000 e-con-full e-flex e-con e-parent"
      data-id="c0a7000"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-c0a7001 elementor-widget elementor-widget-mtfe-rebarra-contact-board"
        data-id="c0a7001"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-contact-board.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--light gk-cboard gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">Get in touch</span>
                  <h2 className="gk-title">A person picks up, every time.</h2>
                </div>
                <div className="gk-head__side">
                  <p className="gk-intro">
                    No phone menus and no call center. Amara or someone at the next desk answers, and knows who is on your street this week.
                  </p>
                </div>
              </div>

              <div className="gk-cboard__grid">
                <div className="gk-cboard__media">
                  <img
                    className="gk-cboard__photo"
                    src="/images/contact/contact-handshake-1024x768.jpg"
                    alt="Site manager shaking hands with a client in the lobby"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="gk-cboard__tag">
                    <strong>Drop by the office.</strong>
                    <span>Bring photos or drawings. There is always a planner on the ground floor.</span>
                  </div>
                  <span
                    className={`gk-cboard__open${isOpen ? ' is-open' : ''}`}
                    hidden={isOpen === null}
                  >
                    {isOpen ? 'Open now' : 'Closed, leave a message'}
                  </span>
                </div>

                <div className="gk-cboard__cards">
                  <a className="gk-cboard__card" href={COMPANY.phoneHref}>
                    <span className="gk-cboard__ico" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span className="gk-cboard__txt">
                      <em>Call us</em>
                      <strong>{COMPANY.phoneDisplay}</strong>
                      <span>Urgent leak or damage? Press nothing, just talk.</span>
                    </span>
                    <i className="gk-cboard__go" aria-hidden="true">→</i>
                  </a>

                  <a className="gk-cboard__card" href={COMPANY.emailHref}>
                    <span className="gk-cboard__ico" aria-hidden="true">
                      <EnvelopeIcon />
                    </span>
                    <span className="gk-cboard__txt">
                      <em>Write to us</em>
                      <strong>{COMPANY.email}</strong>
                      <span>Photos and drawings are welcome.</span>
                    </span>
                    <i className="gk-cboard__go" aria-hidden="true">→</i>
                  </a>

                  <div className="gk-cboard__card">
                    <span className="gk-cboard__ico" aria-hidden="true">
                      <MapMarkerIcon />
                    </span>
                    <span className="gk-cboard__txt">
                      <em>Come in</em>
                      <strong>1180 Western Avenue</strong>
                      <span>Seattle, WA 98101. Samples on the ground floor.</span>
                    </span>
                  </div>

                  <div className="gk-cboard__card">
                    <span className="gk-cboard__ico" aria-hidden="true">
                      <ClockIcon className="e-font-icon-svg e-fas-clock" />
                    </span>
                    <span className="gk-cboard__txt">
                      <em>Hours</em>
                      <strong>Mon–Fri 7:30–17:30</strong>
                      <span>Saturday 9:00–13:00, coffee included.</span>
                    </span>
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
