import { pages, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  return pages.map((p) => ({ url: site.url + p.href, changeFrequency: 'monthly', priority: p.href === '/' ? 1 : 0.8 }));
}
