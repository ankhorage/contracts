import { describe, expect, it } from 'bun:test';

import {
  isInfraAuthSpec,
  isInfraDeploymentSpec,
  isInfraEnvironmentSpec,
  validateInfraAdapterSelection,
} from './infra';

const workers = {
  provider: 'workers',
  credentials: { source: 'control-plane', name: 'CLOUDFLARE_API_TOKEN' },
  compatibilityDate: '2026-11-01',
  assets: { directory: 'dist' },
  apiRoutes: ['/api/*'],
  vars: { ANKH_ENVIRONMENT: 'production' },
  secrets: { DATABASE_URL: { source: 'control-plane', name: 'ACQUISITION_DATABASE_URL' } },
  crons: ['0 3 * * *'],
} as const;

const neonDatabase = {
  provider: 'neon',
  project: {
    name: 'acquisition',
    regionId: 'aws-eu-central-1',
    credentials: { source: 'control-plane', name: 'NEON_API_KEY' },
  },
} as const;

describe('Workers serverless deployment', () => {
  it('accepts a compute-free Workers deployment', () => {
    expect(isInfraDeploymentSpec({ runtime: workers })).toBe(true);
  });

  it.each([
    { compute: { provider: 'local' }, runtime: workers },
    { runtime: { ...workers, assets: { directory: '/abs' } } },
    { runtime: { ...workers, assets: { directory: '../up' } } },
    { runtime: { ...workers, apiRoutes: [] } },
    { runtime: { ...workers, apiRoutes: ['api'] } },
    { runtime: { ...workers, compatibilityDate: 'today' } },
    { runtime: { ...workers, secrets: { 'bad-name': workers.secrets.DATABASE_URL } } },
    { runtime: { ...workers, secrets: { DATABASE_URL: 'literal-secret' } } },
    { runtime: { ...workers, unknown: true } },
  ])('rejects invalid Workers deployment: %j', (value) => {
    expect(isInfraDeploymentSpec(value)).toBe(false);
  });
});

describe('Neon Auth selection', () => {
  it('accepts Neon Auth beside a Neon database in a Workers environment', () => {
    expect(isInfraAuthSpec({ provider: 'neon', signIn: { identifiers: ['email'] } })).toBe(true);
    expect(
      isInfraEnvironmentSpec({
        deployment: { runtime: workers },
        database: neonDatabase,
        auth: { provider: 'neon' },
      }),
    ).toBe(true);
  });

  it('requires the Neon database for Neon Auth', () => {
    expect(
      isInfraEnvironmentSpec({ deployment: { runtime: workers }, auth: { provider: 'neon' } }),
    ).toBe(false);
  });

  it('requires installed Workers and Neon descriptors for selection', () => {
    const result = validateInfraAdapterSelection(
      { deployment: { runtime: workers }, database: neonDatabase, auth: { provider: 'neon' } },
      [],
    );
    expect(result.ok).toBe(false);
    expect(result.diagnostics.map((item) => item.message).join('\n')).toContain('workers');
  });
});
