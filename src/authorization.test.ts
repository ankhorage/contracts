import { describe, expect, it } from 'bun:test';

import type { AuthorizationDecision, AuthorizationDecisionRequest } from './authorization';

const request = {
  action: 'project.update',
  principal: {
    id: 'user-123',
    roles: ['editor'],
    attributes: { department: 'design' },
  },
  resource: {
    id: 'project-456',
    kind: 'project',
    attributes: { tenantId: 'tenant-789' },
  },
  context: { source: 'api' },
} as const satisfies AuthorizationDecisionRequest;

const decision = { effect: 'allow' } as const satisfies AuthorizationDecision;

describe('authorization decision contracts', () => {
  it('keeps principal, resource, context, and an explicit decision serializable', () => {
    expect(JSON.parse(JSON.stringify({ decision, request }))).toEqual({ decision, request });
  });
});
