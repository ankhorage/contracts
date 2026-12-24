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
  it('follows declared nested, recursive, and slotted color paths', () => {
    const root = box(
      {
        bg: gone,
        layers: [{ colors: ['#000000', gone] }],
        action: { color: gone },
        cell: { kind: 'stack', children: [{ kind: 'action', color: gone }] },
        colors: [gone],
      },
      { slots: { actions: [{ id: 'slot', type: 'Box', props: { bg: gone } }] } },
    );

    expect(new Set(paths(source(root)).map((entry) => entry.split(':')[1]))).toEqual(
      new Set([
        'props.layers[0].colors[1]',
        'props.action.color',
        'props.cell.children[0].color',
        'props.colors[0]',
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

function reasons(value: ThemeColorReferenceSource): string[] {
  return findInvalidThemeColorReferences(value, components)
    .filter(({ mode }) => mode === 'light')
    .map(({ path, reason }) => `${path}:${reason}`);
}

describe('unsupported color forms', () => {
  const responsive = { base: accent, md: accent };

  it('rejects breakpoint records and lists instead of unwrapping them', () => {
    const forms = [responsive, { base: '#000000' }, [accent], {}, null, 1, true];

    for (const bg of forms) {
      expect(reasons(source(box({ bg })))).toEqual(['props.bg:unsupported-color-value']);
    }

    for (const colors of [{ compact: [accent] }, { compact: '#000000' }]) {
      expect(reasons(source(box({ colors })))).toEqual(['props.colors:unsupported-color-value']);
    }

    expect(reasons(source(box({ colors: [responsive, [accent]] })))).toEqual([
      'props.colors[0]:unsupported-color-value',
      'props.colors[1]:unsupported-color-value',
    ]);
  });

  it('rejects responsive colors in nested, layered, and recursive schemas', () => {
    const layer = { colors: ['#000000'] };
    const root = box({
      layers: [{ colors: { base: ['#000000'] } }, { base: layer }],
      action: { base: { color: accent } },
      cell: { kind: 'stack', children: [{ compact: { color: accent, kind: 'action' } }] },
    });

    expect(reasons(source(root))).toEqual([
      'props.layers[0].colors:unsupported-color-value',
      'props.layers[1]:unsupported-color-value',
      'props.action:unsupported-color-value',
      'props.cell.children[0]:unsupported-color-value',
    ]);
    expect(reasons(source(box({ layers: { base: [layer] } })))).toEqual([
      'props.layers:unsupported-color-value',
    ]);
  });
});

describe('unsupported color sources', () => {
  it('rejects responsive bound colors, including runtime alternatives', () => {
    const read = { kind: 'state', path: { kind: 'literal', value: 'color' } } as const;
    const literal = { kind: 'literal', value: gone } as const;
    const bound = (fields: Record<string, typeof literal | typeof read>) =>
      source(box({}), {
        dataBindings: {
          box: { componentId: 'box', props: { bg: { value: { kind: 'object', fields } } } },
        },
      });

    for (const fields of [{ base: literal }, { base: read, md: read }]) {
      expect(reasons(bound(fields))).toEqual(['dataBindings.bg:unsupported-color-value']);
    }
  });

  it('leaves responsive values without colors untouched', () => {
    const root = box({
      rows: { base: [1], md: [2] },
      accessor: { base: 'name', md: 'title' },
      action: { base: { label: 'Open' } },
      cell: { compact: { color: 'status', kind: 'badge' } },
      spacing: { base: 's', md: 'l' },
    });

    expect(reasons(source(root))).toEqual([]);
  });

  it('accepts only the strings that the color domain declares', () => {
    expect(reasons(source(box({ hex: '#ff6600' })))).toEqual([]);
    expect(reasons(source(box({ hex: 'primary' })))).toEqual(['props.hex:unsupported-color-value']);
    expect(reasons(source(box({ bg: 'rebeccapurple' })))).toEqual([]);
  });

  it('rejects responsive recipe colors at the Theme boundary', () => {
    for (const bg of [{ base: accent, md: accent }, [accent]]) {
      expect(isThemeConfig({ ...theme, recipes: { components: { Box: { bg } } } })).toBe(false);
    }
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
