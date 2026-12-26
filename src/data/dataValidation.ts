import { isStringArray } from '@ankhorage/utility/array';
import { hasOnlyKeys, isRecord, readOwnProperty } from '@ankhorage/utility/object';
import { isOptionalString } from '@ankhorage/utility/string';

import { isSerializableValue } from '../serializable.js';

import { isDataOperationFailureDetail } from './isDataOperationFailureDetail.js';
import type { DataSchema, DataSchemaSlot } from './schemas.js';

const DATA_SCHEMA_TYPES = new Set([
  'array',
  'boolean',
  'integer',
  'null',
  'number',
  'object',
  'string',
]);
const OPERATION_INTENTS = new Set(['action', 'create', 'delete', 'read', 'update']);
const DB_CRUD_OPERATIONS = new Set(['delete', 'findById', 'insert', 'select', 'update']);
const DB_FIELD_TYPES = new Set(['boolean', 'datetime', 'json', 'number', 'text', 'uuid']);
const PARAMETER_LOCATIONS = new Set(['body', 'cookie', 'header', 'path', 'query']);
const ERROR_DECLARATION_KEYS = ['codePath', 'codes'] as const;
const ERROR_DECLARATION_CODE = /^[a-z][a-z0-9_]{0,63}$/;
const ERROR_DECLARATION_CODE_PATH = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)*$/;

/*** Validate every endpoint in the data endpoint registry. */
export function isDataEndpointRegistry(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([endpointId, endpoint]) =>
        isDataEndpointConfig(endpoint) && isRecord(endpoint) && endpoint.id === endpointId,
    )
  );
}

/*** Validate every schema in the data schema registry. */
export function isDataSchemaRegistry(value: unknown): boolean {
  return isRecord(value) && Object.values(value).every(isDataSchema);
}

/*** Validate credential identity and optional descriptive metadata. */
export function isCredentialRef(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.kind === 'string' &&
    isOptionalString(value.label) &&
    isOptionalString(value.scope)
  );
}

/*** Validate an adapter reference and its optional authored configuration. */
export function isAdapterRef(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.kind === 'string' &&
    isOptionalString(value.packageName) &&
    isOptionalString(value.exportName) &&
    (value.config === undefined || isSerializableValue(value.config))
  );
}

/*** Validate endpoint identity, operations and optional connection metadata. */
function isDataEndpointConfig(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.kind === 'string' &&
    isOptionalString(value.name) &&
    isOptionalString(value.description) &&
    isOptionalString(value.baseUrl) &&
    isOptionalString(value.path) &&
    (value.credential === undefined || isCredentialRef(value.credential)) &&
    isRecord(value.operations) &&
    Object.entries(value.operations).every(
      ([operationId, operation]) =>
        isDataOperationConfig(operation) && isRecord(operation) && operation.id === operationId,
    ) &&
    (value.metadata === undefined || isSerializableValue(value.metadata))
  );
}

/*** Validate operation protocol, intent, request and response configuration. */
function isDataOperationConfig(value: unknown): boolean {
  return isRecord(value) && isDataOperationIdentity(value) && isDataOperationDetails(value);
}

/*** Validate operation identity, protocol and routing fields. */
function isDataOperationIdentity(value: Record<string, unknown>): boolean {
  return (
    typeof value.id === 'string' &&
    isOptionalString(value.endpointId) &&
    isOptionalString(value.name) &&
    isOptionalString(value.description) &&
    typeof value.protocol === 'string' &&
    typeof value.intent === 'string' &&
    OPERATION_INTENTS.has(value.intent) &&
    isOptionalString(value.method) &&
    isOptionalString(value.path)
  );
}

