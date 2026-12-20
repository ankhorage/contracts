import { describe, expect, it } from 'bun:test';

import { parseAppManifest } from '../appManifest';

function createManifest(): Record<string, unknown> {
  return {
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
      routes: [{ name: 'home', path: '/', screenId: 'home', showInPrimaryNavigation: true }],
    },
    screens: {
      home: { id: 'home', name: 'Home', root: { id: 'root', type: 'Stack', children: [] } },
    },
    settings: { localization: { defaultLocale: 'en', locales: ['en'] } },
    infra: {
      environments: {
        local: {
          deployment: { compute: { provider: 'local' }, runtime: { provider: 'minikube' } },
          database: { provider: 'supabase', tier: 'dev' },
          objectStorage: { provider: 'supabase', buckets: { media: true } },
          networking: { domain: 'example.test' },
        },
      },
      modules: {},
    },
  };
}

describe('AppManifest localStores', () => {
  it('stays valid when localStores is absent', () => {
    expect(parseAppManifest(createManifest()).ok).toBe(true);
  });

  it('accepts a valid localStores configuration', () => {
    const result = parseAppManifest({
      ...createManifest(),
      localStores: {
        stores: { cache: { protection: 'ordinary', providers: { web: { provider: 'memory' } } } },
        consumers: { cache: { protection: 'ordinary', store: 'cache' } },
      },
    });
    expect(result.ok).toBe(true);
  });

  it('rejects an invalid localStores configuration', () => {
    const result = parseAppManifest({
      ...createManifest(),
      localStores: { stores: {}, consumers: { state: { protection: 'ordinary', store: 'nope' } } },
    });
    expect(result.ok).toBe(false);
  });
});

describe('AppManifest state persistence', () => {
  it('accepts distinct selected state siblings only through the declared ordinary state store consumer', () => {
    const manifest = {
      ...createManifest(),
      state: {
        provider: 'legend',
        persistence: { paths: ['workspace.currentProject', 'workspace.recentProjects'] },
      },
      localStores: {
        stores: {
          'app-state': {
            protection: 'ordinary',
            providers: { web: { provider: 'indexed-db' } },
          },
        },
        consumers: { state: { protection: 'ordinary', store: 'app-state' } },
      },
    };

    expect(parseAppManifest(manifest).ok).toBe(true);
    expect(parseAppManifest({ ...manifest, localStores: undefined }).ok).toBe(false);
  });
});

describe('AppManifest state persistence validation', () => {
  it.each([
    { paths: [] },
    { paths: [''] },
    { paths: ['workspace..currentProject'] },
    { paths: ['workspace. '] },
    { paths: [' workspace.currentProject'] },
    { paths: ['workspace.currentProject '] },
    { paths: ['workspace.currentProject', 'workspace.currentProject'] },
    { paths: ['workspace', 'workspace.currentProject'] },
    { paths: ['workspace.currentProject', 'workspace'] },
    { paths: ['workspace.currentProject'], provider: 'indexed-db' },
    { credentials: 'secret', paths: ['workspace.currentProject'] },
  ])('rejects invalid or provider-bearing state persistence selection: %j', (persistence) => {
    const manifest = {
      ...createManifest(),
      state: { provider: 'legend', persistence },
      localStores: {
        stores: {
          'app-state': {
            protection: 'ordinary',
            providers: { web: { provider: 'indexed-db' } },
          },
        },
        consumers: { state: { protection: 'ordinary', store: 'app-state' } },
      },
    };

    expect(parseAppManifest(manifest).ok).toBe(false);
  });

  it('rejects selected paths without a valid ordinary state store', () => {
    const manifest = {
      ...createManifest(),
      state: { provider: 'legend', persistence: { paths: ['workspace.currentProject'] } },
      localStores: {
        stores: {
          vault: { protection: 'protected', providers: { web: { provider: 'secure-store' } } },
        },
        consumers: { state: { protection: 'protected', store: 'vault' } },
      },
    };

    expect(parseAppManifest(manifest).ok).toBe(false);
  });
});

describe('AppManifest state persistence compatibility', () => {
  it('preserves omitted and false persistence without requiring a state store', () => {
    expect(parseAppManifest({ ...createManifest(), state: { provider: 'legend' } }).ok).toBe(true);
    expect(
      parseAppManifest({ ...createManifest(), state: { persistence: false, provider: 'legend' } })
        .ok,
    ).toBe(true);
  });
});
