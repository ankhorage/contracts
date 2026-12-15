import { describe, expect, it } from 'bun:test';

import { isAppManifest } from './appManifest';
import {
  type InfraLedger,
  type InfraWorkloadSpec,
  isInfraDeploymentSpec,
  isInfraEnvironmentSpec,
  isInfraWorkloadSpec,
} from './infra';
import type { AppManifest } from './types';

const defaultTheme = {
  id: 'default',
  name: 'Default',
  light: { harmony: 'analogous', primaryColor: '#3366ff' },
  dark: { harmony: 'analogous', primaryColor: '#6699ff' },
} as const;

const reference = {
  environment: 'local',
  key: 'password',
  projectId: 'example',
  ref: 'database',
  source: 'secret-store',
} as const;
const workload = {
  id: 'backend',
  artifact: { image: 'example/backend@sha256:abc', kind: 'image' },
  command: ['server'],
  args: ['--verbose'],
  ports: { http: { port: 8080, publishedPort: 18_080 } },
  environment: {
    NODE_ENV: { kind: 'literal', value: 'production' },
    DB_PASSWORD: { kind: 'secret', reference },
    BOOTSTRAP_PASSWORD: {
      kind: 'credential',
      reference: { name: 'SUPABASE_BOOTSTRAP', source: 'control-plane' },
      key: 'POSTGRES_PASSWORD',
    },
    DB_HOST: { kind: 'output', output: 'host', resourceId: 'database' },
    DB_URL: {
      kind: 'template',
      segments: [
        { kind: 'literal', value: 'postgresql://postgres:' },
        {
          kind: 'credential',
          reference: { name: 'SUPABASE_BOOTSTRAP', source: 'control-plane' },
          key: 'POSTGRES_PASSWORD',
        },
        { kind: 'literal', value: '@database:5432/postgres' },
      ],
    },
  },
  files: { '/etc/backend/config.json': { kind: 'literal', value: '{}' } },
  health: { intervalSeconds: 5, kind: 'http', path: '/health', port: 8080 },
  resources: { cpuMillis: 500, memoryMiB: 256 },
  persistence: { data: { id: 'data', mountPath: '/data', retention: 'retain', sizeGiB: 10 } },
  exposure: 'public',
  replicas: 1,
  dependsOn: { database: true },
} as const satisfies InfraWorkloadSpec;

const invalidWorkloads = [
  { artifact: { dockerfile: 'Dockerfile', kind: 'build' } },
  { artifact: { image: '', kind: 'image' } },
  { ports: { http: { port: 0 } } },
  { ports: { http: { port: 65536 } } },
  { ports: { http: { port: 1.5 } } },
  { ports: { http: { port: 80, protocol: 'sctp' } } },
  { ports: { '': { port: 80 } } },
  { replicas: -1 },
  { replicas: NaN },
  { replicas: 1.5 },
  { resources: { memoryMiB: Infinity } },
  { resources: { cpuMillis: 0 } },
  { persistence: { data: { id: 'data', mountPath: '/data', sizeGiB: 1 } } },
  { persistence: { data: { id: 'data', mountPath: '../data', retention: 'retain', sizeGiB: 1 } } },
  { files: { '/etc/../secret': { kind: 'literal', value: 'x' } } },
  { health: { failureThreshold: 0, kind: 'http', path: '/health', port: 80 } },
  { health: { kind: 'tcp', path: '/health', port: 80 } },
  { health: { kind: 'command', command: [] } },
  { nodeSelector: {} },
  { apiVersion: 'apps/v1' },
  { ingressClassName: 'nginx' },
  { environment: { PASSWORD: 'plaintext' } },
  { environment: { PASSWORD: { kind: 'secret', reference, value: 'sentinel-secret' } } },
  {
    environment: { PASSWORD: { kind: 'secret', reference: { ...reference, token: 'sentinel' } } },
  },
  {
    environment: {
      TOKEN: { kind: 'secret', reference: { name: 'HCLOUD_TOKEN', source: 'control-plane' } },
    },
  },
  {
    environment: {
      TOKEN: {
        kind: 'credential',
        reference: { name: 'SUPABASE_BOOTSTRAP', source: 'control-plane' },
      },
    },
  },
  {
    environment: {
      TOKEN: {
        kind: 'credential',
        reference: { name: 'SUPABASE_BOOTSTRAP', source: 'secret-store' },
        key: 'TOKEN',
      },
    },
  },
  { environment: { DATABASE_URL: { kind: 'template', segments: [] } } },
  {
    environment: {
      DATABASE_URL: {
        kind: 'template',
        segments: [{ kind: 'template', segments: [{ kind: 'literal', value: 'nested' }] }],
      },
    },
  },
  {
    environment: {
      DATABASE_URL: {
        kind: 'template',
        segments: [{ kind: 'credential', reference: { name: 'DB', source: 'control-plane' } }],
      },
    },
  },
];

