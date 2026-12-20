import { isStringArray } from '@ankhorage/utility/array';
import { isRecord } from '@ankhorage/utility/object';

import { isInfraManifest } from '../infra/isInfraManifest.js';
import type { AppRequirements } from '../requirements.js';
import type { AppManifest } from '../types.js';

import { isComponentDataBindingRegistry } from './bindings.js';
import { APP_MANIFEST_KEY_POLICY } from './constants.js';
import { isDataSourceRegistry } from './dataSources.js';
import { isAppDeployManifest } from './deploy.js';
import { isDeviceAuthenticationPolicy } from './deviceAuthentication.js';
import { isAppStateSpec } from './isAppStateSpec.js';
import { isAppLocalStoresManifest } from './localStores.js';
import { isMediaManifest } from './media.js';
import {
  isAppNavigatorManifest,
  isManifestMetadata,
  isScreenRegistry,
  isSplashScreenSpec,
  isThemeRegistry,
} from './screens.js';
import { isStatusBarSpec } from './statusBar.js';

/*** Return whether an unknown value satisfies the canonical AppManifest shape. */
export function isAppManifest(value: unknown): value is AppManifest {
  return (
    isRecord(value) &&
    hasRequiredManifestKeys(value) &&
    !('generatedApis' in value) &&
    isManifestMetadata(value.metadata) &&
    isPresentation(value) &&
    isOptionalCapabilities(value) &&
    isOptionalDeviceAuthentication(value) &&
    isInfraManifest(value.infra) &&
    isAppNavigatorManifest(value.navigator) &&
    isScreenRegistry(value.screens) &&
    isAppSettings(value.settings)
  );
}

/*** Validate the canonical application manifest field policy. */
function hasRequiredManifestKeys(value: Record<string, unknown>): boolean {
  return Object.entries(APP_MANIFEST_KEY_POLICY).every(
    ([key, policy]) => policy === 'optional' || key in value,
  );
}

/*** Validate the canonical application manifest field policy. */
function isActiveThemeMode(value: unknown): boolean {
  return value === undefined || value === 'dark' || value === 'light';
}

/*** Validate the canonical application manifest field policy. */
function isRepositoryManifest(value: unknown): boolean {
  return (
    isRecord(value) &&
    value.provider === 'github' &&
    typeof value.owner === 'string' &&
    value.owner.length > 0 &&
    typeof value.name === 'string' &&
    value.name.length > 0 &&
    typeof value.url === 'string' &&
    value.url.length > 0 &&
    value.defaultBranch === 'main'
  );
}

/*** Validate the canonical application manifest field policy. */
function isAppSettings(value: unknown): boolean {
  return (
    isRecord(value) &&
    !('apiBaseUrl' in value) &&
    isRecord(value.localization) &&
    typeof value.localization.defaultLocale === 'string' &&
    isStringArray(value.localization.locales)
  );
}

/*** Validate authored appearance as one cohesive manifest concern. */
function isPresentation(value: Record<string, unknown>): boolean {
  return (
    isThemeRegistry(value.themes) &&
    typeof value.activeThemeId === 'string' &&
    Object.hasOwn(value.themes, value.activeThemeId) &&
    isActiveThemeMode(value.activeThemeMode) &&
    (value.splashScreen === undefined || isSplashScreenSpec(value.splashScreen)) &&
    (value.statusBar === undefined || isStatusBarSpec(value.statusBar)) &&
    (value.media === undefined || isMediaManifest(value.media))
  );
}

/*** Validate independently optional application capability selections. */
function isOptionalCapabilities(value: Record<string, unknown>): boolean {
  return (
    (value.deploy === undefined || isAppDeployManifest(value.deploy)) &&
    (value.state === undefined || isAppStateSpec(value.state, value.localStores)) &&
    (value.localStores === undefined || isAppLocalStoresManifest(value.localStores)) &&
    (value.requires === undefined || isAppRequirements(value.requires)) &&
    (value.dataSources === undefined || isDataSourceRegistry(value.dataSources)) &&
    (value.dataBindings === undefined || isComponentDataBindingRegistry(value.dataBindings)) &&
    (value.repository === undefined || isRepositoryManifest(value.repository))
  );
}

/** Validate app-wide capability declarations without introducing executable provider behavior. */
function isAppRequirements(value: unknown): value is AppRequirements {
  return (
    isRecord(value) &&
    Object.keys(value).every((key) => key === 'capabilities') &&
    (value.capabilities === undefined ||
      (Array.isArray(value.capabilities) &&
        value.capabilities.every(isAppCapabilityRequirement) &&
        hasUniqueCapabilityRequirements(value.capabilities)))
  );
}

/** Validate one portable app-wide capability declaration. */
function isAppCapabilityRequirement(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.capability === 'string' &&
    value.capability.includes('.') &&
    (value.provider === undefined ||
      (isRecord(value.provider) &&
        Object.keys(value.provider).every((key) => key === 'packageName') &&
        typeof value.provider.packageName === 'string' &&
        value.provider.packageName.length > 0))
  );
}

/** Reject ambiguous duplicate app-wide requirements. */
function hasUniqueCapabilityRequirements(
  requirements: readonly { readonly capability: string }[],
): boolean {
  return (
    new Set(requirements.map((requirement) => requirement.capability)).size === requirements.length
  );
}

/*** Validate the optional device authentication policy against the declared local stores. */
function isOptionalDeviceAuthentication(value: Record<string, unknown>): boolean {
  return (
    value.deviceAuthentication === undefined ||
    isDeviceAuthenticationPolicy(value.deviceAuthentication, value.localStores)
  );
}
