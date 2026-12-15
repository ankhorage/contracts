import type { CustomNavigatorNode } from '../navigator.js';

import type { NavigatorApiStability, NavigatorRuntimePlatform } from './planning.js';
export interface CustomNavigatorConfigIssue {
  code: string;
  message: string;
  path?: string;
}

export interface CustomNavigatorRegistration {
  readonly exportName: string;
  readonly id: string;
  readonly integration: 'expo-router-standard';
  readonly module: string;
  readonly platforms: readonly NavigatorRuntimePlatform[];
  readonly router: 'stack' | 'tab';
  readonly stability: NavigatorApiStability;
  readonly validateConfig: (
    config: CustomNavigatorNode['config'],
  ) => readonly CustomNavigatorConfigIssue[];
}

export type CustomNavigatorRegistry = Readonly<Record<string, CustomNavigatorRegistration>> & {
  readonly [CUSTOM_NAVIGATOR_REGISTRY]: true;
};

declare const CUSTOM_NAVIGATOR_REGISTRY: unique symbol;
