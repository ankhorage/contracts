import type { ValueMap } from '@ankhorage/structure';

import type {
  BindingDataPath,
  BindingDataPathAlternatives,
  BindingEventCollectionInvocationErrorDetail,
  BindingExpression,
  BindingInputMap,
  BindingInvocationSchedule,
  BindingLifecycleState,
  BindingValue,
} from './bindings.js';
import type { Capability } from './capability.js';

/***
 * One federated search over a single query input. `rules` are tried in order; the first rule whose
 * normalized query matches selects the providers. A blank query or an unmatched query dispatches
 * nothing and leaves the result `idle`.
 *
 * A `BindingSearchResult` is retained in the `result` slot and read with the capability reference
 * `{ capability: 'runtime.search', result, path? }`. Provider inputs read the normalized query with
 * `{ capability: 'runtime.search.query' }`.
 *
 * A filter is active unless its value is missing, null or an empty string. A provider that does not
 * declare every active filter is not dispatched and reports `skipped`; a filter is never dropped or
 * emulated.
 *
 * `rules[].providers` order is priority order. Records whose normalized `identity` values are equal
 * merge into one item: the highest-priority record supplies each field, and lower-priority records
 * only fill fields that are missing or null. Records without an identity never merge. Items keep
 * provider priority and then provider-native order; later pages merge into existing items or append.
 */
export interface BindingFederatedSearch {
  readonly identity: BindingSearchIdentity;
  readonly query: BindingExpression;
  readonly result: string;
  readonly rules: readonly BindingSearchRule[];
  readonly filters?: ValueMap<string, BindingExpression>;
  readonly schedule?: Omit<BindingInvocationSchedule, 'sequence'>;
}

/***
 * Requests the next page of the search retained in the named result slot, for every provider of its
 * current query that reports `hasMore`. Each provider advances independently.
 */
export interface BindingSearchContinuation {
  readonly continueSearch: string;
}

/*** The projected field that identifies the same record across providers. */
export interface BindingSearchIdentity {
  readonly field: string;
  readonly normalize?: BindingSearchNormalization;
}

/*** Literal substrings are removed first, then the transforms apply in their declared order. */
export interface BindingSearchNormalization {
  readonly remove?: readonly string[];
  readonly transforms?: readonly ('lowercase' | 'trim' | 'uppercase')[];
}

/***
 * One classification of the query. `pattern` is an ECMAScript Unicode-mode regular expression that
 * must match the whole normalized query. A rule without `pattern` matches every non-blank query.
 */
export interface BindingSearchRule {
  readonly id: string;
  readonly providers: readonly BindingSearchProvider[];
  readonly normalize?: BindingSearchNormalization;
  readonly pattern?: string;
}

/***
 * One provider capability, its input mapping and the projection of its output into the shared
 * collection. `items` is the output path of the record array; without it the output is the array.
 * `fields` and `fallbacks` map shared field names to record-relative paths, like a `project`
 * expression. `filters` maps each supported search filter to the input that receives its value.
 */
export interface BindingSearchProvider {
  readonly capability: Capability['id'];
  readonly fields: ValueMap<string, BindingDataPath>;
  readonly id: string;
  readonly fallbacks?: ValueMap<string, BindingDataPathAlternatives>;
  readonly filters?: ValueMap<string, string>;
  readonly input?: BindingInputMap;
  readonly items?: BindingDataPath;
  readonly pagination?: BindingSearchPagination;
}

/***
 * How one provider continues. `input` names the invocation input that receives the continuation. A
 * `cursor` is the opaque value at output path `next` and ends when it is missing, null or empty. A
 * `page` number starts at `start` and increments by one; an `offset` starts at zero and advances by
 * the number of records returned. Both end on an empty page.
 */
export type BindingSearchPagination =
  | { readonly input: string; readonly kind: 'cursor'; readonly next: BindingDataPath }
  | { readonly input: string; readonly kind: 'offset' }
  | { readonly input: string; readonly kind: 'page'; readonly start: number };

/***
 * The retained result of a federated search. `queryId` identifies the normalized query, matched rule
 * and active filter values; outcomes arriving for any other identity are stale and are discarded.
 *
 * `status` is `loading` while any provider is loading (earlier items remain). Once settled it is
 * `success` or `empty` when every provider succeeded, `partial` when only some did, and `error` when
 * none did. `idle` means no rule was dispatched.
 */
export interface BindingSearchResult {
  readonly hasMore: boolean;
  readonly items: readonly BindingSearchItem[];
  readonly providers: readonly BindingSearchProviderOutcome[];
  readonly query: string;
  readonly status: 'idle' | 'partial' | 'success' | BindingLifecycleState;
  readonly queryId?: string;
  readonly ruleId?: string;
}

/*** One merged record and the providers that contributed to it, in priority order. */
export interface BindingSearchItem {
  readonly sources: readonly string[];
  readonly value: ValueMap<string, BindingValue>;
  readonly identity?: string;
}

/***
 * The state of one provider for the current query. A failed page keeps `hasMore` when it can be
 * retried by continuing the search.
 */
export type BindingSearchProviderOutcome =
  | {
      readonly hasMore: boolean;
      readonly provider: string;
      readonly status: 'empty' | 'loading' | 'success';
    }
  | {
      readonly hasMore: boolean;
      readonly provider: string;
      readonly status: 'error';
      readonly error?: BindingEventCollectionInvocationErrorDetail;
    }
  | {
      readonly hasMore: false;
      readonly provider: string;
      readonly reason: 'unsupported-filter';
      readonly status: 'skipped';
    };
