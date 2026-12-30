import { hasOnlyKeys, isRecord } from '@ankhorage/utility/object';

import { isBindingFederatedSearch } from './isBindingFederatedSearch.js';

/*** Validate a federated search or a request for the next page of a retained search result. */
export function isBindingSearchTarget(value: unknown): boolean {
  if (!isRecord(value) || !('continueSearch' in value)) return isBindingFederatedSearch(value);
  return (
    hasOnlyKeys(value, ['continueSearch']) &&
    typeof value.continueSearch === 'string' &&
    value.continueSearch.length > 0
  );
}
