import { isStringArray } from '@ankhorage/utility/array';
import { hasOnlyKeys, isRecord } from '@ankhorage/utility/object';

import { isBindingExpression } from './bindings.js';
import { isBindingSearchProvider } from './isBindingSearchProvider.js';

const SEARCH_KEYS = ['filters', 'identity', 'query', 'result', 'rules', 'schedule'] as const;
const RULE_KEYS = ['id', 'normalize', 'pattern', 'providers'] as const;
const TRANSFORMS = new Set(['lowercase', 'trim', 'uppercase']);

/*** Validate one federated search, its classification rules and provider declarations. */
export function isBindingFederatedSearch(value: unknown): boolean {
  if (!isRecord(value) || !hasOnlyKeys(value, SEARCH_KEYS)) return false;
  const filters = value.filters ?? {};
  if (!isRecord(filters) || !Object.values(filters).every(isBindingExpression)) return false;
  const { identity } = value;
  if (!isRecord(identity) || !hasOnlyKeys(identity, ['field', 'normalize'])) return false;
  const { field } = identity;
  if (!isNonEmptyString(field) || !isOptionalNormalization(identity.normalize)) return false;

  return (
    isBindingExpression(value.query) &&
    isNonEmptyString(value.result) &&
    (value.schedule === undefined || isSearchSchedule(value.schedule)) &&
    isUniquelyIdentified(value.rules, (rule) => isRule(rule, field, Object.keys(filters)))
  );
}

/*** Validate one rule with a compilable pattern and uniquely identified providers. */
function isRule(value: unknown, identityField: string, filterNames: readonly string[]): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, RULE_KEYS) &&
    isOptionalNormalization(value.normalize) &&
    (value.pattern === undefined || isPattern(value.pattern)) &&
    isUniquelyIdentified(value.providers, (provider) =>
      isBindingSearchProvider(provider, identityField, filterNames),
    )
  );
}

/*** Validate a non-empty list of valid entries with distinct non-empty ids. */
function isUniquelyIdentified(value: unknown, isEntry: (entry: unknown) => boolean): boolean {
  if (!Array.isArray(value) || value.length === 0 || !value.every(isEntry)) return false;
  const ids = value.map((entry: unknown) => (isRecord(entry) ? entry.id : undefined));
  return ids.every(isNonEmptyString) && new Set(ids).size === ids.length;
}

/*** Validate a regular expression source in Unicode mode. */
function isPattern(value: unknown): boolean {
  if (!isNonEmptyString(value)) return false;
  try {
    new RegExp(value, 'u');
    return true;
  } catch {
    return false;
  }
}

/*** Validate optional literal removals and case or whitespace transforms. */
function isOptionalNormalization(value: unknown): boolean {
  if (value === undefined) return true;
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['remove', 'transforms']) &&
    (value.remove === undefined ||
      (isStringArray(value.remove) && value.remove.every(isNonEmptyString))) &&
    (value.transforms === undefined ||
      (isStringArray(value.transforms) &&
        value.transforms.every((transform) => TRANSFORMS.has(transform))))
  );
}

/*** Validate a trailing-edge debounce without a durable write sequence. */
function isSearchSchedule(value: unknown): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['delayMs', 'kind']) &&
    value.kind === 'debounce' &&
    typeof value.delayMs === 'number' &&
    Number.isSafeInteger(value.delayMs) &&
    value.delayMs > 0
  );
}

/*** Validate a non-empty string. */
function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}
