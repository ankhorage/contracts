import { expect, test } from 'bun:test';

import { isThemeRegistry } from './appManifest/screens.js';

const generatedThemeModes = {
  dark: { harmony: 'analogous', primaryColor: '#6699ff' },
  light: { harmony: 'analogous', primaryColor: '#3366ff' },
};

function createThemeRegistry(colors: unknown): Record<string, unknown> {
  return {
    default: {
      id: 'default',
      name: 'Default',
      ...generatedThemeModes,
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
      Button: { background: { alpha: 0.5, color: 'red', step: 500 }, disabled: false },
    },
    patterns: { Hero: { variant: 'editorial' } },
  };

  expect(isThemeRegistry(JSON.parse(JSON.stringify(registry)))).toBe(true);
  theme.recipes = { components: { Button: { background: { arbitrary: 'object' } } } };
  expect(isThemeRegistry(registry)).toBe(false);
});

test('ThemeConfig color configuration rejects ambiguous identifiers and non-opaque color definitions', () => {
  const invalidDefinitions = [{ primary: '#D9333A' }, { Red: '#D9333A' }, { red: '#D9333A80' }];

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
