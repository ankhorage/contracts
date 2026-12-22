import { expect, test } from 'bun:test';

import { COLOR_HARMONIES, COLOR_SWATCH_STEPS } from '@ankhorage/color-theory';

import { STRUCTURE_DESCRIPTOR } from './structure/generated.js';

test('publishes ThemeConfig and canonical Theme authoring semantics', () => {
  expect(STRUCTURE_DESCRIPTOR.roots['theme-config']).toBe('ThemeConfig');

  expect(STRUCTURE_DESCRIPTOR.descriptors.ThemeModeConfig.descriptor.fields).toEqual({
    harmony: {
      value: {
        kind: 'enum',
        values: [...COLOR_HARMONIES].sort(),
      },
    },
    primaryColor: {
      value: { kind: 'scalar', type: 'string' },
    },
  });

  const numericMap = {
    kind: 'value-map',
    key: { kind: 'scalar', type: 'string' },
    value: { kind: 'scalar', type: 'number' },
  } as const;
  const globalTokens = STRUCTURE_DESCRIPTOR.descriptors.ThemeGlobalTokenOverrides.descriptor.fields;

  expect(globalTokens.spacing.value).toEqual(numericMap);
  expect(globalTokens.radii.value).toEqual(numericMap);
  expect(globalTokens.shadows.value).toEqual(numericMap);

  const typography =
    STRUCTURE_DESCRIPTOR.descriptors.ThemeTypographyTokenOverrides.descriptor.fields;
  expect(typography.sizes.value).toEqual(numericMap);
  expect(typography.weights.value).toEqual({
    kind: 'value-map',
    key: { kind: 'scalar', type: 'string' },
    value: { kind: 'scalar', type: 'string' },
  });
  expect(typography.headings.value).toEqual({
    kind: 'value-map',
    key: { kind: 'scalar', type: 'string' },
    value: { id: 'ThemeTypographyHeadingOverrides', kind: 'ref' },
  });
});

test('publishes editable canonical color anchors and strategy mappings', () => {
  expect(STRUCTURE_DESCRIPTOR.descriptors.ThemeColorConfig.descriptor.fields).toEqual({
    definitions: {
      value: {
        kind: 'value-map',
        key: { kind: 'scalar', type: 'string' },
        value: { kind: 'scalar', type: 'string' },
      },
    },
    mapping: { value: { id: 'ThemeColorMapping', kind: 'ref' } },
  });
  expect(STRUCTURE_DESCRIPTOR.descriptors.ThemeColorModeMapping.descriptor).toEqual({
    kind: 'union',
    discriminator: 'strategy',
    variants: [
      { id: 'ThemeColorGeneratedMapping', kind: 'ref' },
      { id: 'ThemeColorManualMapping', kind: 'ref' },
    ],
  });
});

test('publishes the Color Theory semantic and palette roles with canonical swatch steps', () => {
  expect(
    Object.keys(STRUCTURE_DESCRIPTOR.descriptors.ThemeColorManualRoleMappings.descriptor.fields),
  ).toEqual([
    'action',
    'actionEmphasis',
    'background',
    'border',
    'brand',
    'brandEmphasis',
    'danger',
    'disabledBg',
    'disabledText',
    'divider',
    'error',
    'info',
    'neutral',
    'primary',
    'quaternary',
    'secondary',
    'success',
    'surface',
    'surfaceRaised',
    'tertiary',
    'text',
    'textMuted',
    'warning',
  ]);
  expect(STRUCTURE_DESCRIPTOR.descriptors.ThemeColorSwatchReference.descriptor.fields).toEqual({
    alpha: { optional: true, value: { kind: 'scalar', type: 'number' } },
    color: { value: { kind: 'scalar', type: 'string' } },
    step: {
      value: {
        kind: 'enum',
        values: [...COLOR_SWATCH_STEPS].sort(),
      },
    },
  });
});
