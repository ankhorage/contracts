import type {
  DeploymentCredentialReference,
  DeploymentProviderResult,
  DeploymentSecretResolver,
  DeploymentStoreIdentity,
} from './deployProvider.js';

export type MonetizationProductKind = 'consumable' | 'non-consumable' | 'subscription';

export interface MonetizationLocalization {
  readonly description: string;
  readonly locale: string;
  readonly name: string;
}

export interface MonetizationBasePrice {
  readonly amount: string;
  readonly country: string;
  readonly currency: string;
}

export type MonetizationSubscriptionPeriod = 'P1M' | 'P1W' | 'P1Y' | 'P2M' | 'P3M' | 'P6M';

export interface MonetizationSubscription {
  readonly family: string;
  readonly period: MonetizationSubscriptionPeriod;
  readonly level?: number;
}

export interface MonetizationProduct {
  readonly basePrice: MonetizationBasePrice;
  readonly id: string;
  readonly kind: MonetizationProductKind;
  readonly localizations: readonly MonetizationLocalization[];
  readonly subscription?: MonetizationSubscription;
}

export interface MonetizationObservedProduct {
  readonly id: string;
  readonly kind: 'one-time' | MonetizationProductKind;
  readonly localizations: readonly MonetizationLocalization[];
  readonly basePrice?: MonetizationBasePrice;
  readonly subscription?: MonetizationSubscription;
}

export interface MonetizationDesiredState {
  readonly products: readonly MonetizationProduct[];
  readonly revision: string;
}

export interface MonetizationDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly severity: 'error' | 'warning';
  readonly locale?: string;
  readonly productId?: string;
  readonly target?: 'android' | 'ios';
}

export interface MonetizationTargetState {
  readonly diagnostics: readonly MonetizationDiagnostic[];
  readonly products: readonly MonetizationObservedProduct[];
  readonly subscriptionFamilies: readonly string[];
  readonly target: 'android' | 'ios';
}

export interface MonetizationPlanStep {
  readonly id: string;
  readonly operation:
    | 'create-product'
    | 'ensure-subscription-family'
    | 'update-metadata'
    | 'update-price'
    | 'update-subscription';
  readonly productId: string;
  readonly target: 'android' | 'ios';
}

export interface MonetizationPlan {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly MonetizationDiagnostic[];
  readonly status: 'blocked' | 'changes' | 'no-change';
  readonly steps: readonly MonetizationPlanStep[];
}

export interface MonetizationAdapterContext {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly identity: DeploymentStoreIdentity;
  readonly resolveSecret: DeploymentSecretResolver;
}

export interface MonetizationSyncRequest extends MonetizationAdapterContext {
  readonly desired: MonetizationDesiredState;
  readonly plan: MonetizationPlan;
}

export interface DeploymentMonetizationAdapter {
  readonly target: 'android' | 'ios';
  inspectAsync(
    context: MonetizationAdapterContext,
  ): Promise<DeploymentProviderResult<MonetizationTargetState>>;
  syncAsync(
    request: MonetizationSyncRequest,
  ): Promise<DeploymentProviderResult<MonetizationTargetState>>;
}
