import { isRecord } from '@ankhorage/utility/object';

import type { AppLocalStoresManifest } from '../localStores.js';

const LOCAL_STORE_ID_PATTERN = /^[a-z][a-z0-9-]*$/;
// Protected consumer keys are camelCase identifiers such as the canonical `authSession`.
const PROTECTED_CONSUMER_KEY_PATTERN = /^[a-z][a-zA-Z0-9-]*$/;
const PROVIDER_ID_PATTERN = /^(@[a-z0-9-]+\/)?[a-z0-9][a-z0-9-]*$/;
const PLATFORMS = new Set<string>(['android', 'ios', 'web']);
const ORDINARY_CONSUMERS = ['cache', 'settings', 'state'] as const;

/*** Return whether a value has exactly the allowed keys. */
function hasOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]): boolean {
  return Object.keys(value).every((key) => allowed.includes(key));
}

/*** Validate one provider selection as a bare identifier without executable or secret fields. */
function isProviderSelection(value: unknown): boolean {
  return (
    isRecord(value) &&
    hasOnlyKeys(value, ['provider']) &&
    typeof value.provider === 'string' &&
    PROVIDER_ID_PATTERN.test(value.provider)
  );
}

/*** Validate a named store: known protection and at least one platform-specific provider. */
function isLocalStoreSpec(value: unknown): boolean {
  if (!isRecord(value) || !hasOnlyKeys(value, ['protection', 'providers'])) return false;
  if (value.protection !== 'ordinary' && value.protection !== 'protected') return false;
  if (!isRecord(value.providers)) return false;
  const entries = Object.entries(value.providers);
  return (
    entries.length > 0 &&
    entries.every(
      ([platform, selection]) => PLATFORMS.has(platform) && isProviderSelection(selection),
    )
  );
}

/*** Validate a reference of the expected protection that targets an existing store of that protection. */
function isConsumerReference(
  value: unknown,
  protection: 'ordinary' | 'protected',
  stores: Record<string, unknown>,
): boolean {
  if (!isRecord(value) || !hasOnlyKeys(value, ['protection', 'store'])) return false;
  if (value.protection !== protection || typeof value.store !== 'string') return false;
  const target = Object.hasOwn(stores, value.store) ? stores[value.store] : undefined;
  return isRecord(target) && target.protection === protection;
}

/*** Validate ordinary and protected consumer references against the declared stores. */
function isLocalStoreConsumers(value: unknown, stores: Record<string, unknown>): boolean {
  if (!isRecord(value) || !hasOnlyKeys(value, [...ORDINARY_CONSUMERS, 'protected'])) return false;
  const ordinaryValid = Object.entries(value).every(
    ([key, reference]) =>
      key === 'protected' ||
      reference === undefined ||
      isConsumerReference(reference, 'ordinary', stores),
  );
  const { protected: protectedRefs } = value;
  return (
    ordinaryValid &&
    (protectedRefs === undefined ||
      (isRecord(protectedRefs) &&
        Object.entries(protectedRefs).every(
          ([id, reference]) =>
            PROTECTED_CONSUMER_KEY_PATTERN.test(id) &&
            isConsumerReference(reference, 'protected', stores),
        )))
  );
}

/*** Validate the serializable local store configuration of an AppManifest. */
export function isAppLocalStoresManifest(value: unknown): value is AppLocalStoresManifest {
  if (!isRecord(value) || !hasOnlyKeys(value, ['consumers', 'stores'])) return false;
  const { stores } = value;
  return (
    isRecord(stores) &&
    Object.entries(stores).every(
      ([id, spec]) => LOCAL_STORE_ID_PATTERN.test(id) && isLocalStoreSpec(spec),
    ) &&
    (value.consumers === undefined || isLocalStoreConsumers(value.consumers, stores))
  );
}
