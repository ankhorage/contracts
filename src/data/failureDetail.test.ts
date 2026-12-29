import { describe, expect, it } from 'bun:test';

import { isDataEndpointRegistry } from './dataValidation';

import type { DataOperationConfig, DataOperationFailureDetail } from './index';

const failureDetail: DataOperationFailureDetail = {
  codePath: 'error.code',
  cases: [
    {
      code: 'import_rejected',
      status: 400,
      details: [
        { name: 'rejectedRows', path: 'error.rejected_rows', type: 'integer-array' },
        { name: 'reason', path: 'error.reason', type: 'code', codes: ['invalid_value'] },
      ],
    },
    {
      code: 'import_incomplete',
      status: 500,
      details: [
        { name: 'failedRows', path: 'error.failed_rows', type: 'integer-array' },
        { name: 'importedCount', path: 'error.imported_count', type: 'integer' },
      ],
    },
  ],
};

const operation: DataOperationConfig = {
  id: 'laboratory.import',
  intent: 'action',
  protocol: 'http',
  response: { status: 202, schema: { type: 'object' } },
  failureDetail,
};

function isValidOperation(candidate: unknown): boolean {
  return isDataEndpointRegistry({
    laboratory: {
      id: 'laboratory',
      kind: 'http',
      operations: { 'laboratory.import': candidate },
    },
  });
}

const malformedFailureDetails: readonly unknown[] = [
  null,
  [],
  {},
  { codePath: 'error.code' },
  { cases: failureDetail.cases },
  { ...failureDetail, cases: [] },
  { ...failureDetail, cases: [{ ...failureDetail.cases[0], status: 500.5 }] },
  { ...failureDetail, cases: [{ ...failureDetail.cases[0], status: 200 }] },
  { ...failureDetail, cases: [{ ...failureDetail.cases[0], code: 'Import rejected' }] },
  { ...failureDetail, cases: [{ ...failureDetail.cases[0], details: [] }] },
  { ...failureDetail, cases: [failureDetail.cases[0], { ...failureDetail.cases[0] }] },
  {
    ...failureDetail,
    cases: [
      {
        ...failureDetail.cases[0],
        details: [
          { name: 'rows', path: 'error.rows', type: 'integer-array' },
          { name: 'rows', path: 'error.more_rows', type: 'integer-array' },
        ],
      },
    ],
  },
  {
    ...failureDetail,
    cases: [
      {
        ...failureDetail.cases[0],
        details: [{ name: 'reason', path: 'error.reason', type: 'code', codes: [] }],
      },
    ],
  },
  {
    ...failureDetail,
    cases: [
      {
        ...failureDetail.cases[0],
        details: [{ name: 'secret', path: 'error.__proto__.token', type: 'integer' }],
      },
    ],
  },
];

it('accepts a bounded outcome array with explicit status and optional error-code lists', () => {
  const detail = {
    ...failureDetail,
    cases: [
      {
        code: 'import_incomplete',
        status: 409,
        details: [
          {
            type: 'outcome-array',
            name: 'outcomes',
            path: 'data.outcomes',
            maxItems: 100,
            statuses: ['created', 'conflict'],
            codes: ['identity_conflict'],
          },
        ],
      },
    ],
  };
  expect(isValidOperation({ ...operation, failureDetail: detail })).toBe(true);
  const field = {
    type: 'outcome-array',
    name: 'outcomes',
    path: 'data.outcomes',
    maxItems: 100,
    statuses: ['created', 'conflict'],
    codes: ['identity_conflict'],
  };
  for (const invalid of [
    { ...field, maxItems: 0 },
    { ...field, maxItems: 1001 },
    { ...field, maxItems: 1.5 },
    { ...field, statuses: [] },
    { ...field, statuses: ['created', 'created'] },
    { ...field, codes: ['Server message'] },
    { ...field, identity: 'secret' },
  ]) {
    expect(
      isValidOperation({
        ...operation,
        failureDetail: {
          ...detail,
          cases: [{ ...detail.cases[0], details: [invalid] }],
        },
      }),
    ).toBe(false);
  }
});

describe('operation failure detail declarations', () => {
  it('serializes typed projections for exact failure status-and-code pairs', () => {
    expect(JSON.parse(JSON.stringify(operation))).toEqual(operation);
    expect(isValidOperation(operation)).toBe(true);
  });

  it('keeps success, validation and conflict declarations independent', () => {
    const combined: DataOperationConfig = {
      ...operation,
      conflictError: { codePath: 'error.code', codes: ['record_busy'] },
      validationError: { codePath: 'error.code', codes: ['invalid_file'] },
    };

    expect(isValidOperation(combined)).toBe(true);
  });

  it('admits only declared typed details for an exact status-and-code pair', () => {
    const withMessage = {
      ...failureDetail,
      cases: [{ ...failureDetail.cases[0], message: 'The import was rejected.' }],
    };
    const withRawBody = {
      ...failureDetail,
      cases: [
        { ...failureDetail.cases[0], details: [{ name: 'body', path: 'error', type: 'json' }] },
      ],
    };

    expect(isValidOperation({ ...operation, failureDetail: withMessage })).toBe(false);
    expect(isValidOperation({ ...operation, failureDetail: withRawBody })).toBe(false);
  });

  it.each(malformedFailureDetails.map((candidate) => [candidate]))(
    'rejects the malformed declaration %j',
    (candidate) => {
      expect(isValidOperation({ ...operation, failureDetail: candidate })).toBe(false);
    },
  );
});
