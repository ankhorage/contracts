/**
 * Portable, provider-neutral advertising data contracts.
 *
 * Values use JSON-compatible primitives only. Provider-specific capabilities belong in optional
 * extensions so a provider never has to imitate another provider's resource names or settings.
 */

/** ISO 4217 currency code carried with every monetary amount. */
export type AdsCurrencyCode = Uppercase<string>;

/** Integer monetary amount in micros; no currency conversion is implied by this contract. */
export interface AdsMoney {
  readonly amountMicros: string;
  readonly currencyCode: AdsCurrencyCode;
}

/** Common lifecycle status shared by advertising resources. */
export type AdsResourceStatus = 'active' | 'archived' | 'paused' | 'unknown';

/** JSON-compatible value used by explicitly optional provider extensions and change values. */
export type AdsValue =
  boolean | null | number | readonly AdsValue[] | string | { readonly [key: string]: AdsValue };

/** Provider-specific data that does not alter the common Ads contract. */
export interface AdsProviderExtension {
  readonly provider: string;
  readonly values: Readonly<Record<string, AdsValue>>;
}

/** Portable identity for an advertising account or customer. */
export interface AdsAccount {
  readonly id: string;
  readonly currencyCode?: AdsCurrencyCode;
  readonly displayName?: string;
  readonly extensions?: readonly AdsProviderExtension[];
  readonly status?: AdsResourceStatus;
}

/** Portable campaign representation owned by an advertising account. */
export interface AdsCampaign {
  readonly accountId: string;
  readonly id: string;
  readonly name: string;
  readonly status: AdsResourceStatus;
  readonly extensions?: readonly AdsProviderExtension[];
}

/** Portable ad-group representation owned by a campaign. */
export interface AdsAdGroup {
  readonly accountId: string;
  readonly campaignId: string;
  readonly id: string;
  readonly name: string;
  readonly status: AdsResourceStatus;
  readonly extensions?: readonly AdsProviderExtension[];
}

/** Portable advertisement representation, optionally scoped to an ad group. */
export interface AdsAd {
  readonly accountId: string;
  readonly campaignId: string;
  readonly id: string;
  readonly status: AdsResourceStatus;
  readonly adGroupId?: string;
  readonly extensions?: readonly AdsProviderExtension[];
}

/** Aggregate conversion count and optional attributed monetary value. */
export interface AdsConversionSummary {
  readonly count: number;
  readonly value?: AdsMoney;
}

/** Provider-neutral measured performance for an advertising resource. */
export interface AdsPerformanceSummary {
  readonly clicks?: number;
  readonly conversions?: AdsConversionSummary;
  readonly cost?: AdsMoney;
  readonly impressions?: number;
}

/** Structured provider or validation failure without executable error behavior. */
export interface AdsError {
  readonly code: string;
  readonly message: string;
  readonly extensions?: readonly AdsProviderExtension[];
  readonly path?: readonly string[];
}

/** Successful result carrying portable response data. */
export interface AdsSuccessResult<T> {
  readonly ok: true;
  readonly value: T;
}

/** Failed result carrying structured, serializable errors. */
export interface AdsFailureResult {
  readonly errors: readonly AdsError[];
  readonly ok: false;
}

/** Structured result for provider-neutral Ads operations. */
export type AdsResult<T> = AdsFailureResult | AdsSuccessResult<T>;

/** Hierarchy resource kinds addressable by a portable change. */
export type AdsResourceKind = 'account' | 'ad' | 'ad-group' | 'campaign';

/** Lifecycle stage represented by a data-only change descriptor. */
export type AdsChangeStage = 'apply' | 'prepare' | 'validate';

/** Data-only description of a planned Ads resource change. */
export interface AdsChangeDescriptor {
  readonly id: string;
  readonly operation: 'create' | 'delete' | 'update';
  readonly resource: {
    readonly accountId: string;
    readonly kind: AdsResourceKind;
    readonly adGroupId?: string;
    readonly campaignId?: string;
    readonly resourceId?: string;
  };
  readonly stage: AdsChangeStage;
  readonly values: Readonly<Record<string, AdsValue>>;
  readonly extensions?: readonly AdsProviderExtension[];
}
