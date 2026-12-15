import type {
  DeploymentCredentialReference,
  DeploymentProviderResult,
  DeploymentSecretResolver,
  DeploymentStoreIdentity,
} from './deployProvider.js';

export type StoreListingTarget = 'android' | 'ios';

export type StoreListingField =
  | 'description'
  | 'keywords'
  | 'marketingUrl'
  | 'name'
  | 'privacyPolicyUrl'
  | 'promotionalText'
  | 'promoVideoUrl'
  | 'summary'
  | 'supportUrl';

export interface StoreListingLocale {
  readonly locale: string;
  readonly name: string;
  readonly description?: string;
  readonly keywords?: readonly string[];
  readonly marketingUrl?: string;
  readonly privacyPolicyUrl?: string;
  readonly promotionalText?: string;
  readonly promoVideoUrl?: string;
  readonly summary?: string;
  readonly supportUrl?: string;
}

export type StoreListingAssetMediaType = 'image/jpeg' | 'image/png';

export interface StoreListingAsset {
  readonly md5: string;
  readonly mediaType: StoreListingAssetMediaType;
  readonly relativePath: string;
  readonly sha256: string;
  readonly size: number;
}

export interface StoreListingAssetSet {
  readonly assets: readonly StoreListingAsset[];
  readonly locale: string;
  readonly target: StoreListingTarget;
  readonly variant: string;
}

export interface StoreListingRemoteAssetSet {
  readonly checksum: 'md5' | 'sha256';
  readonly hashes: readonly string[];
  readonly locale: string;
  readonly target: StoreListingTarget;
  readonly variant: string;
}

export interface StoreListingDesiredState {
  readonly assetSets: readonly StoreListingAssetSet[];
  readonly locales: readonly StoreListingLocale[];
  readonly revision: string;
}

export interface StoreListingDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly severity: 'error' | 'warning';
  readonly field?: StoreListingField;
  readonly locale?: string;
  readonly target?: StoreListingTarget;
  readonly variant?: string;
}

export interface StoreListingTargetState {
  readonly assetSets: readonly StoreListingRemoteAssetSet[];
  readonly diagnostics: readonly StoreListingDiagnostic[];
  readonly locales: readonly StoreListingLocale[];
  readonly supportedFields: readonly StoreListingField[];
  readonly target: StoreListingTarget;
}

export type StoreListingPlanOperation = 'create-locale' | 'replace-assets' | 'update-locale';

export interface StoreListingPlanStep {
  readonly id: string;
  readonly locale: string;
  readonly operation: StoreListingPlanOperation;
  readonly target: StoreListingTarget;
  readonly variant?: string;
}

export interface StoreListingPlan {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly StoreListingDiagnostic[];
  readonly status: 'blocked' | 'changes' | 'no-change';
  readonly steps: readonly StoreListingPlanStep[];
}

export interface StoreListingAssetReader {
  readAsync(relativePath: string): Promise<Uint8Array>;
}

export interface StoreListingAdapterContext {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly identity: DeploymentStoreIdentity;
  readonly resolveSecret: DeploymentSecretResolver;
}

export interface StoreListingSyncRequest extends StoreListingAdapterContext {
  readonly assets: StoreListingAssetReader;
  readonly desired: StoreListingDesiredState;
  readonly plan: StoreListingPlan;
}

export interface DeploymentStoreListingAdapter {
  readonly target: StoreListingTarget;
  inspectAsync(
    context: StoreListingAdapterContext,
  ): Promise<DeploymentProviderResult<StoreListingTargetState>>;
  syncAsync(
    request: StoreListingSyncRequest,
  ): Promise<DeploymentProviderResult<StoreListingTargetState>>;
}
