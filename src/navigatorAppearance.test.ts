import { describe, expect, it } from 'bun:test';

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
  branding: { logo: { mediaId: 'application-logo' }, label: 'Application' },
} as const;

describe('Headless Tabs appearance', () => {
  it('preserves responsive semantic theme and media references through JSON serialization', () => {
    const navigator = {
      type: 'tabs',
      implementation: 'headless',
      presentation: 'responsive',
      responsive: { compact: 'bottom', medium: 'rail', expanded: 'sidebar' },
      appearance,
      routes: [{ name: 'home', icon: { source: { mediaId: 'navigation-home' } } }],
    } as const satisfies AppNavigatorManifest;

    expect(isAppNavigatorManifest(navigator)).toBe(true);
    expect(JSON.parse(JSON.stringify(navigator))).toEqual(navigator);
  });

  it('rejects raw colors, incomplete interaction states, and malformed branding references', () => {
    const invalidAppearances = [
      { ...appearance, background: { themeRole: '#24002f' } },
      { ...appearance, interaction: { ...appearance.interaction, focus: undefined } },
      { ...appearance, branding: { logo: { url: 'https://example.test/logo.svg' } } },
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

  it('rejects appearance on a consumer-owned custom presentation', () => {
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
});
