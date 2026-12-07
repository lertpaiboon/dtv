import { SUB_SERVICES, type SubServiceDetailConfig } from '@/lib/services/sub-services-data';
import { toAbsoluteUrl } from '@/lib/seo/site-url';

export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

const SERVICE_PROVIDER = {
  '@type': 'AccountingService',
  name: 'บริษัท ดีถาวรการบัญชี จำกัด',
  url: toAbsoluteUrl('/'),
  telephone: '+66-99-149-5656',
};

const AREA_SERVED = {
  '@type': 'Country',
  name: 'Thailand',
};

export interface ServiceCategorySchemaInput {
  slug: string;
  name: string;
  description: string;
  serviceType: string;
}

export function buildServiceCategoryJsonLd(input: ServiceCategorySchemaInput) {
  const pageUrl = toAbsoluteUrl(`/services/${input.slug}`);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'หน้าแรก',
        item: toAbsoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'บริการทั้งหมด',
        item: toAbsoluteUrl('/services'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: input.name,
        item: pageUrl,
      },
    ],
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    provider: SERVICE_PROVIDER,
    areaServed: AREA_SERVED,
    url: pageUrl,
  };

  return { breadcrumbJsonLd, serviceJsonLd };
}

export function buildSubServiceJsonLd(data: SubServiceDetailConfig) {
  const pageUrl = toAbsoluteUrl(`/services/${data.slug}`);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'หน้าแรก',
        item: toAbsoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'บริการทั้งหมด',
        item: toAbsoluteUrl('/services'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: data.parentCategoryTitle,
        item: toAbsoluteUrl(`/services/${data.parentCategorySlug}`),
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: data.title,
        item: pageUrl,
      },
    ],
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.title,
    description: data.seoDescription,
    serviceType: data.parentCategoryTitle,
    provider: SERVICE_PROVIDER,
    areaServed: AREA_SERVED,
    url: pageUrl,
  };

  return { breadcrumbJsonLd, serviceJsonLd };
}

const SERVICE_HUB_PILLARS: Array<{ name: string; path: string }> = [
  { name: 'ทำบัญชีและภาษี', path: '/services/accounting-tax' },
  { name: 'ตรวจสอบบัญชีโดย CPA', path: '/services/audit' },
  { name: 'จดทะเบียนธุรกิจ', path: '/services/business-registration' },
  { name: 'งานบุคคลและเงินเดือน', path: '/services/hr-payroll' },
];

export function buildServicesHubJsonLd() {
  const pageUrl = toAbsoluteUrl('/services');

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'หน้าแรก',
        item: toAbsoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'บริการทั้งหมด',
        item: pageUrl,
      },
    ],
  };

  const rawItems = [
    ...SERVICE_HUB_PILLARS.map((pillar) => ({
      name: pillar.name,
      url: toAbsoluteUrl(pillar.path),
    })),
    ...SUB_SERVICES.map((sub) => ({
      name: sub.title,
      url: toAbsoluteUrl(`/services/${sub.slug}`),
    })),
  ];

  const seenUrls = new Set<string>();
  const uniqueItems = rawItems.filter((item) => {
    if (seenUrls.has(item.url)) return false;
    seenUrls.add(item.url);
    return true;
  });

  const collectionPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'บริการของดีถาวรการบัญชี',
    description:
      'รวมบริการของบริษัท ดีถาวรการบัญชี จำกัด ครบทั้ง 4 หมวดหลัก: ทำบัญชีและยื่นภาษี ตรวจสอบบัญชีโดย CPA จดทะเบียนธุรกิจ และงานบุคคลกับเงินเดือน',
    url: pageUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: 'บริษัท ดีถาวรการบัญชี จำกัด',
      url: toAbsoluteUrl('/'),
    },
    about: SERVICE_PROVIDER,
    mainEntity: {
      '@type': 'ItemList',
      name: 'บริการทั้งหมดของดีถาวรการบัญชี',
      numberOfItems: uniqueItems.length,
      itemListElement: uniqueItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };

  return { breadcrumbJsonLd, collectionPageJsonLd };
}
