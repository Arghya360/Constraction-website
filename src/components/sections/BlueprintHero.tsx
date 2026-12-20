'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface HeroSlideData {
  id: string;
  focus: string;
  photo: string;
  blueprint: string;
  alt: string;
  chip: string;
  title: string;
  isPrimaryHeading?: boolean;
  lead: string;
  buttons: { label: string; href: string; variant: 'accent' | 'outline' }[];
  tabTitle: string;
  tabSubtitle: string;
  facts: { icon: 'calendar' | 'hardhat' | 'signature' | 'building' | 'users' | 'home' | 'usertie' | 'layers' | 'leaf'; strong: string; span: string }[];
}

const SLIDES: HeroSlideData[] = [
  {
    id: 'pebble-lane',
    focus: '66%',
    photo: '/images/hero/pebble-lane-house-framing.jpg',
    blueprint: '/images/hero/pebble-lane-house-framing-blueprint.jpg',
    alt: 'Pebble lane house framing',
    chip: 'General contractor · Seattle & King County',
    title: 'From groundwork to handover, built right.',
    isPrimaryHeading: true,
    lead: 'New builds, renovations and commercial projects run by one licensed team. One site manager, one schedule and one fixed price agreed before we break ground.',
    buttons: [
      { label: 'Get a free quote', href: '#quote', variant: 'accent' },
      { label: 'View our projects', href: 'https://demo.modeltheme.com/rebarra/portfolio/', variant: 'outline' },
    ],
    tabTitle: 'Pebble Lane House',
    tabSubtitle: 'In progress',
    facts: [
      { icon: 'calendar', strong: 'Wk 14', span: 'of 22' },
      { icon: 'hardhat', strong: '64%', span: 'complete' },
      { icon: 'signature', strong: 'Fixed', span: 'price' },
    ],
  },
  {
    id: 'pier-9',
    focus: '72%',
    photo: '/images/hero/pier-9-lofts-blue-hour.jpg',
    blueprint: '/images/hero/pier-9-lofts-blue-hour-blueprint.jpg',
    alt: 'Pier 9 lofts blue hour',
    chip: 'Pier 9 Lofts · Ballard',
    title: 'Old walls, new heights, one builder.',
    lead: 'A brick warehouse turned into waterfront lofts, with a glass storey added on top.',
    buttons: [
      { label: 'View this project', href: 'https://demo.modeltheme.com/rebarra/portfolio/pier-9-lofts-conversion/', variant: 'accent' },
      { label: 'Get a free quote', href: '#quote', variant: 'outline' },
    ],
    tabTitle: 'Pier 9 Lofts',
    tabSubtitle: 'Ballard',
    facts: [
      { icon: 'calendar', strong: '14 mo', span: 'on site' },
      { icon: 'building', strong: '18', span: 'homes' },
      { icon: 'users', strong: '1', span: 'team' },
    ],
  },
  {
    id: 'marlowe-house',
    focus: '72%',
    photo: '/images/hero/marlowe-house-street-corner.jpg',
    blueprint: '/images/hero/marlowe-house-street-corner-blueprint.jpg',
    alt: 'Marlowe house street corner',
    chip: 'Marlowe House · Queen Anne',
    title: 'Four homes, one street. Zero surprises.',
    lead: 'New townhomes with timber fins, tall windows and one fixed price from day one.',
    buttons: [
      { label: 'View this project', href: 'https://demo.modeltheme.com/rebarra/portfolio/marlowe-house-townhomes/', variant: 'accent' },
      { label: 'Get a free quote', href: '#quote', variant: 'outline' },
    ],
    tabTitle: 'Marlowe House',
    tabSubtitle: 'Queen Anne',
    facts: [
      { icon: 'home', strong: '4', span: 'homes' },
      { icon: 'signature', strong: 'Fixed', span: 'price' },
      { icon: 'usertie', strong: '1', span: 'site manager' },
    ],
  },
  {
    id: 'cedar-row',
    focus: '74%',
    photo: '/images/hero/cedar-row-green-roof.jpg',
    blueprint: '/images/hero/cedar-row-green-roof-blueprint.jpg',
    alt: 'Cedar row green roof',
    chip: 'Cedar Row · Fremont',
    title: 'Cedar, stone and a roof that grows.',
    lead: 'Three-storey townhouses wrapped in cedar, with a planted roof and a stone base.',
    buttons: [
      { label: 'View this project', href: 'https://demo.modeltheme.com/rebarra/portfolio/cedar-row-townhouses/', variant: 'accent' },
      { label: 'Get a free quote', href: '#quote', variant: 'outline' },
    ],
    tabTitle: 'Cedar Row',
    tabSubtitle: 'Fremont',
    facts: [
      { icon: 'calendar', strong: '11 mo', span: 'on site' },
      { icon: 'layers', strong: '3', span: 'storeys' },
      { icon: 'leaf', strong: 'Green', span: 'roof' },
    ],
  },
];

