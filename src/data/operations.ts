import type { EntityRegistry } from '@ankhorage/structure';

import type { DbCrudOperation } from '../db.js';

import type { DataSourceId, EndpointId, OperationId } from './ids.js';
import type { CredentialRef } from './refs.js';
import type { DataSchemaSlot } from './schemas.js';
import type { DataContractValue, DataPath } from './values.js';

export type DataOperationIntent = 'action' | 'create' | 'delete' | 'read' | 'update';

export type DataOperationMethod =
  'DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'PATCH' | 'POST' | 'PUT' | (string & {});

export type DataOperationProtocol = 'database' | 'graphql' | 'http' | (string & {});

export type DataOperationParameterLocation = 'body' | 'cookie' | 'header' | 'path' | 'query';

export interface DataOperationParameter extends DataSchemaSlot {
  readonly location: DataOperationParameterLocation;
  readonly name: string;
  readonly default?: DataContractValue;
  readonly description?: string;
  readonly required?: boolean;
}

export interface DataOperationRequest extends DataSchemaSlot {
  readonly contentType?: string;
  readonly parameters?: readonly DataOperationParameter[];
}

export interface DataOperationResponse extends DataSchemaSlot {
  readonly contentType?: string;
  readonly description?: string;
  readonly status?: number | string;
}

export interface DataOperationPagination {
  readonly kind: 'cursor' | 'limit-offset' | 'page' | 'unknown' | (string & {});
  readonly cursorPath?: string;
  readonly limitParameter?: string;
  readonly offsetParameter?: string;
  readonly pageParameter?: string;
  readonly pageSizeParameter?: string;
}

/**
 * Declares the data source, collection and CRUD operations a database operation may use.
 *
 * `schema` is optional. When both this target and the declared collection state a schema they must
 * be equal. When only one states it, that value is the effective schema; when neither does, the
 * schema is unspecified and left to the consuming adapter.
 */
export interface DataOperationDatabaseTarget {
  readonly collection: string;
  readonly dataSourceId: DataSourceId;
  readonly operations: readonly DbCrudOperation[];
  readonly schema?: string;
}

/***
 * Declares which HTTP 400 validation error codes of an operation a consumer may surface. It is
 * independent of `response`, which keeps describing the success response.
 *
 * `codePath` is a dot-separated chain of own properties in the parsed JSON error body, for example
 * `error.code`. `codes` is the complete allow-list of lowercase snake_case identifiers of at most
 * 64 characters.
 *
 * @security validationError.test.ts#admits only a body path and allow-listed codes, never server messages
 *
 * Apply the declaration only to HTTP 400. Surface the value at `codePath` only when it is
 * a string that exactly equals a declared code, for example as the diagnostic `code`, with a
 * consumer-owned message. In every other case (undeclared operation or code, other status, missing
 * or malformed body) keep the normal diagnostic. Never forward the raw body, server messages or
 * credentials.
 */
export interface DataOperationValidationError {
  readonly codePath: DataPath;
  readonly codes: readonly string[];
}

/***
 * Declares which HTTP 409 conflict codes of an operation a consumer may surface. It is opt-in per
 * operation and independent of both `response` and `validationError`.
 *
 * `codePath` is a dot-separated chain of own properties in the parsed JSON error body, for example
 * `error.code`. `codes` is the complete allow-list of lowercase snake_case identifiers of at most
 * 64 characters.
 *
 * @security conflictError.test.ts#admits only a body path and allow-listed codes, never server messages
 *
 * Apply the declaration only to HTTP 409. Surface the value at `codePath` only when it is
 * a string that exactly equals a declared code, for example as the diagnostic `code`, with a
 * consumer-owned message. In every other case (undeclared operation or code, other status, missing
 * or malformed body) keep the normal diagnostic. Never forward the raw body, server messages or
 * credentials.
 */
export interface DataOperationConflictError {
  readonly codePath: DataPath;
  readonly codes: readonly string[];
}

/***
 * Declares an explicitly permitted, typed projection from one operation failure response. A case
 * applies only when both its exact HTTP `status` and the code at the enclosing `codePath` match.
 *
 * Consumers expose only these fields after validating their paths and types. They must distinguish
 * a matched failure from a success response. An undeclared, unmatched or malformed response keeps
 * the normal diagnostic.
 *
 * @security failureDetail.test.ts#admits only declared typed details for an exact status-and-code pair
 */
export interface DataOperationFailureDetail {
  readonly cases: readonly DataOperationFailureDetailCase[];
  readonly codePath: DataPath;
}

/*** Declares the only status-and-code pair that may expose its listed failure detail fields. */
export interface DataOperationFailureDetailCase {
  readonly code: string;
  readonly details: readonly DataOperationFailureDetailField[];
  readonly status: number;
}

/*** Declares one caller-safe failure detail field and the body path from which it may be read. */
export type DataOperationFailureDetailField =
  | DataOperationFailureDetailCodeField
  | DataOperationFailureDetailIntegerArrayField
  | DataOperationFailureDetailIntegerField
  | DataOperationFailureDetailOutcomeArrayField;

/*** Declares a bounded list of sanitized row outcomes from an exact failure response. */
export interface DataOperationFailureDetailOutcomeArrayField {
  readonly codes: readonly string[];
  readonly maxItems: number;
  readonly name: string;
  readonly path: DataPath;
  readonly statuses: readonly string[];
  readonly type: 'outcome-array';
}

/*** Carries only the input row index, approved outcome status and optional approved error code. */
export interface DataOperationFailureOutcome {
  readonly rowIndex: number;
  readonly status: string;
  readonly code?: string;
}

/*** Declares one approved reason-code projection from an exact failure response. */
export interface DataOperationFailureDetailCodeField {
  readonly codes: readonly string[];
  readonly name: string;
  readonly path: DataPath;
  readonly type: 'code';
}

/*** Declares one safe integer projection from an exact failure response. */
export interface DataOperationFailureDetailIntegerField {
  readonly name: string;
  readonly path: DataPath;
  readonly type: 'integer';
}

/*** Declares one safe list of row-number integers from an exact failure response. */
export interface DataOperationFailureDetailIntegerArrayField {
  readonly name: string;
  readonly path: DataPath;
  readonly type: 'integer-array';
}

export interface DataOperationConfig {
  readonly id: OperationId;
  readonly intent: DataOperationIntent;
  readonly protocol: DataOperationProtocol;
  readonly conflictError?: DataOperationConflictError;
  readonly credential?: CredentialRef;
  readonly database?: DataOperationDatabaseTarget;
  readonly description?: string;
  readonly endpointId?: EndpointId;
  readonly failureDetail?: DataOperationFailureDetail;
  readonly metadata?: DataContractValue;
  readonly method?: DataOperationMethod;
  readonly name?: string;
  readonly pagination?: DataOperationPagination;
  readonly path?: string;
  readonly request?: DataOperationRequest;
  readonly response?: DataOperationResponse;
  readonly validationError?: DataOperationValidationError;
}

export type DataOperationRegistry = EntityRegistry<OperationId, DataOperationConfig, 'id'>;
