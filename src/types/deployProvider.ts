import type { AppDeployTargetId } from '../deploy.js';

import type { DeploymentMonetizationAdapter } from './deployMonetization.js';
import type { DeploymentReleaseAdapter } from './deployRelease.js';
import type { DeploymentStoreListingAdapter } from './deployStoreListing.js';

export const DEPLOYMENT_CAPABILITIES = [
  'provision',
  'prepare',
  'build',
  'publish',
  'verify',
] as const;

export type DeploymentCapability = (typeof DEPLOYMENT_CAPABILITIES)[number];

export const DEPLOYMENT_PROVIDER_CAPABILITY_IDS = [
  'setup',
  'web-publish',
  'android-build',
  'android-publish',
  'ios-build',
  'ios-publish',
  'store-listing',
  'monetization',
  'release',
] as const;

export type DeploymentProviderCapabilityId = (typeof DEPLOYMENT_PROVIDER_CAPABILITY_IDS)[number];

export interface DeploymentProviderCapabilityDescriptor {
  readonly id: DeploymentProviderCapabilityId;
  readonly targets: readonly AppDeployTargetId[];
}

export interface DeploymentProviderDescriptor {
  readonly capabilities: readonly DeploymentProviderCapabilityDescriptor[];
  readonly displayName: string;
  readonly id: string;
  readonly packageName: string;
}

export interface DeploymentCredentialReference {
  readonly id: string;
  readonly kind: string;
  readonly provider: string;
}

export type DeploymentSecretMaterial = string;

export type DeploymentSecretResolver = (
  reference: DeploymentCredentialReference,
) => Promise<DeploymentSecretMaterial | null>;

export interface DeploymentFailure {
  readonly code: string;
  readonly message: string;
  readonly provider?: string;
  readonly target?: AppDeployTargetId;
}

export interface DeploymentAuthenticationRequiredAction {
  readonly code: string;
  readonly message: string;
  readonly provider: string;
  readonly type: 'authentication';
  readonly target?: AppDeployTargetId;
}

export interface DeploymentManualAction {
  readonly code: string;
  readonly message: string;
  readonly target: AppDeployTargetId;
  readonly type: 'manual-action';
  readonly provider?: string;
  readonly url?: string;
}

export type DeploymentRequiredAction =
  DeploymentAuthenticationRequiredAction | DeploymentManualAction;

export type DeploymentProviderResult<T> =
  | { readonly action: DeploymentRequiredAction; readonly status: 'action-required' }
  | { readonly failure: DeploymentFailure; readonly status: 'failed' }
  | { readonly status: 'completed'; readonly value: T };

export type DeploymentAuthenticationState =
  | {
      readonly action: DeploymentAuthenticationRequiredAction;
      readonly status: 'required';
    }
  | { readonly status: 'authenticated' };

export interface DeploymentProviderCapabilityState {
  readonly capability: DeploymentCapability;
  readonly status: 'available' | 'unavailable';
  readonly reason?: string;
}

export interface DeploymentAutomatedProvisioningRequirement {
  readonly code: string;
  readonly id: string;
  readonly message: string;
  readonly provider: string;
  readonly type: 'automated';
  readonly target?: AppDeployTargetId;
}

export type DeploymentProvisioningRequirement =
  | DeploymentAutomatedProvisioningRequirement
  | { readonly action: DeploymentAuthenticationRequiredAction; readonly type: 'authentication' }
  | { readonly action: DeploymentManualAction; readonly type: 'manual-action' };

export interface DeploymentProviderSetupContext {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly projectRoot: string;
  readonly resolveSecret: DeploymentSecretResolver;
  readonly target?: AppDeployTargetId;
}

export interface DeploymentProviderSetupInspection {
  readonly authentication: DeploymentAuthenticationState;
  readonly capabilities: readonly DeploymentProviderCapabilityState[];
  readonly provider: string;
  readonly provisioning: readonly DeploymentProvisioningRequirement[];
}

export interface DeploymentProviderSetupAdapter {
  readonly provider: string;
  inspectSetup(context: DeploymentProviderSetupContext): Promise<DeploymentProviderSetupInspection>;
}

export type DeploymentStoreIdentity =
  | { readonly bundleIdentifier: string; readonly target: 'ios' }
  | { readonly packageName: string; readonly target: 'android' };

export interface WebDeploymentPublishIntent {
  readonly mode: 'preview' | 'production';
  readonly alias?: string;
  readonly environment?: string;
}

export interface WebDeploymentPublication {
  readonly deploymentId: string;
  readonly production: boolean;
  readonly provider: string;
  readonly revision: string;
  readonly target: 'web';
  readonly url: string;
}

export interface WebDeploymentPublishRequest {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly exportDirectory: string;
  readonly intent: WebDeploymentPublishIntent;
  readonly projectRoot: string;
  readonly resolveSecret: DeploymentSecretResolver;
  readonly revision: string;
}

export interface WebDeploymentPublisher {
  publishAsync(
    request: WebDeploymentPublishRequest,
  ): Promise<DeploymentProviderResult<WebDeploymentPublication>>;
}

export const ANDROID_DEPLOYMENT_TRACKS = ['internal', 'alpha', 'beta', 'production'] as const;
export type AndroidDeploymentTrack = (typeof ANDROID_DEPLOYMENT_TRACKS)[number];

export const ANDROID_RELEASE_STATUSES = ['draft', 'completed'] as const;
export type AndroidReleaseStatus = (typeof ANDROID_RELEASE_STATUSES)[number];

