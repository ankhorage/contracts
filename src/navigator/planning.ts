import type {
  CustomNavigatorNode,
  DrawerNavigatorOptions,
  HeadlessTabsAppearance,
  NavigatorType,
  RouteDefinition,
  StackImplementation,
  StackScreenOptions,
} from '../navigator.js';

import type { CustomNavigatorRegistry } from './extensions.js';
import type { NavigatorDependencyRequirement } from './generation.js';
import type { MasterDetailRelationship } from './masterDetail.js';

export interface ResolvedHeadlessTabsPresentation {
  presentation: ResolvedTabsPresentation;
  appearance?: HeadlessTabsAppearance;
  customPresentationId?: string;
}

export type ResolvedTabsImplementation = 'headless' | 'javascript' | 'native';

export type ResolvedTabsPresentation = 'bottom' | 'custom' | 'rail' | 'sidebar' | 'top';

/**
 * Disposable adapter plan for a `tabs` topology.
 *
 * The implementation selects the Router runtime. Presentation only selects its visual chrome and
 * never creates another route topology.
 */
export interface TabsNavigatorPlan {
  exportName: string;
  implementation: ResolvedTabsImplementation;
  module: ExpoRouterNavigatorModule;
  stability: NavigatorApiStability;
  appearance?: HeadlessTabsAppearance;
  bottomAccessoryScreenId?: string;
  customPresentationId?: string;
  minimizeBehavior?: 'automatic' | 'never' | 'onScrollDown' | 'onScrollUp';
  presentation?: ResolvedTabsPresentation;
  presentations?: Readonly<Record<NavigatorResponsiveSize, ResolvedTabsPresentation>>;
}

export interface CreateNavigatorPlanOptions {
  expoRouterVersion: string;
  platform: NavigatorRuntimePlatform;
  customNavigators?: CustomNavigatorRegistry;
  responsiveSize?: NavigatorResponsiveSize;
}

export type ExpoRouterNavigatorModule =
  | 'expo-router'
  | 'expo-router/drawer'
  | 'expo-router/js-stack'
  | 'expo-router/js-tabs'
  | 'expo-router/js-top-tabs'
  | 'expo-router/ui'
  | 'expo-router/unstable-native-tabs'
  | 'expo-router/unstable-split-view';

export type NavigatorAdapterId =
  | 'custom'
  | 'drawer'
  | 'slot'
  | 'split-view'
  | 'stack.experimental'
  | 'stack.javascript'
  | 'stack.native'
  | 'tabs.headless'
  | 'tabs.javascript'
  | 'tabs.native';

export interface NavigatorAdapterPlan {
  id: NavigatorAdapterId;
  limitations: readonly string[];
  stability: NavigatorApiStability;
  support: NavigatorSupportStatus;
  exportName?: string;
  /** Built-in Expo Router entry point or an explicitly registered custom module. */
  module?: string;
}

export type NavigatorApiStability = 'alpha' | 'stable';

export type NavigatorCapabilityId = string;

export interface NavigatorDiagnostic {
  code: string;
  message: string;
  path: string;
  severity: 'error' | 'warning';
}

export interface NavigatorNodePlan {
  adapter: NavigatorAdapterPlan;
  pointer: string;
  routes: readonly NavigatorRoutePlan[];
  type: NavigatorType;
  custom?: {
    navigatorId: string;
    config?: CustomNavigatorNode['config'];
  };
  drawer?: {
    options?: DrawerNavigatorOptions;
  };
  initialRouteName?: string;
  masterDetail?: MasterDetailRelationship;
  splitView?: {
    columns: {
      primary: string;
      supplementary?: string;
    };
    inspector?: string;
    topColumnForCollapsing?: 'primary' | 'secondary' | 'supplementary';
  };
  stack?: {
    implementation: StackImplementation;
    options?: StackScreenOptions;
  };
  tabs?: TabsNavigatorPlan;
}

export interface NavigatorPlan {
  capabilityIds: readonly NavigatorCapabilityId[];
  context: NavigatorValidationContext;
  dependencies: readonly NavigatorDependencyRequirement[];
  diagnostics: readonly NavigatorDiagnostic[];
  root: NavigatorNodePlan;
  support: NavigatorSupportStatus;
}

export type NavigatorResponsiveSize = 'compact' | 'expanded' | 'medium';

export interface NavigatorRoutePlan {
  guards: readonly string[];
  name: string;
  expoRouterPath?: string;
  icon?: RouteDefinition['icon'];
  label?: string;
  navigator?: NavigatorNodePlan;
  path?: string;
  primaryNavigation?: RouteDefinition['primaryNavigation'];
  screenId?: string;
  showInPrimaryNavigation?: boolean;
  stackOptions?: StackScreenOptions;
}

export type NavigatorRuntimePlatform = 'android' | 'ios' | 'web';

export type NavigatorSupportStatus = 'supported' | 'testing-only' | 'unsupported';

export interface NavigatorValidationContext {
  expoRouterVersion: string;
  platform: NavigatorRuntimePlatform;
}
