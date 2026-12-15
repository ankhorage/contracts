import type { EntityRegistry, SerializableSet, ValueMap } from '@ankhorage/structure';

import type { InfraControlPlaneCredentialRef, InfraSecretReference } from './infraSecrets.js';

export interface InfraWorkloadArtifact {
  /** Prebuilt image, optionally pinned by digest. No registry/build provider requirement. */
  readonly image: string;
  readonly kind: 'image';
}

export type InfraWorkloadScalarValue =
  | {
      readonly key: string;
      readonly kind: 'credential';
      readonly reference: InfraControlPlaneCredentialRef;
    }
  | { readonly kind: 'literal'; readonly value: string }
  | { readonly kind: 'output'; readonly output: string; readonly resourceId: string }
  | { readonly kind: 'secret'; readonly reference: InfraSecretReference };

export type InfraWorkloadValue =
  | InfraWorkloadScalarValue
  | {
      readonly kind: 'template';
      /** Ordered scalar segments materialized into one value only at the runtime boundary. */
      readonly segments: readonly InfraWorkloadScalarValue[];
    };

export interface InfraWorkloadPort {
  readonly port: number;
  readonly protocol?: 'tcp' | 'udp';
  /** Exact external listener port requested for a public single-replica workload. */
  readonly publishedPort?: number;
}

export type InfraWorkloadHealthSpec = {
  readonly failureThreshold?: number;
  readonly intervalSeconds?: number;
  readonly timeoutSeconds?: number;
} & (
  | { readonly command: readonly string[]; readonly kind: 'command' }
  | { readonly kind: 'http'; readonly path: string; readonly port: number }
  | { readonly kind: 'tcp'; readonly port: number }
);

export interface InfraWorkloadResourceSpec {
  readonly cpuMillis?: number;
  readonly memoryMiB?: number;
}

export interface InfraWorkloadVolumeSpec {
  readonly id: string;
  readonly mountPath: string;
  /** Persistence survives down and is retained by default on destroy. */
  readonly retention: 'delete-on-destroy' | 'retain';
  readonly sizeGiB: number;
  /** Seed a newly created empty volume from the image contents at mountPath before workload start. */
  readonly seed?: 'image';
}

/** APIs served by one workload; transport registration and handlers remain package-owned. */
export interface InfraWorkloadApiComposition {
  readonly apiIds: SerializableSet;
}

export type InfraWorkloadId = string;
export type InfraWorkloadPortRegistry = EntityRegistry<string, InfraWorkloadPort>;
export type InfraWorkloadFileMap = ValueMap<string, InfraWorkloadValue>;
export type InfraWorkloadVolumeRegistry = EntityRegistry<string, InfraWorkloadVolumeSpec, 'id'>;

export interface InfraWorkloadSpec {
  readonly artifact: InfraWorkloadArtifact;
  readonly id: InfraWorkloadId;
  /** Declarative service-to-API composition for an application environment. */
  readonly apis?: InfraWorkloadApiComposition;
  readonly args?: readonly string[];
  readonly command?: readonly string[];
  /** IDs in the composed desired-state graph; the orchestrator validates missing/cyclic edges. */
  readonly dependsOn?: SerializableSet;
  readonly environment?: ValueMap<string, InfraWorkloadValue>;
  readonly exposure?: 'internal' | 'public';
  readonly files?: InfraWorkloadFileMap;
  readonly health?: InfraWorkloadHealthSpec;
  readonly persistence?: InfraWorkloadVolumeRegistry;
  readonly ports?: InfraWorkloadPortRegistry;
  readonly replicas?: number;
  readonly resources?: InfraWorkloadResourceSpec;
}

export type InfraWorkloadRegistry = EntityRegistry<InfraWorkloadId, InfraWorkloadSpec, 'id'>;
