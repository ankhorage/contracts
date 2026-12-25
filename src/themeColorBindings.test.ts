import { describe, expect, it } from 'bun:test';

import {
  type BindingExpression,
  findInvalidThemeColorReferences,
  type ThemeColorReferenceSource,
  type UiComponentMetaRegistry,
  type UiComponentPropSchema,
} from './index';

const paint = { scalar: 'paint', swatchReference: true } as const;
const color: UiComponentPropSchema = { category: 'Style', type: 'color', colorDomain: paint };
const colorList: UiComponentPropSchema = { category: 'Style', type: 'array', elementSchema: color };

const components: UiComponentMetaRegistry = {
  Box: {
    name: 'Box',
    category: 'component',
    directManifestNode: true,
    allowedChildren: [],
    props: {
      bg: color,
      hex: { category: 'Theme', type: 'color', colorDomain: { scalar: 'opaqueHex' } },
      colors: colorList,
      layers: {
        category: 'Style',
        type: 'array',
        itemSchema: [{ key: 'colors', schema: { ...color, type: 'array', elementSchema: color } }],
      },
      rows: { category: 'Data', type: 'array' },
    },
  },
};

const mode = { harmony: 'monochromatic', primaryColor: '#3366ff' } as const;
const theme: ThemeColorReferenceSource['themes'][string] = {
  id: 'site',
  name: 'Site',
  light: mode,
  dark: mode,
  colors: {
    definitions: { accent: '#ff6600' },
    mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
  },
};

const read = { kind: 'state', path: { kind: 'literal', value: 'color' } } as const;
const accent = { color: 'accent', step: 500 } as const;

function literal(value: number | string): BindingExpression {
  return { kind: 'literal', value };
}

function swatch(fields: Record<string, BindingExpression>): BindingExpression {
  return { kind: 'object', fields };
}

function list(...items: BindingExpression[]): BindingExpression {
  return { kind: 'array', items };
}

function reasons(
  props: Record<string, unknown>,
  bound: Record<string, BindingExpression> = {},
): string[] {
  const bindings = Object.entries(bound).map(([name, value]) => [name, { value }] as const);

  return findInvalidThemeColorReferences(
    {
      activeThemeId: 'site',
      themes: { site: theme },
      screens: { home: { id: 'home', name: 'Home', root: { id: 'box', type: 'Box', props } } },
      dataBindings: { box: { componentId: 'box', props: Object.fromEntries(bindings) } },
    },
    components,
  )
    .filter((issue) => issue.mode === 'light')
    .map(({ path, reason }) => `${path}:${reason}`);
}

describe('partially bound colors', () => {
  it('accepts swatch fields that are only known at runtime', () => {
    const color = literal('accent');
    const step = literal(500);

    for (const fields of [
      { color: read, step },
      { color, step: read },
      { color: read, step: read },
      { color, step, alpha: read },
    ]) {
      expect(reasons({}, { bg: swatch(fields) })).toEqual([]);
    }

    expect(reasons({}, { bg: read })).toEqual([]);
    expect(reasons({}, { colors: list(read, swatch({ color: read, step })) })).toEqual([]);
  });

  it('rejects literal swatch parts that are provably invalid', () => {
    const gone = literal('gone');
    const invalid: Record<string, BindingExpression>[] = [
      { color: gone, step: read },
      { color: read, step: literal(1) },
      { color: read, step: read, alpha: literal(2) },
      { color: read, step: read, md: read },
      { color: read },
      { color: gone, step: { kind: 'fallback', value: read, fallback: literal(500) } },
    ];

    for (const fields of invalid) {
      expect(reasons({}, { bg: swatch(fields) })).toEqual(['dataBindings.bg:invalid-reference']);
    }

    expect(reasons({}, { hex: swatch({ color: read, step: read }) })).toEqual([
      'dataBindings.hex:reference-not-accepted',
    ]);
  });

  it('keeps array indexes across runtime items and alternatives', () => {
    const invalid = swatch({ color: literal('gone'), step: read });
    const fallback: BindingExpression = {
      kind: 'fallback',
      value: literal('#000000'),
      fallback: invalid,
    };

    for (const item of [invalid, fallback]) {
      expect(reasons({}, { colors: list(read, item) })).toEqual([
        'dataBindings.colors[1]:invalid-reference',
      ]);
    }
  });
});

describe('scalar values at color lists', () => {
  it('rejects scalars and records while keeping nested color lists', () => {
    for (const colors of ['#000000', 1, true, null, accent]) {
      expect(reasons({ colors })).toEqual(['props.colors:unsupported-color-value']);
      expect(reasons({ layers: [{ colors }] })).toEqual([
        'props.layers[0].colors:unsupported-color-value',
      ]);
    }

    expect(reasons({ layers: [{ colors: ['#000000', accent] }] })).toEqual([]);
    expect(reasons({ rows: 'name', colors: [] })).toEqual([]);
  });
});
