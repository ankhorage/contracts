import { expect, it } from 'bun:test';

import type {
  WebsiteAuthoredColor,
  WebsiteBackgroundOrigin,
  WebsiteForegroundOrigin,
  WebsiteSchemeDependence,
} from './website.js';

const verdicts: readonly WebsiteSchemeDependence[] = [
  { status: 'dependent' },
  { status: 'invariant' },
  { reason: 'redefinition', status: 'unproven' },
  { reason: 'uninspectable', status: 'unproven' },
  { reason: 'unresolved', status: 'unproven' },
];

it('keeps scheme verdicts serializable on theme, explicit and divider colors', () => {
  for (const scheme of verdicts) {
    const foreground: WebsiteForegroundOrigin = { kind: 'explicit', value: 'CanvasText', scheme };
    const background: WebsiteBackgroundOrigin = {
      declaration: { condition: null, status: 'authored', value: 'var(--surface)' },
      kind: 'theme',
      reference: '--surface',
      scheme,
    };
    const divider: WebsiteAuthoredColor = {
      condition: null,
      status: 'authored',
      value: '#eeeeee',
      scheme,
    };
    const evidence = { background, divider, foreground };

    expect(JSON.parse(JSON.stringify(evidence))).toEqual(evidence);
  }
});

it('leaves evidence without a verdict valid and unproven', () => {
  const foreground: WebsiteForegroundOrigin = { kind: 'explicit', value: '#111111' };

  expect('scheme' in foreground).toBe(false);
});
