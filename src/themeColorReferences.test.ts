import { describe, expect, it } from 'bun:test';

import {
  findInvalidThemeColorReferences,
  isThemeConfig,
  type ThemeColorReferenceSource,
  type ThemeConfig,
  type UiComponentMetaRegistry,
  type UiComponentPropSchema,
  type UiNode,
} from './index';

const paint = { scalar: 'paint', swatchReference: true } as const;
const color: UiComponentPropSchema = { category: 'Style', type: 'color', colorDomain: paint };

const components: UiComponentMetaRegistry = {
  Box: {
    name: 'Box',
    category: 'component',
    directManifestNode: true,
    allowedChildren: [],
    props: {
      bg: color,
      hex: { category: 'Theme', type: 'color', colorDomain: { scalar: 'opaqueHex' } },
      colors: { category: 'Style', type: 'array', elementSchema: color },
      layers: {
        category: 'Style',
        type: 'array',
        itemSchema: [{ key: 'colors', schema: { ...color, type: 'array', elementSchema: color } }],
      },
      action: {
        category: 'Actions',
        type: 'action',
        fields: [{ key: 'color', schema: color }],
      },
      rows: { category: 'Data', type: 'array' },
      accessor: { category: 'Data', format: 'dataField', type: 'string' },
      cell: {
        category: 'Data',
        type: 'object',
        ref: 'cell',
        definitions: {
          cell: {
            type: 'object',
            discriminator: 'kind',
            variants: [
              { value: 'action', fields: [{ key: 'color', schema: color }] },
              {
                value: 'badge',
                fields: [{ key: 'color', schema: { format: 'dataField', type: 'string' } }],
              },
              {
                value: 'stack',
                fields: [
                  {
                    key: 'children',
                    schema: { type: 'array', elementSchema: { ref: 'cell', type: 'object' } },
                  },
                ],
              },
            ],
          },
        },
      },
    },
  },
};

const theme: ThemeConfig = {
  id: 'site',
  name: 'Site',
  light: { harmony: 'monochromatic', primaryColor: '#3366ff' },
  dark: { harmony: 'monochromatic', primaryColor: '#3366ff' },
  colors: {
    definitions: { accent: '#ff6600' },
    mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
  },
};
const accent = { color: 'accent', step: 500 } as const;
const gone = { color: 'gone', step: 500 } as const;

function box(props: Record<string, unknown>, extra: Partial<UiNode> = {}): UiNode {
  return { id: 'box', type: 'Box', props, ...extra };
}

function source(
  root: UiNode,
  overrides: Partial<ThemeColorReferenceSource> = {},
): ThemeColorReferenceSource {
  return {
    activeThemeId: 'site',
    themes: { site: theme },
    screens: { home: { id: 'home', name: 'Home', root } },
    ...overrides,
  };
}

function paths(value: ThemeColorReferenceSource): string[] {
  return findInvalidThemeColorReferences(value, components).map(
    ({ path, mode }) => `${mode}:${path}`,
  );
}

describe('public theme validation', () => {
  it('accepts canonical and legacy themes and rejects invalid ones', () => {
    const { colors: _colors, ...legacy } = theme;

    expect(isThemeConfig(theme)).toBe(true);
    expect(isThemeConfig(legacy)).toBe(true);
    expect(isThemeConfig({ ...theme, light: { harmony: 'nope', primaryColor: '#000000' } })).toBe(
      false,
    );
    expect(isThemeConfig({ ...theme, recipes: { components: { Box: { bg: gone } } } })).toBe(false);
  });
});

describe('component color reference integrity', () => {
  it('accepts existing definitions at every alpha and reports removed ones per mode', () => {
    const root = box({ colors: [0, 0.375, 1].map((alpha) => ({ ...accent, alpha })) });
    const { colors: _colors, ...removed } = theme;

    expect(paths(source(root))).toEqual([]);
    expect(paths(source(box({ bg: accent }), { themes: { site: removed } }))).toEqual([
      'light:props.bg',
      'dark:props.bg',
    ]);
    expect(paths(source(box({ bg: { ...accent, alpha: 2 } })))).toHaveLength(2);
  });

  it('reports generated swatches that a changed harmony no longer provides', () => {
    const root = box({ bg: { color: 'secondary', step: 500 } });
    const complementary = { harmony: 'complementary', primaryColor: '#3366ff' } as const;

    expect(paths(source(root, { themes: { site: { ...theme, light: complementary } } }))).toEqual([
      'dark:props.bg',
    ]);
  });
});

describe('component color reference paths', () => {
  it('follows declared nested, responsive, recursive, and slotted color paths', () => {
    const root = box(
      {
        bg: { base: accent, md: gone },
        layers: [{ colors: ['#000000', gone] }],
        action: { color: gone },
        cell: { kind: 'stack', children: [{ kind: 'action', color: gone }] },
        colors: { compact: [gone] },
      },
      { slots: { actions: [{ id: 'slot', type: 'Box', props: { bg: gone } }] } },
    );

    expect(new Set(paths(source(root)).map((entry) => entry.split(':')[1]))).toEqual(
      new Set([
        'props.bg.md',
        'props.layers[0].colors[1]',
        'props.action.color',
        'props.cell.children[0].color',
        'props.colors.compact[0]',
        'props.bg',
      ]),
    );
  });

  it('ignores data that no schema declares as a color', () => {
    const data = { color: 'gone', step: 500 };
    const root = box({
      rows: [data],
      accessor: 'color',
      cell: { color: 'status', kind: 'badge' },
      unknown: data,
    });

    expect(paths(source({ ...root, children: [{ id: 'x', type: 'Other', props: data }] }))).toEqual(
      [],
    );
  });

  it('rejects references that the color domain does not accept', () => {
    expect(
      findInvalidThemeColorReferences(source(box({ hex: accent })), components)[0]?.reason,
    ).toBe('reference-not-accepted');
  });
});

describe('component color reference scopes', () => {
  const plain: ThemeConfig = { ...theme, id: 'plain', colors: undefined };
  const themes = { site: theme, plain };

  it('limits a subtree to its pinned mode and selected registered theme', () => {
    const child = box({ bg: accent });
    const root = box({ mode: 'dark', themeId: 'plain' }, { id: 'root', children: [child] });
    const issues = findInvalidThemeColorReferences(source(root, { themes }), components);

    expect(issues.map(({ themeId, mode }) => [themeId, mode])).toEqual([['plain', 'dark']]);
    expect(paths(source(box({ themeId: 'missing', bg: accent }), { themes }))).toEqual([]);
  });

  it('checks literal binding alternatives and lifecycle values', () => {
    const value = source(box({}), {
      dataBindings: {
        box: {
          componentId: 'box',
          props: {
            colors: {
              value: { kind: 'array', items: [{ kind: 'literal', value: gone }] },
              loading: { state: 'loading', value: { kind: 'literal', value: [gone] } },
            },
          },
        },
      },
    });

    expect(paths(value)).toHaveLength(4);
  });
});
