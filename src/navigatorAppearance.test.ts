import { expect, test } from 'bun:test';

import { type AppNavigatorManifest, isAppNavigatorManifest } from './navigator';

const appearance = {
  background: { themeRole: 'navigation.background' },
  foreground: { themeRole: 'navigation.foreground' },
  divider: { themeRole: 'navigation.divider' },
  interaction: {
    selected: { themeRole: 'navigation.selected' },
    hover: { themeRole: 'navigation.hover' },
    pressed: { themeRole: 'navigation.pressed' },
    disabled: { themeRole: 'navigation.disabled' },
    focus: { themeRole: 'navigation.focus' },
  },
  branding: { inline: true, logo: { mediaId: 'application-logo' }, label: 'Application' },
  sidebarBackground: { mediaId: 'sidebar-artwork' },
} as const;

test('Headless Tabs appearance preserves responsive semantic theme and media references through JSON serialization', () => {
  const navigator = {
    type: 'tabs',
    implementation: 'headless',
    presentation: 'responsive',
    responsive: { compact: 'bottom', expanded: 'sidebar', medium: 'rail' },
    appearance,
    routes: [{ name: 'home', icon: { source: { mediaId: 'navigation-home' } } }],
  } as const satisfies AppNavigatorManifest;

  expect(isAppNavigatorManifest(navigator)).toBe(true);
  expect(JSON.parse(JSON.stringify(navigator))).toEqual(navigator);
});

test('Headless Tabs appearance keeps the existing stacked branding and solid sidebar fallback when appearance extensions omit them', () => {
  const navigator = {
    type: 'tabs',
    implementation: 'headless',
    presentation: 'sidebar',
    appearance: {
      ...appearance,
      branding: { logo: appearance.branding.logo, label: appearance.branding.label },
      sidebarBackground: undefined,
    },
    routes: [],
  };

  expect(isAppNavigatorManifest(navigator)).toBe(true);
});

test('Headless Tabs appearance rejects raw colors, incomplete interaction states, and malformed media-backed appearance', () => {
  const invalidAppearances = [
    { ...appearance, background: { themeRole: '#24002f' } },
    { ...appearance, interaction: { ...appearance.interaction, focus: undefined } },
    { ...appearance, branding: { logo: { url: 'https://example.test/logo.svg' } } },
    { ...appearance, branding: { ...appearance.branding, inline: 'inline' } },
    { ...appearance, sidebarBackground: { url: 'https://example.test/sidebar.png' } },
  ];

  for (const invalidAppearance of invalidAppearances) {
    expect(
      isAppNavigatorManifest({
        type: 'tabs',
        implementation: 'headless',
        presentation: 'sidebar',
        appearance: invalidAppearance,
        routes: [],
      }),
    ).toBe(false);
  }
});

test('Headless Tabs appearance rejects appearance on a consumer-owned custom presentation', () => {
  expect(
    isAppNavigatorManifest({
      type: 'tabs',
      implementation: 'headless',
      presentation: 'custom',
      customPresentationId: 'consumer-tabs',
      appearance,
      routes: [],
    }),
  ).toBe(false);
});
