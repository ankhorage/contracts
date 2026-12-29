import { describe, expect, it } from 'bun:test';

import { isInfraEnvironmentSpec } from './infra';

const credentials = { name: 'neon', source: 'control-plane' } as const;
const connection = {
  credentials: { name: 'neon-database-url-development', source: 'control-plane' },
} as const;
const compute = { compute: { provider: 'local' }, runtime: { provider: 'minikube' } } as const;
const workers = {
  runtime: {
    provider: 'workers',
    credentials: { name: 'cloudflare', source: 'control-plane' },
    compatibilityDate: '2026-11-01',
    assets: { directory: 'dist/web' },
    apiRoutes: ['/api/*'],
  },
} as const;

/*** Build one Neon database selection with the given connection declaration. */
function neon(declared: unknown) {
  return {
    provider: 'neon',
    project: { name: 'acquisition', regionId: 'aws-eu-central-1', credentials },
    connection: declared,
  };
}

describe('Neon connection credential', () => {
  it('accepts a control-plane reference on a compute-bound environment', () => {
    expect(isInfraEnvironmentSpec({ deployment: compute, database: neon(connection) })).toBe(true);
  });

  it('rejects values and unknown keys instead of references', () => {
    for (const declared of [
      {},
      { url: 'postgres://user:password@host/db' },
      { credentials: 'postgres://user:password@host/db' },
      { ...connection, url: 'postgres://host/db' },
    ]) {
      expect(isInfraEnvironmentSpec({ deployment: compute, database: neon(declared) })).toBe(false);
    }
  });

  it('rejects a second connection source on a Workers environment', () => {
    expect(isInfraEnvironmentSpec({ deployment: workers, database: neon(connection) })).toBe(false);
  });
});
