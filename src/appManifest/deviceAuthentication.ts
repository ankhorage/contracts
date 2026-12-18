import { isRecord } from '@ankhorage/utility/object';

import { isAppLocalStoresManifest } from './localStores.js';

const POLICY_KEYS = [
  'appLock',
  'biometricSecurityLevel',
  'deviceCredentialFallback',
  'protectedSession',
];
const APP_LOCK_KEYS = ['backgroundTimeoutMs', 'launchLock'];
const PROTECTED_SESSION_CONSUMER = 'authSession';

/*** Return whether a value is absent or a boolean. */
function isOptionalBoolean(value: unknown): boolean {
  return value === undefined || typeof value === 'boolean';
}

/*** Validate the app lock policy: known keys and a nonnegative finite background timeout. */
function isAppLockPolicy(value: unknown): boolean {
  return (
    isRecord(value) &&
    Object.keys(value).every((key) => APP_LOCK_KEYS.includes(key)) &&
    isOptionalBoolean(value.launchLock) &&
    (value.backgroundTimeoutMs === undefined ||
      (typeof value.backgroundTimeoutMs === 'number' &&
        Number.isFinite(value.backgroundTimeoutMs) &&
        value.backgroundTimeoutMs >= 0))
  );
}

/*** Require a valid localStores manifest whose protected `authSession` reference exists. */
function hasProtectedSessionStore(localStores: unknown): boolean {
  return (
    isAppLocalStoresManifest(localStores) &&
    localStores.consumers?.protected !== undefined &&
    Object.hasOwn(localStores.consumers.protected, PROTECTED_SESSION_CONSUMER)
  );
}

/*** Validate the device authentication policy and its protected-session store reference. */
export function isDeviceAuthenticationPolicy(value: unknown, localStores: unknown): boolean {
  return (
    isRecord(value) &&
    Object.keys(value).every((key) => POLICY_KEYS.includes(key)) &&
    (value.appLock === undefined || isAppLockPolicy(value.appLock)) &&
    (value.biometricSecurityLevel === undefined ||
      value.biometricSecurityLevel === 'strong' ||
      value.biometricSecurityLevel === 'weak') &&
    isOptionalBoolean(value.deviceCredentialFallback) &&
    isOptionalBoolean(value.protectedSession) &&
    (value.protectedSession !== true || hasProtectedSessionStore(localStores))
  );
}
