/** Platforms on which an application may select a local store provider. */
export type LocalStorePlatform = 'android' | 'ios' | 'web';

/** Distinguishes ordinary local data from protected local data. Protected never falls back to ordinary. */
export type LocalStoreProtection = 'ordinary' | 'protected';

/** Serializable provider selection by identifier. Provider implementations live outside Contracts. */
export interface LocalStoreProviderSelection {
  readonly provider: string;
}

/** A named local store and its platform-specific provider selections. */
export interface LocalStoreSpec {
  readonly protection: LocalStoreProtection;
  readonly providers: Readonly<Partial<Record<LocalStorePlatform, LocalStoreProviderSelection>>>;
}

/** Explicit reference to an ordinary local store. */
export interface OrdinaryLocalStoreReference {
  readonly protection: 'ordinary';
  readonly store: string;
}

/** Explicit reference to a protected local store. */
export interface ProtectedLocalStoreReference {
  readonly protection: 'protected';
  readonly store: string;
}

/** Ordinary state, settings, and cache consumers plus separately keyed protected consumers. */
export interface LocalStoreConsumers {
  readonly cache?: OrdinaryLocalStoreReference;
  readonly protected?: Readonly<Record<string, ProtectedLocalStoreReference>>;
  readonly settings?: OrdinaryLocalStoreReference;
  readonly state?: OrdinaryLocalStoreReference;
}

/** Optional AppManifest configuration for named local stores and their consumers. */
export interface AppLocalStoresManifest {
  readonly stores: Readonly<Record<string, LocalStoreSpec>>;
  readonly consumers?: LocalStoreConsumers;
}
