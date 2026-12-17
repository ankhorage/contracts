import { hasOnlyKeys, isRecord } from '@ankhorage/utility/object';
import { isOptionalString } from '@ankhorage/utility/string';

import {
  isAdapterRef,
  isCredentialRef,
  isDataEndpointRegistry,
  isDataSchemaRegistry,
  isDataSourceCollectionRegistry,
} from '../data/dataValidation.js';

import { isManifestValue } from './isManifestValue.js';

const DATABASE_SOURCE_KEYS = [
  'id',
  'kind',
  'name',
  'description',
  'credential',
  'adapter',
  'endpoints',
  'schemas',
  'collections',
  'metadata',
] as const;

/*** Validate the supported data-source entries in the registry. */
export function isDataSourceRegistry(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(([id, source]) => isDatabaseDataSource(source) && source.id === id)
  );
}

/*** Validate database adapter identity and supported configuration fields. */
function isDatabaseDataSource(value: unknown): value is Record<string, unknown> {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, DATABASE_SOURCE_KEYS) &&
    typeof value.id === 'string' &&
    value.kind === 'database' &&
    isOptionalString(value.name) &&
    isOptionalString(value.description) &&
    (value.credential === undefined || isCredentialRef(value.credential)) &&
    isRecord(value.adapter) &&
    value.adapter.kind === 'database' &&
    isAdapterRef(value.adapter) &&
    isDataEndpointRegistry(value.endpoints) &&
    (value.schemas === undefined || isDataSchemaRegistry(value.schemas)) &&
    (value.collections === undefined || isDataSourceCollectionRegistry(value.collections)) &&
    hasConsistentOperationTargets(value) &&
    (value.metadata === undefined || isManifestValue(value.metadata))
  );
}

/*** Require operation targets to name the owning source and, when declared, one of its own collections with a consistent schema. */
function hasConsistentOperationTargets(source: Record<string, unknown>): boolean {
  const collections = isRecord(source.collections) ? source.collections : undefined;
  const endpoints = isRecord(source.endpoints) ? Object.values(source.endpoints) : [];

  return endpoints
    .flatMap((endpoint) =>
      isRecord(endpoint) && isRecord(endpoint.operations) ? Object.values(endpoint.operations) : [],
    )
    .every((operation) => {
      const target = isRecord(operation) ? operation.database : undefined;
      if (!isRecord(target)) return true;
      return (
        target.dataSourceId === source.id &&
        (collections === undefined || isDeclaredCollectionTarget(collections, target))
      );
    });
}

/*** Require a target to name an own registry entry whose declared schema does not contradict the target schema. */
function isDeclaredCollectionTarget(
  collections: Record<string, unknown>,
  target: Record<string, unknown>,
): boolean {
  // Own-property lookup: inherited properties such as `toString` are not declared collections.
  if (typeof target.collection !== 'string' || !Object.hasOwn(collections, target.collection)) {
    return false;
  }
  const collection = collections[target.collection];
  const declaredSchema = isRecord(collection) ? collection.schema : undefined;

  return (
    target.schema === undefined || declaredSchema === undefined || target.schema === declaredSchema
  );
}
