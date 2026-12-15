import type { DataSchema } from './data/schemas.js';

export interface StorageAdapterError {
  code: string;
  message: string;
  cause?: unknown;
}

export type StorageOkResult<TData> = [TData] extends [void]
  ? { ok: true; data?: undefined }
  : { data: TData; ok: true };

export type StorageResult<TData = void> =
  | StorageOkResult<TData>
  | {
      error: StorageAdapterError;
      ok: false;
    };

export interface StorageAssetReference {
  bucket: string;
  path: string;
  publicUrl?: string;
  storageId?: string;
}

export interface StorageUploadInput {
  body: Uint8Array;
  bucket: string;
  path: string;
  cacheControl?: string;
  contentType?: string;
  storageId?: string;
  upsert?: boolean;
}

export interface StorageUploadResult {
  asset: StorageAssetReference;
}

export interface StorageRemoveInput {
  bucket: string;
  path: string;
  storageId?: string;
}

export interface StoragePublicUrlInput {
  bucket: string;
  path: string;
  storageId?: string;
}

export interface StoragePublicUrlResult {
  publicUrl: string;
}

export interface StorageObjectMetadata {
  bucket: string;
  path: string;
  contentType?: string;
  createdAt?: string;
  etag?: string;
  sizeBytes?: number;
  storageId?: string;
  updatedAt?: string;
}

export interface StorageListInput {
  bucket: string;
  cursor?: string;
  limit?: number;
  prefix?: string;
  storageId?: string;
}

export interface StorageListResult {
  objects: readonly StorageObjectMetadata[];
  nextCursor?: string;
}

export type StorageResolvedAccess = 'public' | 'signed';

export interface StorageResolveInput {
  bucket: string;
  path: string;
  access?: StorageResolvedAccess;
  expiresInSeconds?: number;
  storageId?: string;
}

export interface StorageResolvedAsset {
  access: StorageResolvedAccess;
  bucket: string;
  path: string;
  url: string;
  expiresAt?: string;
  storageId?: string;
}

export interface StorageResolveResult {
  asset: StorageResolvedAsset;
}

export interface ImageMetadata {
  createdAt?: string;
  fileName?: string;
  sizeBytes?: number;
}

export interface StorageImageAssetSource {
  bucket: string;
  kind: 'storage';
  path: string;
  alt?: string;
  contentType?: string;
  height?: number;
  metadata?: ImageMetadata;
  publicUrl?: string;
  storageId?: string;
  width?: number;
}

export interface UrlImageAssetSource {
  kind: 'url';
  url: string;
  alt?: string;
  contentType?: string;
  height?: number;
  metadata?: ImageMetadata;
  width?: number;
}

export type ImageAssetSource = StorageImageAssetSource | UrlImageAssetSource;

export interface StorageAdapter {
  publicUrl(input: StoragePublicUrlInput): Promise<StorageResult<StoragePublicUrlResult>>;
  remove(input: StorageRemoveInput): Promise<StorageResult>;
  upload(input: StorageUploadInput): Promise<StorageResult<StorageUploadResult>>;
  getImageMetadata?(input: StorageAssetReference): Promise<StorageResult<ImageMetadata>>;
}

export interface StorageListAdapter {
  list(input: StorageListInput): Promise<StorageResult<StorageListResult>>;
}

export interface StorageResolveAdapter {
  resolve(input: StorageResolveInput): Promise<StorageResult<StorageResolveResult>>;
}

/**
 * Storage capability required by the app-authoring media service.
 *
 * Remote URL import/ingest is intentionally not part of this low-level object-storage
 * contract. It is a trusted service operation that can be implemented by reading the
 * remote object and delegating to `upload` when ingestion is requested.
 */
export interface MediaStorageAdapter
  extends StorageAdapter, StorageListAdapter, StorageResolveAdapter {}

/**
 * Portable schema sources for provider-neutral storage values and operations.
 *
 * Upload bytes use a standard Base64 string. The source `StorageUploadInput` remains a
 * `Uint8Array` at the adapter boundary; catalogs serialize its `body` with this schema and
 * reconstruct the bytes before invoking an adapter.
 */
export const STORAGE_BYTES_SCHEMA = {
  format: 'base64',
  type: 'string',
} as const satisfies DataSchema;

export const STORAGE_IDENTITY_SCHEMA = {
  type: 'object',
  required: ['bucket', 'path'],
  properties: {
    storageId: { type: 'string' },
    bucket: { type: 'string' },
    path: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_ASSET_REFERENCE_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    publicUrl: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_OBJECT_METADATA_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    contentType: { type: 'string' },
    sizeBytes: { type: 'integer' },
    createdAt: { type: 'string' },
    updatedAt: { type: 'string' },
    etag: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_UPLOAD_INPUT_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  required: ['bucket', 'path', 'body'],
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    body: STORAGE_BYTES_SCHEMA,
    contentType: { type: 'string' },
    cacheControl: { type: 'string' },
    upsert: { type: 'boolean' },
  },
} as const satisfies DataSchema;

