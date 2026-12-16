import type { SerializableValue } from './serializable.js';

/** Portable serializable attributes that a trusted host supplies for an authorization decision. */
export type AuthorizationAttributes = Readonly<Record<string, SerializableValue>>;

/** Identify the authenticated and verified principal for one authorization decision. */
export interface AuthorizationPrincipal {
  readonly id: string;
  readonly attributes?: AuthorizationAttributes;
  readonly roles?: readonly string[];
}

/** Identify the resource against which an authorization action is evaluated. */
export interface AuthorizationResource {
  readonly id: string;
  readonly kind: string;
  readonly attributes?: AuthorizationAttributes;
}

/** Describe the provider-neutral authorization input resolved by a trusted host. */
export interface AuthorizationDecisionRequest {
  readonly action: string;
  readonly principal: AuthorizationPrincipal;
  readonly resource: AuthorizationResource;
  readonly context?: AuthorizationAttributes;
}

/** State the closed, explicit outcome of one authorization decision. */
export interface AuthorizationDecision {
  readonly effect: 'allow' | 'deny';
}
