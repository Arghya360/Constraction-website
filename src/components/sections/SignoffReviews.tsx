'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const REVIEWS = [
  {
    id: 'gk-sign-51907f1-0',
    name: 'Benjamin Thompson',
    project: 'Queen Anne kitchen',
    role: 'Homeowner',
    thumb: '/images/reviews/client-benjamin-thompson-150x150.jpg',
    photo: '/images/reviews/client-benjamin-thompson.jpg',
    quote: 'Rebarra opened up our kitchen and dining room in seven weeks. The site was swept every evening and the final bill matched the quote to the dollar.',
    checks: ['Seven weeks, on time', 'Bill matched the quote', 'Swept every evening'],
  },
  {
    id: 'gk-sign-51907f1-1',
    name: 'Olivia Johnson',
    project: 'Marlow Market fit-out',
    role: 'Owner, Marlow Market',
    thumb: '/images/reviews/client-olivia-johnson-150x150.jpg',
    photo: '/images/reviews/client-olivia-johnson.jpg',
    quote: 'We had six weeks until opening day. Rebarra planned the fit-out around that date and we opened on time, with a café we are proud of.',
    checks: ['Opened on the day', 'Night shifts planned', 'Code sign-off'],
  },
  {
    id: 'gk-sign-51907f1-2',
    name: 'Daniel Harper',
    project: 'Ridgeline Developments',
    role: 'Director, Ridgeline Developments',
    thumb: '/images/reviews/client-daniel-harper-150x150.jpg',
    photo: '/images/reviews/client-daniel-harper.jpg',
    quote: 'Design, permit and build under one contract, and the extension was handed over a week early. We have already booked our next project.',
    checks: ['One week early', '$0 over budget', 'One contract'],
  },
  {
    id: 'gk-sign-51907f1-3',
    name: 'Emily White',
    project: 'Ashcombe & Rowe office',
    role: 'Partner, Ashcombe & Rowe Architects',
    thumb: '/images/reviews/client-emily-white-150x150.jpg',
    photo: '/images/reviews/client-emily-white.jpg',
    quote: 'As architects we are hard to please. Rebarra respected every detail of the historic building and finished our office floor by floor.',
    checks: ['Historic details kept', 'Floor by floor', 'On budget'],
  },
  {
    id: 'gk-sign-51907f1-4',
    name: 'Sophia Martinez',
    project: 'West Seattle bathroom',
    role: 'Homeowner',
    thumb: '/images/reviews/client-sophia-martinez-150x150.jpg',
    photo: '/images/reviews/client-sophia-martinez.jpg',
    quote: 'Clear quote, tidy crew and a new bathroom in three weeks. Amara kept us updated every step of the way.',
    checks: ['Three weeks', 'Clear quote', 'Tidy crew'],
  },
];

function StarRow() {
  return (
    <div className="gk-sign__stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.6 5.6 21.3 7.2 14.2 1.8 9.4 9 8.6z" />
        </svg>
      ))}
    </div>
  );
}

