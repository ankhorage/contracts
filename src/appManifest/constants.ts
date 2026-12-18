import type { AppManifest } from '../types.js';

export const APP_MANIFEST_KEY_POLICY = {
  activeThemeId: 'required',
  activeThemeMode: 'optional',
  dataBindings: 'optional',
  dataSources: 'optional',
  deploy: 'optional',
  deviceAuthentication: 'optional',
  infra: 'required',
  localStores: 'optional',
  media: 'optional',
  metadata: 'required',
  navigator: 'required',
  repository: 'optional',
  requires: 'optional',
  screens: 'required',
  settings: 'required',
  splashScreen: 'optional',
  state: 'optional',
  statusBar: 'optional',
  themes: 'required',
} as const satisfies Record<keyof AppManifest, 'optional' | 'required'>;
