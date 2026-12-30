import { isRecord } from '@ankhorage/utility/object';
import { isOptionalString } from '@ankhorage/utility/string';

import { isBindingArrayExpression } from './isBindingArrayExpression.js';
import { isBindingArrayItemExpression } from './isBindingArrayItemExpression.js';
import { isBindingSearchTarget } from './isBindingSearchTarget.js';
import { isManifestValue } from './isManifestValue.js';

/*** Validate every component binding in the authored registry. */
export function isComponentDataBindingRegistry(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([componentId, binding]) =>
        isComponentDataBinding(binding) && isRecord(binding) && binding.componentId === componentId,
    )
  );
}

/*** Validate a readable capability reference or a recursive binding expression. */
export function isBindingExpression(value: unknown): boolean {
  return isBindingCapabilityReference(value) || isBindingExpressionNode(value);
}

/*** Validate a screen loader as one portable capability invocation. */
export function isScreenDataLoaderDefinition(value: unknown): boolean {
  return isBindingInvocation(value);
}

/*** Validate component identity and its property and event bindings. */
function isComponentDataBinding(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.componentId === 'string' &&
    isOptionalString(value.componentType) &&
    (value.props === undefined ||
      (isRecord(value.props) && Object.values(value.props).every(isPropBinding))) &&
    (value.events === undefined ||
      (isRecord(value.events) &&
        Object.values(value.events).every(
          (bindings) => Array.isArray(bindings) && bindings.every(isEventBinding),
        )))
  );
}

/*** Validate a property expression and its lifecycle-specific render behavior. */
function isPropBinding(value: unknown): boolean {
  return (
    isRecord(value) &&
    isBindingExpression(value.value) &&
    (value.loading === undefined || isBindingLifecycleBehavior(value.loading)) &&
    (value.error === undefined || isBindingLifecycleBehavior(value.error)) &&
    (value.empty === undefined || isBindingLifecycleBehavior(value.empty))
  );
}

/*** Validate an event binding and its one canonical target. */
function isEventBinding(value: unknown): boolean {
  return (
    isRecord(value) &&
    [isBindingEventCollectionInvocation, isBindingInvocation, isBindingSearchTarget].some(
      (isTarget) => isTarget(value.target),
    ) &&
    (value.when === undefined || isBindingCondition(value.when))
  );
}

/*** Validate one event-only collection invocation with an explicit aggregate result slot. */
function isBindingEventCollectionInvocation(value: unknown): boolean {
  return (
    isRecord(value) &&
    isBindingExpression(value.source) &&
    isNonEmptyString(value.result) &&
    isBindingEventCollectionItemInvocation(value.item) &&
    value.awaitSequence === undefined &&
    value.capability === undefined &&
    value.enrich === undefined &&
    value.input === undefined &&
    value.path === undefined &&
    value.schedule === undefined
  );
}

/*** Validate a per-item invocation without nested results, reads, schedules or write sequences. */
function isBindingEventCollectionItemInvocation(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.capability === 'string' &&
    value.capability.includes('.') &&
    value.awaitSequence === undefined &&
    value.enrich === undefined &&
    (value.input === undefined || isBindingInputMap(value.input)) &&
    value.path === undefined &&
    value.result === undefined &&
    value.schedule === undefined
  );
}

/*** Validate a serializable capability invocation and optional result slot. */
function isBindingInvocation(value: unknown): boolean {
  return (
    isBindingCapabilityReference(value) &&
    isRecord(value) &&
    value.item === undefined &&
    value.rules === undefined &&
    value.source === undefined &&
    (value.input === undefined || isBindingInputMap(value.input)) &&
    (value.schedule === undefined || isBindingInvocationSchedule(value.schedule)) &&
    (value.awaitSequence === undefined || isBindingSequenceAwait(value)) &&
    (value.enrich === undefined ||
      (isNonEmptyString(value.result) && isBindingCollectionItemRead(value.enrich)))
  );
}

