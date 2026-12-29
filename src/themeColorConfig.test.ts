import { expect, test } from 'bun:test';

import {
  COLOR_HARMONY_CATALOG,
  DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS,
  LIGHT_SEMANTIC_COLOR_REFERENCES,
} from '@ankhorage/color-theory';

import { isThemeRegistry } from './appManifest/screens.js';

test('navigation roles accept canonical swatches per mode and preserve themes without mappings', () => {
  const base = createThemeRegistry(undefined);
  const theme = base.default as Record<string, unknown>;
  const navigation = {
    light: {
      background: { color: 'primary', step: 500 },
      selected: { color: 'accent', step: 600 },
    },
    dark: { foreground: { alpha: 0.75, color: 'neutral', step: 100 } },
  };

  expect(isThemeRegistry(base)).toBe(true);
  expect(isThemeRegistry({ default: { ...theme, navigation: { light: navigation.light } } })).toBe(
    false,
  );
  expect(isThemeRegistry({ default: { ...theme, navigation } })).toBe(false);

  const colors = {
    definitions: { accent: '#ff6600' },
    mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
  };
  expect(isThemeRegistry({ default: { ...theme, colors, navigation } })).toBe(true);

  for (const invalid of [
    { light: { unknown: { color: 'primary', step: 500 } } },
    { light: { selected: { color: 'missing', step: 500 } } },
    { light: { selected: { color: 'accent', step: 999 } } },
    { light: { selected: '#ff6600' } },
    { light: { selected: { color: 'accent', extra: true, step: 500 } } },
    { light: {}, other: {} },
  ]) {
    expect(isThemeRegistry({ default: { ...theme, colors, navigation: invalid } })).toBe(false);
  }
});

const generatedThemeModes = {
  dark: { harmony: 'analogous', primaryColor: '#6699ff' },
  light: { harmony: 'analogous', primaryColor: '#3366ff' },
};

function createThemeRegistry(
  colors: unknown,
  modes: typeof generatedThemeModes = generatedThemeModes,
): Record<string, unknown> {
  return {
    default: {
      id: 'default',
      name: 'Default',
      ...modes,
      colors,
    },
  };
}

test('ThemeConfig color configuration accepts independently generated and manual mappings through the manifest theme registry', () => {
  const colors = {
    definitions: { navy: '#002D5B', red: '#D9333A', slate: '#3E4858' },
    mapping: {
      light: {
        strategy: 'manual',
        roles: { primary: { color: 'red', step: 500 }, text: { color: 'slate', step: 500 } },
      },
      dark: { strategy: 'generated' },
    },
  };

  expect(isThemeRegistry(createThemeRegistry(JSON.parse(JSON.stringify(colors))))).toBe(true);
});

test('ThemeConfig color configuration accepts every manual mapping target independently of harmony', () => {
  const mappingTargets = [
    ...Object.keys(LIGHT_SEMANTIC_COLOR_REFERENCES),
    ...new Set(COLOR_HARMONY_CATALOG.flatMap(({ roles }) => roles)),
    'neutral',
    ...Object.keys(DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS),
    'error',
  ];
  const roles = Object.fromEntries(
    mappingTargets
      .filter((role) => role !== 'danger' && role !== 'background')
      .map((role) => [role, { alpha: 0.375, color: 'red', step: 500 }]),
  );

  expect(
    isThemeRegistry(
      createThemeRegistry({
        definitions: { red: '#D9333A' },
        mapping: {
          light: { strategy: 'manual', roles },
          dark: { strategy: 'generated' },
        },
      }),
    ),
  ).toBe(true);
  expect(
    isThemeRegistry(
      createThemeRegistry({
        definitions: { red: '#D9333A' },
        mapping: {
          light: { strategy: 'manual', roles: { danger: { color: 'red', step: 500 } } },
          dark: { strategy: 'generated' },
        },
      }),
    ),
  ).toBe(true);
});

test('ThemeConfig color configuration only accepts harmony swatches generated for each mode and always accepts generated status swatches', () => {
  const paletteRoles = [...new Set(COLOR_HARMONY_CATALOG.flatMap(({ roles }) => roles))];
  const statusRoles = Object.keys(DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS);

  for (const harmony of COLOR_HARMONY_CATALOG) {
    const availableSources = [...harmony.roles, 'neutral', ...statusRoles];
    const unavailableSources = paletteRoles.filter((role) => !harmony.roles.includes(role));

    for (const color of availableSources) {
      expect(
        isThemeRegistry(
          createThemeRegistry(
            {
              definitions: {},
              mapping: {
                light: { strategy: 'manual', roles: { primary: { color, step: 500 } } },
                dark: { strategy: 'generated' },
              },
            },
            { ...generatedThemeModes, light: { harmony: harmony.id, primaryColor: '#3366ff' } },
          ),
        ),
      ).toBe(true);
    }

    for (const color of unavailableSources) {
      expect(
        isThemeRegistry(
          createThemeRegistry(
            {
              definitions: {},
              mapping: {
                light: { strategy: 'manual', roles: { primary: { color, step: 500 } } },
                dark: { strategy: 'generated' },
              },
            },
            { ...generatedThemeModes, light: { harmony: harmony.id, primaryColor: '#3366ff' } },
          ),
        ),
      ).toBe(false);
    }
  }
});

