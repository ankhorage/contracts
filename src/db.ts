export type DbRecord = Record<string, unknown>;

export interface DbAdapterError {
  readonly code: string;
  readonly message: string;
  readonly cause?: unknown;
}

export type DbSuccess<TData = void> = [TData] extends [void]
  ? {
      readonly ok: true;
    }
  : {
      readonly data: TData;
      readonly ok: true;
    };

export type DbResult<TData = void> =
  | DbSuccess<TData>
  | {
      readonly error: DbAdapterError;
      readonly ok: false;
    };

export type DbSortDirection = 'asc' | 'desc';

export interface DbSort {
  readonly field: string;
  readonly direction?: DbSortDirection;
}

export interface DbPage {
  readonly limit?: number;
  readonly offset?: number;
}

export type DbFilterOperator =
  'contains' | 'endsWith' | 'eq' | 'gt' | 'gte' | 'in' | 'lt' | 'lte' | 'neq' | 'startsWith';

export interface DbFilter {
  readonly field: string;
  readonly operator: DbFilterOperator;
  readonly value: unknown;
}

export interface DbTableInput {
  readonly table: string;
  readonly schema?: string;
}

export interface DbSelectInput extends DbTableInput {
  readonly columns?: readonly string[];
  readonly filters?: readonly DbFilter[];
  readonly page?: DbPage;
  readonly sort?: readonly DbSort[];
}

export interface DbFindByIdInput extends DbTableInput {
  readonly id: number | string;
  readonly columns?: readonly string[];
  readonly idField?: string;
}

export interface DbInsertInput<TRecord extends object = DbRecord> extends DbTableInput {
  readonly values: readonly TRecord[] | TRecord;
}

export interface DbUpdateInput<TRecord extends object = DbRecord> extends DbTableInput {
  readonly filters: readonly DbFilter[];
  readonly values: Partial<TRecord>;
}

export interface DbDeleteInput extends DbTableInput {
  readonly filters: readonly DbFilter[];
}

export interface DbAdapterCapabilities {
  readonly realtime: boolean;
  readonly returning: boolean;
  readonly transactions: boolean;
}

export interface DbAdapter {
  readonly capabilities: DbAdapterCapabilities;

  delete<TRecord extends object = DbRecord>(input: DbDeleteInput): Promise<DbResult<TRecord[]>>;
  findById<TRecord extends object = DbRecord>(
    input: DbFindByIdInput,
  ): Promise<DbResult<null | TRecord>>;
  insert<TRecord extends object = DbRecord>(
    input: DbInsertInput<TRecord>,
  ): Promise<DbResult<TRecord[]>>;
  select<TRecord extends object = DbRecord>(input: DbSelectInput): Promise<DbResult<TRecord[]>>;
  update<TRecord extends object = DbRecord>(
    input: DbUpdateInput<TRecord>,
  ): Promise<DbResult<TRecord[]>>;

  transaction?<TResult>(run: (adapter: DbAdapter) => Promise<TResult>): Promise<DbResult<TResult>>;
}

/** The adapter operations a declaration may allow; mirrors the `DbAdapter` method names. */
export type DbCrudOperation = 'delete' | 'findById' | 'insert' | 'select' | 'update';

export type DbChangeKind = 'delete' | 'insert' | 'update';

export interface DbChangeEvent<TRecord extends object = DbRecord> {
  readonly kind: DbChangeKind;
  readonly record: null | TRecord;
  readonly table: string;
  readonly committedAt?: string;
  readonly previousRecord?: TRecord;
  readonly schema?: string;
}

export type DbChangeListener<TRecord extends object = DbRecord> = (
  event: DbChangeEvent<TRecord>,
) => void;

export interface DbSubscription {
  unsubscribe(): Promise<void> | void;
}

export type DbCollectionSubscriptionInput = DbTableInput;

export interface DbRecordSubscriptionInput extends DbCollectionSubscriptionInput {
  readonly id: number | string;
  readonly idField?: string;
}

export interface DbRealtimeAdapter {
  readonly realtime: {
    subscribeToCollection<TRecord extends object = DbRecord>(
      input: DbCollectionSubscriptionInput,
      listener: DbChangeListener<TRecord>,
    ): DbSubscription;
    subscribeToRecord<TRecord extends object = DbRecord>(
      input: DbRecordSubscriptionInput,
      listener: DbChangeListener<TRecord>,
    ): DbSubscription;
  };
}

export type DbFieldType = 'boolean' | 'datetime' | 'json' | 'number' | 'text' | 'uuid';

export interface DbFieldDefinition {
  readonly name: string;
  readonly type: DbFieldType;
  readonly defaultValue?: boolean | null | number | string;
  readonly required?: boolean;
  readonly unique?: boolean;
}

export interface DbCollectionDefinition {
  readonly fields: readonly DbFieldDefinition[];
  readonly name: string;
  readonly primaryKey?: string;
  readonly schema?: string;
}

export interface DbCollectionReference {
  readonly name: string;
  readonly schema?: string;
}

export type DbAdminResult =
  | {
      readonly error: DbAdapterError;
      readonly ok: false;
    }
  | {
      readonly executed: boolean;
      readonly ok: true;
      readonly sql?: string;
    };

export interface DbAdminAdapterCapabilities {
  readonly directExecution: boolean;
  readonly schemaGeneration: boolean;
}

export interface DbAdminAdapter {
  readonly capabilities: DbAdminAdapterCapabilities;

  createCollection(input: DbCollectionDefinition): Promise<DbAdminResult>;
  deleteCollection(input: DbCollectionReference): Promise<DbAdminResult>;
  generateCreateCollectionSql(input: DbCollectionDefinition): DbAdminResult;
  generateDeleteCollectionSql(input: DbCollectionReference): DbAdminResult;
}
