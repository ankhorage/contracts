import type { DataSchema } from './data/schemas.js';
import {
  STORAGE_BYTES_SCHEMA,
  STORAGE_ERROR_RESULT_SCHEMA,
  STORAGE_IDENTITY_SCHEMA,
  STORAGE_SUCCESS_SCHEMA,
} from './storage.js';
import type { StorageResult } from './storage.js';

/**
 * Provider-neutral byte-read capability for stored objects. It complements the upload, list and
 * resolve capabilities in `@ankhorage/contracts/storage` and reuses their storage identity
 * (`storageId`, `bucket`, `path`) and `StorageResult` error semantics.
 */

/**
 * Stable error codes a byte-read operation reports through `StorageAdapterError.code`.
 *
 * `not_found` means no object exists at the requested identity. `size_limit_exceeded` means the
 * object is larger than the requested `maxBytes`; providers must fail without returning partial
 * bytes. Other provider failures keep their provider-specific codes.
 */
export type StorageReadErrorCode = 'not_found' | 'size_limit_exceeded';

/**
 * Identifies the stored object to read and optionally bounds how many bytes may be returned.
 */
export interface StorageReadInput {
  bucket: string;
  path: string;
  maxBytes?: number;
  storageId?: string;
}

/**
 * Complete object content with its stable storage identity. `sizeBytes` always equals the byte
 * length of `body`.
 */
export interface StorageReadResult {
  body: Uint8Array;
  bucket: string;
  path: string;
  sizeBytes: number;
  contentType?: string;
  etag?: string;
  storageId?: string;
}

export interface StorageReadAdapter {
  read(input: StorageReadInput): Promise<StorageResult<StorageReadResult>>;
}

/**
 * Portable schema sources for the byte-read operation. `body` is serialized as standard Base64
 * and reconstructed to bytes before an adapter result is consumed.
 */
export const STORAGE_READ_INPUT_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    maxBytes: { type: 'integer' },
  },
} as const satisfies DataSchema;

export const STORAGE_READ_RESULT_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  required: ['bucket', 'path', 'body', 'sizeBytes'],
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    body: STORAGE_BYTES_SCHEMA,
    sizeBytes: { type: 'integer' },
    contentType: { type: 'string' },
    etag: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_READ_OPERATION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...STORAGE_SUCCESS_SCHEMA,
      required: ['ok', 'data'],
      properties: { ...STORAGE_SUCCESS_SCHEMA.properties, data: STORAGE_READ_RESULT_SCHEMA },
    },
    STORAGE_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;
