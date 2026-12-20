'use client';

import React, { useEffect, useRef, useState } from 'react';

export function VideoBand() {
  const [modalOpen, setModalOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
      return;
    }
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
      }
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        openerRef.current?.focus({ preventScroll: true });
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const closeModal = () => {
    setModalOpen(false);
    openerRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      className="elementor-element elementor-element-6e35097 e-con-full e-flex e-con e-parent"
      data-id="6e35097"
      data-element_type="container"
      data-e-type="container"
      id="film"
    >
      <div
        className="elementor-element elementor-element-c6ce154 elementor-widget elementor-widget-mtfe-rebarra-video-band"
        data-id="c6ce154"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-video-band.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--dark rebarra-pat-blueprint gk-vband">
            <div className="gk-vband__media" aria-hidden="true">
              <video
                ref={videoRef}
                className="gk-vband__video"
                src="/video/plan-to-build-film.mp4"
                autoPlay
                muted
                loop
                playsInline
                poster="/video/plan-to-build-poster.jpg"
              />
              <span className="gk-vband__shade" />
              <span className="gk-vband__grid rebarra-pat-blueprint" />
            </div>

            <div className="gk-wrap gk-vband__inner">
              <div className="gk-vband__text">
                <span className="gk-chip gk-chip--kicker">On site with us</span>
                <h2 className="gk-title gk-vband__title">See how a build runs, from first dig to handover.</h2>
                <p className="gk-vband__lead">
                  One site manager, a clean and safe site, and a photo report every Friday. This is what working with Rebarra looks like from the inside.
                </p>
              </div>

              <button
                ref={openerRef}
                type="button"
                className="gk-vband__play"
                aria-haspopup="dialog"
                onClick={() => setModalOpen(true)}
              >
                <span className="gk-vband__btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="gk-vband__play-txt">
                  <strong>Watch the film</strong>
                  <span>20 sec · From plan to build</span>
                </span>
              </button>

              <div className="gk-vband__facts">
                <div className="gk-vband__fact">
                  <i className="gk-vband__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-user-tie" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm95.8 32.6L272 480l-32-136 32-56h-96l32 56-32 136-47.8-191.4C56.9 292 0 350.3 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-72.1-56.9-130.4-128.2-133.8z" />
                    </svg>
                  </i>
                  <strong>1</strong>
                  <span>Site manager on every project</span>
                </div>

                <div className="gk-vband__fact">
                  <i className="gk-vband__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-comments" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M416 192c0-88.4-93.1-160-208-160S0 103.6 0 192c0 34.3 14.1 65.9 38 92-13.4 30.2-35.5 54.2-35.8 54.5-2.2 2.3-2.8 5.7-1.5 8.7S4.8 352 8 352c36.6 0 66.9-12.3 88.7-25 32.2 15.7 70.3 25 111.3 25 114.9 0 208-71.6 208-160zm122 220c23.9-26 38-57.7 38-92 0-66.9-53.5-124.2-129.3-148.1.9 6.6 1.3 13.3 1.3 20.1 0 105.9-107.7 192-240 192-10.8 0-21.3-.8-31.7-1.9C207.8 439.6 281.8 480 368 480c41 0 79.1-9.2 111.3-25 21.8 12.7 52.1 25 88.7 25 3.2 0 6.1-1.9 7.3-4.8 1.3-2.9.7-6.3-1.5-8.7-.3-.3-22.4-24.2-35.8-54.5z" />
                    </svg>
                  </i>
                  <strong>7am</strong>
                  <span>Daily toolbox talk with every trade</span>
                </div>

                <div className="gk-vband__fact">
                  <i className="gk-vband__ico" aria-hidden="true">
                    <svg aria-hidden="true" className="e-font-icon-svg e-fas-camera" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                      <path d="M512 144v288c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V144c0-26.5 21.5-48 48-48h88l12.3-32.9c7-18.7 24.9-31.1 44.9-31.1h125.5c20 0 37.9 12.4 44.9 31.1L376 96h88c26.5 0 48 21.5 48 48zM376 288c0-66.2-53.8-120-120-120s-120 53.8-120 120 53.8 120 120 120 120-53.8 120-120zm-32 0c0 48.5-39.5 88-88 88s-88-39.5-88-88 39.5-88 88-88 88 39.5 88 88z" />
                    </svg>
                  </i>
                  <strong>Fri</strong>
                  <span>Photo progress report and updated schedule</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {modalOpen && (
        <div
          className="gk-vbox"
          role="dialog"
          aria-modal="true"
          aria-label="Watch the film 20 sec · From plan to build"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="gk-vbox__frame">
            <video src="/video/plan-to-build-film.mp4" controls autoPlay playsInline />
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="gk-vbox__close"
            aria-label="Close video"
            onClick={closeModal}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
