import type { BindingExpression, PropBinding } from '../bindings.js';

/***
 * Collect every value that one prop binding can render, as far as it is authored. Inside objects and
 * arrays, `undefined` marks a field or index that is only known at runtime.
 */
export function findBindingLiterals(binding: PropBinding): readonly unknown[] {
  return [binding.value, binding.loading?.value, binding.error?.value, binding.empty?.value]
    .filter((expression) => expression !== undefined)
    .flatMap(findExpressionLiterals)
    .filter((value) => value !== undefined);
}

/*** Materialize the alternatives of one expression; a runtime read is one unknown alternative. */
function findExpressionLiterals(expression: BindingExpression): readonly unknown[] {
  if (!('kind' in expression)) return [undefined];

  switch (expression.kind) {
    case 'literal':
      return [expression.value];
    case 'fallback':
      return [expression.value, expression.fallback].flatMap(findExpressionLiterals);
    case 'lookup':
      return [...expression.cases.map(({ value }) => value), expression.fallback].flatMap(
        findExpressionLiterals,
      );
    case 'sort':
      return findExpressionLiterals(expression.source);
    case 'array':
      return findArrayLiterals(expression.items);
    case 'object':
      return findObjectLiterals(expression.fields);
    default:
      return [undefined];
  }
}

/*** Keep the authored alternatives of one field or index, which is unknown only without any. */
function findPositionLiterals(expression: BindingExpression): readonly unknown[] {
  const authored = findExpressionLiterals(expression).filter((value) => value !== undefined);

  return authored.length > 0 ? authored : [undefined];
}

/*** Cover every item alternative at its own index; further alternatives leave other items unknown. */
function findArrayLiterals(items: readonly BindingExpression[]): readonly unknown[] {
  const alternatives = items.map(findPositionLiterals);

  return [
    alternatives.map(([first]) => first),
    ...alternatives.flatMap((values, index) =>
      values
        .slice(1)
        .map((value) => alternatives.map((_, other) => (other === index ? value : undefined))),
    ),
  ];
}

/*** Cover every field alternative while keeping sibling fields, such as discriminators, together. */
function findObjectLiterals(
  fields: Readonly<Record<string, BindingExpression>>,
): readonly unknown[] {
  const alternatives = Object.entries(fields).map(
    ([key, expression]) => [key, findPositionLiterals(expression)] as const,
  );
  const base = Object.fromEntries(alternatives.map(([key, values]) => [key, values[0]]));

  return [
    base,
    ...alternatives.flatMap(([key, values]) =>
      values.slice(1).map((value) => ({ ...base, [key]: value })),
    ),
  ];
}
