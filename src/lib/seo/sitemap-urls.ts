import { MetadataRoute } from 'next';
import { getIndexableArticleSummaries, getAllActiveAuthors } from '@/lib/articles/queries';
import { getSiteUrl } from '@/lib/seo/site-url';
import { SUB_SERVICES } from '@/lib/services/sub-services-data';

/**
 * Builds the canonical list of indexable sitemap entries for deethavorn.com.
 * Shared between `/sitemap.xml` and the Admin Bulk Instant Indexing dispatcher.
 */
export async function buildCanonicalSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  // 1. Fetch strictly indexable articles (without LongText bodies) and active author profiles
  const [articles, authors] = await Promise.all([
    getIndexableArticleSummaries().catch(() => []),
    getAllActiveAuthors().catch(() => []),
  ]);

  // Determine a realistic, stable lastModified date for dynamic article listing hubs (`/`, `/knowledge`)
  const latestArticleDate =
    articles.length > 0
      ? new Date(articles[0].contentUpdatedAt || articles[0].publishedAt)
      : new Date('2026-10-11T00:00:00.000Z');

  // Fixed lastModified for static/service pages. Update manually ONLY when those pages materially change,
  // so editing a knowledge article does not mutate lastmod across 30+ unrelated URLs.
  const SITE_STATIC_LASTMOD = new Date('2026-11-26T00:00:00.000Z');
  const SERVICES_LASTMOD = new Date('2026-12-24T00:00:00.000Z');

  // Temporarily prioritize the 8 bespoke deep-dive sub-services (10–12 sections each) in sitemap.xml
  // to focus crawl budget on core `/services/*` pages. The remaining 8 template-based HR/trademark
  // sub-services stay live, indexable, and reachable via internal links, and can be re-added once
  // core `/services/*` pages are indexed.
  const SITEMAP_PRIORITY_SUB_SERVICE_SLUGS = new Set([
    'monthly-accounting',
    'annual-financial-statements',
    'tax-filing',
    'tax-consulting',
    'wealth-transfer',
    'company-registration',
    'vat-registration',
    'company-amendment',
  ]);

  // 2. Static Canonical Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: latestArticleDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: SERVICES_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/accounting-tax`,
      lastModified: SERVICES_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/audit`,
      lastModified: SERVICES_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/business-registration`,
      lastModified: SERVICES_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/hr-payroll`,
      lastModified: SERVICES_LASTMOD,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: SITE_STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: SITE_STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/knowledge`,
      lastModified: latestArticleDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: SITE_STATIC_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 3. Priority Bespoke Deep-Dive Sub-Service Pages (8 of 16)
  const subServiceRoutes: MetadataRoute.Sitemap = SUB_SERVICES.filter((sub) =>
    SITEMAP_PRIORITY_SUB_SERVICE_SLUGS.has(sub.slug)
  ).map((sub) => ({
    url: `${baseUrl}/services/${sub.slug}`,
    lastModified: SERVICES_LASTMOD,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 4. Dynamic Published Articles
  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/knowledge/${article.slug}`,
    lastModified: new Date(article.contentUpdatedAt || article.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 5. Dynamic Active Author Profiles (E-E-A-T)
  const authorRoutes: MetadataRoute.Sitemap = authors.map((author) => ({
    url: `${baseUrl}/authors/${author.slug}`,
    lastModified: author.updatedAt ? new Date(author.updatedAt) : SITE_STATIC_LASTMOD,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const allEntries = [...staticRoutes, ...subServiceRoutes, ...articleRoutes, ...authorRoutes];
  const seen = new Set<string>();
  return allEntries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}

/**
 * Returns all canonical URLs included in the XML sitemap.
 */
export async function getAllCanonicalSitemapUrls(): Promise<string[]> {
  const entries = await buildCanonicalSitemapEntries();
  return entries.map((entry) => entry.url);
}
