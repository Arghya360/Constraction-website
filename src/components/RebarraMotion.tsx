'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CARD_SELECTOR = [
  '.gk-stats__card',
  '.gk-svc__card',
  '.gk-steps__card',
  '.gk-about__value',
  '.gk-proj__card',
  '.gk-proj__cta',
  '.gk-news__feature',
  '.gk-news__row',
  '.gk-news__strip',
  '.gk-story__result',
  '.gk-vband__fact',
].join(',');

const COUNT_SELECTOR = [
  '.gk-stats__value',
  '.gk-about__badge strong',
  '.gk-story__result strong',
  '.gk-proj__cta-value',
  '.gk-vband__fact strong',
].join(',');

const NUM_RE = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/;

function animateCount(el: HTMLElement) {
  if (el.dataset.gkCounted) return;
  el.dataset.gkCounted = '1';
  const m = (el.textContent || '').trim().match(NUM_RE);
  if (!m) return;
  const [, prefix, raw, suffix] = m;
  const target = parseFloat(raw.replace(/,/g, ''));
  if (!Number.isFinite(target) || target === 0) return;

  const decimals = (raw.split('.')[1] || '').length;
  const useComma = raw.indexOf(',') > -1;
  const dur = Math.min(2200, 900 + target * 2);
  let start: number | null = null;

  const fmt = (v: number) => {
    const s = v.toFixed(decimals);
    return useComma ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : s;
  };

  const step = (t: number) => {
    if (start === null) start = t;
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + fmt(target * eased) + suffix;
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = prefix + raw + suffix;
    }
  };

  el.textContent = prefix + fmt(0) + suffix;
  requestAnimationFrame(step);
}

export function RebarraMotion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: (() => void)[] = [];

    // 1. Card pointer tilt + parallax
    if (finePointer && !reduce) {
      document.querySelectorAll<HTMLElement>(CARD_SELECTOR).forEach((card) => {
        if (card.dataset.gkFx) return;
        card.dataset.gkFx = '1';
        card.classList.add('gk-fx');
        if (getComputedStyle(card).position === 'static') {
          card.style.position = 'relative';
        }
        let raf = 0;
        const onEnter = () => card.classList.add('is-hover');
        const onMove = (e: PointerEvent) => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = 0;
            const r = card.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width) * 2 - 1;
            const y = ((e.clientY - r.top) / r.height) * 2 - 1;
            card.style.setProperty('--gk-tx', Math.max(-1, Math.min(1, x)).toFixed(3));
            card.style.setProperty('--gk-ty', Math.max(-1, Math.min(1, y)).toFixed(3));
          });
        };
        const onLeave = () => {
          card.classList.remove('is-hover');
          card.style.setProperty('--gk-tx', '0');
          card.style.setProperty('--gk-ty', '0');
        };
        card.addEventListener('pointerenter', onEnter);
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointerenter', onEnter);
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    // 2. Count-up numbers
    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              animateCount(en.target as HTMLElement);
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      document.querySelectorAll<HTMLElement>(COUNT_SELECTOR).forEach((el) => {
        if (!el.dataset.gkCounted) io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    // 3. GSAP ScrollTrigger reveals
    if (!reduce) {
      gsap.registerPlugin(ScrollTrigger);
      const EASE = 'power3.out';
      const CLEAR = 'transform,opacity,visibility,clipPath';

      const ctx = gsap.context(() => {
        const sections = document.querySelectorAll('.gk:not(.gk-hero):not(.gk-top):not(.gk-brand):not(.gk-hact):not(.gk-foot)');
        sections.forEach((sec) => {
          const head = sec.querySelectorAll('.gk-head__main, .gk-head__side, .gk-about__body > *, .gk-quote__info > *, .gk-vband__text > *');
          if (head.length) {
            gsap.from(head, {
              y: 40,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: EASE,
              clearProps: CLEAR,
              scrollTrigger: { trigger: sec, start: 'top 80%', once: true },
            });
          }

          const cards = sec.querySelectorAll(
            '.gk-team__card, .gk-jobs__job, .gk-stats__card, .gk-svc__card, .gk-steps__card, .gk-proj__card, .gk-proj__cta, .gk-vband__fact, .gk-quote__steps li, .gk-blog__card, .gk-igrid__item, .gk-sx__item'
          );
          if (cards.length) {
            gsap.from(cards, {
              y: 60,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: EASE,
              clearProps: CLEAR,
              scrollTrigger: { trigger: cards[0], start: 'top 88%', once: true },
            });
          }

          const media = sec.querySelectorAll('.gk-proj__feature, .gk-about__photo, .gk-quote__card');
          media.forEach((m) => {
            gsap.from(m, {
              clipPath: 'inset(12% 12% 12% 12% round 6px)',
              autoAlpha: 0,
              duration: 1.1,
              ease: 'power3.inOut',
              clearProps: CLEAR,
              scrollTrigger: { trigger: m, start: 'top 85%', once: true },
            });
          });

          const pops = sec.querySelectorAll('.gk-about__person, .gk-about__badge, .gk-about__stamp, .gk-about__tag, .gk-quote__cut');
          if (pops.length) {
            gsap.from(pops, {
              y: 50,
              scale: 0.92,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: 'back.out(1.6)',
              clearProps: CLEAR,
              scrollTrigger: { trigger: pops[0], start: 'top 85%', once: true },
            });
          }
        });
      });
      cleanups.push(() => ctx.revert());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
