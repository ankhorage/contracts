import type { Capability } from './capability.js';
import type { EntityRegistry, ValueMap } from './collections.js';
import type { SerializableValue } from './serializable.js';

export type ComponentInstanceId = string;
export type ComponentTypeId = string;
export type BindingValue = SerializableValue;
export type BindingDataPath = string;
export type BindingValueTransform = 'length' | 'lowercase' | 'number' | 'trim' | 'uppercase';
export type BindingLookupKey = string | number | boolean | null;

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

/** A portable trailing-edge schedule for one invocation and its dependent event actions. */
export interface BindingInvocationSchedule {
  readonly kind: 'debounce';
  readonly delayMs: number;
}

/** A portable request to invoke a capability and optionally retain its result in a local slot. */
export interface BindingInvocation {
  readonly capability: Capability['id'];
  readonly input?: BindingInputMap;
  readonly result?: string;
  readonly schedule?: BindingInvocationSchedule;
}

/** A recursive, serializable value expression used by bindings and invocation inputs. */
export type BindingExpression =
  | BindingCapabilityReference
  | BindingStateExpression
  | { readonly kind: 'array'; readonly items: readonly BindingExpression[] }
  | {
      readonly kind: 'filter';
      readonly source: BindingExpression;
      readonly rules: readonly BindingArrayFilterRule[];
    }
  | {
      readonly kind: 'fallback';
      readonly value: BindingExpression;
      readonly fallback: BindingExpression;
    }
  | { readonly kind: 'literal'; readonly value: BindingValue }
  | {
      readonly kind: 'lookup';
      readonly source: BindingExpression;
      readonly cases: readonly BindingLookupCase[];
      readonly fallback: BindingExpression;
    }
  | { readonly kind: 'object'; readonly fields: ValueMap<string, BindingExpression> }
  | {
      readonly kind: 'transform';
      readonly value: BindingExpression;
      readonly transforms: readonly BindingValueTransform[];
    };

export type BindingInputValue = BindingExpression;
export type BindingInputMap = ValueMap<string, BindingInputValue>;
export type BindingConditionOperator = 'eq' | 'exists' | 'neq' | 'notExists';

/** A condition evaluated from portable binding expressions. */
export interface BindingCondition {
  readonly source: BindingExpression;
  readonly operator: BindingConditionOperator;
  readonly value?: BindingExpression;
}

/** A lifecycle-specific expression rendered when a bound value reaches one state. */
export interface BindingLifecycleBehavior {
  readonly state: BindingLifecycleState;
  readonly value?: BindingExpression;
  readonly message?: string;
}

export type BindingLifecycleState = 'empty' | 'error' | 'loading';

export interface PropBinding {
  readonly value: BindingExpression;
  readonly loading?: BindingLifecycleBehavior;
  readonly error?: BindingLifecycleBehavior;
  readonly empty?: BindingLifecycleBehavior;
}

/** A screen loader is one capability invocation, optionally storing its result by slot name. */
export type ScreenDataLoaderDefinition = BindingInvocation;

export interface EventBinding {
  readonly target: BindingInvocation;
  readonly when?: BindingCondition;
}

export interface ComponentDataBinding {
  readonly componentId: ComponentInstanceId;
  readonly componentType?: ComponentTypeId;
  readonly props?: ValueMap<string, PropBinding>;
  readonly events?: ValueMap<string, readonly EventBinding[]>;
}

export type ComponentDataBindingRegistry = EntityRegistry<
  ComponentInstanceId,
  ComponentDataBinding,
  'componentId'
>;