export const STORAGE_UPLOAD_RESULT_SCHEMA = {
  type: 'object',
  required: ['asset'],
  properties: { asset: STORAGE_ASSET_REFERENCE_SCHEMA },
} as const satisfies DataSchema;

export const STORAGE_REMOVE_INPUT_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  description: 'Identifies the stored object to remove.',
} as const satisfies DataSchema;

export const STORAGE_PUBLIC_URL_INPUT_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  description: 'Identifies the stored object whose public URL is requested.',
} as const satisfies DataSchema;

export const STORAGE_PUBLIC_URL_RESULT_SCHEMA = {
  type: 'object',
  required: ['publicUrl'],
  properties: { publicUrl: { type: 'string' } },
} as const satisfies DataSchema;

export const STORAGE_LIST_INPUT_SCHEMA = {
  type: 'object',
  required: ['bucket'],
  properties: {
    storageId: { type: 'string' },
    bucket: { type: 'string' },
    prefix: { type: 'string' },
    cursor: { type: 'string' },
    limit: { type: 'integer' },
  },
} as const satisfies DataSchema;

export const STORAGE_LIST_RESULT_SCHEMA = {
  type: 'object',
  required: ['objects'],
  properties: {
    objects: { type: 'array', items: STORAGE_OBJECT_METADATA_SCHEMA },
    nextCursor: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_RESOLVE_INPUT_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    access: { type: 'string', enum: ['public', 'signed'] },
    expiresInSeconds: { type: 'integer' },
  },
} as const satisfies DataSchema;

export const STORAGE_RESOLVED_ASSET_SCHEMA = {
  ...STORAGE_IDENTITY_SCHEMA,
  required: ['bucket', 'path', 'url', 'access'],
  properties: {
    ...STORAGE_IDENTITY_SCHEMA.properties,
    url: { type: 'string' },
    access: { type: 'string', enum: ['public', 'signed'] },
    expiresAt: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_RESOLVE_RESULT_SCHEMA = {
  type: 'object',
  required: ['asset'],
  properties: { asset: STORAGE_RESOLVED_ASSET_SCHEMA },
} as const satisfies DataSchema;

export const STORAGE_ADAPTER_ERROR_SCHEMA = {
  type: 'object',
  required: ['code', 'message'],
  properties: {
    code: { type: 'string' },
    message: { type: 'string' },
  },
} as const satisfies DataSchema;

export const STORAGE_SUCCESS_SCHEMA = {
  type: 'object',
  required: ['ok'],
  properties: { ok: { const: true } },
} as const satisfies DataSchema;

export const STORAGE_ERROR_RESULT_SCHEMA = {
  type: 'object',
  required: ['ok', 'error'],
  properties: {
    ok: { const: false },
    error: STORAGE_ADAPTER_ERROR_SCHEMA,
  },
} as const satisfies DataSchema;

export const STORAGE_VOID_RESULT_SCHEMA = {
  oneOf: [STORAGE_SUCCESS_SCHEMA, STORAGE_ERROR_RESULT_SCHEMA],
} as const satisfies DataSchema;

export const STORAGE_UPLOAD_OPERATION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...STORAGE_SUCCESS_SCHEMA,
      required: ['ok', 'data'],
      properties: { ...STORAGE_SUCCESS_SCHEMA.properties, data: STORAGE_UPLOAD_RESULT_SCHEMA },
    },
    STORAGE_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const STORAGE_PUBLIC_URL_OPERATION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...STORAGE_SUCCESS_SCHEMA,
      required: ['ok', 'data'],
      properties: { ...STORAGE_SUCCESS_SCHEMA.properties, data: STORAGE_PUBLIC_URL_RESULT_SCHEMA },
    },
    STORAGE_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const STORAGE_LIST_OPERATION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...STORAGE_SUCCESS_SCHEMA,
      required: ['ok', 'data'],
      properties: { ...STORAGE_SUCCESS_SCHEMA.properties, data: STORAGE_LIST_RESULT_SCHEMA },
    },
    STORAGE_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const STORAGE_RESOLVE_OPERATION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...STORAGE_SUCCESS_SCHEMA,
      required: ['ok', 'data'],
      properties: { ...STORAGE_SUCCESS_SCHEMA.properties, data: STORAGE_RESOLVE_RESULT_SCHEMA },
    },
    STORAGE_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;
