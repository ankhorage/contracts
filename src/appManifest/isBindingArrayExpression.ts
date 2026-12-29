import { isBindingExpression } from './bindings.js';

/*** Validate an ordered sequence of recursively resolved binding expressions. */
export function isBindingArrayExpression(value: Record<string, unknown>): boolean {
  return (
    value.kind === 'array' && Array.isArray(value.items) && value.items.every(isBindingExpression)
  );
}
