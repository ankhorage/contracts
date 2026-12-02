import type { AuthFlowConfig, AuthOAuthConfig } from '../auth.js';
import type { EntityRegistry, SerializableSet, ValueMap } from '../collections.js';
import type { ApiDefinitionRegistry, DataContractValue } from '../data/index.js';
import type { AppEnvironmentId } from '../environments.js';
import type { INFRA_ADAPTER_CATALOG, INFRA_RUNTIME_COMPATIBILITY } from '../infraCatalog.js';
import type { AuthProfileSpec, AuthScope, AuthSignInSpec, AuthSignUpSpec } from '../types.js';
import type { InfraControlPlaneCredentialRef, InfraSecretReference } from './infraSecrets.js';
import type { InfraWorkloadRegistry } from './infraWorkload.js';

export type InfraAdapterId = keyof typeof INFRA_ADAPTER_CATALOG;
export type InfraCapability =
  (typeof INFRA_ADAPTER_CATALOG)[InfraAdapterId]['capabilities'][number];
export type InfraProviderFor<C extends InfraCapability> = {
  [P in InfraAdapterId]: C extends (typeof INFRA_ADAPTER_CATALOG)[P]['capabilities'][number]
    ? P
    : never;
}[InfraAdapterId];
export type InfraComputeProviderId = InfraProviderFor<'compute'>;
export type InfraRuntimeProviderId = keyof typeof INFRA_RUNTIME_COMPATIBILITY;
export type InfraServerlessProviderId = InfraProviderFor<'serverless'>;

/** Non-secret provider configuration; credentials are resolved only at the execution boundary. */
export interface InfraComputeConfigMap {
  readonly local: { readonly workingDirectory?: string };
  readonly hetzner: {
    readonly location: string;
    readonly serverType?: string;
    readonly image?: string;
    readonly credentials?: InfraControlPlaneCredentialRef;
    readonly ssh?: {
      readonly user?: string;
      readonly port?: number;
      readonly credentials?: InfraControlPlaneCredentialRef;
    };
  };
  readonly ec2: {
    readonly region: string;
    readonly instanceType: string;
    readonly ami: string;
    readonly architecture: 'x86_64' | 'arm64';
    readonly vpcId: string;
    readonly subnetId: string;
    readonly securityGroupIds: readonly string[];
    readonly credentials?: InfraControlPlaneCredentialRef;
    readonly iamInstanceProfile?: string;
    readonly ssh: {
      readonly keyName: string;
      readonly credentials: InfraControlPlaneCredentialRef;
      readonly hostKeyFingerprint: string;
      readonly authorizedCidrs: readonly string[];
      readonly user?: string;
      readonly port?: number;
    };
    readonly rootVolume?: {
      readonly sizeGiB?: number;
      readonly type?: 'gp3' | 'gp2' | 'io1' | 'io2';
      readonly iops?: number;
      readonly throughputMiBps?: number;
      readonly deleteOnTermination?: boolean;
    };
    readonly tags?: Readonly<Record<string, string>>;
  };
}

export interface InfraRuntimeConfigMap {
  readonly minikube: {
    readonly profile?: string;
    readonly driver?: 'docker' | 'podman';
    readonly cpus?: number;
    readonly memoryMiB?: number;
  };
  readonly k3s: {
    readonly version?: string;
    readonly topology?: { readonly servers: number; readonly agents: number };
  };
  readonly 'docker-compose': { readonly projectName?: string };
}

/** Non-secret serverless hosting configuration; control-plane values are references only. */
export interface InfraServerlessConfigMap {
  readonly workers: {
    /** Cloudflare Worker script name; defaults to the project and environment identity. */
    readonly name?: string;
    readonly accountId?: string;
    readonly credentials: InfraControlPlaneCredentialRef;
    /** Cloudflare compatibility date (YYYY-MM-DD) pinned for deterministic deployments. */
    readonly compatibilityDate: string;
    /** Static Assets directory uploaded beside the Worker, relative to the project root. */
    readonly assets: { readonly directory: string };
    /** Path patterns that always run the Worker first so API calls never fall through to HTML. */
    readonly apiRoutes: readonly string[];
    /** Non-secret plain-text bindings. */
    readonly vars?: Readonly<Record<string, string>>;
    /** Worker secret binding name to the control-plane credential whose value is bound at deploy. */
    readonly secrets?: Readonly<Record<string, InfraControlPlaneCredentialRef>>;
    readonly domain?: string;
    /** Declared Cron Trigger expressions. */
    readonly crons?: readonly string[];
  };
}