describe('runtime-neutral workload boundary', () => {
  it('accepts prebuilt images, composed values, outputs, files and secrets on every runtime', () => {
    expect(isInfraWorkloadSpec(JSON.parse(JSON.stringify(workload)))).toBe(true);
    for (const provider of ['minikube', 'k3s', 'docker-compose']) {
      expect(
        isInfraEnvironmentSpec({
          deployment: { compute: { provider: 'local' }, runtime: { provider } },
          workloads: { backend: workload },
        }),
      ).toBe(true);
    }
  });

  it.each(invalidWorkloads)(
    'rejects invalid or runtime-specific workload fields: %j',
    (override) => {
      expect(isInfraWorkloadSpec({ ...workload, ...override })).toBe(false);
    },
  );

  it('accepts TCP/command health probes and zero replicas for reversible suspension', () => {
    expect(
      isInfraWorkloadSpec({ ...workload, health: { kind: 'tcp', port: 8080 }, replicas: 0 }),
    ).toBe(true);
    expect(
      isInfraWorkloadSpec({ ...workload, health: { kind: 'command', command: ['check'] } }),
    ).toBe(true);
  });

  it('rejects workload registries whose key disagrees with workload id', () => {
    expect(
      isInfraEnvironmentSpec({
        deployment: { compute: { provider: 'local' }, runtime: { provider: 'k3s' } },
        workloads: { duplicate: workload },
      }),
    ).toBe(false);
  });
});

describe('control-plane credential separation', () => {
  it('accepts a bootstrap reference while rejecting managed-store bootstrap and inline tokens', () => {
    for (const credentials of [
      { source: 'control-plane', name: 'HCLOUD' },
      reference,
      'secret-token',
      { source: 'control-plane', name: 'HCLOUD', token: 'sentinel' },
    ]) {
      const value = {
        compute: { provider: 'hetzner', location: 'nbg1', credentials },
        runtime: { provider: 'k3s' },
      };
      expect(isInfraDeploymentSpec(value)).toBe(
        typeof credentials === 'object' &&
          'source' in credentials &&
          credentials.source === 'control-plane' &&
          !('token' in credentials),
      );
    }
  });

  it('keeps Hetzner API and SSH bootstrap credentials separate', () => {
    expect(
      isInfraDeploymentSpec({
        compute: {
          provider: 'hetzner',
          location: 'nbg1',
          credentials: { name: 'HCLOUD', source: 'control-plane' },
          ssh: {
            user: 'root',
            port: 22,
            credentials: { name: 'HETZNER_SSH', source: 'control-plane' },
          },
        },
        runtime: { provider: 'k3s' },
      }),
    ).toBe(true);
    expect(
      isInfraDeploymentSpec({
        compute: {
          provider: 'hetzner',
          location: 'nbg1',
          ssh: { credentials: { name: 'HETZNER_SSH', source: 'secret-store' } },
        },
        runtime: { provider: 'k3s' },
      }),
    ).toBe(false);
  });
});

describe('stateless lifecycle ledger', () => {
  it('serializes portable targets and safe outputs without resolved credentials', () => {
    const ledger = {
      schemaVersion: 1,
      projectId: 'example',
      environment: 'production',
      targets: [
        {
          kind: 'ssh-host',
          id: 'server-0',
          os: 'linux',
          architecture: 'amd64',
          host: '203.0.113.10',
          port: 22,
          user: 'root',
          credential: { name: 'HETZNER_SSH', source: 'control-plane' },
          hostKeyFingerprint: 'SHA256:verified',
        },
      ],
      resources: [],
      outputs: [
        {
          owner: {
            adapter: 'hetzner',
            environment: 'production',
            projectId: 'example',
            resourceId: 'server-0',
          },
          name: 'publicIpv4',
          visibility: 'public',
          value: '203.0.113.10',
        },
      ],
      artifacts: [],
    } as const satisfies InfraLedger;

    expect(JSON.parse(JSON.stringify(ledger))).toEqual(ledger);
    expect(JSON.stringify(ledger)).not.toContain('privateKey');
  });
});

describe('application state boundary', () => {
  const manifest = {
    metadata: {
      category: 'developer_tools',
      name: 'Example',
      slug: 'example',
      themeId: 'default',
      version: '1.0.0',
    },
    themes: { default: defaultTheme },
    activeThemeId: 'default',
    screens: {},
    navigator: { type: 'stack', routes: [] },
    infra: {
      environments: {
        local: {
          deployment: { compute: { provider: 'local' }, runtime: { provider: 'minikube' } },
        },
      },
      modules: {},
    },
    settings: { localization: { defaultLocale: 'en', locales: ['en'] } },
  } satisfies AppManifest;

  it('keeps app state optional and accepts only implemented Legend persistence behavior', () => {
    expect(isAppManifest(manifest)).toBe(true);
    expect(isAppManifest({ ...manifest, state: { provider: 'legend' } })).toBe(true);
    expect(isAppManifest({ ...manifest, state: { persistence: false, provider: 'legend' } })).toBe(
      true,
    );
  });

  it.each(['none', 'local', 'secure', 'database', true, null])(
    'rejects unsupported persistence %j',
    (persistence) => {
      expect(isAppManifest({ ...manifest, state: { provider: 'legend', persistence } })).toBe(
        false,
      );
    },
  );

  it('rejects open state providers and the obsolete infra.state placement', () => {
    expect(isAppManifest({ ...manifest, state: { provider: 'custom' } })).toBe(false);
    expect(
      isAppManifest({ ...manifest, infra: { ...manifest.infra, state: { provider: 'legend' } } }),
    ).toBe(false);
  });
});
