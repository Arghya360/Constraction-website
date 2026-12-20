import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://demo.modeltheme.com/rebarra/',
      lastModified: new Date('2026-12-15'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://demo.modeltheme.com/rebarra/services',
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://demo.modeltheme.com/rebarra/portfolio',
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://demo.modeltheme.com/rebarra/contact',
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];
}