export type InfraComputeSelection<P extends InfraComputeProviderId = InfraComputeProviderId> = {
  [K in P]: { readonly provider: K } & InfraComputeConfigMap[K];
}[P];
export type InfraRuntimeSelection<P extends InfraRuntimeProviderId = InfraRuntimeProviderId> = {
  [K in P]: { readonly provider: K } & InfraRuntimeConfigMap[K];
}[P];

export type InfraServerlessSelection<
  P extends InfraServerlessProviderId = InfraServerlessProviderId,
> = {
  [K in P]: { readonly provider: K } & InfraServerlessConfigMap[K];
}[P];

/** Compute-bound runtimes pair with a compute provider; serverless runtimes own their hosting. */
export type InfraComputeDeploymentSpec = {
  [R in InfraRuntimeProviderId]: {
    readonly compute: InfraComputeSelection<(typeof INFRA_RUNTIME_COMPATIBILITY)[R][number]>;
    readonly runtime: InfraRuntimeSelection<R>;
  };
}[InfraRuntimeProviderId];

/** Compute-free deployment owned entirely by one serverless provider. */
export interface InfraServerlessDeploymentSpec {
  readonly compute?: undefined;
  readonly runtime: InfraServerlessSelection;
}

/** A discriminated union derived from the runtime catalog, never a Cartesian product. */
export type InfraDeploymentSpec = InfraComputeDeploymentSpec | InfraServerlessDeploymentSpec;

/** Portable S3-compatible persistence target; privileged values stay behind one credential ref. */
export interface InfraS3PersistenceTarget {
  readonly endpoint: string;
  readonly region: string;
  readonly bucket: string;
  readonly credentials: InfraControlPlaneCredentialRef;
  readonly forcePathStyle?: boolean;
}

/** Scheduled database protection intent; the selected database provider owns its concrete engine. */
export interface InfraScheduledDatabaseBackupSpec {
  readonly mode: 'scheduled';
  readonly target: InfraS3PersistenceTarget;
  readonly intervalHours?: number;
}

export interface InfraDatabaseConfigMap {
  readonly supabase: {
    readonly tier?: 'dev' | 'prod';
    readonly backup?: InfraScheduledDatabaseBackupSpec;
  };
  readonly neon: {
    /** Neon control-plane project identity and credential reference. */
    readonly project: {
      readonly name: string;
      readonly regionId: string;
      readonly credentials: InfraControlPlaneCredentialRef;
    };
    /** Optional named branch; omitting it keeps Neon’s provider-created primary branch. */
    readonly branch?: { readonly name: string };
    /** Optional named database on the selected branch. */
    readonly database?: { readonly name: string };
    /** Optional named PostgreSQL role on the selected branch. */
    readonly role?: { readonly name: string };
  };
}
/** Server-side graph connection intent; each provider resolves the referenced credential material. */
export interface InfraGraphDatabaseConnectionSpec {
  readonly endpoint: string;
  readonly credentials: InfraSecretReference;
}
export interface InfraGraphDatabaseConfigMap {
  readonly neo4j: InfraGraphDatabaseConnectionSpec;
  readonly neptune: InfraGraphDatabaseConnectionSpec;
  /** HydraDB is deployed as a persistent runtime workload with its verified write guarantees. */
  readonly hydradb: InfraGraphDatabaseConnectionSpec & {
    readonly cypherEngine: 'datafusion';
    readonly mutationAtomicity: 'statement';
  };
}
export interface InfraObjectStorageConfigMap {
  readonly supabase: {
    readonly buckets?: SerializableSet;
    readonly backend?: InfraS3PersistenceTarget;
  };
  readonly r2: {
    readonly buckets?: SerializableSet;
    readonly accountId?: string;
    readonly credentials?: InfraControlPlaneCredentialRef;
  };
  readonly s3: {
    readonly bucket: string;
    readonly region: string;
    readonly credentials: InfraControlPlaneCredentialRef;
  };
}
export interface InfraAuthConfigMap {
  readonly neon: {
    readonly scope?: AuthScope;
    readonly flow?: AuthFlowConfig;
    readonly signIn?: AuthSignInSpec;
    readonly signUp?: AuthSignUpSpec;
    readonly oauth?: AuthOAuthConfig;
    readonly profile?: AuthProfileSpec;
  };
  readonly supabase: {
    readonly scope?: AuthScope;
    readonly flow?: AuthFlowConfig;
    readonly signIn?: AuthSignInSpec;
    readonly signUp?: AuthSignUpSpec;
    readonly oauth?: AuthOAuthConfig;
    readonly profile?: AuthProfileSpec;
  };
}
export interface InfraAuthzConfigMap {
  readonly cerbos: {
    readonly kind: 'RBAC' | 'ABAC';
    readonly policies?: ValueMap<string, string>;
  };
}
export interface InfraSecretStoreConfigMap {
  readonly 'supabase-vault': { readonly schema?: string };
}