/*** Validate operation request, response and authored metadata. */
function isDataOperationDetails(value: Record<string, unknown>): boolean {
  return (
    (value.request === undefined || isDataOperationRequest(value.request)) &&
    (value.response === undefined || isDataOperationResponse(value.response)) &&
    [value.validationError, value.conflictError].every(isOptionalDataOperationErrorDeclaration) &&
    (value.failureDetail === undefined || isDataOperationFailureDetail(value.failureDetail)) &&
    (value.pagination === undefined || isRecord(value.pagination)) &&
    (value.database === undefined || isDataOperationDatabaseTarget(value.database)) &&
    (value.credential === undefined || isCredentialRef(value.credential)) &&
    (value.metadata === undefined || isSerializableValue(value.metadata))
  );
}

/*** Validate the data source, collection and unique non-empty CRUD allow-list of a database target. */
function isDataOperationDatabaseTarget(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.dataSourceId === 'string' &&
    typeof value.collection === 'string' &&
    value.collection.length > 0 &&
    isOptionalString(value.schema) &&
    Array.isArray(value.operations) &&
    value.operations.length > 0 &&
    value.operations.every(
      (operation) => typeof operation === 'string' && DB_CRUD_OPERATIONS.has(operation),
    ) &&
    new Set(value.operations).size === value.operations.length
  );
}

/*** Validate a registry of collection definitions keyed by collection name. */
export function isDataSourceCollectionRegistry(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, collection]) => isDbCollectionDefinition(collection) && collection.name === name,
    )
  );
}

/*** Validate a collection definition, its unique fields and its primary-key field. */
function isDbCollectionDefinition(value: unknown): value is { readonly name: string } {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    value.name.length > 0 &&
    isOptionalString(value.schema) &&
    Array.isArray(value.fields) &&
    value.fields.every(isDbFieldDefinition) &&
    new Set(value.fields.map((field: { readonly name: string }) => field.name)).size ===
      value.fields.length &&
    (value.primaryKey === undefined ||
      value.fields.some((field: { readonly name: string }) => field.name === value.primaryKey))
  );
}

/*** Validate a field name, supported type and optional default and constraint flags. */
function isDbFieldDefinition(value: unknown): value is { readonly name: string } {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    value.name.length > 0 &&
    typeof value.type === 'string' &&
    DB_FIELD_TYPES.has(value.type) &&
    (value.required === undefined || typeof value.required === 'boolean') &&
    (value.unique === undefined || typeof value.unique === 'boolean') &&
    isDbDefaultValue(value.defaultValue) &&
    isDbGeneratedOnInsert(value)
  );
}

/*** Validate the static scalar default supported by a database field. */
function isDbDefaultValue(value: unknown): boolean {
  return (
    value === undefined || value === null || ['boolean', 'number', 'string'].includes(typeof value)
  );
}

/*** Validate a server-owned insert generator and its matching field type. */
function isDbGeneratedOnInsert(value: Record<string, unknown>): boolean {
  return (
    value.generatedOnInsert === undefined ||
    (value.defaultValue === undefined &&
      ((value.generatedOnInsert === 'uuid' && value.type === 'uuid') ||
        (value.generatedOnInsert === 'utc-receipt-time' && value.type === 'datetime')))
  );
}

/*** Validate request schema, parameters and optional content type. */
function isDataOperationRequest(value: unknown): boolean {
  return (
    isRecord(value) &&
    isDataSchemaSlot(value) &&
    isOptionalString(value.contentType) &&
    (value.parameters === undefined ||
      (Array.isArray(value.parameters) && value.parameters.every(isDataOperationParameter)))
  );
}

/*** Validate parameter identity, location, schema and optional default value. */
function isDataOperationParameter(value: unknown): boolean {
  return (
    isRecord(value) &&
    isDataSchemaSlot(value) &&
    typeof value.name === 'string' &&
    typeof value.location === 'string' &&
    PARAMETER_LOCATIONS.has(value.location) &&
    (value.required === undefined || typeof value.required === 'boolean') &&
    isOptionalString(value.description) &&
    (value.default === undefined || isSerializableValue(value.default))
  );
}

