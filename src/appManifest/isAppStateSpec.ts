import { isRecord } from '@ankhorage/utility/object';

import type { AppStateSpec } from '../state.js';

import { isAppLocalStoresManifest } from './localStores.js';

const STATE_PATH_PATTERN = /^[^.]+(?:\.[^.]+)*$/;

/*** Validate portable persistence selection without accepting implicit whole-state persistence. */
function isAppStatePersistence(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.keys(value).every((key) => key === 'paths') &&
    Array.isArray(value.paths) &&
    value.paths.length > 0 &&
    value.paths.every((path) => typeof path === 'string' && STATE_PATH_PATTERN.test(path)) &&
    new Set(value.paths).size === value.paths.length
  );
}

/*** Return whether local stores configure a valid ordinary state-store consumer reference. */
function hasOrdinaryStateStore(localStores: unknown): boolean {
  return isAppLocalStoresManifest(localStores) && localStores.consumers?.state !== undefined;
}

/*** Validate Legend state selection and require an ordinary local store for selected persistence paths. */
export function isAppStateSpec(value: unknown, localStores?: unknown): value is AppStateSpec {
  return (
    isRecord(value) &&
    value.provider === 'legend' &&
    (value.persistence === undefined ||
      value.persistence === false ||
      (isAppStatePersistence(value.persistence) && hasOrdinaryStateStore(localStores))) &&
    Object.keys(value).every((key) => key === 'provider' || key === 'persistence')
  );
}
