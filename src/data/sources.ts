import type { EntityRegistry, ValueMap } from '@ankhorage/structure';

import type { DbCollectionDefinition } from '../db.js';

import type { DataEndpointRegistry } from './endpoints.js';
import type { DataSourceId } from './ids.js';
import type { CredentialRef, DatabaseAdapterRef } from './refs.js';
import type { DataSchemaRegistry } from './schemas.js';
import type { DataContractValue } from './values.js';

export type DataSourceCollectionRegistry = ValueMap<string, DbCollectionDefinition>;

export type DataSourceKind = 'database';

export interface DatabaseDataSourceConfig {
  readonly adapter: DatabaseAdapterRef;
  readonly endpoints: DataEndpointRegistry;
  readonly id: DataSourceId;
  readonly kind: 'database';
  readonly collections?: DataSourceCollectionRegistry;
  readonly credential?: CredentialRef;
  readonly description?: string;
  readonly metadata?: DataContractValue;
  readonly name?: string;
  readonly schemas?: DataSchemaRegistry;
}

export type DataSourceConfig = DatabaseDataSourceConfig;
export type DataSourceRegistry = EntityRegistry<DataSourceId, DataSourceConfig, 'id'>;
