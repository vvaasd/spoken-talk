import type { MetadataRoute } from 'next';
import { PRIVATE_ROUTER_PATHS, SITE_URL } from '@/shared/const';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: PRIVATE_ROUTER_PATHS.map((path) => `/${path}/`),
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