/*** Validate a collection path, item invocation and optional safe additive destination path. */
function isBindingCollectionItemRead(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.path === 'string' &&
    isBindingInvocation(value.item) &&
    isRecord(value.item) &&
    isNonEmptyString(value.item.result) &&
    (value.targetPath === undefined ||
      (typeof value.targetPath === 'string' &&
        /^(?!.*(?:^|\.)(?:__proto__|constructor|prototype)(?:\.|$))[^.]+(?:\.[^.]+)*$/u.test(
          value.targetPath,
        )))
  );
}
/*** Validate one portable trailing-edge invocation schedule. */
function isBindingInvocationSchedule(value: unknown): boolean {
  return (
    isRecord(value) &&
    value.kind === 'debounce' &&
    typeof value.delayMs === 'number' &&
    Number.isSafeInteger(value.delayMs) &&
    value.delayMs > 0 &&
    (value.sequence === undefined || isBindingExpression(value.sequence))
  );
}

/*** Validate an awaited sequence identity on an invocation that is not itself a sequence member. */
function isBindingSequenceAwait(value: Record<string, unknown>): boolean {
  return (
    isBindingExpression(value.awaitSequence) &&
    !(isRecord(value.schedule) && value.schedule.sequence !== undefined)
  );
}

/*** Validate a capability identity with optional output path or cached-result slot. */
function isBindingCapabilityReference(value: unknown): value is Record<string, unknown> {
  return (
    isRecord(value) &&
    typeof value.capability === 'string' &&
    value.capability.includes('.') &&
    isOptionalString(value.path) &&
    isOptionalString(value.result)
  );
}

/*** Validate array, filter, fallback, literal, lookup, object, project, state, string and transform expression forms. */
function isBindingExpressionNode(value: unknown): boolean {
  if (!isRecord(value)) return false;

  return [
    isBindingArrayExpression,
    isBindingArrayItemExpression,
    isBindingFilterExpression,
    isBindingFallbackExpression,
    isBindingLiteralExpression,
    isBindingLookupExpression,
    isBindingObjectExpression,
    isBindingProjectExpression,
    isBindingStateExpression,
    isBindingStringExpression,
    isBindingTransformExpression,
  ].some((isExpression) => isExpression(value));
}

/*** Validate a state read whose path is resolved from the same recursive expression vocabulary. */
function isBindingStateExpression(value: Record<string, unknown>): boolean {
  return value.kind === 'state' && isBindingExpression(value.path);
}

/*** Validate a string composition with multiple recursive parts. */
function isBindingStringExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'string' &&
    Array.isArray(value.parts) &&
    value.parts.length >= 2 &&
    value.parts.every(isBindingExpression)
  );
}

/*** Validate a serializable array source and its conditionally active record equality rules. */
function isBindingFilterExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'filter' &&
    isBindingExpression(value.source) &&
    Array.isArray(value.rules) &&
    value.rules.every(isBindingArrayFilterRule) &&
    (value.existence === undefined ||
      (Array.isArray(value.existence) && value.existence.every(isBindingArrayExistenceRule)))
  );
}

/*** Validate one record path, a strict existence operator and an optional enablement condition. */
function isBindingArrayExistenceRule(value: unknown): boolean {
  return (
    isRecord(value) &&
    isNonEmptyString(value.path) &&
    (value.operator === 'exists' || value.operator === 'notExists') &&
    value.value === undefined &&
    (value.when === undefined || isBindingCondition(value.when))
  );
}

/*** Validate a non-empty string. */
function isNonEmptyString(value: unknown): boolean {
  return typeof value === 'string' && value.length > 0;
}

/*** Validate one record path, expected binding value and optional global enablement condition. */
function isBindingArrayFilterRule(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.path === 'string' &&
    value.path.length > 0 &&
    isBindingExpression(value.value) &&
    (value.when === undefined || isBindingCondition(value.when))
  );
}

/*** Validate an array source and the non-empty item-relative paths projected into each result record. */
function isBindingProjectExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'project' &&
    isBindingExpression(value.source) &&
    isRecord(value.fields) &&
    Object.keys(value.fields).length > 0 &&
    Object.values(value.fields).every(isNonEmptyString) &&
    (value.fallbacks === undefined || isBindingProjectionFallbacks(value.fallbacks, value.fields))
  );
}

