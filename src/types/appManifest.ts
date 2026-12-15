import type { AppManifest } from '../types.js';

export type AppManifestParseResult =
  | { readonly manifest: AppManifest; readonly ok: true }
  | { readonly message: string; readonly ok: false };
