import type { AppEnvironmentId } from '../environments.js';

import type { InfraAdapterId } from './infraManifest.js';
import type { InfraSecretReference } from './infraSecrets.js';
import type { InfraComputeTarget } from './infraTargets.js';

/** Identity must be verified before mutation; unowned resources must never be pruned. */
export interface InfraResourceIdentity {
  readonly adapter: InfraAdapterId;
  readonly environment: AppEnvironmentId;
  readonly projectId: string;
  readonly resourceId: string;
}

export interface InfraOwnedResource {
  readonly dependsOn: readonly InfraResourceIdentity[];
  readonly identity: InfraResourceIdentity;
  readonly persistent: boolean;
  readonly retention: 'delete-on-destroy' | 'retain';
  readonly externalId?: string;
}

export interface InfraDiagnostic {
  readonly code: string;
  /** Safe human-readable detail. Tokens and privileged values must be redacted by the producer. */
  readonly message: string;
  readonly severity: 'error' | 'info' | 'warning';
  readonly owner?: InfraResourceIdentity;
  readonly path?: readonly (number | string)[];
}

export type InfraResult<T> =
  | { readonly diagnostics: readonly InfraDiagnostic[]; readonly ok: false }
  | { readonly diagnostics: readonly InfraDiagnostic[]; readonly ok: true; readonly value: T };

export interface InfraPlanAction {
  readonly dependsOn: readonly InfraResourceIdentity[];
  readonly detail: string;
  readonly impact: 'deletes-data' | 'interrupts-service' | 'none';
  readonly operation: 'create' | 'delete' | 'noop' | 'retain' | 'update';
  readonly owner: InfraResourceIdentity;
}

export interface InfraPlan {
  /** Ordered dependency-first; teardown consumers reverse dependency order. */
  readonly actions: readonly InfraPlanAction[];
  readonly environment: AppEnvironmentId;
  readonly projectId: string;
}

export interface InfraResourceStatus {
  readonly owner: InfraResourceIdentity;
  readonly state:
    'absent' | 'degraded' | 'failed' | 'pending' | 'ready' | 'retained' | 'stopped' | 'unknown';
  readonly detail?: string;
  readonly diagnostics?: readonly InfraDiagnostic[];
}

export interface InfraStatus {
  readonly environment: AppEnvironmentId;
  readonly projectId: string;
  readonly resources: readonly InfraResourceStatus[];
  readonly state: InfraResourceStatus['state'];
}

/** A privileged output has a reference, never a value field or environment export name. */
export type InfraOutput = { readonly name: string; readonly owner: InfraResourceIdentity } & (
  | {
      readonly reference: InfraSecretReference;
      readonly visibility: 'secret';
      readonly environmentVariable?: never;
      readonly value?: never;
    }
  | {
      readonly value: boolean | number | string;
      readonly visibility: 'public';
      readonly environmentVariable?: string;
      readonly reference?: never;
    }
);

export interface InfraGeneratedArtifact {
  readonly content: string;
  readonly owner: InfraResourceIdentity;
  /** Project-relative file path validated by the writer before touching the filesystem. */
  readonly path: string;
  readonly executable?: boolean;
}

export interface InfraLedger {
  readonly artifacts: readonly { readonly owner: InfraResourceIdentity; readonly path: string }[];
  readonly environment: AppEnvironmentId;
  /** Last successfully reconciled public values and privileged references; never resolved secrets. */
  readonly outputs: readonly InfraOutput[];
  readonly projectId: string;
  readonly resources: readonly InfraOwnedResource[];
  readonly schemaVersion: 1;
  /** Last successfully reconciled portable targets required by stateless runtime operations. */
  readonly targets: readonly InfraComputeTarget[];
}

/** No default environment or confirmation is possible for destruction. */
export interface InfraDestroyRequest {
  readonly confirmation: { readonly environment: AppEnvironmentId; readonly projectId: string };
  readonly environment: AppEnvironmentId;
  /** Data deletion is a separate, explicit resource-scoped authorization in every environment. */
  readonly persistence:
    | { readonly confirmedResources: readonly InfraResourceIdentity[]; readonly policy: 'delete' }
    | { readonly policy: 'retain' };
  readonly projectId: string;
}
