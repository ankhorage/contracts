import type { EntityRegistry, ValueMap } from '@ankhorage/structure';

import type { Capability } from './capability.js';
import type { SerializableValue } from './serializable.js';

export type ComponentInstanceId = string;
export type ComponentTypeId = string;
export type BindingValue = SerializableValue;
export type BindingDataPath = string;
export type BindingValueTransform =
  'length' | 'lowercase' | 'number' | 'string' | 'trim' | 'uppercase';
export type BindingLookupKey = boolean | null | number | string;

/** One primitive identity and its recursively resolved closed-lookup result. */
export interface BindingLookupCase {
  readonly key: BindingLookupKey;
  readonly value: BindingExpression;
}

/** One equality rule applied to a serializable record in a filtered binding array. */
export interface BindingArrayFilterRule {
  readonly path: BindingDataPath;
  readonly value: BindingExpression;
  readonly when?: BindingCondition;
}

/** One existence rule applied to a serializable record in a filtered binding array. */
export interface BindingArrayExistenceRule {
  readonly operator: 'exists' | 'notExists';
  readonly path: BindingDataPath;
  readonly when?: BindingCondition;
}

/** A portable reference to a readable capability value or a cached invocation result. */
export interface BindingCapabilityReference {
  readonly capability: Capability['id'];
  readonly path?: BindingDataPath;
  readonly result?: string;
}

/** A portable read of a state entry whose path is resolved from the current binding context. */
export interface BindingStateExpression {
  readonly kind: 'state';
  readonly path: BindingExpression;
}

/** A string composed from recursive expressions; it resolves as missing when any part is null or undefined. */
export interface BindingStringExpression {
  readonly kind: 'string';
  readonly parts: readonly BindingExpression[];
}

/** A portable trailing-edge schedule for one invocation and its dependent event actions. */
export interface BindingInvocationSchedule {
  readonly delayMs: number;
  readonly kind: 'debounce';
  /**
   * Identity of a shared durable-write sequence, resolving to a non-empty string. Invocations with
   * an equal identity coalesce pending changes and never abort or overlap a dispatched write.
   * Without it, the schedule debounces only its own event binding.
   */
  readonly sequence?: BindingExpression;
}

/** A portable request to invoke a capability and optionally retain its result in a local slot. */
export interface BindingInvocation {
  readonly capability: Capability['id'];
  /**
   * Identity of a write sequence that must be flushed and settled before this invocation is
   * dispatched. A failed write prevents the dispatch. Excludes `schedule.sequence`.
   */
  readonly awaitSequence?: BindingExpression;
  readonly enrich?: BindingCollectionItemEnrichment;
  readonly input?: BindingInputMap;
  readonly result?: string;
  readonly schedule?: BindingInvocationSchedule;
}

/**
 * A collection path and per-record read that enriches every record in a loader result. Consumers
 * retain the source records when a read is unavailable; validation requires both result slots.
 */
export interface BindingCollectionItemEnrichment {
  readonly item: BindingInvocation;
  readonly path: BindingDataPath;
}

/** A recursive, serializable value expression used by bindings and invocation inputs. */
export type BindingExpression =
  | BindingCapabilityReference
  | BindingStateExpression
  | BindingStringExpression
  | {
      readonly cases: readonly BindingLookupCase[];
      readonly fallback: BindingExpression;
      readonly kind: 'lookup';
      readonly source: BindingExpression;
    }
  | {
      readonly fallback: BindingExpression;
      readonly kind: 'fallback';
      readonly value: BindingExpression;
    }
  | {
      readonly fields: ValueMap<string, BindingDataPath>;
      readonly kind: 'project';
      readonly source: BindingExpression;
      /** Ordered alternative paths per field, tried after the field's primary path; first existing wins. */
      readonly fallbacks?: ValueMap<string, readonly BindingDataPath[]>;
    }
  | { readonly fields: ValueMap<string, BindingExpression>; readonly kind: 'object' }
  | { readonly items: readonly BindingExpression[]; readonly kind: 'array' }
  | {
      readonly kind: 'filter';
      readonly rules: readonly BindingArrayFilterRule[];
      readonly source: BindingExpression;
      /** Existence rules combined with `rules`; a record must satisfy all of them. */
      readonly existence?: readonly BindingArrayExistenceRule[];
    }
  | { readonly kind: 'literal'; readonly value: BindingValue }
  | {
      readonly kind: 'transform';
      readonly transforms: readonly BindingValueTransform[];
      readonly value: BindingExpression;
    };

export type BindingInputValue = BindingExpression;
export type BindingInputMap = ValueMap<string, BindingInputValue>;
export type BindingConditionOperator = 'eq' | 'exists' | 'neq' | 'notExists';

/** A condition evaluated from portable binding expressions. */
export interface BindingCondition {
  readonly operator: BindingConditionOperator;
  readonly source: BindingExpression;
  readonly value?: BindingExpression;
}

/** A lifecycle-specific expression rendered when a bound value reaches one state. */
export interface BindingLifecycleBehavior {
  readonly state: BindingLifecycleState;
  readonly message?: string;
  readonly value?: BindingExpression;
}

export type BindingLifecycleState = 'empty' | 'error' | 'loading';

export interface PropBinding {
  readonly value: BindingExpression;
  readonly empty?: BindingLifecycleBehavior;
  readonly error?: BindingLifecycleBehavior;
  readonly loading?: BindingLifecycleBehavior;
}

/** A screen loader is one capability invocation, optionally enriching a collection in its result slot. */
export type ScreenDataLoaderDefinition = BindingInvocation;

export interface EventBinding {
  readonly target: BindingInvocation;
  readonly when?: BindingCondition;
}

export interface ComponentDataBinding {
  readonly componentId: ComponentInstanceId;
  readonly componentType?: ComponentTypeId;
  readonly events?: ValueMap<string, readonly EventBinding[]>;
  readonly props?: ValueMap<string, PropBinding>;
}

export type ComponentDataBindingRegistry = EntityRegistry<
  ComponentInstanceId,
  ComponentDataBinding,
  'componentId'
>;