export type InfraDatabaseSpec = {
  [P in InfraProviderFor<'database'>]: { readonly provider: P } & InfraDatabaseConfigMap[P];
}[InfraProviderFor<'database'>];
export type InfraGraphDatabaseSpec = {
  [P in InfraProviderFor<'graphDatabase'>]: {
    readonly provider: P;
  } & InfraGraphDatabaseConfigMap[P];
}[InfraProviderFor<'graphDatabase'>];
export type InfraObjectStorageSpec = {
  [P in InfraProviderFor<'objectStorage'>]: {
    readonly provider: P;
  } & InfraObjectStorageConfigMap[P];
}[InfraProviderFor<'objectStorage'>];
export type InfraAuthSpec = {
  [P in InfraProviderFor<'auth'>]: { readonly provider: P } & InfraAuthConfigMap[P];
}[InfraProviderFor<'auth'>];
export type InfraAuthzSpec = {
  [P in InfraProviderFor<'authz'>]: { readonly provider: P } & InfraAuthzConfigMap[P];
}[InfraProviderFor<'authz'>];
export type InfraSecretStoreSpec = {
  [P in InfraProviderFor<'secretStore'>]: { readonly provider: P } & InfraSecretStoreConfigMap[P];
}[InfraProviderFor<'secretStore'>];

export interface InfraNetworkingTlsSpec {
  /** First production slice: runtime-managed ACME using the HTTP-01 challenge. */
  readonly mode: 'acme-http-01';
  /** ACME registration and expiry-notification contact. */
  readonly contactEmail: string;
}

export interface InfraNetworkingSpec {
  /** Public DNS name intent, not automatic DNS/CDN vendor provisioning. */
  readonly domain?: string;
  /** Absolute HTTP(S) origin used by workloads that must know their external URL at startup. */
  readonly publicBaseUrl?: string;
  /** Runtime-neutral automatic TLS intent; the selected runtime owns concrete ingress configuration. */
  readonly tls?: InfraNetworkingTlsSpec;
}

export interface InfraEnvironmentSpec {
  readonly deployment: InfraDeploymentSpec;
  readonly database?: InfraDatabaseSpec;
  readonly graphDatabase?: InfraGraphDatabaseSpec;
  readonly objectStorage?: InfraObjectStorageSpec;
  readonly auth?: InfraAuthSpec;
  readonly authz?: InfraAuthzSpec;
  readonly secretStore?: InfraSecretStoreSpec;
  readonly networking?: InfraNetworkingSpec;
  readonly workloads?: InfraWorkloadRegistry;
}

export type InfraModuleId = string;

export interface InfraModuleSpec {
  readonly config?: DataContractValue;
}

export type InfraModuleRegistry = EntityRegistry<InfraModuleId, InfraModuleSpec>;

export interface InfraManifest {
  readonly environments: Readonly<
    Record<'local', InfraEnvironmentSpec> &
      Partial<Record<Exclude<AppEnvironmentId, 'local'>, InfraEnvironmentSpec>>
  >;
  readonly apis?: ApiDefinitionRegistry;
  readonly modules: InfraModuleRegistry;
}
