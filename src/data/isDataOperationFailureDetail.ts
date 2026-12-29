import { isStringArray } from '@ankhorage/utility/array';
import { hasOnlyKeys, isRecord } from '@ankhorage/utility/object';

const FAILURE_DETAIL_KEYS = ['codePath', 'cases'] as const;
const FAILURE_DETAIL_CASE_KEYS = ['code', 'details', 'status'] as const;
const FAILURE_DETAIL_CODE_FIELD_KEYS = ['codes', 'name', 'path', 'type'] as const;
const FAILURE_DETAIL_INTEGER_FIELD_KEYS = ['name', 'path', 'type'] as const;
const FAILURE_DETAIL_OUTCOME_FIELD_KEYS = [
  'codes',
  'maxItems',
  'name',
  'path',
  'statuses',
  'type',
] as const;
const ERROR_CODE = /^[a-z][a-z0-9_]{0,63}$/;
const PROPERTY_PATH = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)*$/;
const FIELD_NAME = /^[a-z][A-Za-z0-9_]{0,63}$/;

/*** Validate explicitly declared and caller-safe details for exact operation failure cases. */
export function isDataOperationFailureDetail(value: unknown): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, FAILURE_DETAIL_KEYS) &&
    typeof value.codePath === 'string' &&
    PROPERTY_PATH.test(value.codePath) &&
    Array.isArray(value.cases) &&
    value.cases.length > 0 &&
    value.cases.every(isDataOperationFailureDetailCase) &&
    new Set(value.cases.map((failureCase) => `${failureCase.status}:${failureCase.code}`)).size ===
      value.cases.length
  );
}

/*** Validate an exact HTTP failure status/code pair and its bounded detail field projections. */
function isDataOperationFailureDetailCase(
  value: unknown,
): value is { readonly code: string; readonly status: number } {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, FAILURE_DETAIL_CASE_KEYS) &&
    typeof value.status === 'number' &&
    Number.isInteger(value.status) &&
    value.status >= 400 &&
    value.status <= 599 &&
    typeof value.code === 'string' &&
    ERROR_CODE.test(value.code) &&
    Array.isArray(value.details) &&
    value.details.length > 0 &&
    value.details.every(isDataOperationFailureDetailField) &&
    new Set(value.details.map((detail) => detail.name)).size === value.details.length
  );
}

/*** Validate a single typed caller-safe detail field projection. */
function isDataOperationFailureDetailField(value: unknown): value is { readonly name: string } {
  if (!isRecord(value) || !isDataOperationFailureDetailFieldIdentity(value)) return false;
  if (value.type === 'integer' || value.type === 'integer-array') {
    return hasOnlyKeys(value, FAILURE_DETAIL_INTEGER_FIELD_KEYS);
  }
  if (value.type === 'outcome-array') {
    return (
      hasOnlyKeys(value, FAILURE_DETAIL_OUTCOME_FIELD_KEYS) &&
      Number.isSafeInteger(value.maxItems) &&
      typeof value.maxItems === 'number' &&
      value.maxItems > 0 &&
      value.maxItems <= 1000 &&
      isAllowedCodes(value.statuses, true) &&
      isAllowedCodes(value.codes, false)
    );
  }
  return (
    value.type === 'code' &&
    hasOnlyKeys(value, FAILURE_DETAIL_CODE_FIELD_KEYS) &&
    isAllowedCodes(value.codes, true)
  );
}

/*** Validate distinct, explicitly allowed status or error codes. */
function isAllowedCodes(value: unknown, required: boolean): value is readonly string[] {
  return (
    isStringArray(value) &&
    (!required || value.length > 0) &&
    value.every((code) => ERROR_CODE.test(code)) &&
    new Set(value).size === value.length
  );
}

/*** Validate the name, path and type shared by every caller-safe detail field projection. */
function isDataOperationFailureDetailFieldIdentity(
  value: Record<string, unknown>,
): value is Record<string, string> {
  return (
    typeof value.name === 'string' &&
    FIELD_NAME.test(value.name) &&
    typeof value.path === 'string' &&
    PROPERTY_PATH.test(value.path) &&
    typeof value.type === 'string'
  );
}
