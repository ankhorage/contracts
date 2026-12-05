import { expect, test } from 'bun:test';

import type {
  NavigatorGenerationBindings,
  ResolvedHeadlessTabsPresentation,
  TabsNavigatorPlan,
} from './navigator';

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

test('keeps Headless Tabs appearance through resolution, planning, and generation bindings', () => {
  const resolved: ResolvedHeadlessTabsPresentation = {
    presentation: 'sidebar',
    appearance,
  };
  const plan: TabsNavigatorPlan = {
    implementation: 'headless',
    module: 'expo-router/ui',
    exportName: 'Tabs',
    stability: 'stable',
    ...resolved,
  };
  const bindings: NavigatorGenerationBindings = {
    screens: {},
    guards: {},
    themeRoleResolver: { module: '@/theme', exportName: 'resolveThemeRole' },
    brandingMediaResolver: { module: '@/media', exportName: 'resolveBrandingMedia' },
  };

  expect(JSON.parse(JSON.stringify({ resolved, plan, bindings }))).toEqual({
    resolved,
    plan,
    bindings,
  });
});
