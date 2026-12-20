import { getRssFeedArticles } from '@/lib/articles/queries';
import { getSiteUrl, toAbsoluteUrl } from '@/lib/seo/site-url';

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function inferImageMimeType(url: string): string {
  const clean = url.split('?')[0].split('#')[0].toLowerCase();
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.webp')) return 'image/webp';
  if (clean.endsWith('.gif')) return 'image/gif';
  return 'image/jpeg';
}

export async function GET(): Promise<Response> {
  const articles = await getRssFeedArticles(50).catch(() => []);
  const baseUrl = getSiteUrl();
  const feedUrl = toAbsoluteUrl('/feed.xml');

  const latestDate =
    articles.length > 0
      ? new Date(articles[0].contentUpdatedAt || articles[0].publishedAt)
      : new Date();
  const lastBuildDate = Number.isNaN(latestDate.getTime())
    ? new Date().toUTCString()
    : latestDate.toUTCString();

  const itemsXml = articles
    .map((art) => {
      const link = toAbsoluteUrl(`/knowledge/${art.slug}`);
      const pubDateObj = new Date(art.publishedAt);
      const pubDate = Number.isNaN(pubDateObj.getTime())
        ? lastBuildDate
        : pubDateObj.toUTCString();

      const quickAnswer = (art.quickAnswer || '').trim();
      const summary = (art.summary || '').trim();
      const description =
        quickAnswer && summary && quickAnswer !== summary
          ? `${quickAnswer} — ${summary}`
          : quickAnswer || summary;

      const enclosureXml = art.coverImage
        ? `\n      <enclosure url="${escapeXml(toAbsoluteUrl(art.coverImage))}" length="0" type="${inferImageMimeType(art.coverImage)}" />`
        : '';

      return `    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(art.category)}</category>
      <dc:creator>${escapeXml(art.authorName)}</dc:creator>
      <description>${escapeXml(description)}</description>${enclosureXml}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml('ดีถาวรการบัญชี — คลังความรู้บัญชี ภาษี และตรวจสอบบัญชี')}</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>${escapeXml('บทความความรู้ด้านการทำบัญชี ยื่นภาษี ตรวจสอบบัญชีโดย CPA จดทะเบียนบริษัท และวางแผนภาษีสำหรับธุรกิจ SME โดยบริษัท ดีถาวรการบัญชี จำกัด')}</description>
    <language>th-TH</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
