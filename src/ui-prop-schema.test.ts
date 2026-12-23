import { describe, expect, it } from 'bun:test';

import type {
  UiBindablePropMeta,
  UiComponentColorDomain,
  UiComponentPropFieldSchema,
  UiComponentPropSchema,
  UiComponentPropValueSchema,
} from './ui';

function assertSerializable<TValue>(value: TValue): void {
  expect(JSON.parse(JSON.stringify(value))).toEqual(value);
}

const paint: UiComponentColorDomain = {
  roles: ['primary', 'neutral', 'danger'],
  scalar: 'paint',
  swatchReference: true,
};

const colorField: UiComponentPropFieldSchema = {
  key: 'color',
  schema: { type: 'color', colorDomain: paint },
};

describe('ui component prop schema contract', () => {
  it('types the elements of scalar color arrays, also inside keyed array items', () => {
    const colors: UiComponentPropSchema = {
      category: 'Style',
      type: 'array',
      elementSchema: { type: 'color', colorDomain: paint },
      default: ['#000000', { alpha: 0.5, color: 'brand', step: 500 }],
    };
    const backgroundLayers: UiComponentPropSchema = {
      category: 'Style',
      type: 'array',
      itemSchema: [{ key: 'colors', schema: colors }],
    };
    const bindable: UiBindablePropMeta = {
      value: { type: 'array', itemType: 'color', colorDomain: paint },
    };

    assertSerializable({ colors, backgroundLayers, bindable });
    expect(backgroundLayers.itemSchema?.[0]?.schema.elementSchema?.type).toBe('color');
  });

  it('separates opaque hex definitions from paints and keeps enum choices beside the domain', () => {
    const definition: UiComponentPropSchema = {
      category: 'Theme',
      type: 'color',
      colorDomain: { scalar: 'opaqueHex' },
    };
    const roleProp: UiComponentPropSchema = {
      category: 'Style',
      type: 'color',
      enum: ['primary'],
      colorDomain: { roles: ['primary'], swatchReference: true },
    };

    assertSerializable({ definition, roleProp });
    expect(definition.colorDomain?.swatchReference).toBeUndefined();
    expect(roleProp.colorDomain?.swatchReference).toBe(true);
  });
});

describe('ui component structured prop schema contract', () => {
  it('describes discriminated recursive values through serializable references', () => {
    const cell: UiComponentPropValueSchema = {
      type: 'object',
      discriminator: 'kind',
      variants: [
        { value: 'action', fields: [colorField] },
        {
          value: 'badge',
          fields: [{ key: 'color', schema: { format: 'dataField', type: 'string' } }],
        },
        {
          value: 'stack',
          fields: [
            {
              key: 'children',
              required: true,
              schema: { type: 'array', elementSchema: { ref: 'cell', type: 'object' } },
            },
          ],
        },
      ],
    };
    const columns: UiComponentPropSchema = {
      category: 'Data',
      type: 'array',
      definitions: { cell },
      itemSchema: [{ key: 'cell', schema: { category: 'Content', ref: 'cell', type: 'object' } }],
    };

    assertSerializable(columns);
    expect(columns.definitions?.[columns.itemSchema?.[0]?.schema.ref ?? '']).toBe(cell);
  });

  it('types the data fields of action props with the shared field contract', () => {
    const primaryAction: UiComponentPropSchema = {
      category: 'Actions',
      type: 'action',
      fields: [{ key: 'label', required: true, schema: { type: 'string' } }, colorField],
    };

    assertSerializable(primaryAction);
    expect(primaryAction.fields?.map(({ key }) => key)).toEqual(['label', 'color']);
  });
});
