import { isRecord } from '@ankhorage/utility/object';

/*** Validate ordered alternative paths that each belong to a projected field. */
export function isBindingProjectionFallbacks(
  value: unknown,
  fields: Record<string, unknown>,
): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, paths]) =>
        Object.hasOwn(fields, name) &&
        Array.isArray(paths) &&
        paths.length > 0 &&
        paths.every((path) => typeof path === 'string' && path.length > 0),
    )
  );
}
