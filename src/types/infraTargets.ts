import type { InfraControlPlaneCredentialRef } from './infraSecrets.js';

/** Portable runtime target state contains credential identity only, never resolved values. */
export type InfraComputeTarget = {
  readonly architecture: 'amd64' | 'arm64';
  readonly id: string;
  readonly os: 'darwin' | 'linux' | 'windows';
} & (
  | {
      readonly credential: InfraControlPlaneCredentialRef;
      readonly host: string;
      /** Expected host key supplied by the compute owner; runtimes must verify host authenticity. */
      readonly hostKeyFingerprint: string;
      readonly kind: 'ssh-host';
      readonly port: number;
      readonly user: string;
    }
  | { readonly kind: 'local-host' }
);
