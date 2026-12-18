import { stories } from '@/lib/stories';
import { publishedNews } from '@/lib/news';
import type { MetadataRoute } from 'next';
import { siteUrl as baseUrl } from '@/lib/site-url';
import { getMergedCafes, getAllCurators } from '@/lib/curators';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  // Core static pages
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/archive`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  routes.push({ url: `${baseUrl}/places`, changeFrequency: 'weekly', priority: 0.9 });

  // Dynamic Cafe detail pages
  const cafes = await getMergedCafes();
  for (const cafe of cafes) {
    routes.push({
      url: `${baseUrl}/cafe/${cafe.id}`,
      lastModified: cafe.last_verified_date ? new Date(cafe.last_verified_date) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    });
  }

  // Dynamic Curator profile pages
  const curators = await getAllCurators();
  for (const curator of curators) {
    routes.push({
      url: `${baseUrl}/curator/${curator.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  for (const story of stories) routes.push({url: `${baseUrl}/story/${story.id}`, changeFrequency: 'monthly', priority: 0.7});
  routes.push({ url: `${baseUrl}/news`, changeFrequency: 'weekly', priority: 0.8 });
  for (const article of publishedNews) routes.push({ url: `${baseUrl}/news/${article.id}`, lastModified: article.updatedAt ?? article.publishedAt, changeFrequency: 'monthly', priority: 0.7 });
  return routes;
}
