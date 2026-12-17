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

/** One or more item-relative paths; the first path that exists on a record supplies the value. */
export type BindingProjectionPath = BindingDataPath | readonly BindingDataPath[];

/**
 * One rule applied to a serializable record in a filtered binding array. The operator reuses the
 * condition operators and defaults to `eq`; `exists` and `notExists` take no value.
 */
export interface BindingArrayFilterRule {
  readonly path: BindingDataPath;
  readonly operator?: BindingConditionOperator;
  readonly value?: BindingExpression;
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
  readonly delayMs: number;
  readonly kind: 'debounce';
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
  | { readonly fields: ValueMap<string, BindingExpression>; readonly kind: 'object' }
  | {
      readonly fields: ValueMap<string, BindingProjectionPath>;
      readonly kind: 'project';
      readonly source: BindingExpression;
    }
  | { readonly items: readonly BindingExpression[]; readonly kind: 'array' }
  | {
      readonly kind: 'filter';
      readonly rules: readonly BindingArrayFilterRule[];
      readonly source: BindingExpression;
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

/** A screen loader is one capability invocation, optionally storing its result by slot name. */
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
