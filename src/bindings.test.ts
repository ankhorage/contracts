import { describe, expect, it } from 'bun:test';

import {
  isBindingExpression,
  isComponentDataBindingRegistry,
  isScreenDataLoaderDefinition,
} from './appManifest/bindings';

import type {
  BindingArrayFilterRule,
  BindingCollectionItemEnrichment,
  BindingEventCollectionInvocation,
  BindingEventCollectionInvocationResult,
  BindingExpression,
  BindingInvocation,
  ComponentDataBindingRegistry,
  ScreenDataLoaderDefinition,
} from './index';

function assertSerializable<TValue>(value: TValue): void {
  expect(JSON.parse(JSON.stringify(value))).toEqual(value);
}

describe('capability binding contracts', () => {
  it('validates portable indexed array selection, removal, and record edits', () => {
    const base = {
      kind: 'arrayItem',
      source: { capability: 'state.draft', path: 'destinations' },
      index: { capability: 'runtime.repeat.item', path: 'destinationIndex' },
    } as const;
    for (const operation of ['select', 'remove'] as const) {
      const expression: BindingExpression = { ...base, operation };
      expect(isBindingExpression(expression)).toBe(true);
      assertSerializable(expression);
      expect(isBindingExpression({ ...expression, fields: {} })).toBe(false);
    }
    const edit: BindingExpression = {
      ...base,
      operation: 'edit',
      fields: { text: { kind: 'literal', value: 'Updated' } },
    };
    expect(isBindingExpression(edit)).toBe(true);
    assertSerializable(edit);
    expect(
      isBindingExpression({ ...edit, fields: { ['__proto__']: { kind: 'literal', value: 1 } } }),
    ).toBe(false);
    expect(isBindingExpression({ ...edit, fields: {} })).toBe(false);
  });
  it('preserves canonical color references in nested responsive gradient binding literals', () => {
    const expression: BindingExpression = {
      kind: 'literal',
      value: {
        compact: { stops: [{ color: { alpha: 0, color: 'brand', step: 500 }, position: 0 }] },
        expanded: {
          stops: [{ color: { alpha: 0.625, color: 'brand', step: 500 }, position: 1 }],
        },
      },
    };

    assertSerializable(expression);
    expect(
      isComponentDataBindingRegistry({
        hero: { componentId: 'hero', props: { background: { value: expression } } },
      }),
    ).toBe(true);
  });

  it('uses an emitted capability as a readable reference with a projected path', () => {
    const reference: BindingExpression = {
      capability: 'event.formChanged',
      path: 'payload.values.email',
    };

    assertSerializable(reference);
    expect(reference).toEqual({ capability: 'event.formChanged', path: 'payload.values.email' });
  });

  it('uses an invoke capability as the one event target shape', () => {
    const target: BindingInvocation = {
      capability: 'api.contact.createMessage',
      input: {
        email: { capability: 'event.formChanged', path: 'payload.values.email' },
      },
      result: 'submittedMessage',
      schedule: { delayMs: 400, kind: 'debounce' },
    };

    assertSerializable(target);
    expect(target.capability).toBe('api.contact.createMessage');
    expect(isScreenDataLoaderDefinition(target)).toBe(true);
  });

  it('rejects malformed invocation scheduling', () => {
    expect(
      isComponentDataBindingRegistry({
        search: {
          componentId: 'search',
          events: {
            changeText: [
              {
                target: {
                  capability: 'api.search',
                  schedule: { delayMs: 0, kind: 'debounce' },
                },
              },
            ],
          },
        },
      }),
    ).toBe(false);
  });

  it('shares one write sequence across component events and lets dependent actions await it', () => {
    const sequence: BindingExpression = {
      kind: 'string',
      parts: [
        { capability: 'context.route', path: 'params.projectId' },
        { kind: 'literal', value: '/' },
        { capability: 'context.route', path: 'params.draftId' },
      ],
    };
    const save: BindingInvocation = {
      capability: 'api.drafts.update',
      input: {
        expectedRevision: { capability: 'state.editor', path: 'revision' },
        values: { capability: 'state.editor', path: 'values' },
      },
      schedule: { delayMs: 800, kind: 'debounce', sequence },
    };
    const publish: BindingInvocation = {
      awaitSequence: sequence,
      capability: 'api.drafts.publish',
    };
    const bindings: ComponentDataBindingRegistry = {
      body: { componentId: 'body', events: { changeText: [{ target: save }] } },
      publish: { componentId: 'publish', events: { press: [{ target: publish }] } },
      title: { componentId: 'title', events: { changeText: [{ target: save }] } },
    };

    assertSerializable(bindings);
    expect(isComponentDataBindingRegistry(bindings)).toBe(true);
  });

  it('rejects malformed write sequence metadata', () => {
    const sequence = { kind: 'literal', value: 'draft' };
    const schedule = { delayMs: 400, kind: 'debounce' };

    for (const invalid of [
      { schedule: { ...schedule, sequence: 'draft' } },
      { schedule: { ...schedule, sequence: null } },
      { schedule: { kind: 'debounce', sequence } },
      { awaitSequence: 'draft' },
      { awaitSequence: null },
      { awaitSequence: sequence, schedule: { ...schedule, sequence } },
    ]) {
      expect(isScreenDataLoaderDefinition({ capability: 'api.drafts.update', ...invalid })).toBe(
        false,
      );
    }
    expect(
      isScreenDataLoaderDefinition({
        awaitSequence: sequence,
        capability: 'api.drafts.read',
        schedule,
      }),
    ).toBe(true);
  });

  it('references a cached invocation result without modelling another execution target', () => {
    const reference: BindingExpression = {
      capability: 'api.products.lookup',
      path: 'product.id',
      result: 'lookup',
    };

    assertSerializable(reference);
    expect(reference.result).toBe('lookup');
  });

  it('keeps nested literal and reference objects and arrays expressible', () => {
    const expression: BindingExpression = {
      kind: 'object',
      fields: {
        route: { kind: 'literal', value: '/products/[id]' },
        params: {
          kind: 'object',
          fields: {
            id: { capability: 'api.products.lookup', path: 'product.id', result: 'lookup' },
            tags: {
              kind: 'array',
              items: [
                { kind: 'literal', value: 'featured' },
                { capability: 'state.search', path: 'selectedTag' },
              ],
            },
          },
        },
      },
    };

    assertSerializable(expression);
    expect(expression.kind).toBe('object');
  });

  it('reads a state entry through a repeat-item path expression', () => {
    const expression: BindingExpression = {
      kind: 'state',
      path: {
        kind: 'array',
        items: [
          { kind: 'literal', value: 'repositoryBranches' },
          { capability: 'runtime.repeat.item', path: 'id' },
        ],
      },
    };

    assertSerializable(expression);
    expect(
      isComponentDataBindingRegistry({
        branch: { componentId: 'branch', props: { value: { value: expression } } },
      }),
    ).toBe(true);
  });

  it('uses recursive expressions for transforms, conditions and fallbacks', () => {
    const bindings: ComponentDataBindingRegistry = {
      submit: {
        componentId: 'submit',
        props: {
          children: {
            value: {
              kind: 'fallback',
              value: {
                kind: 'transform',
                value: { capability: 'state.profile', path: 'displayName' },
                transforms: ['trim', 'length'],
              },
              fallback: { kind: 'literal', value: 'Guest' },
            },
          },
        },
        events: {
          press: [
            {
              target: {
                capability: 'navigator.navigate',
                input: { route: { kind: 'literal', value: 'home' } },
              },
              when: {
                source: { capability: 'event.press', path: 'payload.enabled' },
                operator: 'eq',
                value: { kind: 'literal', value: true },
              },
            },
          ],
        },
      },
    };

    assertSerializable(bindings);
    expect(isComponentDataBindingRegistry(bindings)).toBe(true);
  });

  it('validates optional alphabetical array ordering with a recursively resolved source', () => {
    const expression: BindingExpression = {
      kind: 'sort',
      source: { capability: 'api.items.list', result: 'items' },
      path: 'provider.name',
      direction: 'desc',
      locale: 'de-CH',
    };
    assertSerializable(expression);
    expect(isBindingExpression(expression)).toBe(true);
    expect(
      isBindingExpression({ kind: 'sort', source: { kind: 'literal', value: ['b', 'a'] } }),
    ).toBe(true);
    expect(isBindingExpression({ ...expression, direction: 'reverse' })).toBe(false);
    expect(isBindingExpression({ ...expression, path: '' })).toBe(false);
    expect(isBindingExpression({ ...expression, locale: '' })).toBe(false);
    expect(isBindingExpression({ ...expression, source: { invalid: true } })).toBe(false);
  });

  it('uses a serializable conditional array filter without provider parameters', () => {
    const expression: BindingExpression = {
      kind: 'filter',
      source: { capability: 'api.companies.getByUid', result: 'company' },
      rules: [
        {
          path: 'canton',
          value: { capability: 'state.search', path: 'canton' },
          when: {
            source: { capability: 'state.search', path: 'canton' },
            operator: 'neq',
            value: { kind: 'literal', value: '' },
          },
        },
      ],
    };

    assertSerializable(expression);
    expect(
      isComponentDataBindingRegistry({
        table: { componentId: 'table', props: { rows: { value: expression } } },
      }),
    ).toBe(true);
  });

  it('filters array entries by path existence while keeping equality rules unchanged', () => {
    // Existing consumers build equality rules with a required `value`; they must stay assignable.
    const legacyRule: BindingArrayFilterRule = {
      path: 'kind',
      value: { kind: 'literal', value: 'company' },
    };
    const expression: BindingExpression = {
      kind: 'filter',
      source: { capability: 'api.items.list', result: 'items' },
      rules: [legacyRule],
      existence: [
        { operator: 'exists', path: 'uid' },
        { operator: 'notExists', path: 'archivedAt' },
      ],
    };
    const registry = (existence: unknown) => ({
      table: {
        componentId: 'table',
        props: {
          rows: {
            value: {
              kind: 'filter',
              source: { capability: 'api.items.list' },
              rules: [],
              existence,
            },
          },
        },
      },
    });

    assertSerializable(expression);
    expect(legacyRule.value).toEqual({ kind: 'literal', value: 'company' });
    expect(
      isComponentDataBindingRegistry({
        table: { componentId: 'table', props: { rows: { value: expression } } },
      }),
    ).toBe(true);
    for (const rule of [
      { operator: 'gt', path: 'uid' },
      { operator: null, path: 'uid' },
      { operator: ['exists'], path: 'uid' },
      { operator: 'eq', path: 'uid' },
      { path: 'uid' },
      { operator: 'exists', path: '' },
      { operator: 'exists', path: 'uid', value: { kind: 'literal', value: 1 } },
    ]) {
      expect(isComponentDataBindingRegistry(registry([rule]))).toBe(false);
    }
    expect(isComponentDataBindingRegistry(registry({ operator: 'exists', path: 'uid' }))).toBe(
      false,
    );
  });

  it('rejects non-string condition operators', () => {
    const condition = (operator: unknown) => ({
      table: {
        componentId: 'table',
        events: {
          press: [
            {
              target: { capability: 'navigator.navigate' },
              when: { operator, source: { kind: 'literal', value: 1 } },
            },
          ],
        },
      },
    });

    expect(isComponentDataBindingRegistry(condition('exists'))).toBe(true);
    expect(isComponentDataBindingRegistry(condition(['exists']))).toBe(false);
    expect(isComponentDataBindingRegistry(condition(null))).toBe(false);
  });

  it('uses a serializable closed lookup expression with a fallback', () => {
    const expression: BindingExpression = {
      kind: 'lookup',
      source: { capability: 'context.value', path: 'pane' },
      cases: [
        { key: 'master', value: { kind: 'literal', value: 'list' } },
        {
          key: 'detail',
          value: {
            kind: 'transform',
            value: { kind: 'literal', value: 'details' },
            transforms: ['uppercase'],
          },
        },
      ],
      fallback: { kind: 'literal', value: 'unknown' },
    };

    assertSerializable(expression);
    expect(
      isComponentDataBindingRegistry({
        pane: { componentId: 'pane', props: { value: { value: expression } } },
      }),
    ).toBe(true);
  });

  it('accepts the string transform alone and in an ordered transform chain', () => {
    const expression: BindingExpression = {
      kind: 'transform',
      value: { capability: 'context.value', path: 'count' },
      transforms: ['string', 'trim', 'uppercase'],
    };

    assertSerializable(expression);
    expect(
      isComponentDataBindingRegistry({
        label: { componentId: 'label', props: { value: { value: expression } } },
      }),
    ).toBe(true);
    expect(
      isComponentDataBindingRegistry({
        label: {
          componentId: 'label',
          props: {
            value: {
              value: {
                kind: 'transform',
                value: { kind: 'literal', value: 1 },
                transforms: ['string'],
              },
            },
          },
        },
      }),
    ).toBe(true);
  });

  it('composes a string from recursive parts without accepting incomplete compositions', () => {
    const expression: BindingExpression = {
      kind: 'string',
      parts: [
        { kind: 'literal', value: 'tel:' },
        {
          kind: 'fallback',
          value: { capability: 'context.contact', path: 'phone' },
          fallback: { kind: 'literal', value: null },
        },
      ],
    };
    const registry = (parts: unknown) => ({
      action: {
        componentId: 'action',
        props: { href: { value: { kind: 'string', parts } } },
      },
    });

    assertSerializable(expression);
    expect(isComponentDataBindingRegistry(registry(expression.parts))).toBe(true);
    expect(isComponentDataBindingRegistry(registry([]))).toBe(false);
    expect(isComponentDataBindingRegistry(registry([{ kind: 'literal', value: 'tel:' }]))).toBe(
      false,
    );
    expect(
      isComponentDataBindingRegistry(registry([{ kind: 'literal', value: 'tel:' }, null])),
    ).toBe(false);
  });

  it('rejects malformed closed lookup mappings', () => {
    const source = { capability: 'context.value', path: 'pane' };

    expect(
      isComponentDataBindingRegistry({
        pane: {
          componentId: 'pane',
          props: {
            value: {
              value: {
                kind: 'lookup',
                source,
                cases: [{ key: 'master', value: { kind: 'literal', value: 'list' } }],
              },
            },
          },
        },
      }),
    ).toBe(false);
    expect(
      isComponentDataBindingRegistry({
        pane: {
          componentId: 'pane',
          props: {
            value: {
              value: {
                kind: 'lookup',
                source,
                cases: [
                  { key: 'master', value: { kind: 'literal', value: 'list' } },
                  { key: 'master', value: { kind: 'literal', value: 'duplicate' } },
                ],
                fallback: { kind: 'literal', value: 'unknown' },
              },
            },
          },
        },
      }),
    ).toBe(false);
    expect(
      isComponentDataBindingRegistry({
        pane: {
          componentId: 'pane',
          props: {
            value: {
              value: {
                kind: 'lookup',
                source,
                cases: [{ key: {}, value: { kind: 'literal', value: 'list' } }],
                fallback: { kind: 'literal', value: 'unknown' },
              },
            },
          },
        },
      }),
    ).toBe(false);
  });

  it('rejects a state read without a recursive path expression', () => {
    expect(
      isComponentDataBindingRegistry({
        branch: {
          componentId: 'branch',
          props: { value: { value: { kind: 'state', path: 'repositoryBranches' } } },
        },
      }),
    ).toBe(false);
  });

  it('accepts the portable finite-number transform', () => {
    const bindings: ComponentDataBindingRegistry = {
      board: {
        componentId: 'board',
        props: {
          columns: {
            value: {
              kind: 'transform',
              value: { capability: 'state.board', path: 'columns' },
              transforms: ['number'],
            },
          },
        },
      },
    };

    assertSerializable(bindings);
    expect(isComponentDataBindingRegistry(bindings)).toBe(true);
  });

  it('uses the same invocation shape for screen loaders', () => {
    const loader: ScreenDataLoaderDefinition = {
      capability: 'api.products.getById',
      result: 'product',
      input: { id: { capability: 'context.route', path: 'params.id' } },
    };

    assertSerializable(loader);
    expect(isScreenDataLoaderDefinition(loader)).toBe(true);
  });

  it('declares a collection item read through existing invocation inputs and result slots', () => {
    const item: BindingInvocation = {
      capability: 'projects.social.media.content',
      input: { mediaId: { capability: 'runtime.repeat.item', path: 'id' } },
      result: 'content',
    };
    const enrich: BindingCollectionItemEnrichment = {
      item,
      path: 'items',
    };
    const loader: ScreenDataLoaderDefinition = {
      capability: 'projects.social.media.list',
      enrich,
      result: 'media',
    };

    assertSerializable(loader);
    expect(isScreenDataLoaderDefinition(loader)).toBe(true);
  });

  it('declares an additive nested destination without changing the item result slot', () => {
    const loader: ScreenDataLoaderDefinition = {
      capability: 'projects.social.media.list',
      enrich: {
        item: {
          capability: 'projects.social.media.content',
          input: { mediaId: { capability: 'runtime.repeat.item', path: 'id' } },
          result: 'content',
        },
        path: 'items',
        targetPath: 'metadata.media',
      },
      result: 'media',
    };

    assertSerializable(loader);
    expect(isScreenDataLoaderDefinition(loader)).toBe(true);
  });

  it('preserves dotted item result names without treating them as destination paths', () => {
    const loader: ScreenDataLoaderDefinition = {
      capability: 'projects.social.media.list',
      enrich: {
        item: { capability: 'projects.social.media.content', result: 'metadata.media' },
        path: 'items',
      },
      result: 'media',
    };

    expect(isScreenDataLoaderDefinition(loader)).toBe(true);
  });

  it('declares one event collection invocation with an ordered aggregate result slot', () => {
    const collection: BindingEventCollectionInvocation = {
      item: {
        capability: 'api.media.create',
        input: {
          reference: { capability: 'runtime.repeat.item', path: 'reference' },
          reportId: { capability: 'api.reports.create', path: 'id', result: 'report' },
        },
      },
      result: 'mediaLinks',
      source: { capability: 'state.capture', path: 'uploadedReferences' },
    };
    const aggregate: BindingEventCollectionInvocationResult = {
      outcomes: [
        {
          index: 0,
          item: { reference: 'private://one' },
          result: { id: 'media-1' },
          status: 'success',
        },
        {
          error: { code: 'conflict', details: { retryAfterSeconds: 10 } },
          index: 1,
          item: { reference: 'private://two' },
          status: 'error',
        },
        { index: 2, item: { reference: 'private://three' }, status: 'unattempted' },
        { index: 3, item: { reference: 'private://four' }, status: 'unknown' },
      ],
      source: 'resolved',
      status: 'partial',
    };
    const bindings: ComponentDataBindingRegistry = {
      submit: {
        componentId: 'submit',
        events: {
          press: [
            { target: { capability: 'api.reports.create', result: 'report' } },
            { target: collection },
          ],
        },
      },
    };

    assertSerializable(bindings);
    assertSerializable(aggregate);
    expect(isComponentDataBindingRegistry(bindings)).toBe(true);
    expect(isScreenDataLoaderDefinition(collection)).toBe(false);
  });

  it('rejects malformed or unsupported event collection invocation shapes', () => {
    const collection = (overrides: Record<string, unknown> = {}) => ({
      item: { capability: 'api.media.create' },
      result: 'mediaLinks',
      source: { capability: 'state.capture', path: 'uploadedReferences' },
      ...overrides,
    });
    const binding = (target: unknown) => ({
      submit: { componentId: 'submit', events: { press: [{ target }] } },
    });

    for (const invalid of [
      collection({ source: null }),
      collection({ result: '' }),
      collection({ capability: 'api.reports.create' }),
      collection({ item: { capability: 'api.media.create', result: 'item' } }),
      collection({
        item: { capability: 'api.media.create', schedule: { delayMs: 1, kind: 'debounce' } },
      }),
      collection({
        item: {
          awaitSequence: { kind: 'literal', value: 'save' },
          capability: 'api.media.create',
        },
      }),
      collection({
        item: {
          capability: 'api.media.create',
          enrich: { item: { capability: 'api.read', result: 'read' }, path: 'items' },
        },
      }),
      collection({ schedule: { delayMs: 1, kind: 'debounce' } }),
      collection({ awaitSequence: { kind: 'literal', value: 'save' } }),
      collection({
        enrich: { item: { capability: 'api.read', result: 'read' }, path: 'items' },
      }),
    ]) {
      expect(isComponentDataBindingRegistry(binding(invalid))).toBe(false);
    }
  });

  it('rejects collection item reads without loader, item or path contracts', () => {
    const loader = (enrich: unknown, result: unknown = 'media') => ({
      capability: 'projects.social.media.list',
      enrich,
      result,
    });

    for (const invalid of [
      { item: { capability: 'projects.social.media.content', result: 'content' } },
      { path: 'items', item: { capability: 'projects.social.media.content' } },
      { path: 'items', item: { capability: 'projects.social.media.content', result: '' } },
      { path: 1, item: { capability: 'projects.social.media.content', result: 'content' } },
      {
        path: 'items',
        item: { capability: 'projects.social.media.content', result: 'content' },
        targetPath: '',
      },
      {
        path: 'items',
        item: { capability: 'projects.social.media.content', result: 'content' },
        targetPath: 'metadata..media',
      },
      {
        path: 'items',
        item: { capability: 'projects.social.media.content', result: 'content' },
        targetPath: '__proto__.media',
      },
      {
        path: 'items',
        item: { capability: 'projects.social.media.content', result: 'content' },
        targetPath: 'metadata.constructor',
      },
      {
        path: 'items',
        item: { capability: 'projects.social.media.content', result: 'content' },
        targetPath: 'metadata.prototype',
      },
    ]) {
      expect(isScreenDataLoaderDefinition(loader(invalid))).toBe(false);
    }
    expect(
      isScreenDataLoaderDefinition(
        loader(
          {
            path: 'items',
            item: { capability: 'projects.social.media.content', result: 'content' },
          },
          null,
        ),
      ),
    ).toBe(false);
  });

  it('rejects superseded action, operation and source union shapes', () => {
    expect(
      isComponentDataBindingRegistry({
        submit: {
          componentId: 'submit',
          events: { press: [{ target: { kind: 'action', type: 'navigate' } }] },
        },
      }),
    ).toBe(false);
    expect(
      isScreenDataLoaderDefinition({
        kind: 'operation',
        operation: { apiId: 'products', operationId: 'products.list' },
      }),
    ).toBe(false);
  });
});
