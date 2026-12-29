import {
  COLOR_HARMONY_CATALOG,
  COLOR_SWATCH_STEPS,
  DARK_SEMANTIC_COLOR_REFERENCES,
  DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS,
  isHexColor,
  LIGHT_SEMANTIC_COLOR_REFERENCES,
} from '@ankhorage/color-theory';
import { isRecord } from '@ankhorage/utility/object';

import type { ThemeColorSwatchReference, ThemeModeConfig } from '../types.js';

const COLOR_SWATCH_STEP_SET = new Set<number>(COLOR_SWATCH_STEPS);
const SEMANTIC_COLOR_TOKEN_SET = new Set<string>([
  ...Object.keys(LIGHT_SEMANTIC_COLOR_REFERENCES),
  ...Object.keys(DARK_SEMANTIC_COLOR_REFERENCES),
]);
const PALETTE_ROLE_SET = new Set<string>([
  ...COLOR_HARMONY_CATALOG.flatMap(({ roles }) => roles),
  'neutral',
]);
const STATUS_ROLE_SET = new Set<string>(Object.keys(DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS));
const GENERATED_SWATCH_ID_SET = new Set<string>([...PALETTE_ROLE_SET, ...STATUS_ROLE_SET]);
const THEME_COLOR_MAPPING_TARGET_SET = new Set<string>([
  ...SEMANTIC_COLOR_TOKEN_SET,
  ...GENERATED_SWATCH_ID_SET,
  'error',
]);
const RESERVED_THEME_COLOR_DEFINITION_ID_SET = new Set<string>(THEME_COLOR_MAPPING_TARGET_SET);
const THEME_COLOR_DEFINITION_ID_PATTERN = /^[a-z][a-z0-9-]*$/u;
const NAVIGATION_ROLE_SET = new Set<string>([
  'background',
  'disabled',
  'divider',
  'focus',
  'foreground',
  'hover',
  'pressed',
  'selected',
]);

/*** Validate optional navigation role swatches in each theme mode. */
export function isThemeNavigationMapping(
  value: unknown,
  colors: unknown,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  if (value === undefined) return true;
  if (!isRecord(value) || !hasOnlyKeys(value, ['light', 'dark'])) return false;

  const definitions =
    isRecord(colors) && isThemeColorDefinitions(colors.definitions) ? colors.definitions : {};

  return (
    isThemeNavigationModeMapping(value.light, definitions, light) &&
    isThemeNavigationModeMapping(value.dark, definitions, dark)
  );
}

/*** Check authored navigation roles against the same swatches as manual theme color roles. */
function isThemeNavigationModeMapping(
  value: unknown,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): boolean {
  return (
    value === undefined ||
    (isRecord(value) &&
      Object.entries(value).every(
        ([role, reference]) =>
          NAVIGATION_ROLE_SET.has(role) &&
          isThemeColorSwatchReference(reference, definitions, mode),
      ))
  );
}

/*** Validate optional color mappings and recipe references for one complete Theme configuration. */
export function isThemeColorConfiguration(
  colors: unknown,
  recipes: unknown,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  const definitions =
    colors === undefined
      ? {}
      : isRecord(colors) && isThemeColorDefinitions(colors.definitions)
        ? colors.definitions
        : null;

  return (
    definitions !== null &&
    (colors === undefined || isThemeColorConfig(colors, definitions, light, dark)) &&
    (recipes === undefined || isThemeRecipeOverrides(recipes, definitions, light, dark))
  );
}

/*** Validate named opaque anchors and independent light/dark color mapping strategies. */
function isThemeColorConfig(
  value: unknown,
  definitions: Record<string, string>,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['definitions', 'mapping']) &&
    isThemeColorMapping(value.mapping, definitions, light, dark)
  );
}

/*** Validate unambiguous custom color names and exact opaque hexadecimal anchors. */
function isThemeColorDefinitions(value: unknown): value is Record<string, string> {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, color]) =>
        THEME_COLOR_DEFINITION_ID_PATTERN.test(name) &&
        !RESERVED_THEME_COLOR_DEFINITION_ID_SET.has(name) &&
        typeof color === 'string' &&
        isHexColor(color),
    )
  );
}

