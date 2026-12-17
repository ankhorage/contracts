import { describe, expect, it } from 'bun:test';

import type { DbAdminAdapter, DbAdminResult, DbCollectionDefinition } from './index.js';

const definition: DbCollectionDefinition = {
  name: 'posts',
  fields: [{ name: 'title', required: true, type: 'text' }],
};

const outcomes: readonly DbAdminResult[] = [
  { executed: true, ok: true, provisioning: { status: 'created' } },
  { executed: true, ok: true, provisioning: { status: 'compatible' } },
  {
    error: { code: 'collection_incompatible', message: 'title has type number' },
    ok: false,
    provisioning: {
      conflicts: [{ field: 'title', message: 'existing type number, requested text' }],
      status: 'incompatible',
    },
  },
  {
    error: { code: 'unreachable', message: 'no connection' },
    ok: false,
    provisioning: { status: 'failed' },
  },
];

describe('DbAdminResult provisioning outcome', () => {
  it('keeps results without a provisioning outcome valid', () => {
    const legacy: DbAdminResult = { executed: true, ok: true };

    expect('provisioning' in legacy).toBe(false);
  });

  it('distinguishes created, compatible, incompatible, and failed outcomes', async () => {
    const results = await Promise.all(
      outcomes.map((outcome) => {
        const adapter: DbAdminAdapter = {
          capabilities: { directExecution: true, schemaGeneration: true },
          createCollection: () => Promise.resolve(outcome),
          deleteCollection: () => Promise.resolve({ executed: true, ok: true }),
          generateCreateCollectionSql: () => ({ executed: false, ok: true, sql: 'create table' }),
          generateDeleteCollectionSql: () => ({ executed: false, ok: true, sql: 'drop table' }),
        };

        return adapter.createCollection(definition);
      }),
    );

    expect(results.map((result) => result.provisioning?.status)).toEqual([
      'created',
      'compatible',
      'incompatible',
      'failed',
    ]);
    expect(results.map((result) => result.ok)).toEqual([true, true, false, false]);
  });

  it('carries generated SQL without any provisioning outcome', () => {
    const generated: DbAdminResult = { executed: false, ok: true, sql: 'create table posts' };

    expect(generated.provisioning).toBeUndefined();
  });

  it('round-trips through JSON without loss', () => {
    expect(JSON.parse(JSON.stringify(outcomes))).toEqual(outcomes);
  });
});
