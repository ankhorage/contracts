import { expect, test } from 'bun:test';

import { isThemeRegistry } from './appManifest/screens.js';
import { STRUCTURE_DESCRIPTOR } from './structure/generated.js';
import type { ThemeRecipeOverrideValue } from './theme.js';
import type { ThemeColorManualRoleMappings } from './types.js';
import type { UiComponentColorValue } from './ui.js';

const MODES = ['light', 'dark'] as const;

function createThemeRegistry(
  mode: (typeof MODES)[number],
  roles: Record<string, unknown>,
  recipes?: unknown,
): Record<string, unknown> {
  return {
    default: {
      id: 'default',
      name: 'Default',
      light: { harmony: 'analogous', primaryColor: '#3366ff' },
      dark: { harmony: 'analogous', primaryColor: '#6699ff' },
      colors: {
        definitions: { navy: '#002D5B' },
        mapping: {
          light: { strategy: 'generated' },
          dark: { strategy: 'generated' },
          [mode]: { strategy: 'manual', roles },
        },
      },
      recipes,
    },
  };
}

test.each(MODES)('accepts an opaque root background mapping in %s mode', (mode) => {
  for (const opacity of [{}, { alpha: 1 }]) {
    const background = { color: 'navy', step: 500, ...opacity };

    expect(isThemeRegistry(createThemeRegistry(mode, { background }))).toBe(true);
  }
});

test.each(MODES)('rejects a transparent root background mapping in %s mode', (mode) => {
  for (const alpha of [0, 0.375, 0.999]) {
    for (const color of ['navy', 'primary', 'neutral']) {
      const background = { alpha, color, step: 500 };

      expect(isThemeRegistry(createThemeRegistry(mode, { background }))).toBe(false);
    }
  }
});

test.each(MODES)('keeps alpha on other semantic and palette mappings in %s mode', (mode) => {
  const reference = { alpha: 0.375, color: 'navy', step: 500 };

  for (const role of ['surface', 'surfaceRaised', 'text', 'primary', 'neutral', 'danger']) {
    expect(isThemeRegistry(createThemeRegistry(mode, { [role]: reference }))).toBe(true);
  }
});

test.each(MODES)('keeps alpha on background recipe overrides in %s mode', (mode) => {
  const fields = { background: { alpha: 0, color: 'navy', step: 500 } };

  expect(
    isThemeRegistry(
      createThemeRegistry(mode, {}, { components: { card: fields }, patterns: { hero: fields } }),
    ),
  ).toBe(true);
});

test('types the root background mapping as opaque without narrowing other roles', () => {
  const roles = {
    background: { alpha: 1, color: 'navy', step: 500 },
    surface: { alpha: 0.5, color: 'navy', step: 500 },
  } satisfies ThemeColorManualRoleMappings;
  const transparent: ThemeColorManualRoleMappings = {
    // @ts-expect-error The root background mapping cannot be transparent.
    background: { alpha: 0.5, color: 'navy', step: 500 },
  };

  expect([roles.surface.alpha, transparent.background?.color]).toEqual([0.5, 'navy']);
});

test('keeps alpha on recipe and component color value types', () => {
  const reference = { alpha: 0.5, color: 'navy', step: 500 } as const;
  const recipe: ThemeRecipeOverrideValue = reference;
  const component: UiComponentColorValue = reference;

  expect([recipe, component]).toEqual([reference, reference]);
});

test('narrows only the root background descriptor to opaque alpha', () => {
  const { descriptors } = STRUCTURE_DESCRIPTOR;
  const mappings = descriptors.ThemeColorManualRoleMappings.descriptor.fields;

  expect(mappings.background.value.id).toBe('ThemeOpaqueColorSwatchReference');
  expect(mappings.surface.value.id).toBe('ThemeColorSwatchReference');
  expect(descriptors.ThemeOpaqueColorSwatchReference.descriptor.fields.alpha.value).toEqual({
    kind: 'enum',
    values: [1],
  });
  expect(descriptors.ThemeColorSwatchReference.descriptor.fields.alpha.value).toEqual({
    kind: 'scalar',
    type: 'number',
  });
});
