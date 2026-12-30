import { hasOnlyKeys, isRecord } from '@ankhorage/utility/object';

import {
  MASTER_DETAIL_PRESENTATIONS,
  type MasterDetailRelationship,
} from '../navigator/masterDetail.js';

/***
 * Validate a master-detail relationship against the already validated routes of its owning Stack.
 */
export function isMasterDetailRelationship(
  value: unknown,
  routes: readonly unknown[],
  initialRouteName: string | undefined,
): value is MasterDetailRelationship {
  if (
    !isRecord(value) ||
    !hasOnlyKeys(value, ['masterRouteName', 'detailRouteName', 'presentation']) ||
    !isResponsivePresentation(value.presentation) ||
    value.masterRouteName === value.detailRouteName
  ) {
    return false;
  }

  const master = findScreenRoute(routes, value.masterRouteName);
  const detail = findScreenRoute(routes, value.detailRouteName);
  const [firstRoute] = routes;

  return (
    master !== undefined &&
    detail !== undefined &&
    master.screenId !== detail.screenId &&
    (initialRouteName === undefined ? firstRoute === master : initialRouteName === master.name) &&
    hasDetailParameters(master, detail)
  );
}

/*** Require an explicit presentation for every canonical breakpoint and nothing else. */
function isResponsivePresentation(value: unknown): boolean {
  const presentations: readonly unknown[] = MASTER_DETAIL_PRESENTATIONS;

  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['compact', 'medium', 'expanded']) &&
    [value.compact, value.medium, value.expanded].every((entry) => presentations.includes(entry))
  );
}

/*** Resolve a route name to exactly one sibling that renders a screen and no nested navigator. */
function findScreenRoute(
  routes: readonly unknown[],
  name: unknown,
): Record<string, unknown> | undefined {
  const matches = routes.filter(
    (route): route is Record<string, unknown> => isRecord(route) && route.name === name,
  );
  const [route] = matches;

  return matches.length === 1 &&
    typeof route?.screenId === 'string' &&
    route.navigator === undefined
    ? route
    : undefined;
}

/***
 * Check parameter identity: the detail URL keeps every master parameter, adds at least one of its
 * own, and any dynamic Expo Router segment names a parameter of that URL.
 */
function hasDetailParameters(
  master: Record<string, unknown>,
  detail: Record<string, unknown>,
): boolean {
  if (typeof master.path !== 'string' || typeof detail.path !== 'string') return false;

  const masterNames = readParameterNames(master.path, /^:(\w+)$/);
  const detailNames = readParameterNames(detail.path, /^:(\w+)$/);
  if (
    new Set(detailNames).size !== detailNames.length ||
    !masterNames.every((name) => detailNames.includes(name)) ||
    detailNames.every((name) => masterNames.includes(name))
  ) {
    return false;
  }

  if (typeof detail.expoRouterPath !== 'string') return true;

  const moduleNames = readParameterNames(detail.expoRouterPath, /^\[(\w+)\]$/);
  return moduleNames.length > 0 && moduleNames.every((name) => detailNames.includes(name));
}

/*** Read the names of the path segments that match one dynamic-segment syntax. */
function readParameterNames(path: string, pattern: RegExp): string[] {
  return path.split('/').flatMap((segment) => pattern.exec(segment)?.[1] ?? []);
}
