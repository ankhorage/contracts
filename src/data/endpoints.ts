import type { EntityRegistry } from '@ankhorage/structure';

import type { EndpointId } from './ids.js';
import type { DataOperationRegistry } from './operations.js';
import type { CredentialRef } from './refs.js';
import type { DataContractValue } from './values.js';

export type DataEndpointKind = 'database' | 'graphql' | 'http' | (string & {});

export interface DataEndpointConfig {
  readonly id: EndpointId;
  readonly kind: DataEndpointKind;
  readonly operations: DataOperationRegistry;
  readonly baseUrl?: string;
  readonly credential?: CredentialRef;
  readonly description?: string;
  readonly metadata?: DataContractValue;
  readonly name?: string;
  readonly path?: string;
}

export type DataEndpointRegistry = EntityRegistry<EndpointId, DataEndpointConfig, 'id'>;
