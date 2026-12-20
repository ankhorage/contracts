import { isRecord } from '@ankhorage/utility/object';

import type { AppStateSpec } from '../state.js';

import { isAppLocalStoresManifest } from './localStores.js';

/*** Return whether a state path has non-blank, unpadded dot-separated segments. */
function isCanonicalStatePath(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.split('.').every((segment) => segment.length > 0 && segment.trim() === segment)
  );
}

/*** Return whether one selected path is the same as or an ancestor of another selected path. */
function overlapsStatePath(path: string, selectedPath: string): boolean {
  return path === selectedPath || selectedPath.startsWith(`${path}.`);
}

/*** Return whether canonical state paths select the same value or both a value and its descendant. */
function hasOverlappingStatePaths(paths: readonly string[]): boolean {
  return paths.some((path, index) =>
    paths.some(
      (selectedPath, selectedIndex) =>
        index !== selectedIndex && overlapsStatePath(path, selectedPath),
    ),
  );
}

/*** Validate portable persistence selection without accepting implicit whole-state persistence. */
function isAppStatePersistence(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.keys(value).every((key) => key === 'paths') &&
    Array.isArray(value.paths) &&
    value.paths.length > 0 &&
    value.paths.every(isCanonicalStatePath) &&
    !hasOverlappingStatePaths(value.paths)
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
