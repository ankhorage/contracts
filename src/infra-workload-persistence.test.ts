import { expect, it } from 'bun:test';

import { isInfraWorkloadSpec } from './infra';

const workload = {
  id: 'database',
  artifact: { image: 'example/database:1', kind: 'image' },
  persistence: {
    config: {
      id: 'config',
      mountPath: '/etc/database-custom',
      retention: 'retain',
      seed: 'image',
      sizeGiB: 1,
    },
  },
} as const;

it('accepts image-seeded persistence initialization', () => {
  expect(isInfraWorkloadSpec(workload)).toBe(true);
});

it('rejects unsupported persistence initialization modes', () => {
  expect(
    isInfraWorkloadSpec({
      ...workload,
      persistence: { config: { ...workload.persistence.config, seed: 'empty' } },
    }),
  ).toBe(false);
});
