import { expect, it } from 'bun:test';

import type {
  WebsiteAuthoredColor,
  WebsiteBackgroundOrigin,
  WebsiteForegroundOrigin,
  WebsiteSchemeColorObservation,
  WebsiteSchemeDependence,
} from './website.js';

const observed: WebsiteSchemeColorObservation = {
  context: 'computed',
  dark: 'rgb(238, 238, 238)',
  light: 'rgb(17, 17, 17)',
};

const verdicts: readonly WebsiteSchemeDependence[] = [
  { observed, status: 'dependent' },
  { observed, status: 'invariant' },
  { observed, reason: 'redefinition', status: 'unproven' },
  { observed, reason: 'uninspectable', status: 'unproven' },
  { observed, reason: 'unresolved', status: 'unproven' },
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

it('keeps browser-observed inherited foreground colors separate from local authorship', () => {
  const foreground: WebsiteForegroundOrigin = {
    kind: 'inherited',
    scheme: { observed, reason: 'unresolved', status: 'unproven' },
  };

  expect(JSON.parse(JSON.stringify(foreground))).toEqual(foreground);
  expect(foreground).not.toHaveProperty('value');
});

it('leaves evidence without a verdict valid and unproven', () => {
  const foreground: WebsiteForegroundOrigin = { kind: 'explicit', value: '#111111' };

  expect('scheme' in foreground).toBe(false);
});
