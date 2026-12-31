import { expect, test } from 'bun:test';

import { STRUCTURE_DESCRIPTOR } from './structure/generated.js';

test('publishes a resolvable federated search schedule without a write sequence', () => {
  expect(
    STRUCTURE_DESCRIPTOR.descriptors.BindingFederatedSearch.descriptor.fields.schedule,
  ).toEqual({ value: { id: 'BindingDebounceSchedule', kind: 'ref' }, optional: true });
  expect(STRUCTURE_DESCRIPTOR.descriptors.BindingDebounceSchedule.descriptor).toEqual({
    kind: 'object',
    fields: {
      delayMs: { value: { kind: 'scalar', type: 'number' } },
      kind: { value: { kind: 'enum', values: ['debounce'] } },
    },
  });
});
