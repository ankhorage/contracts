export const APP_DEPLOY_TARGET_IDS = ['web', 'android', 'ios'] as const;

export type AppDeployTargetId = (typeof APP_DEPLOY_TARGET_IDS)[number];

export interface AppDeployProviderSelection {
  readonly build?: string;
  readonly publish?: string;
}

export interface AppDeployWebTargetConfig {
  readonly enabled: boolean;
  readonly providers?: AppDeployProviderSelection;
}

export interface AppDeployAndroidTargetConfig {
  readonly enabled: boolean;
  readonly package: string;
  readonly providers?: AppDeployProviderSelection;
  /** Stable application URI scheme used for target-aware deep links such as OAuth callbacks. */
  readonly scheme?: string;
}

export interface AppDeployIosTargetConfig {
  readonly bundleIdentifier: string;
  readonly enabled: boolean;
  readonly providers?: AppDeployProviderSelection;
  /** Stable application URI scheme used for target-aware deep links such as OAuth callbacks. */
  readonly scheme?: string;
}

export interface AppDeployTargets {
  readonly android?: AppDeployAndroidTargetConfig;
  readonly ios?: AppDeployIosTargetConfig;
  readonly web?: AppDeployWebTargetConfig;
}

export interface AppDeployManifest {
  readonly targets: AppDeployTargets;
}

export { isAppDeployManifest } from './appManifest/deploy.js';
