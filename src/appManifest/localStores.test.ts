import { describe, expect, it } from 'bun:test';

import type { AppLocalStoresManifest } from '../localStores';

import { isAppLocalStoresManifest } from './localStores';

function createConfig(): AppLocalStoresManifest {
  return {
    stores: {
      'app-data': {
        protection: 'ordinary',
        providers: { android: { provider: 'mmkv' }, web: { provider: 'local-storage' } },
      },
      vault: { protection: 'protected', providers: { ios: { provider: 'secure-store' } } },
    },
    consumers: {
      state: { protection: 'ordinary', store: 'app-data' },
      settings: { protection: 'ordinary', store: 'app-data' },
      protected: { session: { protection: 'protected', store: 'vault' } },
    },
  };
}

function withConsumers(consumers: unknown): unknown {
  return { ...createConfig(), consumers };
}

describe('isAppLocalStoresManifest', () => {
  it('accepts named stores with ordinary and protected consumer references', () => {
    expect(isAppLocalStoresManifest(createConfig())).toBe(true);
    expect(isAppLocalStoresManifest({ stores: {} })).toBe(true);
  });
});

describe('isAppLocalStoresManifest rejections', () => {
  it('rejects stores without providers, unknown platforms, and executable or secret fields', () => {
    const base = createConfig();
    const store = (spec: unknown): unknown => ({ stores: { a: spec } });
    expect(isAppLocalStoresManifest(store({ protection: 'ordinary', providers: {} }))).toBe(false);
    expect(
      isAppLocalStoresManifest(
        store({ protection: 'ordinary', providers: { desktop: { provider: 'x' } } }),
      ),
    ).toBe(false);
    expect(
      isAppLocalStoresManifest(
        store({ protection: 'ordinary', providers: { web: { provider: 'x', secret: 's' } } }),
      ),
    ).toBe(false);
    expect(
      isAppLocalStoresManifest(
        store({
          protection: 'protected',
          providers: { web: { provider: 'x' } },
          fallback: 'ordinary',
        }),
      ),
    ).toBe(false);
    expect(isAppLocalStoresManifest({ ...base, extra: true })).toBe(false);
    expect(
      isAppLocalStoresManifest(store({ protection: 'ordinary', providers: { web: 'x' } })),
    ).toBe(false);
  });
});

describe('isAppLocalStoresManifest references', () => {
  it('rejects references to missing stores or with mismatched protection', () => {
    expect(
      isAppLocalStoresManifest(
        withConsumers({ state: { protection: 'ordinary', store: 'missing' } }),
      ),
    ).toBe(false);
    expect(
      isAppLocalStoresManifest(
        withConsumers({ state: { protection: 'ordinary', store: 'vault' } }),
      ),
    ).toBe(false);
    expect(
      isAppLocalStoresManifest(
        withConsumers({ protected: { session: { protection: 'protected', store: 'app-data' } } }),
      ),
    ).toBe(false);
    expect(
      isAppLocalStoresManifest(
        withConsumers({ state: { protection: 'protected', store: 'vault' } }),
      ),
    ).toBe(false);
  });

  it('keeps protected consumers out of ordinary slots and prototype keys out of store lookup', () => {
    expect(
      isAppLocalStoresManifest(
        withConsumers({ session: { protection: 'ordinary', store: 'app-data' } }),
      ),
    ).toBe(false);
    expect(
      isAppLocalStoresManifest(
        withConsumers({ cache: { protection: 'ordinary', store: 'constructor' } }),
      ),
    ).toBe(false);
  });
});
