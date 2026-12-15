import type { ValueMap } from '@ankhorage/structure';

import type { SchemaId } from './ids.js';
import type { DataContractValue } from './values.js';

export type DataSchemaPrimitiveType =
  'array' | 'boolean' | 'integer' | 'null' | 'number' | 'object' | 'string';

export interface DataSchemaRef {
  readonly id: SchemaId;
}

export interface DataSchemaProperty {
  readonly schema: DataSchema;
  readonly description?: string;
}

export interface DataSchema {
  readonly additionalProperties?: boolean | DataSchema;
  readonly allOf?: readonly DataSchema[];
  readonly anyOf?: readonly DataSchema[];
  readonly const?: DataContractValue;
  readonly default?: DataContractValue;
  readonly description?: string;
  readonly enum?: readonly DataContractValue[];
  readonly format?: string;
  readonly items?: DataSchema;
  readonly nullable?: boolean;
  readonly oneOf?: readonly DataSchema[];
  readonly properties?: ValueMap<string, DataSchema>;
  readonly ref?: DataSchemaRef;
  readonly required?: readonly string[];
  readonly title?: string;
  readonly type?: DataSchemaPrimitiveType | readonly DataSchemaPrimitiveType[];
}

export type DataSchemaRegistry = ValueMap<SchemaId, DataSchema>;

export interface DataSchemaSlot {
  readonly schema?: DataSchema;
  readonly schemaRef?: DataSchemaRef;
}
