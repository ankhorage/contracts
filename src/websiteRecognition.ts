import type { MediaAssetReference } from './media.js';
import type { SerializableValue } from './serializable.js';

/*** A normalized design token with its exact source values retained. */
export interface WebsiteDesignToken {
  readonly id: string;
  readonly kind: 'color' | 'radius' | 'shadow' | 'spacing' | 'typography';
  readonly originalValues: readonly SerializableValue[];
  readonly sourceRefs: readonly string[];
  readonly value: SerializableValue;
}

/*** A recognized portable media reference, optionally compatible with an app media asset. */
export interface WebsiteRecognizedMedia {
  readonly asset: MediaAssetReference | null;
  readonly id: string;
  readonly originalUrl: string;
  readonly sourceRefs: readonly string[];
}
