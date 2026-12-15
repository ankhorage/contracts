import type {
  NavigatorCapabilityId,
  NavigatorDiagnostic,
  NavigatorPlan,
  NavigatorSupportStatus,
} from './planning.js';

export interface NavigatorGeneratedFile {
  contents: string;
  path: string;
}

export interface NavigatorGenerationBindings {
  guards: Readonly<Record<string, NavigatorScreenModule>>;
  screens: Readonly<Record<string, NavigatorScreenModule>>;
  brandingMediaResolver?: NavigatorScreenModule;
  iconSourceResolver?: NavigatorScreenModule;
  tabPresentations?: Readonly<Record<string, NavigatorScreenModule>>;
  themeRoleResolver?: NavigatorScreenModule;
}

export interface NavigatorDependencyRequirement {
  kind: 'dependency' | 'peerDependency';
  packageName: string;
  versionRange: string;
}

export interface NavigatorGenerationResult {
  capabilityIds: readonly NavigatorCapabilityId[];
  dependencies: readonly NavigatorDependencyRequirement[];
  diagnostics: readonly NavigatorDiagnostic[];
  files: readonly NavigatorGeneratedFile[];
  plan: NavigatorPlan;
  support: NavigatorSupportStatus;
}

/** Options for placing Navigator-owned files inside a consumer-owned Expo Router app shell. */
export interface NavigatorGenerationOptions {
  /** Emit routed screen re-export modules in addition to layouts. Defaults to true. */
  includeScreenFiles?: boolean;
  /** Directory that receives the root navigator layout. Must be `src/app` or one of its safe descendants. */
  rootDirectory?: string;
  /** Static module binding for the component that wraps only the root navigator layout. */
  rootLayoutWrapper?: NavigatorScreenModule;
  /** Emit the canonical Expo Router root route that redirects to the root navigator's configured initial route. */
  rootRedirect?: true;
}

export interface NavigatorScreenModule {
  exportName: string;
  module: string;
}
