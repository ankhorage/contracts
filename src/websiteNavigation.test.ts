import { expect, it } from 'bun:test';

import type { WebsiteNavigationItem } from './website.js';

const currentPageNavigationItems: readonly WebsiteNavigationItem[] = [
  {
    currentPageBackground: { kind: 'transparent' },
    currentPageTextDecoration: { condition: null, status: 'authored', value: 'none' },
    id: 'home',
    label: 'Home',
    sourceRef: 'site:nav:home',
    url: '/',
  },
  {
    currentPageBackground: { kind: 'explicit', value: '#ffffff' },
    currentPageTextDecoration: { condition: null, status: 'authored', value: 'underline' },
    id: 'about',
    label: 'About',
    sourceRef: 'site:nav:about',
    url: '/about',
  },
  {
    currentPageBackground: { kind: 'unknown' },
    currentPageTextDecoration: { status: 'unknown' },
    id: 'journal',
    label: 'Journal',
    sourceRef: 'site:nav:journal',
    url: '/journal',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    sourceRef: 'site:nav:portfolio',
    url: '/portfolio',
  },
];

it('retains current-page navigation background and text-decoration evidence without defaults', () => {
  const [transparent, explicit, unknown, legacy] = currentPageNavigationItems;

  expect(transparent?.currentPageBackground).toEqual({ kind: 'transparent' });
  expect(explicit?.currentPageBackground).toEqual({ kind: 'explicit', value: '#ffffff' });
  expect(unknown?.currentPageBackground).toEqual({ kind: 'unknown' });
  expect(unknown?.currentPageTextDecoration).toEqual({ status: 'unknown' });
  expect(transparent?.currentPageTextDecoration).toEqual({
    condition: null,
    status: 'authored',
    value: 'none',
  });
  expect(legacy?.currentPageBackground).toBeUndefined();
  expect(legacy?.currentPageTextDecoration).toBeUndefined();
  expect(JSON.parse(JSON.stringify(currentPageNavigationItems))).toEqual(
    currentPageNavigationItems,
  );
});
