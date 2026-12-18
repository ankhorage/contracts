import { describe, expect, it } from 'bun:test';

import { parseAppManifest } from '../appManifest';
import { ANKHORAGE_PERMISSION_NAMES } from '../requirements';

import { isDeviceAuthenticationPolicy } from './deviceAuthentication';

const protectedStores = {
  stores: {
    vault: {
      protection: 'protected',
      providers: { ios: { provider: 'secure-store' } },
    },
  },
  consumers: {
    protected: { authSession: { protection: 'protected', store: 'vault' } },
  },
};

const base = {
  metadata: {
    category: 'developer_tools',
    name: 'Example',
    slug: 'example',
    themeId: 'default',
    version: '1.0.0',
  },
  themes: {
    default: {
      id: 'default',
      name: 'Default',
      light: { harmony: 'analogous', primaryColor: '#3366ff' },
      dark: { harmony: 'analogous', primaryColor: '#6699ff' },
    },
  },
  activeThemeId: 'default',
  navigator: {
    type: 'stack',
    initialRouteName: 'home',
    routes: [
      {
        name: 'home',
        path: '/',
        screenId: 'home',
        showInPrimaryNavigation: true,
      },
    ],
  },
  screens: {
    home: {
      id: 'home',
      name: 'Home',
      root: { id: 'root', type: 'Stack', children: [] },
    },
  },
  settings: { localization: { defaultLocale: 'en', locales: ['en'] } },
  infra: {
    environments: {
      local: {
        deployment: {
          compute: { provider: 'local' },
          runtime: { provider: 'minikube' },
        },
        database: { provider: 'supabase', tier: 'dev' },
        objectStorage: { provider: 'supabase', buckets: { media: true } },
        networking: { domain: 'example.test' },
      },
    },
    modules: {},
  },
};

describe('canonical biometrics permission', () => {
  it('is part of the canonical permission names', () => {
    expect(ANKHORAGE_PERMISSION_NAMES).toContain('biometrics');
  });
});

describe('isDeviceAuthenticationPolicy', () => {
  it('accepts an empty policy and a fully specified policy', () => {
    expect(isDeviceAuthenticationPolicy({}, undefined)).toBe(true);
    expect(
      isDeviceAuthenticationPolicy(
        {
          appLock: { backgroundTimeoutMs: 0, launchLock: true },
          biometricSecurityLevel: 'weak',
          deviceCredentialFallback: true,
          protectedSession: true,
        },
        protectedStores,
      ),
    ).toBe(true);
  });
});

describe('isDeviceAuthenticationPolicy invalid input', () => {
  it('rejects invalid timeouts and unknown fields', () => {
    for (const backgroundTimeoutMs of [-1, Number.NaN, Number.POSITIVE_INFINITY, '10']) {
      expect(isDeviceAuthenticationPolicy({ appLock: { backgroundTimeoutMs } }, undefined)).toBe(
        false,
      );
    }
    expect(isDeviceAuthenticationPolicy({ appLock: { extra: true } }, undefined)).toBe(false);
    expect(isDeviceAuthenticationPolicy({ extra: true }, undefined)).toBe(false);
    expect(isDeviceAuthenticationPolicy([], undefined)).toBe(false);
  });

  it('rejects invalid security levels and non-boolean flags', () => {
    expect(isDeviceAuthenticationPolicy({ biometricSecurityLevel: 'medium' }, undefined)).toBe(
      false,
    );
    expect(isDeviceAuthenticationPolicy({ deviceCredentialFallback: 'yes' }, undefined)).toBe(
      false,
    );
    expect(isDeviceAuthenticationPolicy({ protectedSession: 1 }, undefined)).toBe(false);
  });
});

describe('isDeviceAuthenticationPolicy protected session', () => {
  it('requires a protected authSession store reference when protectedSession is enabled', () => {
    const policy = { protectedSession: true };
    expect(isDeviceAuthenticationPolicy(policy, undefined)).toBe(false);
    expect(isDeviceAuthenticationPolicy(policy, { stores: {} })).toBe(false);
    expect(
      isDeviceAuthenticationPolicy(policy, {
        ...protectedStores,
        consumers: {
          protected: {
            session: protectedStores.consumers.protected.authSession,
          },
        },
      }),
    ).toBe(false);
    expect(
      isDeviceAuthenticationPolicy(policy, {
        stores: {
          cache: {
            protection: 'ordinary',
            providers: { web: { provider: 'memory' } },
          },
        },
        consumers: {
          protected: {
            authSession: { protection: 'protected', store: 'cache' },
          },
        },
      }),
    ).toBe(false);
    expect(isDeviceAuthenticationPolicy({ protectedSession: false }, undefined)).toBe(true);
  });
});

describe('AppManifest deviceAuthentication', () => {
  it('keeps existing manifests valid when the policy is absent', () => {
    expect(parseAppManifest(base).ok).toBe(true);
  });

  it('accepts a protected-session policy with a protected authSession store', () => {
    expect(
      parseAppManifest({
        ...base,
        localStores: protectedStores,
        deviceAuthentication: { protectedSession: true },
      }).ok,
    ).toBe(true);
  });

  it('rejects invalid policies and missing protected-session stores', () => {
    expect(
      parseAppManifest({
        ...base,
        deviceAuthentication: { appLock: { backgroundTimeoutMs: -1 } },
      }).ok,
    ).toBe(false);
    expect(
      parseAppManifest({
        ...base,
        deviceAuthentication: { protectedSession: true },
      }).ok,
    ).toBe(false);
  });
});
