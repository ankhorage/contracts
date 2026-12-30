import { hasOnlyKeys, isRecord } from '@ankhorage/utility/object';

import { isBindingExpression } from './bindings.js';

const PROVIDER_KEYS = [
  'capability',
  'fallbacks',
  'fields',
  'filters',
  'id',
  'input',
  'items',
  'pagination',
] as const;
const UNSAFE_NAMES = new Set(['__proto__', 'constructor', 'prototype']);

/*** Validate one provider mapping against the search identity field and declared filters. */
export function isBindingSearchProvider(
  value: unknown,
  identityField: string,
  filterNames: readonly string[],
): boolean {
  if (!isRecord(value) || !hasOnlyKeys(value, PROVIDER_KEYS)) return false;
  const { fields } = value;
  if (!isFields(fields) || !Object.hasOwn(fields, identityField)) return false;

  return (
    typeof value.capability === 'string' &&
    value.capability.includes('.') &&
    (value.items === undefined || isNonEmptyString(value.items)) &&
    (value.fallbacks === undefined || isFallbacks(value.fallbacks, fields)) &&
    isInvocationMapping(value, filterNames)
  );
}

/*** Validate authored inputs, filter targets and pagination without overlapping assignments. */
function isInvocationMapping(
  value: Record<string, unknown>,
  filterNames: readonly string[],
): boolean {
  const input = value.input ?? {};
  const { pagination } = value;
  if (!isRecord(input) || !Object.values(input).every(isBindingExpression)) return false;
  if (pagination !== undefined && !isPagination(pagination)) return false;

  return isInputAssignment(value.filters ?? {}, filterNames, [
    ...Object.keys(input),
    ...(isRecord(pagination) ? [pagination.input] : []),
  ]);
}

/*** Validate safe shared field names mapped to record-relative paths. */
function isFields(value: unknown): value is Record<string, unknown> {
  return (
    isRecord(value) &&
    Object.keys(value).every((name) => !UNSAFE_NAMES.has(name)) &&
    Object.values(value).every(isNonEmptyString)
  );
}

/*** Validate ordered alternative paths that each belong to a projected field. */
function isFallbacks(value: unknown, fields: Record<string, unknown>): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, paths]) =>
        Object.hasOwn(fields, name) &&
        Array.isArray(paths) &&
        paths.length > 0 &&
        paths.every(isNonEmptyString),
    )
  );
}

/*** Validate that declared filters and pagination each own a distinct invocation input. */
function isInputAssignment(
  filters: unknown,
  filterNames: readonly string[],
  assigned: readonly unknown[],
): boolean {
  if (!isRecord(filters)) return false;
  const targets = Object.values(filters);
  const inputs = [...assigned, ...targets];
  return (
    Object.keys(filters).every((name) => filterNames.includes(name)) &&
    targets.every(isNonEmptyString) &&
    new Set(inputs).size === inputs.length
  );
}

/*** Validate one supported continuation form. */
function isPagination(value: unknown): boolean {
  if (!isRecord(value) || !isNonEmptyString(value.input)) return false;
  if (value.kind === 'cursor') {
    return hasOnlyKeys(value, ['input', 'kind', 'next']) && isNonEmptyString(value.next);
  }
  if (value.kind === 'offset') return hasOnlyKeys(value, ['input', 'kind']);
  return (
    value.kind === 'page' &&
    hasOnlyKeys(value, ['input', 'kind', 'start']) &&
    Number.isSafeInteger(value.start)
  );
}

/*** Validate a non-empty string. */
function isNonEmptyString(value: unknown): boolean {
  return typeof value === 'string' && value.length > 0;
}
