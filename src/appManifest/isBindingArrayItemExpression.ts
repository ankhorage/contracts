import { isRecord } from '@ankhorage/utility/object';

import { isBindingExpression } from './bindings.js';

/*** Validate one indexed array operation and its optional record field edits. */
export function isBindingArrayItemExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'arrayItem' &&
    isBindingExpression(value.source) &&
    isBindingExpression(value.index) &&
    (value.operation === 'select' || value.operation === 'remove' || value.operation === 'edit') &&
    (value.operation === 'edit'
      ? isRecord(value.fields) &&
        Object.keys(value.fields).length > 0 &&
        Object.keys(value.fields).every(
          (key) => key !== '__proto__' && key !== 'constructor' && key !== 'prototype',
        ) &&
        Object.values(value.fields).every(isBindingExpression)
      : value.fields === undefined)
  );
}
