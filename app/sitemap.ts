import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url: 'https://orbitalscar.com/anti-tune', changeFrequency: 'monthly', priority: 0.9},
    {
      url: 'https://orbitalscar.com',
      lastModified: new Date('2026-10-02T00:00:00+13:00'),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://orbitalscar.com/terms',
      lastModified: new Date('2026-11-07T00:00:00+13:00'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://orbitalscar.com/privacy',
      lastModified: new Date('2026-12-29T00:00:00+13:00'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: 'https://orbitalscar.com/privacy/fungi-forest',
      lastModified: new Date('2026-09-11T00:00:00+12:00'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://orbitalscar.com/privacy/pulsebloom',
      lastModified: new Date('2026-09-13T00:00:00+12:00'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://orbitalscar.com/privacy/anti-tune',
      lastModified: new Date('2026-11-11T00:00:00+13:00'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://orbitalscar.com/privacy/echos-folly',
      lastModified: new Date('2026-12-29T00:00:00+13:00'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
