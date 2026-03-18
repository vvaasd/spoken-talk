import type { MetadataRoute } from 'next';
import { ROUTER_PATHS, SITE_URL } from '@/shared/const';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL + ROUTER_PATHS.HOME,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
