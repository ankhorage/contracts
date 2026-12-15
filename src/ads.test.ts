import { expect, it } from 'bun:test';

import type { AdsAccount, AdsChangeDescriptor, AdsResult, AdsValue } from './ads';

const CHANGE: AdsChangeDescriptor = {
  id: 'change-1',
  stage: 'validate',
  resource: {
    accountId: 'customer-1',
    kind: 'campaign',
    resourceId: 'campaign-1',
  },
  operation: 'update',
  values: { status: 'paused' },
  extensions: [
    {
      provider: 'example-provider',
      values: { providerOnlySetting: { enabled: true } },
    },
  ],
};

it('serializes provider-neutral Ads data and optional provider extensions', () => {
  const account: AdsAccount = {
    currencyCode: 'CHF',
    displayName: 'Example advertiser',
    id: 'customer-1',
  };
  const result: AdsResult<AdsChangeDescriptor> = { ok: true, value: CHANGE };

  expect(JSON.parse(JSON.stringify({ account, result }))).toEqual({ account, result });
});

it('keeps common change values and extensions JSON-compatible', () => {
  const value: AdsValue = {
    enabled: true,
    labels: ['seasonal'],
    nested: { amountMicros: '2500000' },
  };

  expect(JSON.parse(JSON.stringify(value))).toEqual(value);
});