export interface AndroidDeploymentIntent {
  readonly buildProfile: string;
  readonly releaseStatus: AndroidReleaseStatus;
  readonly track: AndroidDeploymentTrack;
}

export interface AndroidBuildInspectionRequest {
  readonly buildProfile: string;
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly packageName: string;
  readonly projectRoot: string;
  readonly resolveSecret: DeploymentSecretResolver;
}

export interface AndroidBuildInspection {
  readonly fingerprint: string;
}

export interface AndroidBuildRequest extends AndroidBuildInspectionRequest {
  readonly expectedFingerprint: string;
}

export interface AndroidBuildArtifact {
  readonly archiveUrl: string;
  readonly buildId: string;
  readonly buildProfile: string;
  readonly fingerprint: string;
  readonly provider: string;
  readonly versionCode: number;
}

export interface AndroidDeploymentBuilder {
  buildAsync(request: AndroidBuildRequest): Promise<DeploymentProviderResult<AndroidBuildArtifact>>;
  inspectAsync(
    request: AndroidBuildInspectionRequest,
  ): Promise<DeploymentProviderResult<AndroidBuildInspection>>;
}

export interface AndroidPublishInspectionRequest {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly packageName: string;
  readonly resolveSecret: DeploymentSecretResolver;
  readonly track: AndroidDeploymentTrack;
}

export interface AndroidPublishInspection {
  readonly activeVersionCodes: readonly number[];
  readonly track: AndroidDeploymentTrack;
}

export interface AndroidPublishRequest extends AndroidPublishInspectionRequest {
  readonly artifact: AndroidBuildArtifact;
  readonly releaseStatus: AndroidReleaseStatus;
  readonly revision: string;
}

export interface AndroidDeploymentPublication {
  readonly buildId: string;
  readonly buildProvider: string;
  readonly publishProvider: string;
  readonly releaseStatus: AndroidReleaseStatus;
  readonly revision: string;
  readonly target: 'android';
  readonly track: AndroidDeploymentTrack;
  readonly versionCode: number;
}

export interface AndroidDeploymentPublisher {
  inspectAsync(
    request: AndroidPublishInspectionRequest,
  ): Promise<DeploymentProviderResult<AndroidPublishInspection>>;
  publishAsync(
    request: AndroidPublishRequest,
  ): Promise<DeploymentProviderResult<AndroidDeploymentPublication>>;
  verifyAsync(
    request: AndroidPublishRequest,
  ): Promise<DeploymentProviderResult<AndroidPublishInspection>>;
}

export interface IosDeploymentIntent {
  readonly buildProfile: string;
  readonly version: string;
}

export interface IosBuildInspectionRequest {
  readonly buildProfile: string;
  readonly bundleIdentifier: string;
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly projectRoot: string;
  readonly resolveSecret: DeploymentSecretResolver;
}

export interface IosBuildInspection {
  readonly fingerprint: string;
}

export interface IosBuildRequest extends IosBuildInspectionRequest {
  readonly expectedFingerprint: string;
  readonly version: string;
}

export interface IosBuildArtifact {
  readonly archiveUrl: string;
  readonly buildId: string;
  readonly buildNumber: string;
  readonly buildProfile: string;
  readonly fingerprint: string;
  readonly provider: string;
  readonly version: string;
}

export interface IosDeploymentBuilder {
  buildAsync(request: IosBuildRequest): Promise<DeploymentProviderResult<IosBuildArtifact>>;
  inspectAsync(
    request: IosBuildInspectionRequest,
  ): Promise<DeploymentProviderResult<IosBuildInspection>>;
}

export interface IosPublishInspectionRequest {
  readonly bundleIdentifier: string;
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly resolveSecret: DeploymentSecretResolver;
  readonly version: string;
}

export interface IosPublishInspection {
  readonly buildNumber: null | string;
  readonly bundleIdentifier: string;
  readonly version: null | string;
}

export interface IosPublishRequest extends IosPublishInspectionRequest {
  readonly artifact: IosBuildArtifact;
  readonly revision: string;
}

export interface IosDeploymentPublication {
  readonly buildId: string;
  readonly buildNumber: string;
  readonly buildProvider: string;
  readonly publishProvider: string;
  readonly revision: string;
  readonly target: 'ios';
  readonly version: string;
}

export interface IosDeploymentPublisher {
  inspectAsync(
    request: IosPublishInspectionRequest,
  ): Promise<DeploymentProviderResult<IosPublishInspection>>;
  publishAsync(
    request: IosPublishRequest,
  ): Promise<DeploymentProviderResult<IosDeploymentPublication>>;
  verifyAsync(request: IosPublishRequest): Promise<DeploymentProviderResult<IosPublishInspection>>;
}

export interface DeploymentProviderRegistration {
  readonly descriptor: DeploymentProviderDescriptor;
  readonly androidBuilder?: AndroidDeploymentBuilder;
  readonly androidPublisher?: AndroidDeploymentPublisher;
  readonly iosBuilder?: IosDeploymentBuilder;
  readonly iosPublisher?: IosDeploymentPublisher;
  readonly monetization?: DeploymentMonetizationAdapter;
  readonly release?: DeploymentReleaseAdapter;
  readonly setup?: DeploymentProviderSetupAdapter;
  readonly storeListing?: DeploymentStoreListingAdapter;
  readonly webPublisher?: WebDeploymentPublisher;
}
