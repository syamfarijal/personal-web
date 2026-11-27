import type { Locale } from './profile';

export const SITE_URL = (import.meta.env.SITE || 'https://syamfarijal.com').replace(/\/$/, '');

export const ROUTES = [
  { key: 'home', en: '/en/', id: '/' },
  { key: 'work', en: '/en/work/', id: '/work/' },
  { key: 'roomio', en: '/en/work/roomio/', id: '/work/roomio/' },
  { key: 'moneta', en: '/en/work/moneta/', id: '/work/moneta/' },
  { key: 'expense-tracker', en: '/en/work/expense-tracker/', id: '/work/expense-tracker/' },
  { key: 'about', en: '/en/about/', id: '/about/' },
  { key: 'contact', en: '/en/contact/', id: '/contact/' },
] as const;

export type RouteKey = (typeof ROUTES)[number]['key'];

export function getRoutePath(key: RouteKey, locale: Locale): string {
  const match = ROUTES.find((route) => route.key === key);
  if (!match) return locale === 'en' ? '/en/' : '/';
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