test('ThemeConfig color configuration preserves omitted, transparent, fractional, and opaque alpha on individual swatch references', () => {
  const colors = (alpha?: number) => ({
    definitions: { red: '#D9333A' },
    mapping: {
      light: {
        strategy: 'manual',
        roles: {
          primary: { color: 'red', step: 500, ...(alpha === undefined ? {} : { alpha }) },
        },
      },
      dark: { strategy: 'generated' },
    },
  });

  expect(isThemeRegistry(createThemeRegistry(colors()))).toBe(true);
  for (const alpha of [0, 0.375, 1]) {
    const value = colors(alpha);
    expect(isThemeRegistry(createThemeRegistry(JSON.parse(JSON.stringify(value))))).toBe(true);
    expect(JSON.parse(JSON.stringify(value))).toEqual(value);
  }
});

test('ThemeConfig color configuration rejects invalid alpha rather than clamping or coercing it', () => {
  for (const alpha of [-0.01, 1.01, Infinity, NaN, '0.5', null]) {
    expect(
      isThemeRegistry(
        createThemeRegistry({
          definitions: { red: '#D9333A' },
          mapping: {
            light: { strategy: 'manual', roles: { primary: { alpha, color: 'red', step: 500 } } },
            dark: { strategy: 'generated' },
          },
        }),
      ),
    ).toBe(false);
  }
});

test('ThemeConfig color configuration accepts canonical color references in recipes and rejects arbitrary object recipe values', () => {
  const registry = createThemeRegistry({
    definitions: { red: '#D9333A' },
    mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
  });
  const theme = registry.default as Record<string, unknown>;
  theme.recipes = {
    components: {
      Button: { background: { alpha: 0.5, color: 'danger', step: 500 }, disabled: false },
    },
    patterns: { Hero: { variant: 'editorial' } },
  };

  expect(isThemeRegistry(JSON.parse(JSON.stringify(registry)))).toBe(true);
  theme.recipes = { components: { Button: { background: { arbitrary: 'object' } } } };
  expect(isThemeRegistry(registry)).toBe(false);
});

test('ThemeConfig color configuration reserves canonical generated identifiers and non-opaque color definitions', () => {
  const reservedIdentifiers = [
    ...Object.keys(LIGHT_SEMANTIC_COLOR_REFERENCES),
    ...new Set(COLOR_HARMONY_CATALOG.flatMap(({ roles }) => roles)),
    'neutral',
    ...Object.keys(DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS),
    'error',
  ];
  const invalidDefinitions = [
    ...reservedIdentifiers.map((identifier) => ({ [identifier]: '#D9333A' })),
    { Red: '#D9333A' },
    { red: '#D9333A80' },
  ];

  for (const definitions of invalidDefinitions) {
    expect(
      isThemeRegistry(
        createThemeRegistry({
          definitions,
          mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
        }),
      ),
    ).toBe(false);
  }
});

test('ThemeConfig color configuration keeps error as a mutually exclusive danger mapping alias', () => {
  const mappingFor = (role: 'danger' | 'error') => ({
    definitions: { red: '#D9333A' },
    mapping: {
      light: { strategy: 'manual', roles: { [role]: { color: 'red', step: 500 } } },
      dark: { strategy: 'generated' },
    },
  });

  expect(isThemeRegistry(createThemeRegistry(mappingFor('danger')))).toBe(true);
  expect(isThemeRegistry(createThemeRegistry(mappingFor('error')))).toBe(true);
  expect(
    isThemeRegistry(
      createThemeRegistry({
        definitions: { red: '#D9333A' },
        mapping: {
          light: {
            strategy: 'manual',
            roles: {
              danger: { color: 'red', step: 500 },
              error: { color: 'red', step: 500 },
            },
          },
          dark: { strategy: 'generated' },
        },
      }),
    ),
  ).toBe(false);
  expect(
    isThemeRegistry(
      createThemeRegistry({
        definitions: {},
        mapping: {
          light: { strategy: 'manual', roles: { primary: { color: 'error', step: 500 } } },
          dark: { strategy: 'generated' },
        },
      }),
    ),
  ).toBe(false);
});

test('ThemeConfig color configuration rejects dangling custom references, unknown roles, invalid steps, and unavailable swatches', () => {
  const invalidRoles = [
    { text: { color: 'missing', step: 500 } },
    { accent: { color: 'red', step: 500 } },
    { text: { color: 'red', step: 550 } },
    { text: { color: 'quaternary', step: 500 } },
  ];

  for (const roles of invalidRoles) {
    expect(
      isThemeRegistry(
        createThemeRegistry({
          definitions: { red: '#D9333A' },
          mapping: { light: { strategy: 'manual', roles }, dark: { strategy: 'generated' } },
        }),
      ),
    ).toBe(false);
  }
});
