import { isRecord } from '@ankhorage/utility/object';

const STATUS_BAR_STYLE_SET = new Set<string>(['auto', 'dark', 'light']);

/*** Validate portable application and screen-level status bar configuration. */
export function isStatusBarSpec(value: unknown): boolean {
  return (
    isRecord(value) &&
    (value.style === undefined ||
      (typeof value.style === 'string' && STATUS_BAR_STYLE_SET.has(value.style))) &&
    (value.hidden === undefined || typeof value.hidden === 'boolean')
  );
}
