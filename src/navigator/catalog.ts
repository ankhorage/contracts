import type {
  HeadlessTabsPresentation,
  JavaScriptTabsPresentation,
  NavigatorPreset,
  NavigatorType,
  StackPresentation,
} from '../navigator.js';

import type { NavigatorDependencyRequirement } from './generation.js';
import type {
  NavigatorApiStability,
  NavigatorCapabilityId,
  NavigatorRuntimePlatform,
  NavigatorSupportStatus,
} from './planning.js';

export type NavigatorVerificationKind =
  | 'browser'
  | 'build'
  | 'dependency'
  | 'device'
  | 'export'
  | 'format'
  | 'generation'
  | 'install'
  | 'lint'
  | 'simulator'
  | 'structural'
  | 'typescript';

export type NavigatorVerificationStatus = 'unverified' | 'verified';

export type NavigatorImplementation = 'experimental' | 'headless' | 'javascript' | 'native';

export type NavigatorPresentation =
  | 'three-column'
  | 'two-column'
  | HeadlessTabsPresentation
  | JavaScriptTabsPresentation
  | StackPresentation;

export interface NavigatorCapabilityVerification {
  kind: NavigatorVerificationKind;
  status: NavigatorVerificationStatus;
}

export interface NavigatorCapabilityTarget {
  platform: NavigatorRuntimePlatform;
  support: NavigatorSupportStatus;
  verification: readonly NavigatorCapabilityVerification[];
}

export interface NavigatorCapabilityRequirement {
  description: string;
  id: string;
}

export interface NavigatorCapabilityDescriptor {
  dependencies: readonly NavigatorDependencyRequirement[];
  id: NavigatorCapabilityId;
  incompatibilities: readonly NavigatorCapabilityId[];
  limitations: readonly string[];
  requirements: readonly NavigatorCapabilityRequirement[];
  stability: NavigatorApiStability;
  targets: readonly NavigatorCapabilityTarget[];
  topology: NavigatorType;
  implementation?: NavigatorImplementation;
  presentation?: NavigatorPresentation;
}

export interface NavigatorPresetDescriptor {
  description: string;
  id: NavigatorPreset;
  topology: readonly NavigatorType[];
}

export interface NavigatorCatalog {
  capabilities: readonly NavigatorCapabilityDescriptor[];
  presets: readonly NavigatorPresetDescriptor[];
}
