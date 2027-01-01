import type { EntityRegistry, ValueMap } from '@ankhorage/structure';

import type { BindingFederatedSearch, BindingSearchContinuation } from './bindingSearch.js';
import type { Capability } from './capability.js';
import type { SerializableValue } from './serializable.js';

export type * from './bindingSearch.js';

export type ComponentInstanceId = string;
export type ComponentTypeId = string;
export type BindingValue = SerializableValue;
export type BindingDataPath = string;
/** Ordered alternative record-relative paths; the first existing one wins. */
export type BindingDataPathAlternatives = readonly BindingDataPath[];
export type BindingValueTransform =
  'length' | 'lowercase' | 'number' | 'string' | 'trim' | 'uppercase';
export type BindingLookupKey = boolean | null | number | string;

/** One primitive identity and its recursively resolved closed-lookup result. */
export interface BindingLookupCase {
  readonly key: BindingLookupKey;
  readonly value: BindingExpression;
}

/**
 * Optional alphabetical array ordering. Without a path, compare string items themselves.
 * Equal values retain source order; missing or non-string values follow text values in either
 * direction. An omitted locale uses the application's resolved locale; direction defaults to asc.
 * Ordering applies only to the supplied array, not to provider pagination or section order.
 */
export interface ArrayTextOrdering {
  readonly direction?: 'asc' | 'desc';
  readonly locale?: string;
  readonly path?: BindingDataPath;
}

/** A portable ordering expression evaluated before rendering or repeating array items. */
export interface BindingArraySortExpression extends ArrayTextOrdering {
  readonly kind: 'sort';
  readonly source: BindingExpression;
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

/** The trailing-edge debounce timing of a schedule, without a write sequence. */
export interface BindingDebounceSchedule {
  readonly delayMs: number;
  readonly kind: 'debounce';
}

/** A portable trailing-edge schedule for one invocation and its dependent event actions. */
export interface BindingInvocationSchedule extends BindingDebounceSchedule {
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
 * A collection path and per-record read that enriches every record in a loader result. `item.result`
 * remains the item-local read slot; `targetPath`, when present, is the additive destination in the
 * source record. Consumers retain the source record and its unrelated metadata when a read is
 * unavailable, the destination is incompatible, or no target is declared.
 */
export interface BindingCollectionItemEnrichment {
  readonly item: BindingInvocation;
  readonly path: BindingDataPath;
  readonly targetPath?: BindingDataPath;
}

/**
 * A collection expression and one invocation applied to each resolved `runtime.repeat.item` on an
 * event. The source is evaluated once; its aggregate result occupies `result` rather than an
 * item-local slot.
 */
export interface BindingEventCollectionInvocation {
  readonly item: BindingEventCollectionItemInvocation;
  readonly result: string;
  readonly source: BindingExpression;
}

/** One capability invocation applied to a resolved event collection item. */
export interface BindingEventCollectionItemInvocation {
  readonly capability: Capability['id'];
  readonly input?: BindingInputMap;
}

/** A portable aggregate result retained in an event result slot after a collection invocation. */
export type BindingEventCollectionInvocationResult =
  | BindingEventCollectionInvocationEmptyResult
  | BindingEventCollectionInvocationErrorResult
  | BindingEventCollectionInvocationInvalidSourceResult
  | BindingEventCollectionInvocationPartialResult
  | BindingEventCollectionInvocationSuccessResult;

/** A resolved empty collection without any item invocation. */
export interface BindingEventCollectionInvocationEmptyResult {
  readonly outcomes: readonly [];
  readonly source: 'empty';
  readonly status: 'empty';
}

/** A missing or invalid collection source that prevented every item invocation. */
export interface BindingEventCollectionInvocationInvalidSourceResult {
  readonly outcomes: readonly [];
  readonly source: 'invalid' | 'missing';
  readonly status: 'error';
}

/** Every resolved collection item completed successfully. */
export interface BindingEventCollectionInvocationSuccessResult {
  readonly outcomes: readonly BindingEventCollectionInvocationSuccess[];
  readonly source: 'resolved';
  readonly status: 'success';
}

/** No resolved collection item is confirmed successful. */
export interface BindingEventCollectionInvocationErrorResult {
  readonly outcomes: readonly BindingEventCollectionInvocationUnsuccessfulOutcome[];
  readonly source: 'resolved';
  readonly status: 'error';
}

/** A resolved collection contains both confirmed successes and remaining non-success outcomes. */
export interface BindingEventCollectionInvocationPartialResult {
  readonly outcomes: readonly BindingEventCollectionInvocationOutcome[];
  readonly source: 'resolved';
  readonly status: 'partial';
}

/** One ordered collection item outcome, retaining the original value for explicit reconciliation or retry. */
export type BindingEventCollectionInvocationOutcome =
  | BindingEventCollectionInvocationError
  | BindingEventCollectionInvocationSuccess
  | BindingEventCollectionInvocationUnattempted
  | BindingEventCollectionInvocationUnknown;

/** One collection item not confirmed successful. */
export type BindingEventCollectionInvocationUnsuccessfulOutcome =
  | BindingEventCollectionInvocationError
  | BindingEventCollectionInvocationUnattempted
  | BindingEventCollectionInvocationUnknown;

/** A capability result confirmed for one collection item. */
export interface BindingEventCollectionInvocationSuccess {
  readonly index: number;
  readonly item: BindingValue;
  readonly result: BindingValue;
  readonly status: 'success';
}

/** A capability failure confirmed for one collection item without exposing raw provider data. */
export interface BindingEventCollectionInvocationError {
  readonly index: number;
  readonly item: BindingValue;
  readonly status: 'error';
  readonly error?: BindingEventCollectionInvocationErrorDetail;
}

/** A caller-safe failure projection that a capability explicitly declares. */
export interface BindingEventCollectionInvocationErrorDetail {
  readonly code?: string;
  readonly details?: BindingValue;
}

/** A collection item not dispatched after the collection began. */
export interface BindingEventCollectionInvocationUnattempted {
  readonly index: number;
  readonly item: BindingValue;
  readonly status: 'unattempted';
}

/** A dispatched collection item whose outcome is not known and must be reconciled before retry. */
export interface BindingEventCollectionInvocationUnknown {
  readonly index: number;
  readonly item: BindingValue;
  readonly status: 'unknown';
}

/** A recursive, serializable value expression used by bindings and invocation inputs. */
export type BindingExpression =
  | BindingArraySortExpression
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
      readonly fallbacks?: ValueMap<string, BindingDataPathAlternatives>;
    }
  | { readonly fields: ValueMap<string, BindingExpression>; readonly kind: 'object' }
  | {
      readonly index: BindingExpression;
      readonly kind: 'arrayItem';
      readonly operation: 'edit' | 'remove' | 'select';
      readonly source: BindingExpression;
      /** Fields replaced on the selected record; unrelated fields and records are retained. */
      readonly fields?: ValueMap<string, BindingExpression>;
    }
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
  readonly target:
    | BindingEventCollectionInvocation
    | BindingFederatedSearch
    | BindingInvocation
    | BindingSearchContinuation;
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
