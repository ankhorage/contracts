import { describe, expect, it } from 'bun:test';

import { isDataEndpointRegistry } from './dataValidation';

import type { DataOperationConfig, DataOperationValidationError } from './index';

const validationError: DataOperationValidationError = {
  codePath: 'error.code',
  codes: ['invalid_local_time', 'past_local_time'],
};

const operation: DataOperationConfig = {
  id: 'publications.schedule',
  intent: 'action',
  protocol: 'http',
  response: { status: 201, schema: { type: 'object' } },
  validationError,
};

function isValidOperation(candidate: unknown): boolean {
  return isDataEndpointRegistry({
    publications: {
      id: 'publications',
      kind: 'http',
      operations: { 'publications.schedule': candidate },
    },
  });
}

describe('operation validation error declarations', () => {
  it('serializes alongside an unchanged success response', () => {
    expect(JSON.parse(JSON.stringify(operation))).toEqual(operation);
    expect(isValidOperation(operation)).toBe(true);
  });

  it('admits only a body path and allow-listed codes, never server messages', () => {
    const withMessage = { ...validationError, message: 'The time is in the past.' };
    const withFreeText = { ...validationError, codes: ['The time is in the past.'] };

    expect(isValidOperation(operation)).toBe(true);
    expect(isValidOperation({ ...operation, validationError: withMessage })).toBe(false);
    expect(isValidOperation({ ...operation, validationError: withFreeText })).toBe(false);
  });

  it('stays optional', () => {
    expect(isValidOperation({ ...operation, validationError: undefined })).toBe(true);
  });

  it.each(
    [
      null,
      [],
      {},
      { codes: ['invalid_local_time'] },
      { codePath: 'error.code' },
      { ...validationError, codes: [] },
      { ...validationError, codes: 'invalid_local_time' },
      { ...validationError, codes: [400] },
      { ...validationError, codes: ['past_local_time', 'past_local_time'] },
      { ...validationError, codes: ['The time is in the past.'] },
      { ...validationError, codes: ['a'.repeat(65)] },
      { ...validationError, codePath: '' },
      { ...validationError, codePath: 'error..code' },
      { ...validationError, codePath: '__proto__.code' },
      { ...validationError, message: 'The time is in the past.' },
    ].map((candidate) => [candidate]),
  )('rejects the malformed declaration %j', (candidate) => {
    expect(isValidOperation({ ...operation, validationError: candidate })).toBe(false);
  });
});
