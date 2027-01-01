import type { ValueMap } from '@ankhorage/structure';

import type { MediaAssetReference } from './media.js';
import type { MasterDetailRelationship } from './navigator/masterDetail.js';
import type { IconSpec, ManifestValue } from './types.js';

export { isAppNavigatorManifest } from './appManifest/navigator.js';

export const NAVIGATOR_TYPES = ['slot', 'stack', 'tabs', 'drawer', 'split-view', 'custom'] as const;
export type NavigatorType = (typeof NAVIGATOR_TYPES)[number];

export const NAVIGATOR_PRESETS = [
  'slot',
  'stack',
  'tabs',
  'tabs-stack',
  'stack-tabs',
  'stack-tabs-stack',
  'drawer',
  'drawer-stack',
  'stack-drawer',
  'stack-drawer-stack',
  'drawer-tabs',
  'drawer-tabs-stack',
  'stack-drawer-tabs',
  'stack-drawer-tabs-stack',
  'split-view',
  'custom',
] as const;
export type NavigatorPreset = (typeof NAVIGATOR_PRESETS)[number];

export const STACK_IMPLEMENTATIONS = ['native', 'javascript', 'experimental'] as const;
export type StackImplementation = (typeof STACK_IMPLEMENTATIONS)[number];

export const STACK_PRESENTATIONS = [
  'card',
  'modal',
  'transparentModal',
  'containedModal',
  'containedTransparentModal',
  'fullScreenModal',
  'formSheet',
] as const;
export type StackPresentation = (typeof STACK_PRESENTATIONS)[number];

export const JAVASCRIPT_STACK_PRESENTATIONS = ['card', 'modal', 'transparentModal'] as const;
export type JavaScriptStackPresentation = (typeof JAVASCRIPT_STACK_PRESENTATIONS)[number];

export interface StackHeaderOptions {
  headerBackVisible?: boolean;
  headerShown?: boolean;
  headerTransparent?: boolean;
  title?: string;
}

export type StackScreenOptions = StackHeaderOptions &
  (
    | {
        presentation: 'formSheet';
        sheetAllowedDetents?: 'fitToContents' | number[];
        sheetGrabberVisible?: boolean;
      }
    | {
        presentation?: Exclude<StackPresentation, 'formSheet'>;
        sheetAllowedDetents?: never;
        sheetGrabberVisible?: never;
      }
  );

export type JavaScriptStackScreenOptions = StackHeaderOptions & {
  presentation?: JavaScriptStackPresentation;
};

export type StackImplementationConfig =
  | {
      /** Expo Router Experimental Stack is alpha, native-only, and available from SDK 56. */
      implementation: 'experimental';
      options?: StackHeaderOptions;
    }
  | {
      /** Omission selects the stable native stack implementation. */
      implementation?: 'native';
      options?: StackScreenOptions;
    }
  | {
      implementation: 'javascript';
      options?: JavaScriptStackScreenOptions;
    };

export const DRAWER_POSITIONS = ['left', 'right'] as const;
export type DrawerPosition = (typeof DRAWER_POSITIONS)[number];

export const DRAWER_TYPES = ['front', 'back', 'slide', 'permanent'] as const;
export type DrawerType = (typeof DRAWER_TYPES)[number];

export interface DrawerNavigatorOptions {
  drawerPosition?: DrawerPosition;
  drawerType?: DrawerType;
  headerShown?: boolean;
  swipeEnabled?: boolean;
}

export const FIXED_HEADLESS_TABS_PRESENTATIONS = ['bottom', 'top', 'rail', 'sidebar'] as const;
export type FixedHeadlessTabsPresentation = (typeof FIXED_HEADLESS_TABS_PRESENTATIONS)[number];

export const HEADLESS_TABS_PRESENTATIONS = [
  ...FIXED_HEADLESS_TABS_PRESENTATIONS,
  'responsive',
  'custom',
] as const;
export type HeadlessTabsPresentation = (typeof HEADLESS_TABS_PRESENTATIONS)[number];

export const JAVASCRIPT_TABS_PRESENTATIONS = ['bottom', 'top'] as const;
export type JavaScriptTabsPresentation = (typeof JAVASCRIPT_TABS_PRESENTATIONS)[number];

export const NATIVE_TABS_MINIMIZE_BEHAVIORS = [
  'automatic',
  'never',
  'onScrollDown',
  'onScrollUp',
] as const;
export type NativeTabsMinimizeBehavior = (typeof NATIVE_TABS_MINIMIZE_BEHAVIORS)[number];

