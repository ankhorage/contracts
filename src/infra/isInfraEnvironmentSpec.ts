import { isSerializableSet } from '@ankhorage/structure';
import { isRecord } from '@ankhorage/utility/object';
import { isNonEmptyString } from '@ankhorage/utility/string';

import { INFRA_ADAPTER_CATALOG } from '../infraCatalog.js';
import type {
  InfraDatabaseSpec,
  InfraEnvironmentSpec,
  InfraGraphDatabaseSpec,
  InfraMailSpec,
  InfraObjectStorageSpec,
  InfraRequestBudgetSpec,
  InfraS3PersistenceTarget,
  InfraScheduledDatabaseBackupSpec,
} from '../types/infraManifest.js';
import type { InfraShape } from '../types/infraValidation.js';

import { infraFields } from './infraFields.js';
import { isInfraAuthSpec } from './isInfraAuthSpec.js';
import { isInfraCredentialRef, isInfraSecretReference } from './isInfraCredentialRef.js';
import { isInfraDeploymentSpec } from './isInfraDeploymentSpec.js';
import { isInfraShape } from './isInfraShape.js';
import { isInfraWorkloadSpec } from './isInfraWorkloadSpec.js';

/*** Validate sibling capabilities and their required relationships within one environment. */
export function isInfraEnvironmentSpec(value: unknown): value is InfraEnvironmentSpec {
  return (
    isEnvironmentShape(value) &&
    hasServiceDependencies(value) &&
    hasNeonAuthDatabase(value) &&
    hasComputeBoundNeonConnection(value) &&
    hasNetworkingRelationships(value) &&
    hasUniquePublishedPorts(value)
  );
}

/*** Check all environment field shapes before inspecting canonical dependency metadata. */
function isEnvironmentShape(value: unknown): value is InfraEnvironmentSpec {
  return isInfraShape(value, {
    deployment: isInfraDeploymentSpec,
    database: (database) => database === undefined || isDatabase(database),
    graphDatabase: (graphDatabase) => graphDatabase === undefined || isGraphDatabase(graphDatabase),
    objectStorage: (storage) => storage === undefined || isObjectStorage(storage),
    auth: (auth) => auth === undefined || isInfraAuthSpec(auth),
    authz: (authz) =>
      authz === undefined ||
      isInfraShape(authz, {
        provider: (provider) => provider === 'cerbos',
        kind: (kind) => kind === 'ABAC' || kind === 'RBAC',
        policies: (policies) => policies === undefined || isPolicyFiles(policies),
      }),
    secretStore: (store) =>
      store === undefined ||
      isInfraShape(store, {
        provider: (provider) => provider === 'supabase-vault',
        schema: infraFields.optionalText,
      }),
    mail: (mail) => mail === undefined || isMail(mail),
    networking: (networking) =>
      networking === undefined ||
      isInfraShape(networking, {
        domain: infraFields.optionalText,
        publicBaseUrl: (publicBaseUrl) =>
          publicBaseUrl === undefined || isPublicHttpOrigin(publicBaseUrl),
        tls: (tls) =>
          tls === undefined ||
          isInfraShape(tls, {
            mode: (mode) => mode === 'acme-http-01',
            contactEmail: isNonEmptyString,
          }),
      }),
    requestBudget: (budget) =>
      budget === undefined ||
      isInfraShape(budget, {
        limit: infraFields.positiveInteger,
        windowMs: infraFields.optionalPositiveInteger,
        minIntervalMs: infraFields.optionalNonnegativeInteger,
        timeoutMs: infraFields.optionalPositiveInteger,
      } satisfies InfraShape<InfraRequestBudgetSpec>),
    workloads: (workloads) => workloads === undefined || isWorkloads(workloads),
  } satisfies InfraShape<InfraEnvironmentSpec>);
}

/*** Validate the declarative mail transport selection; credentials are references, never values. */
function isMail(value: unknown): value is InfraMailSpec {
  if (!isRecord(value)) return false;
  if (value.transport === 'capture') {
    return isInfraShape(value, { transport: (transport) => transport === 'capture' });
  }
  return isInfraShape(value, {
    transport: (transport) => transport === 'smtp',
    host: isMailHost,
    port: infraFields.port,
    encryption: (encryption) => encryption === 'implicit-tls' || encryption === 'starttls',
    sender: (sender) =>
      isInfraShape(sender, { address: isMailAddress, name: infraFields.optionalText }),
    credentials: (credentials) =>
      isInfraShape(credentials, { username: isMailCredential, password: isMailCredential }),
  });
}

