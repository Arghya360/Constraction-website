'use client';

import React, { useState } from 'react';

interface PortfolioCardItem {
  title: string;
  href: string;
  category: 'Commercial' | 'Extensions' | 'New Build' | 'Renovations';
  description: string;
  location: string;
  client: string;
  date: string;
  primaryImg: string;
  primarySrcSet: string;
  primaryWidth: number;
  primaryHeight: number;
  secondaryImg: string;
  secondarySrcSet?: string;
  secondaryWidth: number;
  secondaryHeight: number;
  priority?: boolean;
}

const CATEGORIES: { label: 'All' | PortfolioCardItem['category']; count: number }[] = [
  { label: 'All', count: 9 },
  { label: 'Commercial', count: 2 },
  { label: 'Extensions', count: 1 },
  { label: 'New Build', count: 3 },
  { label: 'Renovations', count: 3 },
];

const PROJECTS: PortfolioCardItem[] = [
  {
    title: 'Cedar Row Townhouses',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/cedar-row-townhouses/',
    category: 'New Build',
    description: 'Cedar, stone and planted roofs. Three townhouses that cost little to run, built in eleven months.',
    location: 'Fremont, Seattle',
    client: 'Private client',
    date: 'October 2024',
    primaryImg: '/images/projects/cedar-row-townhouses-fremont-1024x576.jpg',
    primarySrcSet:
      '/images/projects/cedar-row-townhouses-fremont-1024x576.jpg 1024w, /images/projects/cedar-row-townhouses-fremont-300x169.jpg 300w, /images/projects/cedar-row-townhouses-fremont-768x432.jpg 768w, /images/projects/cedar-row-townhouses-fremont-1536x864.jpg 1536w, /images/projects/cedar-row-townhouses-fremont-2048x1152.jpg 2048w',
    primaryWidth: 640,
    primaryHeight: 360,
    secondaryImg: '/images/projects/cedar-row-green-roof.jpg',
    secondaryWidth: 640,
    secondaryHeight: 357,
    priority: true,
  },
  {
    title: 'Shoreline House',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/shoreline-house/',
    category: 'New Build',
    description: 'A low timber house tucked into a steep shoreline lot, with stone steps down to the beach.',
    location: 'Magnolia, Seattle',
    client: 'The Lindqvist family',
    date: 'May 2026',
    primaryImg: '/images/projects/project-shoreline-house-1024x576.jpg',
    primarySrcSet:
      '/images/projects/project-shoreline-house-1024x576.jpg 1024w, /images/projects/project-shoreline-house-300x169.jpg 300w, /images/projects/project-shoreline-house-768x432.jpg 768w, /images/projects/project-shoreline-house.jpg 1800w',
    primaryWidth: 640,
    primaryHeight: 360,
    secondaryImg: '/images/projects/project-shoreline-hall-1024x768.jpg',
    secondarySrcSet:
      '/images/projects/project-shoreline-hall-1024x768.jpg 1024w, /images/projects/project-shoreline-hall-300x225.jpg 300w, /images/projects/project-shoreline-hall-768x576.jpg 768w, /images/projects/project-shoreline-hall.jpg 1800w',
    secondaryWidth: 640,
    secondaryHeight: 480,
  },
  {
    title: 'Marlowe House Townhomes',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/marlowe-house-townhomes/',
    category: 'New Build',
    description: 'Four timber-clad townhomes on a narrow lot, handed over a week early and $0 over budget.',
    location: 'Queen Anne, Seattle',
    client: 'Ridgeline Developments',
    date: 'February 2025',
    primaryImg: '/images/projects/marlowe-house-townhomes-queen-anne-1024x576.jpg',
    primarySrcSet:
      '/images/projects/marlowe-house-townhomes-queen-anne-1024x576.jpg 1024w, /images/projects/marlowe-house-townhomes-queen-anne-300x169.jpg 300w, /images/projects/marlowe-house-townhomes-queen-anne-768x432.jpg 768w, /images/projects/marlowe-house-townhomes-queen-anne-1536x864.jpg 1536w, /images/projects/marlowe-house-townhomes-queen-anne-2048x1152.jpg 2048w',
    primaryWidth: 640,
    primaryHeight: 360,
    secondaryImg: '/images/projects/marlowe-house-street-corner.jpg',
    secondaryWidth: 640,
    secondaryHeight: 357,
  },
  {
    title: 'Okafor Bathroom Refresh',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/okafor-bathroom-refresh/',
    category: 'Renovations',
    description: 'A leaking family bathroom stripped to the studs and rebuilt in three weeks, on the original price.',
    location: 'West Seattle',
    client: 'The Okafor residence',
    date: 'April 2025',
    primaryImg: '/images/projects/project-okafor-bathroom-1024x768.jpg',
    primarySrcSet:
      '/images/projects/project-okafor-bathroom-1024x768.jpg 1024w, /images/projects/project-okafor-bathroom-300x225.jpg 300w, /images/projects/project-okafor-bathroom-768x576.jpg 768w, /images/projects/project-okafor-bathroom.jpg 1800w',
    primaryWidth: 640,
    primaryHeight: 480,
    secondaryImg: '/images/projects/project-okafor-floor-1024x1024.jpg',
    secondarySrcSet:
      '/images/projects/project-okafor-floor-1024x1024.jpg 1024w, /images/projects/project-okafor-floor-300x300.jpg 300w, /images/projects/project-okafor-floor-768x768.jpg 768w, /images/projects/project-okafor-floor.jpg 1800w',
    secondaryWidth: 640,
    secondaryHeight: 640,
  },
  {
    title: 'Pier 9 Lofts Conversion',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/pier-9-lofts-conversion/',
    category: 'Commercial',
    description: 'A 1920s brick warehouse turned into 18 lofts, with a new glass level on the roof.',
    location: 'Ballard, Seattle',
    client: 'Pier 9 Partners',
    date: 'June 2025',
    primaryImg: '/images/projects/pier-9-lofts-ballard-1024x576.jpg',
    primarySrcSet:
      '/images/projects/pier-9-lofts-ballard-1024x576.jpg 1024w, /images/projects/pier-9-lofts-ballard-300x169.jpg 300w, /images/projects/pier-9-lofts-ballard-768x432.jpg 768w, /images/projects/pier-9-lofts-ballard-1536x864.jpg 1536w, /images/projects/pier-9-lofts-ballard-2048x1152.jpg 2048w',
    primaryWidth: 640,
    primaryHeight: 360,
    secondaryImg: '/images/projects/pier-9-lofts-blue-hour.jpg',
    secondaryWidth: 640,
    secondaryHeight: 357,
  },
  {
    title: 'Ridgeline Rear Extension',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/ridgeline-rear-extension/',
    category: 'Extensions',
    description: 'A two-storey rear extension on a slim steel frame, glazed to the garden and signed off first time.',
    location: 'Ballard, Seattle',
    client: 'Ridgeline Developments',
    date: 'September 2025',
    primaryImg: '/images/projects/project-ridgeline-extension-1024x576.jpg',
    primarySrcSet:
      '/images/projects/project-ridgeline-extension-1024x576.jpg 1024w, /images/projects/project-ridgeline-extension-300x169.jpg 300w, /images/projects/project-ridgeline-extension-768x432.jpg 768w, /images/projects/project-ridgeline-extension.jpg 1800w',
    primaryWidth: 640,
    primaryHeight: 360,
    secondaryImg: '/images/projects/project-ridgeline-suite-1024x768.jpg',
    secondarySrcSet:
      '/images/projects/project-ridgeline-suite-1024x768.jpg 1024w, /images/projects/project-ridgeline-suite-300x225.jpg 300w, /images/projects/project-ridgeline-suite-768x576.jpg 768w, /images/projects/project-ridgeline-suite.jpg 1800w',
    secondaryWidth: 640,
    secondaryHeight: 480,
  },
  {
    title: 'Hartley Kitchen Renovation',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/hartley-kitchen-renovation/',
    category: 'Renovations',
    description: 'A dark 1960s kitchen opened up to the dining room in seven weeks, with the family at home throughout.',
    location: 'Queen Anne, Seattle',
    client: 'The Hartley family',
    date: 'November 2025',
    primaryImg: '/images/projects/stone-kitchen-and-scullery-1024x768.jpg',
    primarySrcSet:
      '/images/projects/stone-kitchen-and-scullery-1024x768.jpg 1024w, /images/projects/stone-kitchen-and-scullery-300x225.jpg 300w, /images/projects/stone-kitchen-and-scullery-768x576.jpg 768w, /images/projects/stone-kitchen-and-scullery-1536x1152.jpg 1536w, /images/projects/stone-kitchen-and-scullery-2048x1536.jpg 2048w',
    primaryWidth: 640,
    primaryHeight: 480,
    secondaryImg: '/images/projects/project-hartley-dining-1024x683.jpg',
    secondarySrcSet:
      '/images/projects/project-hartley-dining-1024x683.jpg 1024w, /images/projects/project-hartley-dining-300x200.jpg 300w, /images/projects/project-hartley-dining-768x512.jpg 768w, /images/projects/project-hartley-dining.jpg 1800w',
    secondaryWidth: 640,
    secondaryHeight: 427,
  },
  {
    title: 'Alder Apartments',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/alder-apartments/',
    category: 'Commercial',
    description: 'Thirty-two apartments over a shared courtyard, built floor by floor on a tight city corner.',
    location: 'Capitol Hill, Seattle',
    client: 'Alder Street Partners',
    date: 'February 2026',
    primaryImg: '/images/projects/project-alder-apartments-1024x576.jpg',
    primarySrcSet:
      '/images/projects/project-alder-apartments-1024x576.jpg 1024w, /images/projects/project-alder-apartments-300x169.jpg 300w, /images/projects/project-alder-apartments-768x432.jpg 768w, /images/projects/project-alder-apartments.jpg 1800w',
    primaryWidth: 640,
    primaryHeight: 360,
    secondaryImg: '/images/projects/project-alder-tower-1024x576.jpg',
    secondarySrcSet:
      '/images/projects/project-alder-tower-1024x576.jpg 1024w, /images/projects/project-alder-tower-300x169.jpg 300w, /images/projects/project-alder-tower-768x432.jpg 768w, /images/projects/project-alder-tower.jpg 1800w',
    secondaryWidth: 640,
    secondaryHeight: 360,
  },
  {
    title: 'Madrona Library',
    href: 'https://demo.modeltheme.com/rebarra/portfolio/madrona-library/',
    category: 'Renovations',
    description: 'An unused dining room turned into a wall-to-wall oak library with a reading window.',
    location: 'Madrona, Seattle',
    client: 'The Whitaker residence',
    date: 'December 2025',
    primaryImg: '/images/projects/project-madrona-library-1024x1024.jpg',
    primarySrcSet:
      '/images/projects/project-madrona-library-1024x1024.jpg 1024w, /images/projects/project-madrona-library-300x300.jpg 300w, /images/projects/project-madrona-library-768x768.jpg 768w, /images/projects/project-madrona-library.jpg 1800w',
    primaryWidth: 640,
    primaryHeight: 640,
    secondaryImg: '/images/projects/project-madrona-floor-1024x1024.jpg',
    secondarySrcSet:
      '/images/projects/project-madrona-floor-1024x1024.jpg 1024w, /images/projects/project-madrona-floor-300x300.jpg 300w, /images/projects/project-madrona-floor-768x768.jpg 768w, /images/projects/project-madrona-floor.jpg 1800w',
    secondaryWidth: 640,
    secondaryHeight: 640,
  },
];

