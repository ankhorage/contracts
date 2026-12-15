import type { AppEnvironmentId } from '../environments.js';
import type { INFRA_ADAPTER_CATALOG } from '../infraCatalog.js';

import type {
  InfraDestroyRequest,
  InfraGeneratedArtifact,
  InfraLedger,
  InfraOutput,
  InfraOwnedResource,
  InfraPlanAction,
  InfraResourceStatus,
  InfraResult,
} from './infraLifecycle.js';
import type {
  InfraAdapterId,
  InfraComputeProviderId,
  InfraComputeSelection,
  InfraEnvironmentSpec,
  InfraRuntimeProviderId,
  InfraRuntimeSelection,
  InfraServerlessProviderId,
  InfraServerlessSelection,
} from './infraManifest.js';
import type { InfraControlPlaneCredentialRef, InfraSecretReference } from './infraSecrets.js';
import type { InfraComputeTarget } from './infraTargets.js';
import type { InfraWorkloadSpec } from './infraWorkload.js';

/** Package exports must match this exact catalog entry; optional operations are advertised explicitly. */
export type InfraAdapterDescriptor<P extends InfraAdapterId = InfraAdapterId> = {
  [K in P]: (typeof INFRA_ADAPTER_CATALOG)[K] & {
    readonly operations?: readonly ('diagnostics' | 'generate' | 'resume' | 'suspend')[];
  };
}[P];

/** Trusted execution-only control-plane credential lookup, resolution and persistence. */
export interface InfraCredentialPort {
  /** Return a credential bundle when present; absence is not an error. */
  findAsync(
    reference: InfraControlPlaneCredentialRef,
  ): Promise<InfraResult<null | Readonly<Record<string, string>>>>;
  /** Persist an opaque provider-owned credential bundle without exposing its schema to the host. */
  persistAsync(
    reference: InfraControlPlaneCredentialRef,
    values: Readonly<Record<string, string>>,
  ): Promise<InfraResult<null>>;
  /** Resolve a required credential bundle; absence is an error. */
  resolveAsync(
    reference: InfraControlPlaneCredentialRef,
  ): Promise<InfraResult<Readonly<Record<string, string>>>>;
}

/** Trusted execution-only ports. Implementations must not serialize resolved credential values. */
export interface InfraExecutionContext {
  readonly credentials: InfraCredentialPort;
  readonly desired: InfraEnvironmentSpec;
  readonly environment: AppEnvironmentId;
  readonly projectId: string;
  readonly secrets: {
    resolveAsync(reference: InfraSecretReference): Promise<InfraResult<string>>;
  };
  readonly previous?: InfraLedger;
  readonly signal?: AbortSignal;
}

export interface InfraReconcileResult {
  readonly outputs: readonly InfraOutput[];
  readonly resources: readonly InfraOwnedResource[];
}

/** Current portable compute state resolved without creating, updating or deleting resources. */
export interface InfraComputeSnapshot extends InfraReconcileResult {
  readonly targets: readonly InfraComputeTarget[];
}

export interface InfraComputeAdapter<P extends InfraComputeProviderId = InfraComputeProviderId> {
  readonly descriptor: InfraAdapterDescriptor<P>;
  destroyAsync(
    context: InfraExecutionContext,
    request: InfraDestroyRequest,
  ): Promise<InfraResult<InfraReconcileResult>>;
  ensureAsync(
    context: InfraExecutionContext,
    selection: InfraComputeSelection<P>,
  ): Promise<InfraResult<InfraComputeSnapshot>>;
  /** Read-only discovery for planning and stateless runtime projection. Missing compute is empty. */
  inspectAsync(
    context: InfraExecutionContext,
    selection: InfraComputeSelection<P>,
  ): Promise<InfraResult<InfraComputeSnapshot>>;
  planAsync(
    context: InfraExecutionContext,
    selection: InfraComputeSelection<P>,
  ): Promise<InfraResult<readonly InfraPlanAction[]>>;
  statusAsync(context: InfraExecutionContext): Promise<InfraResult<readonly InfraResourceStatus[]>>;
  /** Read-only prerequisites, config and control-plane credential validation. */
  validateAsync(
    context: InfraExecutionContext,
    selection: InfraComputeSelection<P>,
  ): Promise<InfraResult<null>>;
}

export interface InfraRuntimeDesiredState<
  P extends InfraRuntimeProviderId = InfraRuntimeProviderId,
> {
  /** Previously resolved outputs available to portable workload value references. */
  readonly availableOutputs: readonly InfraOutput[];
  readonly selection: InfraRuntimeSelection<P>;
  readonly targets: readonly InfraComputeTarget[];
  readonly workloads: readonly InfraWorkloadSpec[];
}

