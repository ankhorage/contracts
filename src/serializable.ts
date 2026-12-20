import type { ValueMap } from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';

export interface SerializableValueMap extends ValueMap<string, SerializableValue> {
  readonly [key: string]: SerializableValue;
}

export type SerializableValue =
  boolean | null | number | readonly SerializableValue[] | SerializableValueMap | string;

/*** Validate recursively serializable manifest/config values without accepting functions or host objects. */
export function isSerializableValue(value: unknown): value is SerializableValue {
  if (
    value === null ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return true;
  }
  if (Array.isArray(value)) return value.every(isSerializableValue);
  return isRecord(value) && Object.values(value).every(isSerializableValue);
}