export function SignoffReviews() {
  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const barRefs = useRef<(HTMLElement | null)[]>([]);
  const whoRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const barTweenRef = useRef<gsap.core.Tween | null>(null);
  const slideTlRef = useRef<gsap.core.Timeline | null>(null);
  const seenRef = useRef(false);
  const visibleRef = useRef(false);
  const holdRef = useRef(false);
  const dragStartX = useRef<number | null>(null);

  const go = useCallback((nextIdx: number, dir?: number) => {
    const n = REVIEWS.length;
    const target = ((nextIdx % n) + n) % n;
    setCurrent((prev) => {
      if (prev === target) return prev;
      const moveDir = dir || (target > prev ? 1 : -1);
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const oldPage = pageRefs.current[prev];
      const newPage = pageRefs.current[target];

      const btn = whoRefs.current[target];
      const list = btn?.parentElement;
      if (btn && list && list.scrollWidth > list.clientWidth + 4) {
        list.scrollTo({ left: btn.offsetLeft - 24, behavior: calm ? 'auto' : 'smooth' });
      }

      if (slideTlRef.current) {
        slideTlRef.current.progress(1).kill();
        slideTlRef.current = null;
      }

      if (!calm && oldPage && newPage) {
        gsap.set(oldPage, { visibility: 'visible' });
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set([oldPage, newPage], { clearProps: 'transform,visibility' });
          },
        });
        tl.to(oldPage, { xPercent: -100 * moveDir, duration: 0.4, ease: 'power2.inOut' }, 0);
        tl.fromTo(newPage, { x: 0, xPercent: 100 * moveDir }, { x: 0, xPercent: 0, duration: 0.4, ease: 'power2.inOut' }, 0);
        slideTlRef.current = tl;
      }

      return target;
    });
  }, []);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (barTweenRef.current) {
      barTweenRef.current.kill();
      barTweenRef.current = null;
    }
    barRefs.current.forEach((b) => {
      if (b) gsap.set(b, { scaleX: 0 });
    });
    const activeBar = barRefs.current[current];
    if (calm || !activeBar || !seenRef.current) return;
    barTweenRef.current = gsap.fromTo(
      activeBar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 6,
        ease: 'none',
        onComplete: () => go(current + 1, 1),
      }
    );
    barTweenRef.current.paused(holdRef.current || !visibleRef.current);

    return () => {
      barTweenRef.current?.kill();
    };
  }, [current, go]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[entries.length - 1].isIntersecting;
        if (visibleRef.current && !seenRef.current) {
          seenRef.current = true;
          const activeBar = barRefs.current[current];
          const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (!calm && activeBar && !barTweenRef.current) {
            barTweenRef.current = gsap.fromTo(
              activeBar,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 6,
                ease: 'none',
                onComplete: () => go(current + 1, 1),
              }
            );
          }
        }
        barTweenRef.current?.paused(holdRef.current || !visibleRef.current);
      },
      { threshold: 0.35 }
    );
    io.observe(board);
    return () => io.disconnect();
  }, [current, go]);

  return (
    <div
      className="elementor-element elementor-element-6bebb27 e-con-full e-flex e-con e-parent"
      data-id="6bebb27"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-51907f1 elementor-widget elementor-widget-mtfe-rebarra-signoff-reviews"
        data-id="51907f1"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-signoff-reviews.default"
      >
        <div className="elementor-widget-container">
          <section
            className="gk gk--accent gk-sign gk-pad"
            data-seconds="6"
            onFocusCapture={(e) => {
              if (e.target.matches(':focus-visible')) {
                holdRef.current = true;
                barTweenRef.current?.paused(true);
              }
            }}
            onBlurCapture={() => {
              holdRef.current = false;
              barTweenRef.current?.paused(!visibleRef.current);
            }}
          >
            <div className="gk-wrap gk-sign__wrap">
              <div className="gk-sign__side">
                <div className="gk-head">
                  <div className="gk-head__main">
                    <span className="gk-chip gk-chip--ink">Client reviews</span>
                    <h2 className="gk-title">Signed off by the people who live in it.</h2>
                    <p className="gk-sign__intro">
                      Every job ends with a walk-through and a signature. Here are five of them.
                    </p>
                  </div>
                </div>
                <div className="gk-sign__list">
                  {REVIEWS.map((r, idx) => (
                    <button
                      key={r.id}
                      ref={(el) => {
                        whoRefs.current[idx] = el;
                      }}
                      type="button"
                      className={`gk-sign__who${idx === current ? ' is-on' : ''}`}
                      aria-pressed={idx === current}
                      aria-controls={r.id}
                      onClick={() => go(idx)}
                    >
                      <img decoding="async" src={r.thumb} alt="" loading="lazy" />
                      <span>
                        <strong>{r.name}</strong>
                        <em>{r.project}</em>
                      </span>
                      <i
                        ref={(el) => {
                          barRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div
                ref={boardRef}
                className="gk-sign__board"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') go(current - 1, -1);
                  if (e.key === 'ArrowRight') go(current + 1, 1);
                }}
              >
                <span className="gk-sign__sheet gk-sign__sheet--b" aria-hidden="true" />
                <span className="gk-sign__sheet gk-sign__sheet--a" aria-hidden="true" />
                <div
                  className={`gk-sign__pages${dragging ? ' is-drag' : ''}`}
                  onPointerDown={(e) => {
                    if (e.button === 0) {
                      dragStartX.current = e.clientX;
                      setDragging(true);
                    }
                  }}
                  onPointerUp={(e) => {
                    if (dragStartX.current === null) return;
                    const d = e.clientX - dragStartX.current;
                    dragStartX.current = null;
                    setDragging(false);
                    if (Math.abs(d) > 45) {
                      go(current + (d < 0 ? 1 : -1), d < 0 ? 1 : -1);
                    }
                  }}
                  onPointerCancel={() => {
                    dragStartX.current = null;
                    setDragging(false);
                  }}
                  onDragStart={(e) => e.preventDefault()}
                >
                  {REVIEWS.map((r, idx) => (
                    <article
                      key={r.id}
                      ref={(el) => {
                        pageRefs.current[idx] = el;
                      }}
                      className={`gk-sign__page${idx === current ? ' is-on' : ''}`}
                      id={r.id}
                    >
                      <header className="gk-sign__top">
                        <strong>Job sign-off</strong>
                        <span>{r.project}</span>
                      </header>
                      <figure className="gk-sign__photo">
                        <img src={r.photo} alt={`Portrait of ${r.name}`} loading="lazy" decoding="async" />
                      </figure>
                      <StarRow />
                      <blockquote className="gk-sign__quote">{r.quote}</blockquote>
                      <ul className="gk-sign__checks">
                        {r.checks.map((c) => (
                          <li key={c}>
                            <svg viewBox="0 0 28 28" aria-hidden="true">
                              <rect x="2" y="4" width="22" height="22" rx="2" />
                              <path pathLength={1} d="M7 15l5 5L25 4" />
                            </svg>
                            {c}
                          </li>
                        ))}
                      </ul>
                      <footer className="gk-sign__foot">
                        <div className="gk-sign__by">
                          <svg className="gk-sign__sig" viewBox="0 0 220 60" aria-hidden="true">
                            <path
                              pathLength={1}
                              d="M6 44C22 8 38 2 36 20S18 54 26 50 48 18 54 24s-10 24 0 22 14-20 20-18-8 20 2 18 12-18 20-16-6 18 4 16 10-30 18-36-6 34 4 36 14-16 24-14 4 14 14 12 24-16 46-22"
                            />
                          </svg>
                          <strong>{r.name}</strong>
                          <span>{r.role}</span>
                        </div>
                        <span className="gk-sign__stamp" aria-hidden="true">
                          <b>Handed over</b>
                        </span>
                      </footer>
                    </article>
                  ))}
                </div>
                <span className="gk-sign__clip" aria-hidden="true" />
                <div className="gk-sign__nav">
                  <button
                    type="button"
                    className="gk-sign__arrow gk-sign__arrow--prev"
                    aria-label="Previous review"
                    onClick={() => go(current - 1, -1)}
                  >
                    ←
                  </button>
                  <span className="gk-sign__count" aria-live="off">
                    <b>{current + 1}</b> / {REVIEWS.length}
                  </span>
                  <button
                    type="button"
                    className="gk-sign__arrow gk-sign__arrow--next"
                    aria-label="Next review"
                    onClick={() => go(current + 1, 1)}
                  >
                    →
                  </button>
                </div>
                <img
                  className="gk-cut gk-sign__cut"
                  src="/images/tools/brass-house-keys-cutout.webp"
                  alt="Brass house keys"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
