import { COLOR_HARMONIES } from '@ankhorage/color-theory';
import { isRecord } from '@ankhorage/utility/object';

import type { ThemeConfig, ThemeModeConfig } from '../types.js';

import { isThemeColorConfiguration, isThemeNavigationMapping } from './themeColors.js';

const COLOR_HARMONY_SET = new Set<string>(COLOR_HARMONIES);

/*** Validate one Theme: identity, light and dark modes, color mappings, and recipe references. */
export function isThemeConfig(value: unknown): value is ThemeConfig {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    isThemeModeConfig(value.light) &&
    isThemeModeConfig(value.dark) &&
    isThemeColorConfiguration(value.colors, value.recipes, value.light, value.dark) &&
    isThemeNavigationMapping(value.navigation, value.colors, value.light, value.dark)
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
