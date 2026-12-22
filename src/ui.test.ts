import { describe, expect, it } from 'bun:test';

import type {
  UiComponentColorValue,
  UiComponentMeta,
  UiComponentMetaRegistry,
  UiComponentPackageManifest,
} from './index';

function assertSerializable<TValue>(value: TValue): void {
  expect(JSON.parse(JSON.stringify(value))).toEqual(value);
}

describe('ui component metadata contracts', () => {
  it('serializes scalar and structured color defaults, including nested responsive gradient stops', () => {
    const color: UiComponentColorValue = { alpha: 0.375, color: 'brand', step: 500 };
    const meta: UiComponentMeta = {
      name: 'Hero',
      category: 'pattern',
      directManifestNode: true,
      allowedChildren: [],
      bindings: { props: { background: { value: { type: 'color' } } } },
      props: {
        background: {
          category: 'Style',
          type: 'color',
          default: {
            compact: {
              stops: [
                { color, position: 0 },
                { color: '#ffffff00', position: 1 },
              ],
            },
            expanded: { stops: [{ color: { alpha: 0, color: 'brand', step: 500 }, position: 0 }] },
          },
        },
      },
    };

    assertSerializable(meta);
    expect(meta.bindings?.props?.background?.value.type).toBe('color');
  });

  it('serializes component metadata with props, events, slots, i18n, and blueprint defaults', () => {
    const meta: UiComponentMeta = {
      name: 'Button',
      category: 'component',
      description: 'Action component used to trigger an interaction.',
      directManifestNode: true,
      allowedChildren: [],
      blueprint: {
        label: 'Button',
        icon: {
          name: 'cursor-default-click',
          provider: 'material-community',
        },
        defaultProps: {
          children: 'Continue',
          disabled: false,
          size: 'm',
        },
      },
      events: {
        press: {
          label: 'Press',
          eventType: 'button.press',
          description: 'Emitted when the button is pressed.',
          payloadFields: [],
        },
      },
      i18n: {
        fields: [
          {
            defaultTextProp: 'children',
            keyProp: 'i18nKey',
          },
        ],
      },
      slots: {
        icon: {
          label: 'Icon',
          allowedChildren: ['Icon'],
        },
      },
      props: {
        children: {
          category: 'Content',
          default: 'Continue',
          label: 'Label',
          type: 'string',
        },
        disabled: {
          category: 'State',
          default: false,
          label: 'Disabled',
          type: 'boolean',
        },
        size: {
          type: 'enum',
          category: 'Style',
          label: 'Size',
          enum: ['s', 'm', 'l'],
          default: 'm',
        },
      },
    };

    assertSerializable(meta);
    expect(meta.events?.press?.eventType).toBe('button.press');
    expect(meta.props.size?.enum).toEqual(['s', 'm', 'l']);
  });

  it('serializes component metadata with array item schemas', () => {
    const meta: UiComponentMeta = {
      name: 'DataTable',
      category: 'component',
      directManifestNode: true,
      allowedChildren: [],
      props: {
        columns: {
          type: 'array',
          category: 'Data',
          label: 'Columns',
          itemSchema: [
            {
              key: 'id',
              schema: {
                category: 'Data',
                label: 'Column id',
                type: 'string',
              },
            },
            {
              key: 'label',
              schema: {
                category: 'Data',
                label: 'Column label',
                type: 'string',
              },
            },
          ],
        },
      },
    };

    assertSerializable(meta);
    expect(meta.props.columns?.itemSchema?.map((item) => item.key)).toEqual(['id', 'label']);
  });

  it('serializes component metadata with an object prop and a serializable object default', () => {
    const meta: UiComponentMeta = {
      name: 'Chart',
      category: 'component',
      directManifestNode: true,
      allowedChildren: [],
      props: {
        options: {
          type: 'object',
          category: 'Data',
          label: 'Options',
          default: { legend: { visible: true }, series: [1, 2, null] },
        },
      },
    };

    assertSerializable(meta);
    expect(meta.props.options?.type).toBe('object');
  });

  it('serializes bindable prop and event metadata on component metadata', () => {
    const meta: UiComponentMeta = {
      name: 'Button',
      category: 'component',
      directManifestNode: true,
      allowedChildren: [],
      bindings: {
        props: {
          children: {
            label: 'Label',
            description: 'Text content rendered inside the button.',
            acceptsFallback: true,
            acceptsTransforms: true,
            value: {
              label: 'Button label',
              type: 'string',
            },
          },
          disabled: {
            label: 'Disabled',
            value: {
              type: 'boolean',
            },
          },
        },
        events: {
          press: {
            label: 'Press',
            description: 'Runs when the button is pressed.',
            payload: {
              eventType: 'button.press',
              fields: [],
            },
          },
        },
      },
      events: {
        press: {
          eventType: 'button.press',
          label: 'Press',
        },
      },
      props: {
        children: {
          category: 'Content',
          label: 'Label',
          type: 'string',
        },
        disabled: {
          category: 'State',
          label: 'Disabled',
          type: 'boolean',
        },
      },
    };

    assertSerializable(meta);
    expect(meta.bindings?.props?.children?.value.type).toBe('string');
    expect(meta.bindings?.events?.press?.payload?.eventType).toBe('button.press');
  });

  it('serializes bindable collection item metadata with nested value fields', () => {
    const meta: UiComponentMeta = {
      name: 'List',
      category: 'pattern',
      directManifestNode: true,
      allowedChildren: [],
      bindings: {
        props: {
          items: {
            label: 'Items',
            value: {
              type: 'array',
              itemType: 'object',
              fields: [
                {
                  label: 'ID',
                  path: '$.id',
                  required: true,
                  type: 'string',
                },
                {
                  label: 'Title',
                  path: '$.title',
                  type: 'string',
                },
              ],
            },
          },
        },
        events: {
          itemPress: {
            label: 'Item press',
            payload: {
              eventType: 'collection.itemPress',
              fields: [
                {
                  label: 'Item ID',
                  path: 'payload.itemId',
                  type: 'string',
                },
                {
                  label: 'Item',
                  path: 'payload.item',
                  type: 'record',
                },
              ],
            },
          },
        },
      },
      props: {
        items: {
          category: 'Data',
          label: 'Items',
          type: 'array',
        },
      },
    };

    assertSerializable(meta);
    expect(meta.bindings?.props?.items?.value.fields?.map((field) => field.path)).toEqual([
      '$.id',
      '$.title',
    ]);
    expect(meta.bindings?.events?.itemPress?.payload?.eventType).toBe('collection.itemPress');
  });

  it('serializes a component metadata registry', () => {
    const registry: UiComponentMetaRegistry = {
      Text: {
        name: 'Text',
        category: 'component',
        directManifestNode: true,
        allowedChildren: [],
        bindings: {
          props: {
            children: {
              value: {
                type: 'string',
              },
            },
          },
        },
        props: {
          children: {
            category: 'Content',
            label: 'Text',
            type: 'string',
          },
        },
      },
      Screen: {
        name: 'Screen',
        category: 'layout',
        directManifestNode: true,
        allowedChildren: ['Text'],
        props: {},
      },
    };

    assertSerializable(registry);
    expect(registry.Screen?.allowedChildren).toEqual(['Text']);
    expect(registry.Text?.bindings?.props?.children?.value.type).toBe('string');
  });

  it('serializes a component package manifest for extension packages', () => {
    const manifest: UiComponentPackageManifest = {
      packageName: '@ankhorage/zora-chessboard',
      displayName: 'ZORA Chessboard',
      components: {
        Chessboard: {
          name: 'Chessboard',
          category: 'component',
          directManifestNode: true,
          allowedChildren: [],
          bindings: {
            props: {
              fen: {
                value: {
                  label: 'FEN',
                  type: 'string',
                },
              },
            },
            events: {
              move: {
                label: 'Move',
                payload: {
                  eventType: 'chess.move',
                  fields: [
                    {
                      label: 'From square',
                      path: 'payload.from',
                      type: 'string',
                    },
                    {
                      label: 'To square',
                      path: 'payload.to',
                      type: 'string',
                    },
                  ],
                },
              },
            },
          },
          events: {
            move: {
              label: 'Move',
              eventType: 'chess.move',
              payloadFields: [
                {
                  label: 'From square',
                  path: 'payload.from',
                  type: 'string',
                },
                {
                  label: 'To square',
                  path: 'payload.to',
                  type: 'string',
                },
              ],
            },
          },
          props: {
            fen: {
              category: 'Chess',
              label: 'FEN',
              type: 'string',
            },
            orientation: {
              type: 'enum',
              category: 'Chess',
              label: 'Orientation',
              enum: ['white', 'black'],
              default: 'white',
            },
          },
        },
      },
    };

    assertSerializable(manifest);
    expect(manifest.components.Chessboard?.events?.move?.eventType).toBe('chess.move');
    expect(manifest.components.Chessboard?.bindings?.props?.fen?.value.type).toBe('string');
  });
});
