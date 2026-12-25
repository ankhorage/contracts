import { expect, it } from 'bun:test';

import type {
  WebsiteAuthoredDivider,
  WebsiteAuthoredStyle,
  WebsiteAuthoredValue,
  WebsiteNodeObservation,
} from './website.js';

const unknown: WebsiteAuthoredValue = { status: 'unknown' };
const authored = (value: string, condition: null | string = null): WebsiteAuthoredValue => ({
  condition,
  status: 'authored',
  value,
});

const columnAuthored: WebsiteAuthoredStyle = {
  background: {
    declaration: {
      condition: null,
      resolved: { condition: null, status: 'resolved', value: '#ffffff' },
      status: 'authored',
      value: 'var(--surface)',
    },
    kind: 'theme',
    reference: '--surface',
  },
  colorScheme: {
    declared: authored('light dark'),
    emulated: 'dark',
    variants: ['dark', 'light'],
  },
  divider: { color: unknown, style: unknown, width: unknown },
  layout: {
    alignItems: authored('center'),
    aspectRatio: authored('16 / 9'),
    flexBasis: authored('calc(50% - 1rem)', '(min-width: 48rem)'),
    flexDirection: authored('column'),
    flexGrow: authored('1'),
    flexShrink: unknown,
    flexWrap: authored('wrap'),
    gap: authored('clamp(1rem, 4vw, 3rem)'),
    gridTemplateColumns: authored('1fr 2fr'),
    height: unknown,
    maxWidth: unknown,
    minWidth: unknown,
    objectFit: authored('cover'),
    objectPosition: unknown,
    justifyContent: authored('space-between'),
    width: authored('50%'),
  },
};

const observationWith = (authoredStyle?: WebsiteAuthoredStyle): WebsiteNodeObservation => ({
  availability: { missing: null, status: 'available' },
  css: null,
  provenance: {
    capturedAt: '2026-12-17T00:00:00.000Z',
    method: 'browser',
    sourceUrl: 'https://example.test/',
  },
  rect: { height: 100, width: 1280, x: 0, y: 0 },
  stateId: 'default',
  viewportId: 'desktop',
  ...(authoredStyle ? { authored: authoredStyle } : {}),
});

it('round-trips authored responsive values without capture pixels', () => {
  const restored = JSON.parse(
    JSON.stringify(observationWith(columnAuthored)),
  ) as WebsiteNodeObservation;
  expect(restored.authored).toEqual(columnAuthored);
  expect(restored.authored?.layout.width).toEqual(authored('50%'));
  expect(restored.rect?.width).toBe(1280);
  expect(JSON.stringify(restored.authored)).not.toContain('1280');
});

it('keeps unobserved authored values unknown and omission distinct', () => {
  const restored = JSON.parse(
    JSON.stringify(observationWith(columnAuthored)),
  ) as WebsiteNodeObservation;
  expect(restored.authored?.layout.height).toEqual({ status: 'unknown' });
  expect(observationWith().authored).toBeUndefined();
});

it('preserves serialized observations without foreground-origin evidence', () => {
  const restored = JSON.parse(
    JSON.stringify(observationWith(columnAuthored)),
  ) as WebsiteNodeObservation;

  expect(restored.authored).not.toHaveProperty('foreground');
  expect(restored.authored?.foreground).toBeUndefined();
});

it('records background origin per node, not per computed color', () => {
  const origins: readonly WebsiteAuthoredStyle['background'][] = [
    { kind: 'explicit', value: '#ffffff' },
    columnAuthored.background,
    { kind: 'transparent' },
    { kind: 'unknown' },
  ];
  const restored = JSON.parse(JSON.stringify(origins)) as typeof origins;
  expect(restored.map((origin) => origin.kind)).toEqual([
    'explicit',
    'theme',
    'transparent',
    'unknown',
  ]);
  expect(restored[2]).not.toHaveProperty('value');
  expect(restored[3]).not.toHaveProperty('reference');
});

it('keeps explicit, inherited, theme, and unknown foreground origins distinct', () => {
  const origins: readonly NonNullable<WebsiteAuthoredStyle['foreground']>[] = [
    { kind: 'explicit', value: '#3e4858' },
    { kind: 'inherited' },
    {
      declaration: authored('var(--foreground)'),
      kind: 'theme',
      reference: '--foreground',
    },
    { kind: 'unknown' },
  ];

  const restored = JSON.parse(JSON.stringify(origins)) as typeof origins;
  expect(restored.map((origin) => origin.kind)).toEqual([
    'explicit',
    'inherited',
    'theme',
    'unknown',
  ]);
  expect(restored[1]).not.toHaveProperty('value');
  expect(restored[3]).not.toHaveProperty('reference');
});

it('keeps unobserved color-scheme evidence null or unknown', () => {
  const evidence: WebsiteAuthoredStyle['colorScheme'] = {
    declared: unknown,
    emulated: 'unknown',
    variants: null,
  };
  expect(JSON.parse(JSON.stringify(evidence))).toEqual(evidence);
});

it('keeps the authored literal and a separately conditioned resolved value, or unknown', () => {
  const column: WebsiteAuthoredValue = {
    condition: null,
    resolved: { condition: '@media (min-width: 48rem)', status: 'resolved', value: '50%' },
    status: 'authored',
    value: 'var(--width)',
  };
  const unresolved: WebsiteAuthoredValue = {
    condition: null,
    resolved: { status: 'unknown' },
    status: 'authored',
    value: 'var(--missing)',
  };
  const restored = JSON.parse(JSON.stringify([column, unresolved])) as WebsiteAuthoredValue[];
  expect(restored).toEqual([column, unresolved]);
  expect(restored[0]).toMatchObject({ value: 'var(--width)', resolved: { value: '50%' } });
  expect(restored[1]).toMatchObject({ resolved: { status: 'unknown' } });
});

it('retains resolved authored divider borders for their physical sides', () => {
  const divider: WebsiteAuthoredDivider = {
    color: unknown,
    sides: {
      top: {
        color: {
          condition: '@media (min-width: 48rem)',
          resolved: { condition: null, status: 'resolved', value: 'rgb(217, 51, 58)' },
          status: 'authored',
          value: 'var(--divider-color)',
        },
        style: authored('solid'),
        width: authored('2px'),
      },
    },
    style: unknown,
    width: unknown,
  };
  const restored = JSON.parse(JSON.stringify(divider)) as WebsiteAuthoredDivider;

  expect(restored).toEqual(divider);
  expect(restored.sides?.top).toMatchObject({
    color: { condition: '@media (min-width: 48rem)', resolved: { value: 'rgb(217, 51, 58)' } },
    style: { value: 'solid' },
    width: { value: '2px' },
  });
  expect(restored.sides).not.toHaveProperty('bottom');
  expect(columnAuthored.divider.sides).toBeUndefined();
});

it('keeps authored auto margins apart from their computed capture pixels', () => {
  const margined: WebsiteAuthoredStyle = {
    ...columnAuthored,
    margin: {
      bottom: unknown,
      left: authored('auto'),
      right: authored('auto'),
      top: authored('0px'),
    },
  };
  const restored = JSON.parse(JSON.stringify(observationWith(margined))) as WebsiteNodeObservation;

  expect(restored.authored?.margin?.left).toEqual(authored('auto'));
  expect(restored.authored?.margin?.bottom).toEqual({ status: 'unknown' });
  expect(observationWith(columnAuthored).authored).not.toHaveProperty('margin');
});
