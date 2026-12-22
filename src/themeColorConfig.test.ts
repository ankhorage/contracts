import { describe, expect, it } from 'bun:test';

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

describe('ThemeConfig color configuration', () => {
  it('accepts independently generated and manual mappings through the manifest theme registry', () => {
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

  it('rejects ambiguous identifiers and non-opaque color definitions', () => {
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

  it('rejects dangling custom references, unknown roles, invalid steps, and unavailable swatches', () => {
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
});
