import type { EntityRegistry } from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';
import { isNonEmptyString } from '@ankhorage/utility/string';

export const MEDIA_ASSET_KINDS = ['image', 'audio', 'video', 'font', 'file'] as const;

export type MediaAssetKind = (typeof MEDIA_ASSET_KINDS)[number];

export interface MediaStorageSource {
  readonly bucket: string;
  readonly kind: 'storage';
  readonly path: string;
  /*** Optional logical storage connection identifier for future multi-storage apps. */
  readonly storageId?: string;
}

export interface MediaUrlSource {
  readonly kind: 'url';
  /*** Stable remote URL. Transient/local URL schemes are not canonical media sources. */
  readonly url: string;
}

export interface MediaBundledSource {
  readonly kind: 'bundled';
  /*** App-relative bundled asset path resolved by the generated/runtime host. */
  readonly path: string;
}

export type MediaAssetSource = MediaBundledSource | MediaStorageSource | MediaUrlSource;

export interface MediaAssetMetadata {
  readonly createdAt?: string;
  readonly durationMs?: number;
  readonly height?: number;
  readonly originalFileName?: string;
  readonly sizeBytes?: number;
  readonly width?: number;
}

/*** Canonical Studio-managed authoring media entry. */
export interface MediaAsset {
  readonly id: string;
  readonly kind: MediaAssetKind;
  readonly name: string;
  readonly source: MediaAssetSource;
  readonly contentType?: string;
  readonly metadata?: MediaAssetMetadata;
}

export type MediaAssetRegistry = EntityRegistry<string, MediaAsset, 'id'>;

/*** App-authoring media pool. Runtime/user-generated uploads do not belong here. */
export interface MediaManifest {
  readonly assets: MediaAssetRegistry;
}

/*** Stable component/property reference to one entry in `AppManifest.media.assets`. */
export interface MediaAssetReference {
  readonly mediaId: string;
}

/*** Validate an authored media reference with exactly one enumerable key and a non-empty media ID. */
export function isMediaAssetReference(value: unknown): value is MediaAssetReference {
  return (
    isRecord(value) &&
    Object.keys(value).length === 1 &&
    'mediaId' in value &&
    isNonEmptyString(value.mediaId)
  );
}