export interface InfraRuntimeAdapter<P extends InfraRuntimeProviderId = InfraRuntimeProviderId> {
  readonly descriptor: InfraAdapterDescriptor<P>;
  destroyAsync(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
    request: InfraDestroyRequest,
  ): Promise<InfraResult<InfraReconcileResult>>;
  ensureAsync(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
  ): Promise<InfraResult<InfraReconcileResult>>;
  planAsync(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
  ): Promise<InfraResult<readonly InfraPlanAction[]>>;
  statusAsync(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
  ): Promise<InfraResult<readonly InfraResourceStatus[]>>;
  suspendAsync(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
  ): Promise<InfraResult<InfraReconcileResult>>;
  /** Read-only prerequisites and desired-state validation; no cluster creation. */
  validateAsync(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
  ): Promise<InfraResult<null>>;
  generateAsync?(
    context: InfraExecutionContext,
    desired: InfraRuntimeDesiredState<P>,
  ): Promise<InfraResult<readonly InfraGeneratedArtifact[]>>;
}

/** Built Worker and static assets supplied by the application toolchain; never bundled by the adapter. */
export interface InfraServerlessArtifact {
  /** Built static asset directory, relative to the project root. */
  readonly assetsDirectory: string;
  /** Built Worker entry module, relative to the project root. */
  readonly entry: string;
}

export interface InfraServerlessDesiredState<
  P extends InfraServerlessProviderId = InfraServerlessProviderId,
> {
  readonly artifact: InfraServerlessArtifact;
  /** Resolved outputs of sibling services available to portable bindings. */
  readonly availableOutputs: readonly InfraOutput[];
  readonly selection: InfraServerlessSelection<P>;
}

/** Compute-free hosting: one adapter owns script, assets, bindings, secrets and cron lifecycle. */
export interface InfraServerlessAdapter<
  P extends InfraServerlessProviderId = InfraServerlessProviderId,
> {
  readonly descriptor: InfraAdapterDescriptor<P>;
  destroyAsync(
    context: InfraExecutionContext,
    desired: InfraServerlessDesiredState<P>,
    request: InfraDestroyRequest,
  ): Promise<InfraResult<InfraReconcileResult>>;
  ensureAsync(
    context: InfraExecutionContext,
    desired: InfraServerlessDesiredState<P>,
  ): Promise<InfraResult<InfraReconcileResult>>;
  planAsync(
    context: InfraExecutionContext,
    desired: InfraServerlessDesiredState<P>,
  ): Promise<InfraResult<readonly InfraPlanAction[]>>;
  statusAsync(
    context: InfraExecutionContext,
    desired: InfraServerlessDesiredState<P>,
  ): Promise<InfraResult<readonly InfraResourceStatus[]>>;
  validateAsync(
    context: InfraExecutionContext,
    desired: InfraServerlessDesiredState<P>,
  ): Promise<InfraResult<null>>;
  /** Emit local development configuration without secret values. */
  generateAsync?(
    context: InfraExecutionContext,
    desired: InfraServerlessDesiredState<P>,
  ): Promise<InfraResult<readonly InfraGeneratedArtifact[]>>;
}

/** A service can own several capabilities but contributes one deduplicated platform instance. */
export interface InfraServiceAdapter {
  readonly descriptor: InfraAdapterDescriptor<
    | 'cerbos'
    | 'hydradb'
    | 'neo4j'
    | 'neon'
    | 'neptune'
    | 'r2'
    | 's3'
    | 'supabase'
    | 'supabase-vault'
  >;
  desiredWorkloadsAsync(
    context: InfraExecutionContext,
  ): Promise<InfraResult<readonly InfraWorkloadSpec[]>>;
  destroyAsync(
    context: InfraExecutionContext,
    request: InfraDestroyRequest,
  ): Promise<InfraResult<InfraReconcileResult>>;
  planAsync(context: InfraExecutionContext): Promise<InfraResult<readonly InfraPlanAction[]>>;
  reconcileAsync(
    context: InfraExecutionContext,
    runtimeOutputs: readonly InfraOutput[],
  ): Promise<InfraResult<InfraReconcileResult>>;
  statusAsync(context: InfraExecutionContext): Promise<InfraResult<readonly InfraResourceStatus[]>>;
  /** Read-only service config, bootstrap credentials and dependency validation. */
  validateAsync(context: InfraExecutionContext): Promise<InfraResult<null>>;
  /** Mutating pre-runtime preparation invoked only by an orchestrated `up` operation. */
  prepareAsync?(context: InfraExecutionContext): Promise<InfraResult<null>>;
  suspendAsync?(context: InfraExecutionContext): Promise<InfraResult<InfraReconcileResult>>;
}
