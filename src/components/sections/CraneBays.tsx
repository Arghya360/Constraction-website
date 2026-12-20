'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const BAYS = [
  {
    id: 'gk-bays-c7a9e51-0',
    label: 'Framing',
    photo: '/images/about/house-under-construction-timber-frame-1536x864.jpg',
    alt: 'Timber-frame house under construction on a wooded waterfront plot, with a crane behind',
    objectPosition: '75% 50%',
    tool: '/images/tools/steel-beam-cutout.webp',
    toolAlt: 'Steel I-beam section',
    title: 'Frames that stand true.',
    text: 'Timber and steel cut off site, craned in and braced before the weather turns.',
    checks: ['Laser-checked', 'Engineer signed', 'Weekly photo log'],
    href: 'https://demo.modeltheme.com/rebarra/service/new-builds/',
  },
  {
    id: 'gk-bays-c7a9e51-1',
    label: 'Interiors',
    photo: '/images/projects/stone-kitchen-and-scullery-1536x1152.jpg',
    alt: 'Renovated kitchen with a stone island, oak cabinets and tall windows',
    objectPosition: '50% 50%',
    tool: '/images/tools/paint-roller-cutout.webp',
    toolAlt: 'Paint roller and tray',
    title: 'Finished by hand.',
    text: 'Kitchens, bathrooms and whole floors, painted and fitted while you stay in.',
    checks: ['Dust control', 'Clean daily', 'Dated plan'],
    href: 'https://demo.modeltheme.com/rebarra/service/renovations/',
  },
  {
    id: 'gk-bays-c7a9e51-2',
    label: 'Masonry',
    photo: '/images/projects/pier-9-lofts-ballard-1536x864.jpg',
    alt: 'Brick warehouse converted into lofts, with a new glass rooftop level',
    objectPosition: '50% 50%',
    tool: '/images/tools/bricks-cutout.webp',
    toolAlt: 'Stack of red bricks',
    title: 'Old brick, new life.',
    text: 'Facades cleaned, repointed and opened up for glass, one course at a time.',
    checks: ['Matched mortar', 'Hand repointing', 'Code sign-off'],
    href: 'https://demo.modeltheme.com/rebarra/service/commercial-fit-out/',
  },
  {
    id: 'gk-bays-c7a9e51-3',
    label: 'Carpentry',
    photo: '/images/projects/cantilevered-cedar-roof-dusk-1536x1536.jpg',
    alt: 'Glazed extension under a cantilevered cedar roof at dusk',
    objectPosition: '50% 50%',
    tool: '/images/tools/spirit-level-cutout.webp',
    toolAlt: 'Spirit level',
    title: 'Dead level, every time.',
    text: 'Roofs, decks and extensions that line up with the house you already have.',
    checks: ['Survey first', '3D preview', 'Clear-grade cedar'],
    href: 'https://demo.modeltheme.com/rebarra/service/home-extensions/',
  },
  {
    id: 'gk-bays-c7a9e51-4',
    label: 'Plans & permits',
    photo: '/images/about/architect-sketching-house-elevation-1536x1024.jpg',
    alt: 'Architect sketching a house elevation next to a white study model',
    objectPosition: '30% 50%',
    tool: '/images/tools/blueprint-roll-cutout.webp',
    toolAlt: 'Rolled blueprint and pencil',
    title: 'Approved before we dig.',
    text: 'Drawings, permits and inspections handled by one manager, with one clear update a week.',
    checks: ['Permits handled', 'Live schedule', 'Single contact'],
    href: 'https://demo.modeltheme.com/rebarra/service/project-management/',
  },
];