/*** Validate response status, schema and optional descriptive metadata. */
function isDataOperationResponse(value: unknown): boolean {
  return (
    isRecord(value) &&
    isDataSchemaSlot(value) &&
    (value.status === undefined ||
      typeof value.status === 'string' ||
      typeof value.status === 'number') &&
    isOptionalString(value.contentType) &&
    isOptionalString(value.description)
  );
}

/*** Validate an opt-in operation error declaration that may be absent. */
function isOptionalDataOperationErrorDeclaration(value: unknown): boolean {
  return value === undefined || isDataOperationErrorDeclaration(value);
}

/*** Validate the body path and unique non-empty code allow-list of declared operation errors. */
function isDataOperationErrorDeclaration(value: unknown): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ERROR_DECLARATION_KEYS) &&
    typeof value.codePath === 'string' &&
    ERROR_DECLARATION_CODE_PATH.test(value.codePath) &&
    isStringArray(value.codes) &&
    value.codes.length > 0 &&
    value.codes.every((code) => ERROR_DECLARATION_CODE.test(code)) &&
    new Set(value.codes).size === value.codes.length
  );
}

/*** Validate an inline schema or named schema-reference slot. */
export function isDataSchemaSlot(value: unknown): value is DataSchemaSlot {
  return (
    isRecord(value) &&
    (value.schema === undefined || isDataSchema(value.schema)) &&
    (value.schemaRef === undefined || isDataSchemaRef(value.schemaRef))
  );
}

/*** Validate supported schema types, constraints and compositions. */
export function isDataSchema(value: unknown): value is DataSchema {
  if (!isRecord(value) || !isDataSchemaType(value.type)) return false;
  if (!isOptionalSchemaScalars(value)) return false;
  if (!isOptionalSchemaCollections(value)) return false;
  return isOptionalSchemaComposition(value);
}

/*** Validate a supported schema type or an array of supported types. */
function isDataSchemaType(value: unknown): boolean {
  if (value === undefined) return true;
  if (typeof value === 'string') return DATA_SCHEMA_TYPES.has(value);
  return (
    Array.isArray(value) &&
    value.every((entry) => typeof entry === 'string' && DATA_SCHEMA_TYPES.has(entry))
  );
}

/*** Validate optional scalar schema constraints. */
function isOptionalSchemaScalars(value: Record<string, unknown>): boolean {
  return (
    isOptionalString(value.title) &&
    isOptionalString(value.description) &&
    isOptionalString(value.format) &&
    (value.nullable === undefined || typeof value.nullable === 'boolean') &&
    (value.const === undefined || isSerializableValue(value.const)) &&
    (value.default === undefined || isSerializableValue(value.default)) &&
    (value.enum === undefined ||
      (Array.isArray(value.enum) && value.enum.every(isSerializableValue))) &&
    (value.ref === undefined || isDataSchemaRef(value.ref))
  );
}

/*** Validate optional schema properties, items and required fields. */
function isOptionalSchemaCollections(value: Record<string, unknown>): boolean {
  return (
    (value.required === undefined || isStringArray(value.required)) &&
    (value.properties === undefined ||
      (isRecord(value.properties) && Object.values(value.properties).every(isDataSchema))) &&
    (value.additionalProperties === undefined ||
      typeof value.additionalProperties === 'boolean' ||
      isDataSchema(value.additionalProperties)) &&
    (value.items === undefined || isDataSchema(value.items))
  );
}

/*** Validate optional schema alternatives and intersections. */
function isOptionalSchemaComposition(value: Record<string, unknown>): boolean {
  return ['allOf', 'anyOf', 'oneOf'].every((key) => {
    const entry = readOwnProperty(value, key);
    return entry === undefined || (Array.isArray(entry) && entry.every(isDataSchema));
  });
}

/*** Validate a named schema reference. */
function isDataSchemaRef(value: unknown): boolean {
  return isRecord(value) && typeof value.id === 'string';
}
