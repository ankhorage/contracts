import type { EntityRegistry, SerializableSet, ValueMap } from '@ankhorage/structure';

import type { AuthFlowConfig, AuthOAuthConfig, CognitoUserPoolConfig } from '../auth.js';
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
  readonly ec2: {
    readonly ami: string;
    readonly architecture: 'arm64' | 'x86_64';
    readonly instanceType: string;
    readonly region: string;
    readonly securityGroupIds: readonly string[];
    readonly ssh: {
      readonly authorizedCidrs: readonly string[];
      readonly credentials: InfraControlPlaneCredentialRef;
      readonly hostKeyFingerprint: string;
      readonly keyName: string;
      readonly port?: number;
      readonly user?: string;
    };
    readonly subnetId: string;
    readonly vpcId: string;
    readonly credentials?: InfraControlPlaneCredentialRef;
    readonly iamInstanceProfile?: string;
    readonly rootVolume?: {
      readonly deleteOnTermination?: boolean;
      readonly iops?: number;
      readonly sizeGiB?: number;
      readonly throughputMiBps?: number;
      readonly type?: 'gp2' | 'gp3' | 'io1' | 'io2';
    };
    readonly tags?: Readonly<Record<string, string>>;
  };
  readonly hetzner: {
    readonly location: string;
    readonly credentials?: InfraControlPlaneCredentialRef;
    readonly image?: string;
    readonly serverType?: string;
    readonly ssh?: {
      readonly credentials?: InfraControlPlaneCredentialRef;
      readonly port?: number;
      readonly user?: string;
    };
  };
  readonly local: { readonly workingDirectory?: string };
}

export interface InfraRuntimeConfigMap {
  readonly 'docker-compose': { readonly projectName?: string };
  readonly k3s: {
    readonly topology?: { readonly agents: number; readonly servers: number };
    readonly version?: string;
  };
  readonly minikube: {
    readonly cpus?: number;
    readonly driver?: 'docker' | 'podman';
    readonly memoryMiB?: number;
    readonly profile?: string;
  };
}

