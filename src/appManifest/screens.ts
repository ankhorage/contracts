import {
  COLOR_HARMONIES,
  COLOR_HARMONY_CATALOG,
  COLOR_SWATCH_STEPS,
  DARK_SEMANTIC_COLOR_REFERENCES,
  isHexColor,
  LIGHT_SEMANTIC_COLOR_REFERENCES,
} from '@ankhorage/color-theory';
import { isSerializableSet } from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';
import { isOptionalString } from '@ankhorage/utility/string';

import { isMediaAssetReference } from '../media.js';
import { ANKHORAGE_CAPABILITY_NAMES, ANKHORAGE_PERMISSION_NAMES } from '../requirements.js';
import { APP_CATEGORIES, type ThemeModeConfig, type ThemeRegistry } from '../types.js';

import { isBindingExpression, isScreenDataLoaderDefinition } from './bindings.js';
import { isStatusBarSpec } from './statusBar.js';

export { isAppNavigatorManifest } from './navigator.js';

const APP_CATEGORY_SET = new Set<string>(APP_CATEGORIES);
const COLOR_HARMONY_SET = new Set<string>(COLOR_HARMONIES);
const COLOR_SWATCH_STEP_SET = new Set<number>(COLOR_SWATCH_STEPS);
const SEMANTIC_COLOR_TOKEN_SET = new Set<string>([
  ...Object.keys(LIGHT_SEMANTIC_COLOR_REFERENCES),
  ...Object.keys(DARK_SEMANTIC_COLOR_REFERENCES),
]);
const PALETTE_ROLE_SET = new Set<string>([
  ...Object.values(LIGHT_SEMANTIC_COLOR_REFERENCES).map(({ role }) => role),
  ...Object.values(DARK_SEMANTIC_COLOR_REFERENCES).map(({ role }) => role),
]);
const THEME_COLOR_ROLE_SET = new Set<string>([...SEMANTIC_COLOR_TOKEN_SET, ...PALETTE_ROLE_SET]);
const THEME_COLOR_DEFINITION_ID_PATTERN = /^[a-z][a-z0-9-]*$/u;
const SPLASH_SCREEN_RESIZE_MODE_SET = new Set<string>(['contain', 'cover', 'native']);
const PERMISSION_NAME_SET = new Set<string>(ANKHORAGE_PERMISSION_NAMES);
const CAPABILITY_NAME_SET = new Set<string>(ANKHORAGE_CAPABILITY_NAMES);

/*** Validate application identity and optional authored metadata. */
export function isManifestMetadata(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    typeof value.slug === 'string' &&
    typeof value.version === 'string' &&
    typeof value.category === 'string' &&
    APP_CATEGORY_SET.has(value.category) &&
    typeof value.themeId === 'string' &&
    isOptionalString(value.created) &&
    isOptionalString(value.updated)
  );
}

/*** Validate theme identity and its required light and dark modes. */
function isThemeConfig(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    isThemeModeConfig(value.light) &&
    isThemeModeConfig(value.dark) &&
    (value.colors === undefined || isThemeColorConfig(value.colors, value.light, value.dark)) &&
    (value.recipes === undefined ||
      isThemeRecipeOverrides(
        value.recipes,
        isRecord(value.colors) && isThemeColorDefinitions(value.colors.definitions)
          ? value.colors.definitions
          : {},
        value.light,
        value.dark,
      ))
  );
}

/*** Validate named opaque anchors and independent light/dark color mapping strategies. */
function isThemeColorConfig(
  value: unknown,
  light: ThemeModeConfig,
  dark: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['definitions', 'mapping']) &&
    isThemeColorDefinitions(value.definitions) &&
    isThemeColorMapping(value.mapping, value.definitions, light, dark)
  );
}

/*** Validate unambiguous custom color names and exact opaque hexadecimal anchors. */
function isThemeColorDefinitions(value: unknown): value is Record<string, string> {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, color]) =>
        THEME_COLOR_DEFINITION_ID_PATTERN.test(name) &&
        !PALETTE_ROLE_SET.has(name) &&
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

/*** Validate manual semantic and palette selections against known generated or custom swatches. */
function isThemeColorManualRoleMappings(
  value: unknown,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([role, reference]) =>
        THEME_COLOR_ROLE_SET.has(role) && isThemeColorSwatchReference(reference, definitions, mode),
    )
  );
}

