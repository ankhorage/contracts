import { describe, expect, it } from 'bun:test';

import type { DbAdminAdapter, DbCollectionDefinition, DbEnsureCollectionResult } from './index.js';

const definition: DbCollectionDefinition = {
  name: 'posts',
  fields: [{ name: 'title', required: true, type: 'text' }],
};

const baseAdapter: DbAdminAdapter = {
  capabilities: { directExecution: true, schemaGeneration: true },
  createCollection: () => Promise.resolve({ executed: true, ok: true }),
  deleteCollection: () => Promise.resolve({ executed: true, ok: true }),
  generateCreateCollectionSql: () => ({ executed: false, ok: true, sql: 'create table posts' }),
  generateDeleteCollectionSql: () => ({ executed: false, ok: true, sql: 'drop table posts' }),
};

const outcomes: readonly DbEnsureCollectionResult[] = [
  { ok: true, status: 'created' },
  { ok: true, status: 'compatible' },
  {
    conflicts: [{ field: 'title', message: 'existing type number, requested text' }],
    error: { code: 'collection_incompatible', message: 'title has type number' },
    ok: false,
    status: 'incompatible',
  },
  { error: { code: 'unreachable', message: 'no connection' }, ok: false, status: 'failed' },
];

describe('DbAdminAdapter.ensureCollection', () => {
  it('keeps existing admin adapters valid without the optional capability', () => {
    expect('ensureCollection' in baseAdapter).toBe(false);
  });

  it('distinguishes created, compatible, incompatible, and failed outcomes', async () => {
    const results = await Promise.all(
      outcomes.map((outcome) => {
        const adapter: DbAdminAdapter = {
          ...baseAdapter,
          ensureCollection: () => Promise.resolve(outcome),
        };

        return adapter.ensureCollection?.(definition) ?? Promise.reject(new Error('missing'));
      }),
    );

    expect(results.map((result) => result.status)).toEqual([
      'created',
      'compatible',
      'incompatible',
      'failed',
    ]);
    expect(results.map((result) => result.ok)).toEqual([true, true, false, false]);
  });
});