/*** Validate ordered alternative paths that each belong to a projected field. */
function isBindingProjectionFallbacks(value: unknown, fields: Record<string, unknown>): boolean {
  return (
    isRecord(value) &&
    Object.entries(value).every(
      ([name, paths]) =>
        Object.hasOwn(fields, name) &&
        Array.isArray(paths) &&
        paths.length > 0 &&
        paths.every(isNonEmptyString),
    )
  );
}

/*** Validate a primary expression and its fallback expression. */
function isBindingFallbackExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'fallback' &&
    isBindingExpression(value.value) &&
    isBindingExpression(value.fallback)
  );
}

/*** Validate one serializable literal binding expression. */
function isBindingLiteralExpression(value: Record<string, unknown>): boolean {
  return value.kind === 'literal' && isManifestValue(value.value);
}

/*** Validate a source expression, closed primitive cases, and its declared fallback. */
function isBindingLookupExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'lookup' &&
    isBindingExpression(value.source) &&
    isBindingLookupCases(value.cases) &&
    isBindingExpression(value.fallback)
  );
}

/*** Validate named fields whose values are recursive binding expressions. */
function isBindingObjectExpression(value: Record<string, unknown>): boolean {
  return value.kind === 'object' && isBindingInputMap(value.fields);
}

/*** Validate one expression and its ordered portable transform names. */
function isBindingTransformExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'transform' &&
    isBindingExpression(value.value) &&
    isBindingTransforms(value.transforms)
  );
}

/*** Validate finite, unique primitive-key lookup cases and their result expressions. */
function isBindingLookupCases(value: unknown): boolean {
  if (!Array.isArray(value)) return false;

  const cases = value.filter(isBindingLookupCase);
  if (cases.length !== value.length) return false;

  return new Set(cases.map((entry) => bindingLookupKeyIdentity(entry.key))).size === cases.length;
}

/*** Validate one closed-lookup case without accepting non-serializable key values. */
function isBindingLookupCase(
  value: unknown,
): value is { readonly key: boolean | null | number | string; readonly value: unknown } {
  return (
    isRecord(value) &&
    Object.keys(value).length === 2 &&
    'key' in value &&
    'value' in value &&
    isBindingLookupKey(value.key) &&
    isBindingExpression(value.value)
  );
}

/*** Validate the JSON primitive identity domain supported by closed lookup expressions. */
function isBindingLookupKey(value: unknown): value is boolean | null | number | string {
  return (
    value === null ||
    typeof value === 'boolean' ||
    typeof value === 'string' ||
    (typeof value === 'number' && Number.isFinite(value))
  );
}

/*** Encode one primitive lookup identity so strings and other primitive kinds cannot collide. */
function bindingLookupKeyIdentity(value: boolean | null | number | string): string {
  return value === null ? 'null' : `${typeof value}:${String(value)}`;
}

/*** Validate a condition expressed through the same recursive binding vocabulary. */
function isBindingCondition(value: unknown): boolean {
  return (
    isRecord(value) &&
    isBindingExpression(value.source) &&
    isBindingConditionOperator(value.operator) &&
    (value.value === undefined || isBindingExpression(value.value))
  );
}

/*** Validate one condition operator name without coercing non-string values. */
function isBindingConditionOperator(value: unknown): boolean {
  return typeof value === 'string' && ['eq', 'exists', 'neq', 'notExists'].includes(value);
}

/*** Validate a lifecycle state and its optional bound display expression. */
function isBindingLifecycleBehavior(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.state === 'string' &&
    ['empty', 'error', 'loading'].includes(value.state) &&
    (value.value === undefined || isBindingExpression(value.value)) &&
    isOptionalString(value.message)
  );
}

/*** Validate every recursively authored invocation input expression. */
function isBindingInputMap(value: unknown): boolean {
  return isRecord(value) && Object.values(value).every(isBindingExpression);
}

/*** Validate ordered expression transforms. */
function isBindingTransforms(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.every((transform) =>
      ['length', 'lowercase', 'number', 'string', 'trim', 'uppercase'].includes(String(transform)),
    )
  );
}
