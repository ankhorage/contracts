import { isRecord } from '@ankhorage/utility/object';

import type {
  UiComponentPropFieldSchema,
  UiComponentPropSchema,
  UiComponentPropValueSchema,
} from '../ui.js';

/***
 * Locate the authored values that a published prop schema declares as colors. Only declared schema
 * positions are followed, so undeclared data is never mistaken for a swatch reference.
 */
export function findColorSchemaValues(
  value: unknown,
  schema: UiComponentPropValueSchema,
  definitions: UiComponentPropSchema['definitions'],
  path: string,
): readonly ColorSchemaValue[] {
  const resolved = (schema.ref === undefined ? undefined : definitions?.[schema.ref]) ?? schema;

  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      findArrayItemValues(item, resolved, definitions, `${path}[${index}]`),
    );
  }

  if (resolved.type === 'color' && (!isRecord(value) || isSwatchShaped(value))) {
    return [{ path, value, domain: resolved.colorDomain }];
  }

  if (!isRecord(value)) return [];

  const fields = selectFields(value, resolved);

  // A record holding none of the declared fields is a responsive wrapper around the same schema.
  if (resolved.type === 'color' || resolved.type === 'array' || isResponsive(value, resolved)) {
    return Object.entries(value).flatMap(([key, item]) =>
      findColorSchemaValues(item, resolved, definitions, `${path}.${key}`),
    );
  }

  return findFieldValues(value, fields, definitions, path);
}

interface ColorSchemaValue {
  readonly domain: UiComponentPropValueSchema['colorDomain'];
  readonly path: string;
  readonly value: unknown;
}

/*** Apply the element schema or the keyed item schema to one array element. */
function findArrayItemValues(
  item: unknown,
  schema: UiComponentPropValueSchema,
  definitions: UiComponentPropSchema['definitions'],
  path: string,
): readonly ColorSchemaValue[] {
  if (schema.elementSchema) {
    return findColorSchemaValues(item, schema.elementSchema, definitions, path);
  }

  return isRecord(item) ? findFieldValues(item, schema.itemSchema ?? [], definitions, path) : [];
}

/*** Follow each declared field that the authored record actually holds. */
function findFieldValues(
  value: Record<string, unknown>,
  fields: readonly UiComponentPropFieldSchema[],
  definitions: UiComponentPropSchema['definitions'],
  path: string,
): readonly ColorSchemaValue[] {
  const authored = new Map(Object.entries(value));

  return fields.flatMap(({ key, schema }) =>
    authored.has(key)
      ? findColorSchemaValues(authored.get(key), schema, definitions, `${path}.${key}`)
      : [],
  );
}

/*** Select the plain fields or the fields of the discriminated variant of an object. */
function selectFields(
  value: Record<string, unknown>,
  schema: UiComponentPropValueSchema,
): readonly UiComponentPropFieldSchema[] {
  const selected = new Map(Object.entries(value)).get(schema.discriminator ?? '');
  const variant = schema.variants?.find((candidate) => candidate.value === selected);

  return [...(schema.fields ?? []), ...(variant?.fields ?? [])];
}

/*** Recognize a structured value that is authored per viewport instead of as its own fields. */
function isResponsive(value: Record<string, unknown>, schema: UiComponentPropValueSchema): boolean {
  const keys = [
    ...(schema.discriminator === undefined ? [] : [schema.discriminator]),
    ...[...(schema.fields ?? []), ...(schema.variants ?? []).flatMap(({ fields }) => fields)].map(
      ({ key }) => key,
    ),
  ];

  return keys.length > 0 && keys.every((key) => !Object.hasOwn(value, key));
}

/*** Distinguish an attempted swatch reference from a responsive color record. */
function isSwatchShaped(value: Record<string, unknown>): boolean {
  return ['alpha', 'color', 'step'].some((key) => Object.hasOwn(value, key));
}
