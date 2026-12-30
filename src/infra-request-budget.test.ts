import { describe, expect, it } from 'bun:test';

import { type InfraEnvironmentSpec, isInfraEnvironmentSpec } from './infra';

const environment = {
  deployment: { compute: { provider: 'local' }, runtime: { provider: 'minikube' } },
} as const satisfies InfraEnvironmentSpec;

describe('environment request budget', () => {
  it.each([
    { limit: 1 },
    { limit: 30, windowMs: 60_000, minIntervalMs: 2_000, timeoutMs: 15_000 },
    { limit: 5, minIntervalMs: 0 },
  ])('accepts %o', (requestBudget) => {
    expect(isInfraEnvironmentSpec({ ...environment, requestBudget })).toBe(true);
  });

  it.each([
    null,
    {},
    { limit: 0 },
    { limit: 1.5 },
    { limit: '30' },
    { limit: 30, windowMs: 0 },
    { limit: 30, minIntervalMs: -1 },
    { limit: 30, timeoutMs: 0 },
    { limit: 30, tableName: 'other' },
  ])('rejects %o', (requestBudget) => {
    expect(isInfraEnvironmentSpec({ ...environment, requestBudget })).toBe(false);
  });
});
