import { describe, expect, it } from 'bun:test';

import { isAppNavigatorManifest, type MasterDetailRelationship } from './navigator';

const relationship: MasterDetailRelationship = {
  masterRouteName: 'companies',
  detailRouteName: 'company',
  presentation: { compact: 'stack', expanded: 'split', medium: 'split' },
};
const master = { name: 'companies', path: '/companies', screenId: 'company-list' };
const detail = {
  expoRouterPath: '[uid]',
  name: 'company',
  path: '/companies/:uid',
  screenId: 'company-detail',
};

/*** Build one Stack manifest with targeted overrides of the accepted baseline. */
function createStack(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return { type: 'stack', routes: [master, detail], masterDetail: relationship, ...overrides };
}

describe('master-detail navigation', () => {
  it('accepts a serializable relationship referencing two sibling screen routes', () => {
    const manifest = createStack({ initialRouteName: 'companies' });

    expect(isAppNavigatorManifest(createStack())).toBe(true);
    expect(isAppNavigatorManifest(manifest)).toBe(true);
    expect(JSON.parse(JSON.stringify(manifest))).toEqual(manifest);
  });

  it('accepts configured presentations and inherited master parameters', () => {
    const presentation = { compact: 'stack', expanded: 'split', medium: 'stack' };
    const routes = [
      { ...master, path: '/orgs/:orgId/companies' },
      { ...detail, path: '/orgs/:orgId/companies/:uid' },
    ];

    expect(
      isAppNavigatorManifest(
        createStack({ routes, masterDetail: { ...relationship, presentation } }),
      ),
    ).toBe(true);
  });

  it('rejects incomplete or unknown presentations and fields', () => {
    for (const masterDetail of [
      { ...relationship, presentation: { compact: 'stack', expanded: 'split' } },
      { ...relationship, presentation: { ...relationship.presentation, medium: 'tabs' } },
      { ...relationship, presentation: { ...relationship.presentation, wide: 'split' } },
      { ...relationship, searchRouteName: 'search' },
    ]) {
      expect(isAppNavigatorManifest(createStack({ masterDetail }))).toBe(false);
    }
  });
});

describe('master-detail navigation route references', () => {
  it('rejects invalid route references and initial routes', () => {
    for (const overrides of [
      { masterDetail: { ...relationship, masterRouteName: 'missing' } },
      { masterDetail: { ...relationship, detailRouteName: 'companies' } },
      { initialRouteName: 'company' },
      { routes: [detail, master] },
      { routes: [master, detail, detail] },
      { routes: [master, { ...detail, screenId: master.screenId }] },
      { routes: [master, { ...detail, screenId: undefined }] },
      { routes: [master, { ...detail, navigator: { type: 'slot', routes: [] } }] },
    ]) {
      expect(isAppNavigatorManifest(createStack(overrides))).toBe(false);
    }
  });

  it('rejects detail routes without a consistent parameter identity', () => {
    for (const routes of [
      [master, { ...detail, path: undefined }],
      [master, { ...detail, path: '/companies/detail' }],
      [master, { ...detail, path: '/companies/:uid/:uid' }],
      [master, { ...detail, expoRouterPath: '[id]' }],
      [master, { ...detail, expoRouterPath: 'detail' }],
      [{ ...master, path: '/orgs/:orgId/companies' }, detail],
    ]) {
      expect(isAppNavigatorManifest(createStack({ routes }))).toBe(false);
    }
  });

  it('rejects the relationship on navigators other than Stack', () => {
    expect(isAppNavigatorManifest(createStack({ type: 'slot' }))).toBe(false);
  });
});
