import React from 'react';

const POSTS = [
  {
    img: '/images/blog/kitchen-dining-oak-ceiling-1024x683.jpg',
    srcSet:
      '/images/blog/kitchen-dining-oak-ceiling-1024x683.jpg 1024w, /images/blog/kitchen-dining-oak-ceiling-300x200.jpg 300w, /images/blog/kitchen-dining-oak-ceiling-768x512.jpg 768w, /images/blog/kitchen-dining-oak-ceiling.jpg 1800w',
    width: 640,
    height: 427,
    category: 'Costs & Planning',
    dateTime: '2026-11-18T09:00:00+00:00',
    dateDisplay: 'November 18, 2026',
    title: 'How much does a kitchen renovation cost in 2027?',
    href: 'https://demo.modeltheme.com/rebarra/how-much-does-a-kitchen-renovation-cost-in-2027/',
    excerpt: 'Kitchen budgets depend less on cabinets than most people think. Here is where the money really goes.',
  },
  {
    img: '/images/blog/aerial-waterfront-house-1024x683.jpg',
    srcSet:
      '/images/blog/aerial-waterfront-house-1024x683.jpg 1024w, /images/blog/aerial-waterfront-house-300x200.jpg 300w, /images/blog/aerial-waterfront-house-768x512.jpg 768w, /images/blog/aerial-waterfront-house.jpg 1800w',
    width: 640,
    height: 427,
    category: 'Permits & Regulations',
    dateTime: '2026-11-10T09:00:00+00:00',
    dateDisplay: 'November 10, 2026',
    title: 'Do you need a permit for your home extension?',
    href: 'https://demo.modeltheme.com/rebarra/do-you-need-a-permit-for-your-home-extension/',
    excerpt: 'Most extensions need a building permit, even when planning permission is not required. Here is how to tell.',
  },
  {
    img: '/images/blog/signing-building-contract-1024x576.jpg',
    srcSet:
      '/images/blog/signing-building-contract-1024x576.jpg 1024w, /images/blog/signing-building-contract-300x169.jpg 300w, /images/blog/signing-building-contract-768x432.jpg 768w, /images/blog/signing-building-contract.jpg 1800w',
    width: 640,
    height: 360,
    category: 'Renovation Tips',
    dateTime: '2026-11-02T09:00:00+00:00',
    dateDisplay: 'November 2, 2026',
    title: 'Seven questions to ask before you hire a builder',
    href: 'https://demo.modeltheme.com/rebarra/seven-questions-to-ask-before-you-hire-a-builder/',
    excerpt: 'A good quote is only the start. These questions tell you how a builder will actually run your project.',
  },
  {
    img: '/images/blog/living-room-by-the-water-1024x576.jpg',
    srcSet:
      '/images/blog/living-room-by-the-water-1024x576.jpg 1024w, /images/blog/living-room-by-the-water-300x169.jpg 300w, /images/blog/living-room-by-the-water-768x432.jpg 768w, /images/blog/living-room-by-the-water.jpg 1800w',
    width: 640,
    height: 360,
    category: 'Renovation Tips',
    dateTime: '2026-10-24T09:00:00+01:00',
    dateDisplay: 'October 24, 2026',
    title: 'Living at home during a renovation: a practical guide',
    href: 'https://demo.modeltheme.com/rebarra/living-at-home-during-a-renovation-a-practical-guide/',
    excerpt: 'Most families stay at home while we renovate. A little planning makes the weeks much easier.',
  },
];

export function BlogWall() {
  return (
    <div
      className="elementor-element elementor-element-0fb23c6 e-con-full e-flex e-con e-parent"
      data-id="0fb23c6"
      data-element_type="container"
      data-e-type="container"
    >
      <div
        className="elementor-element elementor-element-b10c0a1 elementor-widget elementor-widget-mtfe-rebarra-blog-wall"
        data-id="b10c0a1"
        data-element_type="widget"
        data-e-type="widget"
        data-widget_type="mtfe-rebarra-blog-wall.default"
      >
        <div className="elementor-widget-container">
          <section className="gk gk--light gk-blog gk-pad">
            <div className="gk-wrap">
              <div className="gk-head">
                <div className="gk-head__main">
                  <span className="gk-chip gk-chip--kicker">Latest news</span>
                  <h2 className="gk-title">Insights from the site.</h2>
                </div>
                <div className="gk-head__side">
                  <a className="gk-btn gk-btn--ink" href="https://demo.modeltheme.com/rebarra/blog/">
                    All articles
                  </a>
                </div>
              </div>

              <div className="gk-blog__grid" style={{ '--gk-cols': 4 } as React.CSSProperties}>
                {POSTS.map((post) => (
                  <article key={post.title} className="gk-blog__card">
                    <div className="gk-blog__pic">
                      <img
                        loading="lazy"
                        decoding="async"
                        width={post.width}
                        height={post.height}
                        src={post.img}
                        srcSet={post.srcSet}
                        sizes="(max-width: 640px) 100vw, 640px"
                        className="gk-blog__img wp-post-image"
                        alt=""
                      />
                      <span className="gk-chip gk-chip--accent">{post.category}</span>
                    </div>
                    <div className="gk-blog__body">
                      <time className="gk-blog__date" dateTime={post.dateTime}>
                        {post.dateDisplay}
                      </time>
                      <h3 className="gk-blog__title">
                        <a href={post.href}>{post.title}</a>
                      </h3>
                      <p className="gk-blog__text">{post.excerpt}</p>
                      <span className="gk-blog__read" aria-hidden="true">
                        Read article →
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="gk-blog__strip rebarra-pat-blueprint">
                <strong>Get one practical building tip a month.</strong>
                <a className="gk-btn gk-btn--accent" href="https://demo.modeltheme.com/rebarra/contact/">
                  Subscribe
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