/*** A mail credential is exactly one existing control-plane or managed secret reference. */
function isMailCredential(value: unknown): boolean {
  return isInfraCredentialRef(value) || isInfraSecretReference(value);
}

/*** SMTP hosts are bare hostnames without scheme, userinfo, port, path or whitespace. */
function isMailHost(value: unknown): boolean {
  return isNonEmptyString(value) && /^[A-Za-z0-9]([A-Za-z0-9.-]*[A-Za-z0-9])?$/u.test(value);
}

/*** Sender addresses are a single plain mailbox without display-name or header syntax. */
function isMailAddress(value: unknown): boolean {
  return isNonEmptyString(value) && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/u.test(value);
}

/*** Validate one provider-neutral graph endpoint and its server-side credential reference. */
function isGraphDatabase(value: unknown): value is InfraGraphDatabaseSpec {
  if (!isRecord(value)) return false;
  if (value.provider === 'hydradb') {
    return isInfraShape(value, {
      provider: (provider) => provider === 'hydradb',
      endpoint: isGraphDatabaseEndpoint,
      credentials: isInfraSecretReference,
      cypherEngine: (engine) => engine === 'datafusion',
      mutationAtomicity: (atomicity) => atomicity === 'statement',
    });
  }
  if (value.provider !== 'neo4j' && value.provider !== 'neptune') return false;
  return isInfraShape(value, {
    provider: (provider) => provider === value.provider,
    endpoint: isGraphDatabaseEndpoint,
    credentials: isInfraSecretReference,
  });
}

/*** Validate credential-free graph connection URIs without choosing a graph provider. */
function isGraphDatabaseEndpoint(value: unknown): boolean {
  if (!isNonEmptyString(value) || value !== value.trim()) return false;
  try {
    const url = new URL(value);
    return (
      (url.protocol === 'https:' ||
        url.protocol === 'bolt:' ||
        url.protocol === 'bolt+s:' ||
        url.protocol === 'bolt+ssc:' ||
        url.protocol === 'neo4j:' ||
        url.protocol === 'neo4j+s:' ||
        url.protocol === 'neo4j+ssc:') &&
      url.hostname !== '' &&
      url.username === '' &&
      url.password === '' &&
      url.search === '' &&
      url.hash === ''
    );
  } catch {
    return false;
  }
}

/*** Validate the selected database provider’s non-secret desired resources. */
function isDatabase(value: unknown): value is InfraDatabaseSpec {
  if (!isRecord(value)) return false;
  if (value.provider === 'supabase') {
    return isInfraShape(value, {
      provider: (provider) => provider === 'supabase',
      tier: (tier) => tier === undefined || tier === 'dev' || tier === 'prod',
      backup: (backup) => backup === undefined || isScheduledDatabaseBackup(backup),
    });
  }
  return isInfraShape(value, {
    provider: (provider) => provider === 'neon',
    project: (project) =>
      isInfraShape(project, {
        name: isNonEmptyString,
        regionId: isNonEmptyString,
        credentials: isInfraCredentialRef,
      }),
    branch: (branch) => branch === undefined || isInfraShape(branch, { name: isNonEmptyString }),
    database: (database) =>
      database === undefined || isInfraShape(database, { name: isNonEmptyString }),
    role: (role) => role === undefined || isInfraShape(role, { name: isNonEmptyString }),
    connection: (connection) =>
      connection === undefined || isInfraShape(connection, { credentials: isInfraCredentialRef }),
  });
}

/*** Public workload configuration uses one canonical absolute HTTP(S) origin without path state. */
function isPublicHttpOrigin(value: unknown): boolean {
  if (!isNonEmptyString(value)) return false;
  try {
    const url = new URL(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.origin === value;
  } catch {
    return false;
  }
}

/*** Automatic TLS requires one matching HTTPS origin and public DNS hostname. */
function hasNetworkingRelationships(value: InfraEnvironmentSpec): boolean {
  const { networking } = value;
  if (networking?.tls === undefined) return true;
  if (networking.domain === undefined || networking.publicBaseUrl === undefined) return false;
  const url = new URL(networking.publicBaseUrl);
  return url.protocol === 'https:' && url.hostname === networking.domain;
}

/*** Validate portable, unique Cerbos policy files without host paths or traversal. */
function isPolicyFiles(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([path, content]) =>
        isNonEmptyString(path) &&
        !path.startsWith('/') &&
        !path.split('/').includes('..') &&
        isNonEmptyString(content),
    )
  );
}

