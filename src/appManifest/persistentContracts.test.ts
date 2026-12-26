import { describe, expect, it } from 'bun:test';

import type {
  BindingExpression,
  DatabaseDataSourceConfig,
  DbFieldDefinition,
  UiNode,
} from '../index';

import { isBindingExpression } from './bindings';
import { isDataSourceRegistry } from './dataSources';
import { isScreenRegistry } from './screens';

function createSource(): DatabaseDataSourceConfig {
  return {
    id: 'primary',
    kind: 'database',
    adapter: { id: 'primary-db', kind: 'database' },
    collections: {
      items: {
        name: 'items',
        primaryKey: 'id',
        fields: [
          { name: 'id', required: true, type: 'uuid', unique: true },
          { defaultValue: '', name: 'title', type: 'text' },
        ],
      },
    },
    endpoints: {
      items: {
        id: 'items',
        kind: 'database',
        operations: {
          list: {
            id: 'list',
            intent: 'read',
            protocol: 'database',
            database: {
              dataSourceId: 'primary',
              collection: 'items',
              operations: ['select', 'findById'],
            },
          },
        },
      },
    },
  };
}

function withTarget(target: unknown): unknown {
  const source = createSource();
  const operation = source.endpoints.items?.operations.list;
  return {
    primary: {
      ...source,
      endpoints: {
        items: {
          ...source.endpoints.items,
          operations: { list: { ...operation, database: target } },
        },
      },
    },
  };
}

describe('declarative database sources', () => {
  it('accepts collections and operation targets as serializable data', () => {
    const source = createSource();

    expect(JSON.parse(JSON.stringify(source))).toEqual(source);
    expect(isDataSourceRegistry({ primary: source })).toBe(true);
  });

  it('rejects targets with an empty, unknown or duplicate CRUD allow-list', () => {
    const base = { collection: 'items', dataSourceId: 'primary' };

    expect(isDataSourceRegistry(withTarget({ ...base, operations: [] }))).toBe(false);
    expect(isDataSourceRegistry(withTarget({ ...base, operations: ['truncate'] }))).toBe(false);
    expect(isDataSourceRegistry(withTarget({ ...base, operations: ['select', 'select'] }))).toBe(
      false,
    );
  });

  it('rejects targets naming another source or an undeclared collection', () => {
    const operations = ['select'];

    expect(
      isDataSourceRegistry(withTarget({ dataSourceId: 'other', collection: 'items', operations })),
    ).toBe(false);
    expect(
      isDataSourceRegistry(
        withTarget({ dataSourceId: 'primary', collection: 'missing', operations }),
      ),
    ).toBe(false);
  });

  it('rejects malformed collection definitions', () => {
    const source = createSource();
    const invalid = [
      { items: { ...source.collections?.items, name: 'other' } },
      { items: { name: 'items', fields: [{ name: 'a', type: 'blob' }] } },
      { items: { name: 'items', fields: [{ name: 'a', type: 'text' }], primaryKey: 'b' } },
      {
        items: {
          name: 'items',
          fields: [
            { name: 'a', type: 'text' },
            { name: 'a', type: 'text' },
          ],
        },
      },
    ];

    for (const collections of invalid) {
      expect(isDataSourceRegistry({ primary: { ...source, collections } })).toBe(false);
    }
  });
});

describe('server-generated database fields', () => {
  it('accepts declared server-generated UUIDs and UTC receipt timestamps', () => {
    const fields = [
      {
        generatedOnInsert: 'uuid',
        name: 'record_key',
        required: true,
        type: 'uuid',
        unique: true,
      },
      {
        generatedOnInsert: 'utc-receipt-time',
        name: 'accepted_at',
        required: true,
        type: 'datetime',
      },
      { name: 'sampled_at', required: true, type: 'datetime' },
    ] satisfies readonly DbFieldDefinition[];
    const source = createSource();
    const collections = {
      items: { ...source.collections?.items, fields, primaryKey: 'record_key' },
    };

    expect(JSON.parse(JSON.stringify(fields))).toEqual(fields);
    expect(isDataSourceRegistry({ primary: { ...source, collections } })).toBe(true);
  });

  it('rejects incompatible or ambiguous generated-field declarations', () => {
    const source = createSource();
    const invalidFields = [
      [{ generatedOnInsert: 'uuid', name: 'value', type: 'text' }],
      [{ generatedOnInsert: 'utc-receipt-time', name: 'value', type: 'uuid' }],
      [{ defaultValue: 'fixed', generatedOnInsert: 'uuid', name: 'value', type: 'uuid' }],
      [{ generatedOnInsert: 'random', name: 'value', type: 'uuid' }],
    ];

    for (const fields of invalidFields) {
      const collections = { items: { ...source.collections?.items, fields } };

      expect(isDataSourceRegistry({ primary: { ...source, collections } })).toBe(false);
    }
  });
});

