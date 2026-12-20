import React from 'react';
import Link from 'next/link';

interface PageHeroBandProps {
  title: string;
  titleNode?: React.ReactNode;
  subtitle?: string;
}

export function PageHeroBand({ title, titleNode, subtitle }: PageHeroBandProps) {
  return (
    <div className="rebarra-ph-band">
      <section className="mtfe-ph is-sash">
        <span className="mtfe-ph__glow mtfe-ph__glow--a" aria-hidden="true" />
        <span className="mtfe-ph__glow mtfe-ph__glow--b" aria-hidden="true" />
        <span className="mtfe-ph__sash" aria-hidden="true" />
        <span className="mtfe-ph__ghost" aria-hidden="true">
          {title}
        </span>
        <div className="mtfe-ph__inner">
          <div className="mtfe-ph__copy">
            <nav className="mtfe-ph__crumbs" aria-label="Breadcrumb">
              <ol>
                <li className="mtfe-ph__crumb is-home">
                  <Link href="/">
                    <span className="mtfe-ph__home" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-6h3v6h5V9.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>Home</span>
                  </Link>
                </li>
                <li className="mtfe-ph__crumb is-current">
                  <span aria-current="page">
                    <i className="mtfe-ph__live" aria-hidden="true" />
                    {title}
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="mtfe-ph__title">{titleNode ?? title}</h1>
            {subtitle && <p className="mtfe-ph__sub">{subtitle}</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
