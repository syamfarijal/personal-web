import type { Locale } from './profile';

export const SITE_URL = (import.meta.env.SITE || 'https://syamfarijal.com').replace(/\/$/, '');

export const ROUTES = [
  { key: 'home', en: '/', id: '/id/' },
  { key: 'work', en: '/work/', id: '/id/work/' },
  { key: 'roomio', en: '/work/roomio/', id: '/id/work/roomio/' },
  { key: 'about', en: '/about/', id: '/id/about/' },
  { key: 'contact', en: '/contact/', id: '/id/contact/' },
] as const;

export type RouteKey = (typeof ROUTES)[number]['key'];

export function getRoutePath(key: RouteKey, locale: Locale): string {
  const match = ROUTES.find((route) => route.key === key);
  if (!match) return locale === 'id' ? '/id/' : '/';
  return match[locale];
}

export function getAbsoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}