describe('database operation target consistency', () => {
  it('rejects targets naming inherited properties instead of declared collections', () => {
    const operations = ['select'];

    for (const collection of ['toString', 'constructor', '__proto__', 'hasOwnProperty']) {
      expect(
        isDataSourceRegistry(withTarget({ dataSourceId: 'primary', collection, operations })),
      ).toBe(false);
    }
  });

  it('rejects targets whose schema contradicts the declared collection schema', () => {
    const operations = ['select'];
    const base = { dataSourceId: 'primary', collection: 'items', operations };
    const registry = (collectionSchema: string | undefined, targetSchema: string | undefined) => {
      const source = createSource();
      const operation = source.endpoints.items?.operations.list;
      return {
        primary: {
          ...source,
          collections: { items: { ...source.collections?.items, schema: collectionSchema } },
          endpoints: {
            items: {
              ...source.endpoints.items,
              operations: { list: { ...operation, database: { ...base, schema: targetSchema } } },
            },
          },
        },
      };
    };

    expect(isDataSourceRegistry(registry('public', 'private'))).toBe(false);
    expect(isDataSourceRegistry(registry('public', 'public'))).toBe(true);
    expect(isDataSourceRegistry(registry('public', undefined))).toBe(true);
    expect(isDataSourceRegistry(registry(undefined, 'public'))).toBe(true);
  });
});

describe('named UI slots', () => {
  const action: UiNode = { id: 'action', type: 'Button' };

  it('accepts slots holding ordered component nodes', () => {
    const root: UiNode = {
      id: 'bar',
      type: 'AppBar',
      slots: { actions: [action], leading: [] },
    };
    const screens = { home: { id: 'home', name: 'Home', root } };

    expect(JSON.parse(JSON.stringify(root))).toEqual(root);
    expect(isScreenRegistry(screens)).toBe(true);
  });

  it('rejects empty slot names and non-node slot content', () => {
    const screen = (slots: unknown) => ({
      home: { id: 'home', name: 'Home', root: { id: 'bar', type: 'AppBar', slots } },
    });

    expect(isScreenRegistry(screen({ '': [action] }))).toBe(false);
    expect(isScreenRegistry(screen({ actions: action }))).toBe(false);
    expect(isScreenRegistry(screen({ actions: [{ type: 'Button' }] }))).toBe(false);
  });
});

describe('array projection binding', () => {
  it('projects record fields for dynamic options', () => {
    const expression: BindingExpression = {
      kind: 'project',
      source: { capability: 'api.items.list', result: 'items' },
      fields: { label: 'title', value: 'id' },
    };

    expect(JSON.parse(JSON.stringify(expression))).toEqual(expression);
    expect(isBindingExpression(expression)).toBe(true);
  });

  it('projects a field from ordered alternative paths without changing field types', () => {
    const source = { capability: 'api.items.list', result: 'items' };
    // Existing consumers pass a plain string map; it must stay assignable to `fields`.
    const legacyFields: Readonly<Record<string, string>> = { label: 'name.en', value: 'id' };
    const expression: BindingExpression = {
      kind: 'project',
      source,
      fields: legacyFields,
      fallbacks: { label: ['name.de', 'name.fr'] },
    };

    expect(JSON.parse(JSON.stringify(expression))).toEqual(expression);
    expect(isBindingExpression(expression)).toBe(true);
    for (const fallbacks of [
      { label: [] },
      { label: ['name.de', ''] },
      { label: ['name.de', 1] },
      { label: 'name.de' },
      { unknown: ['name.de'] },
    ]) {
      expect(isBindingExpression({ ...expression, fallbacks })).toBe(false);
    }
    expect(isBindingExpression({ ...expression, fallbacks: [] })).toBe(false);
  });

  it('rejects projections without usable field paths or a valid source', () => {
    const source = { capability: 'api.items.list' };

    expect(isBindingExpression({ kind: 'project', source, fields: {} })).toBe(false);
    expect(isBindingExpression({ kind: 'project', source, fields: { label: '' } })).toBe(false);
    expect(isBindingExpression({ kind: 'project', source, fields: { label: 1 } })).toBe(false);
    expect(
      isBindingExpression({ kind: 'project', source: { nope: true }, fields: { a: 'b' } }),
    ).toBe(false);
  });
});
