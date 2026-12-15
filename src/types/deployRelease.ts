import type {
  DeploymentCredentialReference,
  DeploymentProviderResult,
  DeploymentSecretResolver,
  DeploymentStoreIdentity,
} from './deployProvider.js';

export type ReleaseTarget = 'android' | 'ios' | 'web';
export type ReleaseRolloutMode = 'immediate' | 'staged';

export interface ReleaseNote {
  readonly locale: string;
  readonly text: string;
}

export interface ReleaseTargetRollout {
  readonly mode: ReleaseRolloutMode;
  readonly initialFraction?: string;
}

export interface ReleaseRollout {
  readonly android?: ReleaseTargetRollout;
  readonly ios?: ReleaseTargetRollout;
  readonly web?: ReleaseTargetRollout;
}

export interface ReleaseDesiredState {
  readonly notes: readonly ReleaseNote[];
  readonly revision: string;
  readonly rollout: ReleaseRollout;
  readonly targets: readonly ReleaseTarget[];
  readonly version: string;
}

export interface ReleaseObservedWebState {
  readonly artifactRevision: null | string;
  readonly target: 'web';
  readonly version: null | string;
}

export interface ReleaseObservedAndroidState {
  readonly artifactRevision: null | string;
  readonly releaseNotes: readonly ReleaseNote[];
  readonly rolloutStatus: 'completed' | 'draft' | 'halted' | 'inProgress' | 'missing';
  readonly target: 'android';
  readonly version: null | string;
  readonly versionCodes: readonly string[];
  readonly userFraction?: string;
}

export interface ReleaseObservedIosState {
  readonly artifactRevision: null | string;
  readonly buildNumber: null | string;
  readonly phasedReleaseState: 'ACTIVE' | 'COMPLETE' | 'INACTIVE' | 'PAUSED' | null;
  readonly releaseNotes: readonly ReleaseNote[];
  readonly target: 'ios';
  readonly version: null | string;
  readonly appVersionState?: string;
  readonly releaseType?: string;
  readonly reviewState?: string;
}

export type ReleaseObservedTargetState =
  ReleaseObservedAndroidState | ReleaseObservedIosState | ReleaseObservedWebState;

export interface ReleaseObservedState {
  readonly targets: readonly ReleaseObservedTargetState[];
}

export type ReleasePlanStatus = 'blocked' | 'changes' | 'no-change' | 'waiting';
export type ReleaseStepRetry = 'never' | 'reinspect' | 'safe';
export type ReleaseStepOperation =
  | 'build'
  | 'prepare'
  | 'publish'
  | 'record'
  | 'release'
  | 'rollout'
  | 'submit-review'
  | 'sync-notes'
  | 'verify';

export interface ReleaseDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly severity: 'error' | 'warning';
  readonly target?: 'release' | ReleaseTarget;
}

export interface ReleasePlanStep {
  readonly dependsOn: readonly string[];
  readonly id: string;
  readonly irreversible: boolean;
  readonly operation: ReleaseStepOperation;
  readonly retry: ReleaseStepRetry;
  readonly target: 'release' | ReleaseTarget;
}

export interface ReleasePlan {
  readonly currentRevision: string;
  readonly desiredRevision: string;
  readonly diagnostics: readonly ReleaseDiagnostic[];
  readonly status: ReleasePlanStatus;
  readonly steps: readonly ReleasePlanStep[];
}

export type ReleaseLifecycleControl =
  | {
      readonly action: 'cancel-phased' | 'cancel-review' | 'pause-phased' | 'resume-phased';
      readonly target: 'ios';
    }
  | { readonly action: 'halt' | 'resume'; readonly target: 'android' };

export type ReleaseMutationResult =
  | { readonly code: string; readonly status: 'blocked' }
  | { readonly code: string; readonly status: 'failed' }
  | { readonly status: 'completed' };

export type ReleaseControlExecutionResult =
  | { readonly code: string; readonly mutationAttempted: boolean; readonly status: 'failed' }
  | { readonly code: string; readonly mutationAttempted: false; readonly status: 'blocked' }
  | { readonly mutationAttempted: boolean; readonly status: 'completed' };

export interface ReleaseAdapterContext {
  readonly credentials: readonly DeploymentCredentialReference[];
  readonly identity: DeploymentStoreIdentity;
  readonly resolveSecret: DeploymentSecretResolver;
}

export interface ReleaseInspectionRequest extends ReleaseAdapterContext {
  readonly version: string;
}

export interface ReleaseStepExecutionRequest extends ReleaseAdapterContext {
  readonly desired: ReleaseDesiredState;
  readonly step: ReleasePlanStep;
}

export interface ReleaseControlRequest extends ReleaseAdapterContext {
  readonly control: ReleaseLifecycleControl;
  readonly desired: ReleaseDesiredState;
}

export type ReleaseObservedNativeState = ReleaseObservedAndroidState | ReleaseObservedIosState;

export interface DeploymentReleaseAdapter {
  readonly target: 'android' | 'ios';
  controlAsync(request: ReleaseControlRequest): Promise<ReleaseControlExecutionResult>;
  executeStepAsync(request: ReleaseStepExecutionRequest): Promise<ReleaseMutationResult>;
  inspectAsync(
    request: ReleaseInspectionRequest,
  ): Promise<DeploymentProviderResult<ReleaseObservedNativeState>>;
}
