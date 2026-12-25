import { isRecord } from '@ankhorage/utility/object';

import type {
  UiComponentPropFieldSchema,
  UiComponentPropSchema,
  UiComponentPropValueSchema,
} from '../ui.js';

/***
 * Locate the authored values that a published prop schema declares as colors. Only declared schema
 * positions are followed, so undeclared data is never mistaken for a color. A color never varies by
 * breakpoint: a record wrapping colors or a color list is returned as one value, never unwrapped.
 * An `undefined` value is only known at runtime and is skipped.
 */
export function findColorSchemaValues(
  value: unknown,
  schema: UiComponentPropValueSchema,
  definitions: UiComponentPropSchema['definitions'],
  path: string,
): readonly ColorSchemaValue[] {
  if (value === undefined) return [];

  const resolved = resolveSchema(schema, definitions);

  if (resolved.type === 'color') return [{ path, value, domain: resolved.colorDomain }];

  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      findArrayItemValues(item, resolved, definitions, `${path}[${index}]`),
    );
  }

  if (!isRecord(value)) {
    return isColorList(resolved, definitions) ? [unsupportedValue(path, value)] : [];
  }

  if (resolved.type === 'array' || isWrapper(value, resolved)) {
    const wrapsColors =
      isColorList(resolved, definitions) ||
      Object.values(value).some(
        (item) => findColorSchemaValues(item, resolved, definitions, path).length > 0,
      );

    return wrapsColors ? [unsupportedValue(path, value)] : [];
  }

  return findFieldValues(value, selectFields(value, resolved), definitions, path);
}

interface ColorSchemaValue {
  readonly domain: UiComponentPropValueSchema['colorDomain'];
  readonly path: string;
  readonly value: unknown;
  /** The value has a shape that no color position accepts, whatever it contains. */
  readonly unsupported?: true;
}

/*** Mark a value that wraps or replaces the color or color list expected at its position. */
function unsupportedValue(path: string, value: unknown): ColorSchemaValue {
  return { path, value, domain: undefined, unsupported: true };
}

/*** Follow a `ref` into the definitions of the enclosing component prop. */
function resolveSchema(
  schema: UiComponentPropValueSchema,
  definitions: UiComponentPropSchema['definitions'],
): UiComponentPropValueSchema {
  return (schema.ref === undefined ? undefined : definitions?.[schema.ref]) ?? schema;
}

/*** Recognize an array whose elements are themselves colors. */
function isColorList(
  schema: UiComponentPropValueSchema,
  definitions: UiComponentPropSchema['definitions'],
): boolean {
  return (
    schema.elementSchema !== undefined &&
    resolveSchema(schema.elementSchema, definitions).type === 'color'
  );
}

/*** Apply the element schema or the keyed item schema to one array element. */
function findArrayItemValues(
  item: unknown,
  schema: UiComponentPropValueSchema,
  definitions: UiComponentPropSchema['definitions'],
  path: string,
): readonly ColorSchemaValue[] {
  const element = schema.elementSchema ?? { type: 'object', fields: schema.itemSchema ?? [] };

  return findColorSchemaValues(item, element, definitions, path);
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

/*** Recognize a record that holds none of the declared fields of its structured schema. */
function isWrapper(value: Record<string, unknown>, schema: UiComponentPropValueSchema): boolean {
  const keys = [
    ...(schema.discriminator === undefined ? [] : [schema.discriminator]),
    ...[...(schema.fields ?? []), ...(schema.variants ?? []).flatMap(({ fields }) => fields)].map(
      ({ key }) => key,
    ),
  ];

  return keys.length > 0 && keys.every((key) => !Object.hasOwn(value, key));
}