/** Non-secret serverless hosting configuration; control-plane values are references only. */
export interface InfraServerlessConfigMap {
  readonly workers: {
    /** Path patterns that always run the Worker first so API calls never fall through to HTML. */
    readonly apiRoutes: readonly string[];
    /** Static Assets directory uploaded beside the Worker, relative to the project root. */
    readonly assets: { readonly directory: string };
    /** Cloudflare compatibility date (YYYY-MM-DD) pinned for deterministic deployments. */
    readonly compatibilityDate: string;
    readonly credentials: InfraControlPlaneCredentialRef;
    readonly accountId?: string;
    /** Declared Cron Trigger expressions. */
    readonly crons?: readonly string[];
    readonly domain?: string;
    /** Cloudflare Worker script name; defaults to the project and environment identity. */
    readonly name?: string;
    /** Worker secret binding name to the control-plane credential whose value is bound at deploy. */
    readonly secrets?: Readonly<Record<string, InfraControlPlaneCredentialRef>>;
    /** Non-secret plain-text bindings. */
    readonly vars?: Readonly<Record<string, string>>;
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
  readonly runtime: InfraServerlessSelection;
  readonly compute?: undefined;
}

/** A discriminated union derived from the runtime catalog, never a Cartesian product. */
export type InfraDeploymentSpec = InfraComputeDeploymentSpec | InfraServerlessDeploymentSpec;

/** Portable S3-compatible persistence target; privileged values stay behind one credential ref. */
export interface InfraS3PersistenceTarget {
  readonly bucket: string;
  readonly credentials: InfraControlPlaneCredentialRef;
  readonly endpoint: string;
  readonly region: string;
  readonly forcePathStyle?: boolean;
}

/** Scheduled database protection intent; the selected database provider owns its concrete engine. */
export interface InfraScheduledDatabaseBackupSpec {
  readonly mode: 'scheduled';
  readonly target: InfraS3PersistenceTarget;
  readonly intervalHours?: number;
}

export interface InfraDatabaseConfigMap {
  readonly neon: {
    /** Neon control-plane project identity and credential reference. */
    readonly project: {
      readonly credentials: InfraControlPlaneCredentialRef;
      readonly name: string;
      readonly regionId: string;
    };
    /** Optional named branch; omitting it keeps Neon’s provider-created primary branch. */
    readonly branch?: { readonly name: string };
    /**
     * Control-plane reference to the PostgreSQL connection string of this environment's database.
     * Only compute-bound deployments declare it; Workers bind `runtime.secrets.DATABASE_URL`.
     */
    readonly connection?: { readonly credentials: InfraControlPlaneCredentialRef };
    /** Optional named database on the selected branch. */
    readonly database?: { readonly name: string };
    /** Optional named PostgreSQL role on the selected branch. */
    readonly role?: { readonly name: string };
  };
  readonly supabase: {
    readonly backup?: InfraScheduledDatabaseBackupSpec;
    readonly tier?: 'dev' | 'prod';
  };
}
/** Server-side graph connection intent; each provider resolves the referenced credential material. */
export interface InfraGraphDatabaseConnectionSpec {
  readonly credentials: InfraSecretReference;
  readonly endpoint: string;
}
export interface InfraGraphDatabaseConfigMap {
  /** HydraDB is deployed as a persistent runtime workload with its verified write guarantees. */
  readonly hydradb: InfraGraphDatabaseConnectionSpec & {
    readonly cypherEngine: 'datafusion';
    readonly mutationAtomicity: 'statement';
  };
  readonly neo4j: InfraGraphDatabaseConnectionSpec;
  readonly neptune: InfraGraphDatabaseConnectionSpec;
}
export interface InfraObjectStorageConfigMap {
  readonly r2: {
    readonly accountId?: string;
    readonly buckets?: SerializableSet;
    readonly credentials?: InfraControlPlaneCredentialRef;
  };
  readonly s3: {
    readonly bucket: string;
    readonly credentials: InfraControlPlaneCredentialRef;
    readonly region: string;
  };
  readonly supabase: {
    readonly backend?: InfraS3PersistenceTarget;
    readonly buckets?: SerializableSet;
  };
}
export interface InfraAuthConfigMap {
  /** Existing User Pool client selection; this does not represent an Infra adapter or lifecycle. */
  readonly cognito: CognitoUserPoolConfig & {
    readonly flow?: AuthFlowConfig;
    readonly profile?: AuthProfileSpec;
    readonly scope?: AuthScope;
    readonly signIn?: AuthSignInSpec;
    readonly signUp?: AuthSignUpSpec;
  };
  readonly neon: {
    readonly flow?: AuthFlowConfig;
    readonly oauth?: AuthOAuthConfig;
    readonly profile?: AuthProfileSpec;
    readonly scope?: AuthScope;
    readonly signIn?: AuthSignInSpec;
    readonly signUp?: AuthSignUpSpec;
  };
  readonly supabase: {
    readonly flow?: AuthFlowConfig;
    readonly oauth?: AuthOAuthConfig;
    readonly profile?: AuthProfileSpec;
    readonly scope?: AuthScope;
    readonly signIn?: AuthSignInSpec;
    readonly signUp?: AuthSignUpSpec;
  };
}
export interface InfraAuthzConfigMap {
  readonly cerbos: {
    readonly kind: 'ABAC' | 'RBAC';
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
type ProvisionedInfraAuthSpec = {
  [P in InfraProviderFor<'auth'>]: { readonly provider: P } & InfraAuthConfigMap[P];
}[InfraProviderFor<'auth'>];
/** Existing Cognito selection is application configuration, not an Infra provisioning adapter. */
export type InfraAuthSpec =
  ProvisionedInfraAuthSpec | ({ readonly provider: 'cognito' } & InfraAuthConfigMap['cognito']);
export type InfraAuthzSpec = {
  [P in InfraProviderFor<'authz'>]: { readonly provider: P } & InfraAuthzConfigMap[P];
}[InfraProviderFor<'authz'>];
export type InfraSecretStoreSpec = {
  [P in InfraProviderFor<'secretStore'>]: { readonly provider: P } & InfraSecretStoreConfigMap[P];
}[InfraProviderFor<'secretStore'>];

export interface InfraNetworkingTlsSpec {
  /** ACME registration and expiry-notification contact. */
  readonly contactEmail: string;
  /** First production slice: runtime-managed ACME using the HTTP-01 challenge. */
  readonly mode: 'acme-http-01';
}

export interface InfraNetworkingSpec {
  /** Public DNS name intent, not automatic DNS/CDN vendor provisioning. */
  readonly domain?: string;
  /** Absolute HTTP(S) origin used by workloads that must know their external URL at startup. */
  readonly publicBaseUrl?: string;
  /** Runtime-neutral automatic TLS intent; the selected runtime owns concrete ingress configuration. */
  readonly tls?: InfraNetworkingTlsSpec;
}

/** Credential material for SMTP is referenced only; resolved values stay at the execution boundary. */
export type InfraMailCredentialRef = InfraControlPlaneCredentialRef | InfraSecretReference;

/** Local capture keeps outgoing mail inspectable without delivering it to real recipients. */
export interface InfraMailCaptureSpec {
  readonly transport: 'capture';
}

/** Provider-neutral SMTP relay selection with sender identity and referenced credentials. */
export interface InfraMailSmtpSpec {
  readonly credentials: {
    readonly password: InfraMailCredentialRef;
    readonly username: InfraMailCredentialRef;
  };
  readonly encryption: 'implicit-tls' | 'starttls';
  readonly host: string;
  readonly port: number;
  readonly sender: { readonly address: string; readonly name?: string };
  readonly transport: 'smtp';
}

/** Declarative mail transport selection; adapters project it without owning a separate contract. */
export type InfraMailSpec = InfraMailCaptureSpec | InfraMailSmtpSpec;

/**
 * Budget for the external API requests of one environment's trusted host. Without it, the host
 * keeps its own default budget.
 */
export interface InfraRequestBudgetSpec {
  /** Admitted requests per budget key, in total or per `windowMs`; a positive integer. */
  readonly limit: number;
  /** Minimum spacing between admissions of one budget key, in milliseconds; may be zero. */
  readonly minIntervalMs?: number;
  /** Abort window of one admitted request, in milliseconds. */
  readonly timeoutMs?: number;
  /** Fixed window that `limit` applies to, in milliseconds; omitted means a lifetime budget. */
  readonly windowMs?: number;
}

export interface InfraEnvironmentSpec {
  readonly deployment: InfraDeploymentSpec;
  readonly auth?: InfraAuthSpec;
  readonly authz?: InfraAuthzSpec;
  readonly database?: InfraDatabaseSpec;
  readonly graphDatabase?: InfraGraphDatabaseSpec;
  readonly mail?: InfraMailSpec;
  readonly networking?: InfraNetworkingSpec;
  readonly objectStorage?: InfraObjectStorageSpec;
  readonly requestBudget?: InfraRequestBudgetSpec;
  readonly secretStore?: InfraSecretStoreSpec;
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
  readonly modules: InfraModuleRegistry;
  readonly apis?: ApiDefinitionRegistry;
}
