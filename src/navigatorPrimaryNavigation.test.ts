import { expect, it } from 'bun:test';

import { isAppNavigatorManifest } from './navigator';

it('accepts responsive visibility with a visible sibling selected-item proxy', () => {
  expect(
    isAppNavigatorManifest({
      type: 'tabs',
      routes: [
        { name: 'calendar', screenId: 'calendar' },
        {
          name: 'channels',
          primaryNavigation: {
            activeRouteName: 'more',
            visibility: { compact: false, medium: false },
          },
          screenId: 'channels',
        },
        { name: 'more', screenId: 'more' },
      ],
    }),
  ).toBe(true);
});

it('rejects malformed responsive visibility and invalid selected-item proxies', () => {
  expect(
    isAppNavigatorManifest({
      type: 'tabs',
      routes: [
        {
          name: 'channels',
          primaryNavigation: { visibility: { compact: 'hidden' } },
          screenId: 'channels',
        },
      ],
    }),
  ).toBe(false);

  expect(
    isAppNavigatorManifest({
      type: 'tabs',
      routes: [
        {
          name: 'channels',
          primaryNavigation: {
            activeRouteName: 'missing',
            visibility: { compact: false },
          },
          screenId: 'channels',
        },
      ],
    }),
  ).toBe(false);

  expect(
    isAppNavigatorManifest({
      type: 'tabs',
      routes: [
        {
          name: 'channels',
          primaryNavigation: {
            activeRouteName: 'more',
            visibility: { compact: false },
          },
          screenId: 'channels',
        },
        {
          name: 'more',
          primaryNavigation: { visibility: { compact: false } },
          screenId: 'more',
        },
      ],
    }),
  ).toBe(false);
});
