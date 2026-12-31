import { expect, test } from 'bun:test';

import { resolveStructure } from '@ankhorage/structure';

import { STRUCTURE_DESCRIPTOR } from './structure/generated.js';

test('publishes the canonical master-detail relationship for authoring', () => {
  const presentation = { value: { kind: 'enum', values: ['split', 'stack'] } } as const;

  expect(STRUCTURE_DESCRIPTOR.roots['navigator-master-detail']).toBe('MasterDetailRelationship');
  expect(resolveStructure(STRUCTURE_DESCRIPTOR, 'navigator-master-detail').ok).toBe(true);
  expect(STRUCTURE_DESCRIPTOR.descriptors.MasterDetailRelationship.descriptor).toEqual({
    kind: 'object',
    fields: {
      detailRouteName: { value: { kind: 'scalar', type: 'string' } },
      masterRouteName: { value: { kind: 'scalar', type: 'string' } },
      presentation: { value: { id: 'ResponsiveMasterDetailPresentation', kind: 'ref' } },
    },
  });
  expect(STRUCTURE_DESCRIPTOR.descriptors.ResponsiveMasterDetailPresentation.descriptor).toEqual({
    kind: 'object',
    fields: { compact: presentation, expanded: presentation, medium: presentation },
  });
});