export function PortfolioArchive() {
  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioCardItem['category']>('All');

  const visibleProjects =
    activeCategory === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="rb-pf">
      <div className="rb-pf__wrap">
        <div className="rb-pf__head">
          <div>
            <span className="rb-pf__kicker">Projects</span>
            <h2 className="rb-pf__h">Built, handed over, lived in.</h2>
          </div>
          <p className="rb-pf__intro">
            Homes, extensions and workplaces across Seattle. Every one had one site manager, one price and one page signed at the end.
          </p>
        </div>

        <nav className="rb-pf__filters" aria-label="Project categories">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <a
                key={cat.label}
                href={`#${cat.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={isActive ? 'is-on' : undefined}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory(cat.label);
                }}
              >
                {cat.label} <span>{cat.count}</span>
              </a>
            );
          })}
        </nav>

        <div className="rb-pf__grid">
          {visibleProjects.map((project) => (
            <article key={project.title} className="rb-pf__card">
              <div className="rb-pf__pic">
                <img
                  fetchPriority={project.priority ? 'high' : undefined}
                  loading={project.priority ? undefined : 'lazy'}
                  width={project.primaryWidth}
                  height={project.primaryHeight}
                  src={project.primaryImg}
                  srcSet={project.primarySrcSet}
                  sizes="(max-width: 640px) 100vw, 640px"
                  className="rb-pf__img wp-post-image"
                  alt=""
                  decoding="async"
                />
                <img
                  loading="lazy"
                  width={project.secondaryWidth}
                  height={project.secondaryHeight}
                  src={project.secondaryImg}
                  srcSet={project.secondarySrcSet}
                  sizes={project.secondarySrcSet ? '(max-width: 640px) 100vw, 640px' : undefined}
                  className="rb-pf__img rb-pf__img--2"
                  alt=""
                  decoding="async"
                />
                <span className="rb-pf__cat">{project.category}</span>
              </div>
              <div className="rb-pf__body">
                <h3 className="rb-pf__title">
                  <a href={project.href}>{project.title}</a>
                </h3>
                <p className="rb-pf__text">{project.description}</p>
                <ul className="rb-pf__meta">
                  <li>
                    <i className="fas fa-map-marker-alt" aria-hidden="true" />
                    {project.location}
                  </li>
                  <li>
                    <i className="fas fa-user" aria-hidden="true" />
                    {project.client}
                  </li>
                  <li>
                    <i className="fas fa-calendar-alt" aria-hidden="true" />
                    {project.date}
                  </li>
                </ul>
                <span className="rb-pf__go" aria-hidden="true">
                  <i className="fas fa-arrow-right" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-cpt-pagination" />

        <div className="rb-pf__cta">
          <div>
            <strong>Your address could be next.</strong>
            <p>Book a free site survey. We measure, listen and send a fixed price.</p>
          </div>
          <a className="rb-pf__btn" href="https://demo.modeltheme.com/rebarra/contact/">
            Book a free survey <i className="fas fa-arrow-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
