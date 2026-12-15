import type { AppEnvironmentId } from '../environments.js';

/** Bootstrap credentials cannot depend on the managed secret store being provisioned. */
export interface InfraControlPlaneCredentialRef {
  readonly name: string;
  readonly source: 'control-plane';
}

/** Privileged values are never serialized into manifests, ledgers or normal outputs. */
export interface InfraSecretReference {
  readonly environment: AppEnvironmentId;
  readonly key: string;
  readonly projectId: string;
  readonly ref: string;
  readonly source: 'secret-store';
}