function FactIcon({ type }: { type: HeroSlideData['facts'][number]['icon'] }) {
  switch (type) {
    case 'calendar':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-calendar-alt" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z" /></svg>;
    case 'hardhat':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-hard-hat" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M480 288c0-80.25-49.28-148.92-119.19-177.62L320 192V80a16 16 0 0 0-16-16h-96a16 16 0 0 0-16 16v112l-40.81-81.62C81.28 139.08 32 207.75 32 288v64h448zm16 96H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h480a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z" /></svg>;
    case 'signature':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-file-signature" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg"><path d="M218.17 424.14c-2.95-5.92-8.09-6.52-10.17-6.52s-7.22.59-10.02 6.19l-7.67 15.34c-6.37 12.78-25.03 11.37-29.48-2.09L144 386.59l-10.61 31.88c-5.89 17.66-22.38 29.53-41 29.53H80c-8.84 0-16-7.16-16-16s7.16-16 16-16h12.39c4.83 0 9.11-3.08 10.64-7.66l18.19-54.64c3.3-9.81 12.44-16.41 22.78-16.41s19.48 6.59 22.77 16.41l13.88 41.64c19.75-16.19 54.06-9.7 66 14.16 1.89 3.78 5.49 5.95 9.36 6.26v-82.12l128-127.09V160H248c-13.2 0-24-10.8-24-24V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24v-40l-128-.11c-16.12-.31-30.58-9.28-37.83-23.75zM384 121.9c0-6.3-2.5-12.4-7-16.9L279.1 7c-4.5-4.5-10.6-7-17-7H256v128h128v-6.1zm-96 225.06V416h68.99l161.68-162.78-67.88-67.88L288 346.96zm280.54-179.63l-31.87-31.87c-9.94-9.94-26.07-9.94-36.01 0l-27.25 27.25 67.88 67.88 27.25-27.25c9.95-9.94 9.95-26.07 0-36.01z" /></svg>;
    case 'building':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-building" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M436 480h-20V24c0-13.255-10.745-24-24-24H56C42.745 0 32 10.745 32 24v456H12c-6.627 0-12 5.373-12 12v20h448v-20c0-6.627-5.373-12-12-12zM128 76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76zm0 96c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40zm52 148h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40c0 6.627-5.373 12-12 12zm76 160h-64v-84c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v84zm64-172c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12v-40c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40zm0-96c0 6.627-5.373 12-12 12h-40c-6.627 0-12-5.373-12-12V76c0-6.627 5.373-12 12-12h40c6.627 0 12 5.373 12 12v40z" /></svg>;
    case 'users':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-users" viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg"><path d="M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z" /></svg>;
    case 'home':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-home" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg"><path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" /></svg>;
    case 'usertie':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-user-tie" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm95.8 32.6L272 480l-32-136 32-56h-96l32 56-32 136-47.8-191.4C56.9 292 0 350.3 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-72.1-56.9-130.4-128.2-133.8z" /></svg>;
    case 'layers':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-layer-group" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z" /></svg>;
    case 'leaf':
      return <svg aria-hidden="true" className="e-font-icon-svg e-fas-leaf" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg"><path d="M546.2 9.7c-5.6-12.5-21.6-13-28.3-1.2C486.9 62.4 431.4 96 368 96h-80C182 96 96 182 96 288c0 7 .8 13.7 1.5 20.5C161.3 262.8 253.4 224 384 224c8.8 0 16 7.2 16 16s-7.2 16-16 16C132.6 256 26 410.1 2.4 468c-6.6 16.3 1.2 34.9 17.5 41.6 16.4 6.8 35-1.1 41.8-17.3 1.5-3.6 20.9-47.9 71.9-90.6 32.4 43.9 94 85.8 174.9 77.2C465.5 467.5 576 326.7 576 154.3c0-50.2-10.8-102.2-29.8-144.6z" /></svg>;
  }
}