export interface ResponsiveTabsPresentation {
  compact: FixedHeadlessTabsPresentation;
  expanded: FixedHeadlessTabsPresentation;
  medium?: FixedHeadlessTabsPresentation;
}

/** Serializable reference to a semantic color role resolved by the active application theme. */
export interface NavigationThemeRoleReference {
  themeRole: string;
}

/** Theme roles used for one interactive navigation item. */
export interface NavigationInteractionAppearance {
  disabled: NavigationThemeRoleReference;
  focus: NavigationThemeRoleReference;
  hover: NavigationThemeRoleReference;
  pressed: NavigationThemeRoleReference;
  selected: NavigationThemeRoleReference;
}

/** Portable branding content reserved for the navigation presentation's branding region. */
export interface NavigationBranding {
  logo: MediaAssetReference;
  /** Place the logo and label next to each other instead of the default stacked arrangement. */
  inline?: boolean;
  label?: string;
}

/**
 * Semantic theme and branding inputs for a Headless Tabs presentation.
 *
 * Renderers resolve all theme roles and place the branding region; this contract carries no
 * colors, styles, components, or callbacks.
 */
export interface HeadlessTabsAppearance {
  background: NavigationThemeRoleReference;
  divider: NavigationThemeRoleReference;
  foreground: NavigationThemeRoleReference;
  interaction: NavigationInteractionAppearance;
  branding?: NavigationBranding;
  /** Decorative artwork rendered for vertical sidebar and rail placements, not bottom navigation. */
  sidebarBackground?: MediaAssetReference;
}

export type HeadlessTabsPresentationConfig =
  | {
      /** Serializable registered presentation id. */
      customPresentationId: string;
      presentation: 'custom';
      appearance?: never;
      responsive?: never;
    }
  | {
      presentation: 'responsive';
      responsive: ResponsiveTabsPresentation;
      appearance?: HeadlessTabsAppearance;
      customPresentationId?: never;
    }
  | {
      presentation: FixedHeadlessTabsPresentation;
      appearance?: HeadlessTabsAppearance;
      customPresentationId?: never;
      responsive?: never;
    };

export type HeadlessTabsConfig = {
  implementation: 'headless';
} & HeadlessTabsPresentationConfig;

export type HeadlessTabsWebConfig = HeadlessTabsPresentationConfig;

export interface NavigatorScreenReference {
  screenId: string;
}

export interface NativeTabsConfig {
  implementation: 'native';
  /** Registered screen rendered through NativeTabs.BottomAccessory, available from SDK 55. */
  bottomAccessory?: NavigatorScreenReference;
  /** Expo Router Native Tabs is alpha; minimizing is available on iOS 26+ from SDK 55. */
  minimizeBehavior?: NativeTabsMinimizeBehavior;
}

export interface JavaScriptTabsConfig {
  implementation: 'javascript';
  presentation?: JavaScriptTabsPresentation;
}

export interface AdaptiveTabsConfig {
  /** Omission selects the canonical adaptive default. */
  implementation?: 'adaptive';
  /** Android/iOS branch. Expo Router may expose this implementation as unstable. */
  native?: NativeTabsConfig;
  /** Web branch rendered through headless tabs. */
  web?: HeadlessTabsWebConfig;
}

export type TabsImplementationConfig =
  AdaptiveTabsConfig | HeadlessTabsConfig | JavaScriptTabsConfig | NativeTabsConfig;

interface NavigatorNodeBase {
  routes: RouteDefinition[];
  initialRouteName?: string;
}

export interface SlotNavigatorNode extends NavigatorNodeBase {
  type: 'slot';
}

export type StackNavigatorNode = NavigatorNodeBase & {
  type: 'stack';
  masterDetail?: MasterDetailRelationship;
} & StackImplementationConfig;

export interface DrawerNavigatorNode extends NavigatorNodeBase {
  type: 'drawer';
  options?: DrawerNavigatorOptions;
}

export type TabsNavigatorConfig = {
  type: 'tabs';
} & TabsImplementationConfig;

export type TabsNavigatorNode = NavigatorNodeBase & TabsNavigatorConfig;

export interface SplitViewNavigatorNode extends NavigatorNodeBase {
  columns: {
    primary: NavigatorScreenReference;
    supplementary?: NavigatorScreenReference;
  };
  type: 'split-view';
  inspector?: NavigatorScreenReference;
  /** Split View is alpha and iOS-only; other platforms fall back to Slot. */
  topColumnForCollapsing?: 'primary' | 'secondary' | 'supplementary';
}

