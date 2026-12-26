import { describe, expect, it } from 'bun:test';

import { isDataEndpointRegistry } from './dataValidation';

import type { DataOperationConfig, DataOperationConflictError } from './index';

const conflictError: DataOperationConflictError = {
  codePath: 'error.code',
  codes: ['record_busy', 'record_in_use'],
};

const operation: DataOperationConfig = {
  id: 'records.delete',
  intent: 'delete',
  protocol: 'http',
  response: { status: 204 },
  conflictError,
};

function isValidOperation(candidate: unknown): boolean {
  return isDataEndpointRegistry({
    records: { id: 'records', kind: 'http', operations: { 'records.delete': candidate } },
  });
}

describe('operation conflict error declarations', () => {
  it('serializes alongside unchanged response and validation error declarations', () => {
    const combined: DataOperationConfig = {
      ...operation,
      validationError: { codePath: 'error.code', codes: ['invalid_record_id'] },
    };

    expect(JSON.parse(JSON.stringify(combined))).toEqual(combined);
    expect(isValidOperation(combined)).toBe(true);
  });

  it('admits only a body path and allow-listed codes, never server messages', () => {
    const withMessage = { ...conflictError, message: 'The record is in use.' };
    const withFreeText = { ...conflictError, codes: ['The record is in use.'] };

    expect(isValidOperation(operation)).toBe(true);
    expect(isValidOperation({ ...operation, conflictError: withMessage })).toBe(false);
    expect(isValidOperation({ ...operation, conflictError: withFreeText })).toBe(false);
  });

  it('stays optional', () => {
    expect(isValidOperation({ ...operation, conflictError: undefined })).toBe(true);
  });

  it.each(
    [
      null,
      [],
      {},
      { codes: ['record_busy'] },
      { codePath: 'error.code' },
      { ...conflictError, codes: [] },
      { ...conflictError, codes: 'record_busy' },
      { ...conflictError, codes: [409] },
      { ...conflictError, codes: ['record_busy', 'record_busy'] },
      { ...conflictError, codes: ['a'.repeat(65)] },
      { ...conflictError, codePath: '' },
      { ...conflictError, codePath: 'error..code' },
      { ...conflictError, codePath: '__proto__.code' },
      { ...conflictError, status: 409 },
    ].map((candidate) => [candidate]),
  )('rejects the malformed declaration %j', (candidate) => {
    expect(isValidOperation({ ...operation, conflictError: candidate })).toBe(false);
  });
});
