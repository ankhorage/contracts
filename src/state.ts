import type { SerializableValue } from './serializable.js';

/** Explicit ordinary state paths selected for persistence through the AppManifest local state store. */
export interface AppStatePersistence {
  readonly paths: readonly string[];
}

/** Legend provider selection remains separate from the serializable local-store persistence selection. */
export interface AppStateSpec {
  readonly provider: 'legend';
  readonly persistence?: AppStatePersistence | false;
}

export type StatePrimitive = boolean | null | number | string;

export type StateValue = SerializableValue;

export type StatePath = readonly string[] | string;

/** A portable state transition that appends one serializable value to an array. */
export interface StateAppendUpdate {
  readonly kind: 'append';
  readonly value: StateValue;
}

/** A portable state transition applied atomically by a StateAdapter. */
export type StateUpdate = StateAppendUpdate;

export interface StateAdapterCapabilities {
  readonly computed: boolean;
  readonly persistence: boolean;
  readonly subscriptions: boolean;
}

export interface StateAdapterError {
  readonly code: string;
  readonly message: string;
  readonly cause?: unknown;
}

export type StateSuccess<TValue = void> = [TValue] extends [void]
  ? {
      readonly ok: true;
    }
  : {
      readonly data: TValue;
      readonly ok: true;
    };

export type StateResult<TValue = void> =
  | StateSuccess<TValue>
  | {
      readonly error: StateAdapterError;
      readonly ok: false;
    };

export interface StateSnapshot<TValue extends StateValue = StateValue> {
  readonly path: StatePath;
  readonly value: TValue | undefined;
}

export type StateListener<TValue extends StateValue = StateValue> = (
  snapshot: StateSnapshot<TValue>,
) => void;

export interface StateSubscription {
  unsubscribe(): Promise<void> | void;
}

export interface StateAdapter {
  readonly capabilities: StateAdapterCapabilities;

  get<TValue extends StateValue = StateValue>(path: StatePath): StateResult<TValue | undefined>;
  set<TValue extends StateValue = StateValue>(path: StatePath, value: TValue): StateResult;
  subscribe<TValue extends StateValue = StateValue>(
    path: StatePath,
    listener: StateListener<TValue>,
  ): StateResult<StateSubscription>;
  delete?(path: StatePath): StateResult;
  update?<TValue extends StateValue = StateValue>(
    path: StatePath,
    update: StateUpdate,
  ): StateResult<TValue>;
}