export interface CustomNavigatorNode extends NavigatorNodeBase {
  navigatorId: string;
  type: 'custom';
  config?: ValueMap<string, ManifestValue>;
}

export type NavigatorNode =
  | CustomNavigatorNode
  | DrawerNavigatorNode
  | SlotNavigatorNode
  | SplitViewNavigatorNode
  | StackNavigatorNode
  | TabsNavigatorNode;

export interface RouteDefinition {
  /** Stable semantic identity used by manifest policy and initial-route selection. */
  name: string;
  /**
   * Expo Router module path relative to its owning navigator.
   *
   * This preserves groups, index routes, and dynamic or catch-all segments when their filesystem
   * identity differs from both the semantic name and the public URL.
   */
  expoRouterPath?: string;
  guards?: string[];
  icon?: IconSpec;
  label?: string;
  navigator?: NavigatorNode;
  /** Canonical public URL used for links and navigation actions. */
  path?: string;
  /** Presentation-specific visibility and selected-item proxy for primary navigation. */
  primaryNavigation?: RoutePrimaryNavigation;
  screenId?: string;
  /** Hide this route from primary Tabs/Drawer presentation without making it unnavigable. */
  showInPrimaryNavigation?: boolean;
  /** Presentation applied by the resolved parent stack implementation. */
  stackOptions?: StackScreenOptions;
}

/** Responsive visibility for one primary navigation route. Omitted sizes preserve global visibility. */
export interface ResponsivePrimaryNavigationVisibility {
  compact?: boolean;
  expanded?: boolean;
  medium?: boolean;
}

/** Declarative primary-navigation metadata that preserves route reachability. */
export interface RoutePrimaryNavigation {
  /** Sibling primary route that represents this hidden route as the selected navigation item. */
  activeRouteName?: string;
  /** Responsive visibility overrides constrained by `showInPrimaryNavigation`. */
  visibility?: ResponsivePrimaryNavigationVisibility;
}

export interface NavigatorDefaults {
  stack?: StackImplementationConfig;
  tabs?: TabsImplementationConfig;
}

export interface NavigatorPlatformConfig {
  stack?: StackImplementationConfig;
  tabs?: TabsImplementationConfig;
}

export interface NavigatorPlatforms {
  android?: NavigatorPlatformConfig;
  ios?: NavigatorPlatformConfig;
  web?: NavigatorPlatformConfig;
}

/**
 * Serializable desired state for `AppManifest.navigator`.
 *
 * The manifest slice is the root navigator tree itself; optional authoring metadata does not add
 * a redundant `root` wrapper. The standalone Navigator capability consumes this slice directly.
 */
export type AppNavigatorManifest = NavigatorNode & {
  defaults?: NavigatorDefaults;
  platforms?: NavigatorPlatforms;
  preset?: NavigatorPreset;
};

export type {
  NavigatorCapabilityDescriptor,
  NavigatorCapabilityRequirement,
  NavigatorCapabilityTarget,
  NavigatorCapabilityVerification,
  NavigatorCatalog,
  NavigatorImplementation,
  NavigatorPresentation,
  NavigatorPresetDescriptor,
  NavigatorVerificationKind,
  NavigatorVerificationStatus,
} from './navigator/catalog.js';
export type {
  CustomNavigatorConfigIssue,
  CustomNavigatorRegistration,
  CustomNavigatorRegistry,
} from './navigator/extensions.js';
export type {
  NavigatorDependencyRequirement,
  NavigatorGeneratedFile,
  NavigatorGenerationBindings,
  NavigatorGenerationOptions,
  NavigatorGenerationResult,
  NavigatorScreenModule,
} from './navigator/generation.js';
export * from './navigator/masterDetail.js';
export type {
  CreateNavigatorPlanOptions,
  ExpoRouterNavigatorModule,
  NavigatorAdapterId,
  NavigatorAdapterPlan,
  NavigatorApiStability,
  NavigatorCapabilityId,
  NavigatorDiagnostic,
  NavigatorNodePlan,
  NavigatorPlan,
  NavigatorResponsiveSize,
  NavigatorRoutePlan,
  NavigatorRuntimePlatform,
  NavigatorSupportStatus,
  NavigatorValidationContext,
  ResolvedHeadlessTabsPresentation,
  ResolvedTabsImplementation,
  ResolvedTabsPresentation,
  TabsNavigatorPlan,
} from './navigator/planning.js';
