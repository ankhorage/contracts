import type { AdapterId, CredentialId } from './ids.js';
import type { DataContractValue } from './values.js';

export type CredentialKind = 'apiKey' | 'basic' | 'bearer' | 'custom' | 'oauth2';

export interface CredentialRef {
  readonly id: CredentialId;
  readonly kind: CredentialKind | (string & {});
  readonly label?: string;
  readonly scope?: string;
}

export type AdapterKind = 'auth' | 'database' | 'storage' | 'transport' | (string & {});

export interface AdapterRef {
  readonly id: AdapterId;
  readonly kind: AdapterKind;
  readonly config?: DataContractValue;
  readonly exportName?: string;
  readonly packageName?: string;
}

export interface DatabaseAdapterRef extends AdapterRef {
  readonly kind: 'database';
}