export function CraneBays() {
  const [current, setCurrent] = useState(0);
  const [seconds, setSeconds] = useState(6);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const bayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const seenRef = useRef(false);
  const holdRef = useRef(false);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animateBay = useCallback((idx: number) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bay = bayRefs.current[idx];
    if (calm || !bay) return;
    const items = bay.querySelector('.gk-bay__in')?.children;
    const tool = bay.querySelector('.gk-bay__tool');
    const hung = bay.querySelectorAll('.gk-bay__tool, .gk-bay__rope');
    if (items) {
      gsap.killTweensOf(items);
      gsap.fromTo(
        items,
        { y: 34, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, delay: 0.45, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
      );
    }
    if (hung.length) {
      gsap.killTweensOf(hung);
      gsap.fromTo(hung, { y: -560 }, { y: 0, duration: 1.1, delay: 0.35, ease: 'back.out(1.1)' });
    }
    if (tool) {
      gsap.fromTo(tool, { rotation: 9 }, { rotation: 0, transformOrigin: '50% 0%', duration: 2.4, delay: 0.6, ease: 'elastic.out(1,.35)' });
    }
  }, []);

  const openBay = useCallback(
    (idx: number) => {
      const target = ((idx % BAYS.length) + BAYS.length) % BAYS.length;
      setCurrent((prev) => {
        if (prev === target) return prev;
        animateBay(target);
        return target;
      });
    },
    [animateBay]
  );

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }
    if (calm || !barRef.current || !seconds || !seenRef.current) return;
    tweenRef.current = gsap.fromTo(
      barRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: seconds,
        ease: 'none',
        onComplete: () => openBay(current + 1),
      }
    );
    tweenRef.current.paused(holdRef.current);
    return () => {
      tweenRef.current?.kill();
    };
  }, [current, seconds, openBay]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const on = entries[entries.length - 1].isIntersecting;
        if (on && !seenRef.current) {
          seenRef.current = true;
          animateBay(current);
        }
        if (on && tweenRef.current) {
          tweenRef.current.paused(holdRef.current);
        } else if (!on && tweenRef.current) {
          tweenRef.current.pause();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, [animateBay, current]);

  return (
    <div
      className="elementor-element elementor-element-c7a9e50 e-con-full e-flex e-con e-parent"
      data-id="c7a9e50"
      data-element_type="container"
      data-e-type="container"
      id="trades"
    >
      <div
        className="elementor-element elementor-element-c7a9e51 elementor-widget elementor-widget-mtfe-rebarra-crane-bays"
        data-id="c7a9e51"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-crane-bays.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--dark gk-baysec">
            <div
              ref={rootRef}
              className="gk-bays"
              data-gk-bays="6"
              onPointerOver={(e) => {
                if (e.pointerType === 'mouse') {
                  holdRef.current = Boolean((e.target as HTMLElement).closest('.gk-bay__in'));
                  tweenRef.current?.paused(holdRef.current);
                }
              }}
              onPointerLeave={() => {
                if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
                holdRef.current = false;
                tweenRef.current?.paused(false);
              }}
            >
              {BAYS.map((bay, idx) => {
                const isOn = idx === current;
                return (
                  <div
                    key={bay.id}
                    ref={(el) => {
                      bayRefs.current[idx] = el;
                    }}
                    className={`gk-bay${isOn ? ' is-on' : ''}`}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'mouse') return;
                      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
                      hoverTimerRef.current = setTimeout(() => openBay(idx), 140);
                    }}
                  >
                    <img
                      className="gk-bay__photo"
                      src={bay.photo}
                      alt={bay.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: bay.objectPosition }}
                    />
                    <span className="gk-bay__rope" aria-hidden="true" />
                    <img className="gk-cut gk-bay__tool" src={bay.tool} alt={bay.toolAlt} loading="lazy" decoding="async" />
                    <button
                      type="button"
                      className="gk-bay__open"
                      aria-expanded={isOn}
                      aria-controls={bay.id}
                      onClick={() => {
                        setSeconds(0);
                        if (tweenRef.current) {
                          tweenRef.current.kill();
                          tweenRef.current = null;
                        }
                        if (barRef.current) gsap.set(barRef.current, { scaleX: 0 });
                        openBay(idx);
                      }}
                    >
                      <span className="gk-bay__plus" aria-hidden="true">+</span>
                      <span className="gk-bay__label">{bay.label}</span>
                    </button>
                    <div className="gk-bay__in" id={bay.id}>
                      <span className="gk-chip gk-chip--accent">{bay.label}</span>
                      <h3 className="gk-title gk-bay__title">{bay.title}</h3>
                      <p className="gk-bay__text">{bay.text}</p>
                      <ul className="gk-bay__checks">
                        {bay.checks.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <a className="gk-btn gk-btn--accent" href={bay.href}>
                        Explore →
                      </a>
                    </div>
                  </div>
                );
              })}
              <span ref={barRef} className="gk-bays__timer" aria-hidden="true" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
