import type { BindingExpression, PropBinding } from '../bindings.js';

/*** Collect every authored value that one prop binding can render without runtime data. */
export function findBindingLiterals(binding: PropBinding): readonly unknown[] {
  return [binding.value, binding.loading?.value, binding.error?.value, binding.empty?.value]
    .filter((expression) => expression !== undefined)
    .flatMap(findExpressionLiterals);
}

/*** Materialize the literal alternatives of one expression; runtime reads contribute nothing. */
function findExpressionLiterals(expression: BindingExpression): readonly unknown[] {
  if (!('kind' in expression)) return [];

  switch (expression.kind) {
    case 'literal':
      return [expression.value];
    case 'fallback':
      return [expression.value, expression.fallback].flatMap(findExpressionLiterals);
    case 'lookup':
      return [...expression.cases.map(({ value }) => value), expression.fallback].flatMap(
        findExpressionLiterals,
      );
    case 'array':
      return [expression.items.flatMap(findExpressionLiterals)];
    case 'object':
      return findObjectLiterals(expression.fields);
    default:
      return [];
  }
}

/*** Cover every field alternative while keeping sibling fields, such as discriminators, together. */
function findObjectLiterals(
  fields: Readonly<Record<string, BindingExpression>>,
): readonly unknown[] {
  const alternatives = Object.entries(fields).map(
    ([key, expression]) => [key, findExpressionLiterals(expression)] as const,
  );
  const base = Object.fromEntries(
    alternatives.flatMap(([key, values]) => (values.length > 0 ? [[key, values[0]]] : [])),
  );

  return [
    base,
    ...alternatives.flatMap(([key, values]) =>
      values.slice(1).map((value) => ({ ...base, [key]: value })),
    ),
  ];
}
