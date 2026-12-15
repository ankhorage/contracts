import { describe, expect, it } from 'bun:test';

import { type InfraEnvironmentSpec, isInfraEnvironmentSpec } from './infra';

const local = {
  deployment: { compute: { provider: 'local' }, runtime: { provider: 'minikube' } },
} as const satisfies InfraEnvironmentSpec;
const production = {
  deployment: {
    compute: { location: 'nbg1', provider: 'hetzner' },
    runtime: { provider: 'k3s', topology: { agents: 0, servers: 1 } },
  },
  database: { provider: 'supabase' },
  graphDatabase: {
    provider: 'neo4j',
    endpoint: 'https://acquisition.databases.neo4j.io',
    credentials: {
      environment: 'production',
      key: 'credentials',
      projectId: 'acquisition',
      ref: 'graph/neo4j',
      source: 'secret-store',
    },
  },
  auth: { provider: 'supabase' },
  objectStorage: { provider: 'r2', buckets: { media: true } },
  authz: { kind: 'ABAC', provider: 'cerbos' },
  secretStore: { provider: 'supabase-vault' },
  networking: { domain: 'api.example.ch', publicBaseUrl: 'https://api.example.ch' },
} as const satisfies InfraEnvironmentSpec;
const neonDatabase = {
  provider: 'neon',
  project: {
    name: 'zefix-leads',
    regionId: 'aws-eu-central-1',
    credentials: { name: 'NEON_API_KEY', source: 'control-plane' },
  },
  branch: { name: 'production' },
  database: { name: 'leads' },
  role: { name: 'lead_writer' },
} as const satisfies InfraEnvironmentSpec['database'];
const s3Storage = {
  provider: 's3',
  bucket: 'ankhorage-assets',
  region: 'eu-central-1',
  credentials: { name: 'AWS_S3', source: 'control-plane' },
} as const satisfies InfraEnvironmentSpec['objectStorage'];

const invalidServiceSelections: Record<string, unknown>[] = [
  { database: { provider: 'postgres' } },
  { database: { provider: 'supabase', tier: 'enterprise' } },
  { database: { provider: 'neon' } },
  {
    database: {
      provider: 'neon',
      project: { name: 'zefix-leads', regionId: 'aws-eu-central-1' },
    },
  },
  {
    database: {
      provider: 'neon',
      project: {
        name: 'zefix-leads',
        regionId: 'aws-eu-central-1',
        credentials: { name: 'NEON_API_KEY', source: 'secret-store' },
      },
    },
  },
  {
    database: {
      ...neonDatabase,
      branch: { name: '' },
    },
  },
  { objectStorage: { provider: 'auto' } },
  { objectStorage: { provider: 's3' } },
  { objectStorage: { ...s3Storage, bucket: '' } },
  { objectStorage: { provider: 'supabase', buckets: [1] } },
  { objectStorage: { accountId: 'r2-account', provider: 'supabase' } },
  { auth: { provider: 'custom' } },
  { auth: { provider: 'supabase', scope: 'unknown' } },
  { auth: { provider: 'supabase', authorization: { engine: 'cerbos', kind: 'ABAC' } } },
  { authz: { kind: 'RBAC', provider: 'native' } },
  { authz: { engine: 'cerbos', kind: 'ABAC' } },
  { authz: { kind: 'unknown', provider: 'cerbos' } },
  { secretStore: { provider: 'unknown' } },
  { secretStore: { provider: 'supabase-vault' } },
  { graphDatabase: { provider: 'unknown' } },
  {
    graphDatabase: {
      provider: 'neptune',
      endpoint: '',
      credentials: {
        environment: 'production',
        key: 'credentials',
        projectId: 'acquisition',
        ref: 'graph/neptune',
        source: 'secret-store',
      },
    },
  },
  {
    graphDatabase: {
      provider: 'neo4j',
      endpoint: 'https://acquisition.databases.neo4j.io',
      credentials: {
        environment: 'production',
        key: 'credentials',
        projectId: 'acquisition',
        ref: 'graph/neo4j',
        source: 'control-plane',
      },
    },
  },
  {
    graphDatabase: {
      provider: 'neptune',
      endpoint: 'bolt://cluster.neptune.amazonaws.com:8182',
      credentials: {
        environment: 'production',
        key: 'credentials',
        projectId: 'acquisition',
        ref: 'graph/neptune',
        source: 'secret-store',
        token: 'sentinel',
      },
    },
  },
];

describe('sibling service configuration', () => {
  it('accepts Supabase auth, Cerbos, R2, and S3 storage', () => {
    expect(isInfraEnvironmentSpec(production)).toBe(true);
    expect(isInfraEnvironmentSpec({ ...production, objectStorage: { provider: 'supabase' } })).toBe(
      true,
    );
    expect(isInfraEnvironmentSpec({ ...local, auth: { provider: 'supabase' } })).toBe(true);
    expect(isInfraEnvironmentSpec({ ...local, objectStorage: s3Storage })).toBe(true);
  });

  it('accepts relational Supabase, Supabase Vault and Neo4j graph persistence together', () => {
    expect(production.database.provider).toBe('supabase');
    expect(production.secretStore.provider).toBe('supabase-vault');
    expect(production.graphDatabase.provider).toBe('neo4j');
    expect(isInfraEnvironmentSpec(production)).toBe(true);
  });

  it('accepts a Neon database lifecycle selection without serializing its token', () => {
    expect(isInfraEnvironmentSpec({ ...local, database: neonDatabase })).toBe(true);
  });

  it.each(invalidServiceSelections)('rejects unsupported service selection: %j', (selection) => {
    expect(isInfraEnvironmentSpec({ ...local, ...selection })).toBe(false);
  });
});