/*** Validate a complete swatch selection rather than an isolated rendered color override. */
function isThemeColorSwatchReference(
  value: unknown,
  definitions: Record<string, string>,
  mode: ThemeModeConfig,
): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['alpha', 'color', 'step']) &&
    typeof value.color === 'string' &&
    (isGeneratedPaletteRole(value.color, mode) || Object.hasOwn(definitions, value.color)) &&
    typeof value.step === 'number' &&
    COLOR_SWATCH_STEP_SET.has(value.step) &&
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

/*** Check that a palette-role reference exists in the current mode's generated swatches. */
function isGeneratedPaletteRole(value: string, mode: ThemeModeConfig): boolean {
  return (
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

/*** Validate themes in the authored theme registry and require registry keys to match theme identity. */
export function isThemeRegistry(value: unknown): value is ThemeRegistry {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([registryKey, theme]) => isThemeConfig(theme) && isRecord(theme) && registryKey === theme.id,
    )
  );
}

/*** Validate screens in the authored screen registry. */
export function isScreenRegistry(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([registryKey, screen]) =>
        isScreenSpec(screen) && isRecord(screen) && registryKey === screen.id,
    )
  );
}

/*** Validate optional light and dark splash-screen configuration. */
export function isSplashScreenSpec(value: unknown): boolean {
  return (
    isSplashScreenModeSpec(value) &&
    isRecord(value) &&
    (value.dark === undefined || isSplashScreenModeSpec(value.dark))
  );
}

/*** Validate the primary color and supported color harmony of a theme mode. */
function isThemeModeConfig(value: unknown): value is ThemeModeConfig {
  return (
    isRecord(value) &&
    typeof value.primaryColor === 'string' &&
    typeof value.harmony === 'string' &&
    COLOR_HARMONY_SET.has(value.harmony)
  );
}

/*** Validate an authored component node and its nested children. */
function isUiNode(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.type === 'string' &&
    isOptionalString(value.alias) &&
    (value.props === undefined || isRecord(value.props)) &&
    (value.style === undefined || isRecord(value.style)) &&
    (value.repeat === undefined || isUiNodeRepeatSpec(value.repeat)) &&
    (value.slots === undefined || isUiNodeSlots(value.slots)) &&
    (value.children === undefined ||
      (Array.isArray(value.children) && value.children.every(isUiNode)))
  );
}

/*** Validate named slots as non-empty names mapped to ordered component nodes. */
function isUiNodeSlots(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, nodes]) => name.length > 0 && Array.isArray(nodes) && nodes.every(isUiNode),
    )
  );
}

/*** Validate repeat source and item binding configuration. */
function isUiNodeRepeatSpec(value: unknown): boolean {
  return (
    isRecord(value) &&
    isBindingExpression(value.source) &&
    isOptionalString(value.itemAlias) &&
    isOptionalString(value.keyPath) &&
    (value.empty === undefined || (Array.isArray(value.empty) && value.empty.every(isUiNode)))
  );
}

/*** Validate screen identity, root component and optional requirements. */
function isScreenSpec(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    isOptionalString(value.title) &&
    isOptionalString(value.description) &&
    (value.dataLoaders === undefined ||
      (Array.isArray(value.dataLoaders) &&
        value.dataLoaders.every(isScreenDataLoaderDefinition))) &&
    (value.requires === undefined || isScreenRequirements(value.requires)) &&
    (value.statusBar === undefined || isStatusBarSpec(value.statusBar)) &&
    isUiNode(value.root)
  );
}

/*** Validate one splash-screen appearance configuration. */
function isSplashScreenModeSpec(value: unknown): boolean {
  return (
    isRecord(value) &&
    (value.image === undefined || isMediaAssetReference(value.image)) &&
    (value.imageWidth === undefined || typeof value.imageWidth === 'number') &&
    (value.resizeMode === undefined ||
      (typeof value.resizeMode === 'string' &&
        SPLASH_SCREEN_RESIZE_MODE_SET.has(value.resizeMode))) &&
    isOptionalString(value.backgroundColor)
  );
}

/*** Validate screen capability and permission requirements. */
function isScreenRequirements(value: unknown): boolean {
  return (
    isRecord(value) &&
    (value.permissions === undefined || isRequirementSet(value.permissions, PERMISSION_NAME_SET)) &&
    (value.capabilities === undefined || isRequirementSet(value.capabilities, CAPABILITY_NAME_SET))
  );
}

/*** Validate unordered requirement membership against the supported capability or permission names. */
function isRequirementSet(value: unknown, allowedNames: ReadonlySet<string>): boolean {
  return isSerializableSet(value) && Object.keys(value).every((name) => allowedNames.has(name));
}
