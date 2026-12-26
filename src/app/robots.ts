import { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';

/**
 * Open to search engines and AI engines alike, so one rule covers them all. `/_next/` must stay open:
 * it holds the CSS, the JavaScript and the resized images, and Google cannot render the pages without them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin'] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