/*** Validate provider-neutral scheduled database backup intent. */
function isScheduledDatabaseBackup(value: unknown): value is InfraScheduledDatabaseBackupSpec {
  return isInfraShape(value, {
    mode: (mode) => mode === 'scheduled',
    target: isS3PersistenceTarget,
    intervalHours: (interval) =>
      interval === undefined ||
      (typeof interval === 'number' && Number.isInteger(interval) && interval > 0),
  });
}

/*** Validate one portable S3-compatible persistence target without resolving credentials. */
function isS3PersistenceTarget(value: unknown): value is InfraS3PersistenceTarget {
  return isInfraShape(value, {
    endpoint: isPublicHttpOrigin,
    region: isNonEmptyString,
    bucket: isNonEmptyString,
    credentials: isInfraCredentialRef,
    forcePathStyle: (forcePathStyle) =>
      forcePathStyle === undefined || typeof forcePathStyle === 'boolean',
  });
}

/*** Object storage can vary independently from database/auth; there is no implicit auto provider. */
function isObjectStorage(value: unknown): boolean {
  if (!isRecord(value)) return false;
  const common = {
    provider: (provider: unknown) => provider === value.provider,
    buckets: (buckets: unknown) => buckets === undefined || isSerializableSet(buckets),
  };
  if (value.provider === 'supabase') {
    return isInfraShape(value, {
      ...common,
      provider: (provider) => provider === 'supabase',
      backend: (backend) => backend === undefined || isS3PersistenceTarget(backend),
    } satisfies InfraShape<Extract<InfraObjectStorageSpec, { readonly provider: 'supabase' }>>);
  }
  if (value.provider === 's3') {
    return isInfraShape(value, {
      provider: (provider) => provider === 's3',
      bucket: isNonEmptyString,
      region: isNonEmptyString,
      credentials: isInfraCredentialRef,
    } satisfies InfraShape<Extract<InfraObjectStorageSpec, { readonly provider: 's3' }>>);
  }
  return isInfraShape(value, {
    ...common,
    provider: (provider) => provider === 'r2',
    accountId: infraFields.optionalText,
    credentials: (credentials) => credentials === undefined || isInfraCredentialRef(credentials),
  } satisfies InfraShape<Extract<InfraObjectStorageSpec, { readonly provider: 'r2' }>>);
}

/*** Duplicate desired workload identities cannot be reconciled safely. */
function isWorkloads(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([workloadId, workload]) => isInfraWorkloadSpec(workload) && workload.id === workloadId,
    )
  );
}

/*** Prevent two workloads in one environment from claiming the same external listener. */
function hasUniquePublishedPorts(value: InfraEnvironmentSpec): boolean {
  const ports = Object.values(value.workloads ?? {}).flatMap((workload) =>
    Object.values(workload.ports ?? {}).flatMap(({ publishedPort }) =>
      publishedPort === undefined ? [] : [publishedPort],
    ),
  );
  return new Set(ports).size === ports.length;
}

/*** Check catalog dependencies against selected sibling capabilities and runtime capabilities. */
function hasServiceDependencies(value: InfraEnvironmentSpec): boolean {
  const selections = [
    value.database,
    value.graphDatabase,
    value.auth,
    value.authz,
    value.objectStorage,
    value.secretStore,
  ];
  const runtime = Object.values(INFRA_ADAPTER_CATALOG).find(
    (entry) => entry.id === value.deployment.runtime.provider,
  );
  const capabilities = new Set<string>([
    'compute',
    ...(runtime?.capabilities ?? []),
    ...Object.entries(value)
      .filter(([, selection]) => selection !== undefined)
      .map(([capability]) => capability),
  ]);
  return Object.values(INFRA_ADAPTER_CATALOG)
    .filter((entry) => selections.some((selection) => selection?.provider === entry.id))
    .every((entry) => entry.dependencies.every((dependency) => capabilities.has(dependency)));
}

/*** Neon Auth is provisioned on the selected Neon project, so it requires the Neon database. */
function hasNeonAuthDatabase(value: InfraEnvironmentSpec): boolean {
  return value.auth?.provider !== 'neon' || value.database?.provider === 'neon';
}

/*** A declared Neon connection is exclusive to compute-bound deployments, so Workers keep one source. */
function hasComputeBoundNeonConnection(value: InfraEnvironmentSpec): boolean {
  return (
    value.database?.provider !== 'neon' ||
    value.database.connection === undefined ||
    value.deployment.compute !== undefined
  );
}
