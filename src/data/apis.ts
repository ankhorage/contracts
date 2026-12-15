import type { EntityRegistry } from '@ankhorage/structure';

import type { Capability } from '../capability.js';

import type { DataEndpointRegistry } from './endpoints.js';
import type { ApiId, OperationId } from './ids.js';
import type { CredentialRef } from './refs.js';
import type { DataSchemaRegistry } from './schemas.js';
import type { DataContractValue } from './values.js';

/** Declarative operation target resolved only by an approved server-side composer. */
export interface InternalApiOperationHandlerDeclaration {
  readonly capability: Capability['id'];
  readonly operationId: OperationId;
}

export type InternalApiOperationHandlerRegistry = EntityRegistry<
  OperationId,
  InternalApiOperationHandlerDeclaration
>;

export type ApiOrigin = 'external' | 'internal';
export type ApiProtocol = 'graphql' | 'rest';

export interface ApiBaseDefinition {
  readonly endpoints: DataEndpointRegistry;
  readonly id: ApiId;
  readonly origin: ApiOrigin;
  readonly protocol: ApiProtocol;
  readonly credential?: CredentialRef;
  readonly description?: string;
  readonly metadata?: DataContractValue;
  readonly name?: string;
  readonly schemas?: DataSchemaRegistry;
}

export interface OpenApiDocumentRef {
  readonly documentId?: string;
  readonly url?: string;
  readonly version?: string;
}

export interface ExternalRestApiDefinition extends ApiBaseDefinition {
  readonly baseUrl: string;
  readonly origin: 'external';
  readonly protocol: 'rest';
  readonly openApi?: OpenApiDocumentRef;
}

export interface GraphQlIntrospectionConfig {
  readonly enabled: boolean;
  readonly schemaVersion?: string;
}

export interface ExternalGraphQlApiDefinition extends ApiBaseDefinition {
  readonly endpointUrl: string;
  readonly origin: 'external';
  readonly protocol: 'graphql';
  readonly introspection?: GraphQlIntrospectionConfig;
}

/**
 * Consumer-facing identity for an Ankhorage-owned API.
 *
 * Internal API generation/execution is intentionally not part of the current
 * contract. `basePath` reserves the portable API-facing location only; later
 * infrastructure/runtime packages may implement it without changing bindings.
 */
export interface InternalRestApiDefinition extends ApiBaseDefinition {
  readonly basePath: string;
  readonly origin: 'internal';
  readonly protocol: 'rest';
  /** Operation targets only; executable handlers remain outside the manifest. */
  readonly handlers?: InternalApiOperationHandlerRegistry;
}

export type ApiDefinition =
  ExternalGraphQlApiDefinition | ExternalRestApiDefinition | InternalRestApiDefinition;

export type ApiDefinitionRegistry = EntityRegistry<ApiId, ApiDefinition, 'id'>;
