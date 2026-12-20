import { isStringArray } from '@ankhorage/utility/array';
import { isRecord, isRecordOf } from '@ankhorage/utility/object';
import { isNonEmptyString, isOptionalString } from '@ankhorage/utility/string';

import { AUTH_OAUTH_PROVIDER_IDS } from '../auth.js';
import { isIconSpec } from '../icon.js';
import {
  AUTH_PROFILE_CREATE_STRATEGIES,
  AUTH_PROFILE_PRIMARY_KEY_STRATEGIES,
  AUTH_PROFILE_UPDATE_STRATEGIES,
  AUTH_SCOPES,
  AUTH_SIGN_IN_IDENTIFIERS,
  AUTH_SIGN_UP_POLICIES,
} from '../types.js';
import type { InfraAuthSpec } from '../types/infraManifest.js';

import { isInfraShape } from './isInfraShape.js';

/*** Preserve application auth configuration while rejecting nested authorization and unknown providers. */
export function isInfraAuthSpec(value: unknown): value is InfraAuthSpec {
  return isCognitoAuthSpec(value) || isProvisionedAuthSpec(value);
}

/*** Validate the existing User Pool selection without treating Cognito as provisioned Infra. */
function isCognitoAuthSpec(
  value: unknown,
): value is Extract<InfraAuthSpec, { provider: 'cognito' }> {
  return (
    isInfraShape(value, {
      provider: (provider) => provider === 'cognito',
      clientId: isNonEmptyString,
      region: isNonEmptyString,
      userPoolId: isNonEmptyString,
      hostedDomain: (domain) => domain === undefined || isNonEmptyString(domain),
      redirectUris: (uris) =>
        uris === undefined || (isStringArray(uris) && uris.every(isNonEmptyString)),
      providers: (providers) =>
        providers === undefined ||
        (isRecord(providers) && Object.values(providers).every(isNonEmptyString)),
      scopes: (scopes) =>
        scopes === undefined || (isStringArray(scopes) && scopes.every(isNonEmptyString)),
      ...getAuthConfigurationFields(),
    }) && hasCompleteCognitoOAuthConfig(value)
  );
}

/*** Require the hosted-domain and redirect URI pair whenever Cognito OAuth metadata is selected. */
function hasCompleteCognitoOAuthConfig(value: unknown): boolean {
  if (!isRecord(value)) return false;
  const hasOAuth =
    value.hostedDomain !== undefined ||
    value.redirectUris !== undefined ||
    value.providers !== undefined ||
    value.scopes !== undefined;
  return (
    !hasOAuth ||
    (isNonEmptyString(value.hostedDomain) &&
      Array.isArray(value.redirectUris) &&
      value.redirectUris.length > 0)
  );
}

/*** Return the shared, provider-neutral authentication configuration field validators. */
function getAuthConfigurationFields() {
  return {
    scope: (scope: unknown) => scope === undefined || AUTH_SCOPES.some((item) => item === scope),
    flow: (flow: unknown) => flow === undefined || isAuthFlow(flow),
    signIn: (signIn: unknown) =>
      signIn === undefined ||
      isInfraShape(signIn, {
        identifiers: (ids) =>
          Array.isArray(ids) &&
          ids.every((id) => AUTH_SIGN_IN_IDENTIFIERS.some((item) => item === id)),
      }),
    signUp: (signUp: unknown) => signUp === undefined || isAuthSignUp(signUp),
    profile: (profile: unknown) => profile === undefined || isAuthProfile(profile),
  };
}

/*** Preserve provisioned application auth configuration and reject unknown providers. */
function isProvisionedAuthSpec(
  value: unknown,
): value is Exclude<InfraAuthSpec, { provider: 'cognito' }> {
  return isInfraShape(value, {
    provider: (provider) => provider === 'supabase' || provider === 'neon',
    ...getAuthConfigurationFields(),
    oauth: (oauth) => oauth === undefined || isAuthOAuth(oauth),
  });
}

/*** Auth routing intent stays separate from provider-runtime callbacks and Navigator topology. */
function isAuthFlow(value: unknown): boolean {
  return isInfraShape(value, {
    signInRoute: (route) => typeof route === 'string',
    postSignInRoute: (route) => typeof route === 'string',
    signUpRoute: isOptionalString,
    signOutRoute: isOptionalString,
    forgotPasswordRoute: isOptionalString,
    otpRoute: isOptionalString,
    unauthorizedRoute: isOptionalString,
  });
}

/*** Validate sign-up field intent using the existing application auth contract. */
function isAuthSignUp(value: unknown): boolean {
  return isInfraShape(value, {
    requiredFields: isStringArray,
    optionalFields: (fields) => fields === undefined || isStringArray(fields),
    signUpPolicy: (policy) =>
      policy === undefined || AUTH_SIGN_UP_POLICIES.some((item) => item === policy),
  });
}

/*** OAuth references contain no credential payload. Custom OAuth identities remain application-owned. */
function isAuthOAuth(value: unknown): boolean {
  return isInfraShape(value, {
    enabled: (enabled) => typeof enabled === 'boolean',
    callbackRoute: (route) => typeof route === 'string',
    providers: (providers) => Array.isArray(providers) && providers.every(isAuthOAuthProvider),
  });
}

/*** Validate OAuth display/config metadata, preserving explicitly extensible OAuth provider IDs. */
function isAuthOAuthProvider(value: unknown): boolean {
  return isInfraShape(value, {
    id: (id) =>
      typeof id === 'string' &&
      (AUTH_OAUTH_PROVIDER_IDS.some((item) => item === id) || id.length > 0),
    label: isOptionalString,
    enabled: (value) => value === undefined || typeof value === 'boolean',
    scopes: (scopes) => scopes === undefined || isStringArray(scopes),
    queryParams: (params) =>
      params === undefined || isRecordOf(params, (entry) => typeof entry === 'string'),
    icon: (icon) => icon === undefined || isIconSpec(icon),
    credentialsRef: isOptionalString,
  });
}

/*** Validate profile provisioning choices without inventing a new application profile model. */
function isAuthProfile(value: unknown): boolean {
  return isInfraShape(value, {
    fields: isStringArray,
    table: isOptionalString,
    primaryKey: (key) =>
      key === undefined || AUTH_PROFILE_PRIMARY_KEY_STRATEGIES.some((item) => item === key),
    createStrategy: (strategy) =>
      strategy === undefined || AUTH_PROFILE_CREATE_STRATEGIES.some((item) => item === strategy),
    updateStrategy: (strategy) =>
      strategy === undefined || AUTH_PROFILE_UPDATE_STRATEGIES.some((item) => item === strategy),
  });
}
