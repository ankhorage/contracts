import { describe, expect, it } from 'bun:test';

import { isComponentDataBindingRegistry } from './appManifest/bindings';
import type { BindingFederatedSearch, BindingSearchResult } from './bindings';

const query = { capability: 'runtime.search.query' } as const;

const search: BindingFederatedSearch = {
  query: { capability: 'state.search', path: 'query' },
  result: 'records',
  identity: { field: 'code', normalize: { remove: ['-'] } },
  filters: { language: { capability: 'state.search', path: 'language' } },
  schedule: { delayMs: 300, kind: 'debounce' },
  rules: [
    {
      id: 'identifier',
      normalize: { remove: ['-', ' '], transforms: ['uppercase'] },
      pattern: '[0-9]{9}[0-9X]|[0-9]{13}',
      providers: [
        {
          id: 'primary',
          capability: 'api.primary.lookup',
          input: { code: query },
          fields: { code: 'code', title: 'title' },
        },
        {
          id: 'secondary',
          capability: 'api.secondary.lookup',
          input: {
            q: { kind: 'string', parts: [{ kind: 'literal', value: 'code:' }, query] },
          },
          items: 'results',
          fields: { code: 'identifiers.code', title: 'name' },
        },
      ],
    },
    {
      id: 'name',
      normalize: { transforms: ['trim'] },
      providers: [
        {
          id: 'primary',
          capability: 'api.primary.search',
          input: { name: query },
          items: 'results',
          fields: { code: 'code', title: 'title' },
          filters: { language: 'lang' },
          pagination: { input: 'cursor', kind: 'cursor', next: 'nextCursor' },
        },
        {
          id: 'secondary',
          capability: 'api.secondary.search',
          input: { q: query },
          items: 'results',
          fields: { code: 'identifiers.code', title: 'name' },
          fallbacks: { title: ['label'] },
          pagination: { input: 'page', kind: 'page', start: 1 },
        },
      ],
    },
  ],
};

const isTarget = (target: unknown): boolean =>
  isComponentDataBindingRegistry({
    input: { componentId: 'input', events: { change: [{ target }] } },
  });

const withRule = (rule: object): unknown => ({
  ...search,
  rules: [{ ...search.rules[1], ...rule }],
});

const withProvider = (provider: object): unknown =>
  withRule({ providers: [{ ...search.rules[1]?.providers[0], ...provider }] });

describe('federated search contracts', () => {
  it('declares distinct lookup and search operations over providers sharing one identity', () => {
    expect(isTarget(search)).toBe(true);
    expect(JSON.parse(JSON.stringify(search))).toEqual(search);
    expect(isTarget({ continueSearch: 'records' })).toBe(true);
  });

  it('rejects ambiguous or unsupported declarations', () => {
    const provider = search.rules[1]?.providers[0];
    for (const target of [
      { ...search, rules: [] },
      { ...search, capability: 'api.primary.search' },
      { ...search, schedule: { kind: 'debounce', delayMs: 300, sequence: query } },
      withRule({ pattern: '[' }),
      withRule({ providers: [provider, provider] }),
      withProvider({ fields: { title: 'title' } }),
      withProvider({ filters: { year: 'year' } }),
      withProvider({ filters: { language: 'name' } }),
      withProvider({ pagination: { input: 'token', kind: 'token' } }),
      { continueSearch: '' },
    ]) {
      expect(isTarget(target)).toBe(false);
    }
  });

  it('serializes merged provenance, independent continuation and partial failure', () => {
    const result: BindingSearchResult = {
      queryId: 'name:example:en',
      query: 'example',
      ruleId: 'name',
      status: 'partial',
      hasMore: true,
      items: [
        {
          identity: '9780000000000',
          sources: ['primary', 'secondary'],
          value: { code: '9780000000000', title: 'Example' },
        },
      ],
      providers: [
        { hasMore: true, provider: 'primary', status: 'success' },
        { provider: 'secondary', status: 'error', hasMore: false, error: { code: 'timeout' } },
      ],
    };
    expect(JSON.parse(JSON.stringify(result))).toEqual(result);
  });
});