/*** Validate both color modes so each selects generated defaults or explicit swatches independently. */
function isThemeColorMapping(
  value: unknown,
  definitions: Record<string, string>,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['dark', 'light']) &&
    isThemeColorModeMapping(value.light, definitions, light) &&
    isThemeColorModeMapping(value.dark, definitions, dark)
  );
}

/*** Validate a mode strategy without accepting unrecognized manual mapping fields. */
function isThemeColorModeMapping(
  value: unknown,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): boolean {
  if (!isRecord(value) || typeof value.strategy !== 'string') return false;

  if (value.strategy === 'generated') return hasOnlyKeys(value, ['strategy']);

  return (
    value.strategy === 'manual' &&
    hasOnlyKeys(value, ['roles', 'strategy']) &&
    isThemeColorManualRoleMappings(value.roles, definitions, mode)
  );
}

/*** Validate manual semantic, palette, and status selections against known generated or custom swatches. */
function isThemeColorManualRoleMappings(
  value: unknown,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    !(Object.hasOwn(value, 'danger') && Object.hasOwn(value, 'error')) &&
    Object.entries(value).every(
      ([role, reference]) =>
        THEME_COLOR_MAPPING_TARGET_SET.has(role) &&
        isThemeColorSwatchReference(reference, definitions, mode) &&
        // The semantic background is the root backdrop: nothing exists behind it to blend with.
        (role !== 'background' || reference.alpha === undefined || reference.alpha === 1),
    )
  );
}

/*** Validate a complete swatch selection rather than an isolated rendered color override. */
function isThemeColorSwatchReference(
  value: unknown,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): value is ThemeColorSwatchReference {
  return (
    isRecord(value) &&
    value.color !== undefined &&
    value.step !== undefined &&
    isPossibleThemeColorSwatchReference(value, definitions, mode)
  );
}

/***
 * Check the known parts of a swatch selection. A `color` or `step` that is present but `undefined`
 * is only known at runtime and cannot disprove the selection.
 */
export function isPossibleThemeColorSwatchReference(
  value: Record<string, unknown>,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): boolean {
  return (
    hasOnlyKeys(value, ['alpha', 'color', 'step']) &&
    Object.hasOwn(value, 'color') &&
    Object.hasOwn(value, 'step') &&
    (value.color === undefined ||
      (typeof value.color === 'string' &&
        (isGeneratedSwatch(value.color, mode) || Object.hasOwn(definitions, value.color)))) &&
    (value.step === undefined ||
      (typeof value.step === 'number' && COLOR_SWATCH_STEP_SET.has(value.step))) &&
    (value.alpha === undefined ||
      (typeof value.alpha === 'number' &&
        Number.isFinite(value.alpha) &&
        value.alpha >= 0 &&
        value.alpha <= 1))
  );
}

/*** Validate recipe overrides without accepting arbitrary object-valued fields. */
function isThemeRecipeOverrides(
  value: unknown,
  definitions: Record<string, string>,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['components', 'patterns']) &&
    (value.components === undefined ||
      isThemeRecipeOverrideGroups(value.components, definitions, light, dark)) &&
    (value.patterns === undefined ||
      isThemeRecipeOverrideGroups(value.patterns, definitions, light, dark))
  );
}

/*** Validate one recipe group as named boolean, string, or canonical color-reference fields. */
function isThemeRecipeOverrideGroups(
  value: unknown,
  definitions: Record<string, string>,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    Object.values(value).every(
      (fields) =>
        isRecord(fields) &&
        Object.values(fields).every(
          (field) =>
            typeof field === 'boolean' ||
            typeof field === 'string' ||
            (isThemeColorSwatchReference(field, definitions, light) &&
              isThemeColorSwatchReference(field, definitions, dark)),
        ),
    )
  );
}

/*** Check that a generated swatch reference exists in the current mode. */
function isGeneratedSwatch(value: string, mode: ThemeModeConfig): boolean {
  return (
    STATUS_ROLE_SET.has(value) ||
    value === 'neutral' ||
    COLOR_HARMONY_CATALOG.some(
      (harmony) => harmony.id === mode.harmony && harmony.roles.some((role) => role === value),
    )
  );
}

/*** Reject fields outside a closed portable configuration shape. */
function hasOnlyKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return Object.keys(value).every((key) => keys.includes(key));
}