export function BlueprintHero() {
  const [current, setCurrent] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const tabLineRefs = useRef<(HTMLElement | null)[]>([]);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const posRef = useRef({ x: -200 });
  const touchStartX = useRef<number | null>(null);
  const focusInRef = useRef(false);
  const visibleRef = useRef(true);

  const go = useCallback((nextIndex: number) => {
    const n = SLIDES.length;
    const target = ((nextIndex % n) + n) % n;
    setCurrent((prev) => {
      if (prev === target) return prev;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!calm && slideRefs.current[target] && textRefs.current[target]) {
        const mediaEls = slideRefs.current[target]!.querySelectorAll('.gk-bhero__photo, .gk-bhero__plan');
        gsap.fromTo(mediaEls, { scale: 1.06 }, { scale: 1, duration: 1.8, ease: 'power3.out', clearProps: 'transform' });
        const children = textRefs.current[target]!.children;
        gsap.killTweensOf(children);
        gsap.fromTo(
          children,
          { y: 34, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.09, delay: 0.25, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
        );
      }
      return target;
    });
  }, []);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }
    tabLineRefs.current.forEach((line, i) => {
      if (line) {
        gsap.set(line, { scaleX: i < current ? 1 : 0 });
      }
    });
    const activeLine = tabLineRefs.current[current];
    if (!activeLine) return;
    if (calm) {
      gsap.set(activeLine, { scaleX: 1 });
      return;
    }
    tweenRef.current = gsap.fromTo(
      activeLine,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 7,
        ease: 'none',
        onComplete: () => go(current + 1),
      }
    );
    tweenRef.current.paused(focusInRef.current || !visibleRef.current);

    return () => {
      tweenRef.current?.kill();
    };
  }, [current, go]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      visibleRef.current = entries[entries.length - 1].isIntersecting;
      if (tweenRef.current) {
        tweenRef.current.paused(focusInRef.current || !visibleRef.current);
      }
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const slideBlueprintX = (x: number, time: number) => {
    const root = rootRef.current;
    if (!root) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) {
      posRef.current.x = x;
      root.style.setProperty('--gk-x', `${x}px`);
      return;
    }
    gsap.to(posRef.current, {
      x,
      duration: time,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: () => {
        root.style.setProperty('--gk-x', `${posRef.current.x}px`);
      },
    });
  };

  return (
    <div
      className="elementor-element elementor-element-b1e9a07 elementor-widget elementor-widget-mtfe-rebarra-blueprint-hero"
      data-id="b1e9a07"
      data-element_type="widget"
      data-e-type="widget"
      data-widget_type="mtfe-rebarra-blueprint-hero.default"
    >
      <div className="elementor-widget-container">
        <section
          ref={rootRef}
          className="gk gk--dark gk-hero gk-bhero"
          data-seconds="7"
          data-effect="1"
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse' || !rootRef.current) return;
            slideBlueprintX(e.clientX - rootRef.current.getBoundingClientRect().left, 0.9);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'mouse') return;
            slideBlueprintX(-200, 1.2);
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const d = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(d) > 50) {
              go(current + (d < 0 ? 1 : -1));
            }
            touchStartX.current = null;
          }}
          onFocusCapture={(e) => {
            focusInRef.current = e.target.matches(':focus-visible');
            if (tweenRef.current) tweenRef.current.paused(focusInRef.current || !visibleRef.current);
          }}
          onBlurCapture={() => {
            focusInRef.current = false;
            if (tweenRef.current) tweenRef.current.paused(!visibleRef.current);
          }}
        >
          <div className="gk-bhero__media">
            {SLIDES.map((s, idx) => (
              <div
                key={s.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className={`gk-bhero__slide${idx === current ? ' is-on' : ''}`}
                style={{ '--gk-focus': s.focus } as React.CSSProperties}
              >
                <img
                  className="gk-bhero__photo"
                  src={s.photo}
                  alt={s.alt}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  loading={idx === 0 ? undefined : 'lazy'}
                />
                <div className="gk-bhero__plan" data-plan={s.blueprint} aria-hidden="true">
                  <img src={s.blueprint} alt="" />
                </div>
              </div>
            ))}
          </div>

          <div className="gk-bhero__shade" aria-hidden="true" />

          <div className="gk-bhero__texts">
            {SLIDES.map((s, idx) => (
              <div
                key={s.id}
                ref={(el) => {
                  textRefs.current[idx] = el;
                }}
                className={`gk-bhero__text${idx === current ? ' is-on' : ''}`}
              >
                <span className="gk-chip gk-chip--accent">{s.chip}</span>
                {s.isPrimaryHeading ? (
                  <h1 className="gk-title gk-bhero__title">{s.title}</h1>
                ) : (
                  <h2 className="gk-title gk-bhero__title">{s.title}</h2>
                )}
                <p className="gk-bhero__lead">{s.lead}</p>
                <div className="gk-bhero__buttons">
                  {s.buttons.map((b) => (
                    <a key={b.label} className={`gk-btn gk-btn--${b.variant}`} href={b.href}>
                      {b.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="gk-bhero__facts">
            {SLIDES.map((s, idx) => (
              <div key={s.id} className={`gk-bhero__factset${idx === current ? ' is-on' : ''}`}>
                {s.facts.map((f) => (
                  <div key={`${s.id}-${f.strong}`} className="gk-bhero__fact">
                    <span className="gk-bhero__ico" aria-hidden="true">
                      <FactIcon type={f.icon} />
                    </span>
                    <span className="gk-bhero__val">
                      <strong>{f.strong}</strong>
                      <span>{f.span}</span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="gk-bhero__bar">
            <div className="gk-bhero__tabs">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`gk-bhero__tab${idx === current ? ' is-on' : ''}`}
                  aria-label={s.tabTitle}
                  aria-current={idx === current ? 'true' : undefined}
                  onClick={() => go(idx)}
                >
                  <i
                    ref={(el) => {
                      tabLineRefs.current[idx] = el;
                    }}
                  />
                  <strong>{s.tabTitle}</strong>
                  <span>{s.tabSubtitle}</span>
                </button>
              ))}
            </div>
            <div className="gk-bhero__arrows">
              <button type="button" aria-label="Previous slide" onClick={() => go(current - 1)}>
                ←
              </button>
              <button type="button" aria-label="Next slide" onClick={() => go(current + 1)}>
                →
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
