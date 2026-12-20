import type { ValueMap } from '@ankhorage/structure';

import type { DataSchema } from './data/schemas.js';
import type { AppDeployTargetId } from './deploy.js';
import type { AppEnvironmentId } from './environments.js';
import type { SecretRef } from './secrets.js';
import type { IconSpec } from './types.js';

export const AUTH_IDENTIFIER_KINDS = ['email', 'phone', 'username'] as const;
export type AuthIdentifierKind = (typeof AUTH_IDENTIFIER_KINDS)[number];

export const AUTH_SIGN_UP_FIELDS = [
  ...AUTH_IDENTIFIER_KINDS,
  'password',
  'displayName',
  'firstName',
  'lastName',
] as const;
export type KnownAuthSignUpField = (typeof AUTH_SIGN_UP_FIELDS)[number];
export type AuthSignUpField = KnownAuthSignUpField | (string & {});

export const AUTH_OAUTH_PROVIDER_IDS = [
  'apple',
  'azure',
  'bitbucket',
  'discord',
  'facebook',
  'figma',
  'github',
  'gitlab',
  'google',
  'kakao',
  'keycloak',
  'linkedin',
  'notion',
  'slack',
  'spotify',
  'twitch',
  'twitter',
  'workos',
  'zoom',
] as const;
export type KnownAuthOAuthProviderId = (typeof AUTH_OAUTH_PROVIDER_IDS)[number];
export type AuthOAuthProviderId = KnownAuthOAuthProviderId | (string & {});

export const AUTH_OAUTH_TRANSPORT_IDS = ['brokeredRedirect'] as const;
export type KnownAuthOAuthTransportId = (typeof AUTH_OAUTH_TRANSPORT_IDS)[number];
export type AuthOAuthTransportId = KnownAuthOAuthTransportId | (string & {});

export const AUTH_OAUTH_SETUP_FIELD_PERSISTENCE_KINDS = [
  'trustedCredential',
  'publicConfig',
] as const;
export type AuthOAuthSetupFieldPersistence =
  (typeof AUTH_OAUTH_SETUP_FIELD_PERSISTENCE_KINDS)[number];

export const AUTH_OAUTH_SETUP_FIELD_SENSITIVITIES = ['public', 'secret'] as const;
export type AuthOAuthSetupFieldSensitivity = (typeof AUTH_OAUTH_SETUP_FIELD_SENSITIVITIES)[number];

export const AUTH_OAUTH_SETUP_CALLBACK_ROLES = ['provider', 'app'] as const;
export type AuthOAuthSetupCallbackRole = (typeof AUTH_OAUTH_SETUP_CALLBACK_ROLES)[number];

export interface AuthOAuthSetupFieldRequirement {
  /** Adapter-owned stable key. The contract does not prescribe provider-specific field names. */
  readonly key: string;
  readonly kind: 'field';
  readonly label: string;
  readonly persistence: AuthOAuthSetupFieldPersistence;
  readonly required: boolean;
  readonly sensitivity: AuthOAuthSetupFieldSensitivity;
  readonly description?: string;
  /** Present only when a field belongs to one application target rather than the backend setup. */
  readonly target?: AppDeployTargetId;
}

export interface AuthOAuthSetupCallbackRequirement {
  readonly kind: 'callback';
  readonly label: string;
  readonly required: boolean;
  readonly role: AuthOAuthSetupCallbackRole;
  readonly description?: string;
  /** App callbacks may be target-specific; provider/backend callbacks normally omit this. */
  readonly target?: AppDeployTargetId;
}

export type AuthOAuthSetupRequirement =
  AuthOAuthSetupCallbackRequirement | AuthOAuthSetupFieldRequirement;

/**
 * Adapter-neutral description of the OAuth setup Studio or Doctor should surface for one
 * provider/transport/environment combination. It contains requirements only, never credential
 * values, tokens, callback authorization data, or other secret material.
 */
export interface AuthOAuthSetupPlan {
  readonly environment: AppEnvironmentId;
  readonly provider: AuthOAuthProviderId;
  readonly requirements: readonly AuthOAuthSetupRequirement[];
  /** Enabled application targets considered while deriving this plan. */
  readonly targets: readonly AppDeployTargetId[];
  readonly transport: AuthOAuthTransportId;
}

/** Backend-owned setup capabilities used by administration planning, separate from runtime OAuth. */
export interface AuthOAuthSetupCapabilities {
  readonly providers: readonly AuthOAuthProviderId[];
  readonly transports: readonly AuthOAuthTransportId[];
}

export interface AuthIdentifier {
  kind: AuthIdentifierKind;
  value: string;
}

export interface AuthFlowConfig {
  postSignInRoute: string;
  signInRoute: string;
  forgotPasswordRoute?: string;
  otpRoute?: string;
  signOutRoute?: string;
  signUpRoute?: string;
  unauthorizedRoute?: string;
}

export const DEFAULT_AUTH_FLOW = {
  forgotPasswordRoute: 'forgot-password',
  postSignInRoute: '/',
  signInRoute: 'sign-in',
  signOutRoute: 'sign-out',
  signUpRoute: 'sign-up',
  unauthorizedRoute: 'sign-in',
} as const satisfies AuthFlowConfig;

export function resolveAuthFlow(flow?: AuthFlowConfig): AuthFlowConfig {
  return { ...(flow ?? DEFAULT_AUTH_FLOW) };
}

export interface AuthSignInConfig {
  identifiers: AuthIdentifierKind[];
}

export interface AuthSignUpConfig {
  requiredFields: AuthSignUpField[];
  optionalFields?: AuthSignUpField[];
}

export interface AuthOAuthProviderConfig {
  id: AuthOAuthProviderId;
  /** Logical server-side secret reference; raw credentials must never be stored here. */
  credentialsRef?: SecretRef;
  enabled?: boolean;
  icon?: IconSpec;
  label?: string;
  queryParams?: Record<string, string>;
  scopes?: string[];
}

export interface AuthOAuthConfig {
  callbackRoute: string;
  enabled: boolean;
  providers: AuthOAuthProviderConfig[];
}

/**
 * Public client configuration for an existing Cognito User Pool.
 *
 * This declaration deliberately excludes AWS credentials, app-client secrets, tokens, device
 * keys, and store instances. Runtime packages compose those concerns from their own boundaries.
 */
export interface CognitoUserPoolConfig {
  readonly clientId: string;
  readonly region: string;
  readonly userPoolId: string;
  /** Present only when hosted OAuth is configured for the User Pool client. */
  readonly hostedDomain?: string;
  /** Present only when hosted OAuth is configured for the User Pool client. */
  readonly providers?: Readonly<Record<string, string>>;
  /** Present only when hosted OAuth is configured for the User Pool client. */
  readonly redirectUris?: readonly string[];
  /** Present only when hosted OAuth is configured for the User Pool client. */
  readonly scopes?: readonly string[];
}

export interface AuthProviderConfig {
  provider: string;
  signIn: AuthSignInConfig;
  oauth?: AuthOAuthConfig;
  otp?: {
    enabled: boolean;
  };
  passwordReset?: {
    enabled: boolean;
  };
  signUp?: AuthSignUpConfig;
}

export interface AuthUser {
  id: string;
  avatarUrl?: string;
  displayName?: string;
  email?: string;
  metadata?: Record<string, unknown>;
  phone?: string;
  username?: string;
}

export interface AuthSession {
  accessToken: string;
  user: AuthUser;
  expiresAt?: number;
  refreshToken?: string;
  tokenType?: string;
}

export interface AuthAdapterError {
  code: string;
  message: string;
  cause?: unknown;
}

export type AuthResult<TData = void> =
  | {
      error: AuthAdapterError;
      ok: false;
    }
  | {
      ok: true;
      data?: TData;
    };

export interface SignInInput {
  identifier: AuthIdentifier;
  metadata?: Record<string, unknown>;
  otp?: string;
  password?: string;
  redirectTo?: string;
}

export interface SignUpInput {
  identifier: AuthIdentifier;
  metadata?: Record<string, unknown>;
  password?: string;
  profile?: Record<string, unknown>;
  redirectTo?: string;
}

export interface SignOutInput {
  allDevices?: boolean;
}

export interface PasswordResetInput {
  identifier: AuthIdentifier;
  redirectTo?: string;
}

export interface VerifyOtpInput {
  identifier: AuthIdentifier;
  token: string;
  metadata?: Record<string, unknown>;
  redirectTo?: string;
}

/**
 * Portable schema sources for the provider-neutral auth/session values and operation payloads.
 *
 * They describe the existing serializable contracts only. Auth execution, capability catalogs,
 * adapter ports, and provider-specific configuration remain outside Contracts.
 */
export const AUTH_IDENTIFIER_SCHEMA = {
  type: 'object',
  required: ['kind', 'value'],
  properties: {
    kind: { type: 'string', enum: AUTH_IDENTIFIER_KINDS },
    value: { type: 'string' },
  },
} as const satisfies DataSchema;

export const AUTH_USER_SCHEMA = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string' },
    email: { type: 'string' },
    phone: { type: 'string' },
    username: { type: 'string' },
    displayName: { type: 'string' },
    avatarUrl: { type: 'string' },
    metadata: { type: 'object', additionalProperties: {} },
  },
} as const satisfies DataSchema;

export const AUTH_SESSION_SCHEMA = {
  type: 'object',
  required: ['accessToken', 'user'],
  properties: {
    accessToken: { type: 'string' },
    refreshToken: { type: 'string' },
    expiresAt: { type: 'number' },
    tokenType: { type: 'string' },
    user: AUTH_USER_SCHEMA,
  },
} as const satisfies DataSchema;

export const AUTH_ADAPTER_ERROR_SCHEMA = {
  type: 'object',
  required: ['code', 'message'],
  properties: {
    code: { type: 'string' },
    message: { type: 'string' },
    cause: {},
  },
} as const satisfies DataSchema;

export const SIGN_IN_INPUT_SCHEMA = {
  type: 'object',
  required: ['identifier'],
  properties: {
    identifier: AUTH_IDENTIFIER_SCHEMA,
    password: { type: 'string' },
    otp: { type: 'string' },
    redirectTo: { type: 'string' },
    metadata: { type: 'object', additionalProperties: {} },
  },
} as const satisfies DataSchema;

export const SIGN_UP_INPUT_SCHEMA = {
  type: 'object',
  required: ['identifier'],
  properties: {
    identifier: AUTH_IDENTIFIER_SCHEMA,
    password: { type: 'string' },
    profile: { type: 'object', additionalProperties: {} },
    redirectTo: { type: 'string' },
    metadata: { type: 'object', additionalProperties: {} },
  },
} as const satisfies DataSchema;

export const SIGN_OUT_INPUT_SCHEMA = {
  type: 'object',
  properties: { allDevices: { type: 'boolean' } },
} as const satisfies DataSchema;

export const PASSWORD_RESET_INPUT_SCHEMA = {
  type: 'object',
  required: ['identifier'],
  properties: {
    identifier: AUTH_IDENTIFIER_SCHEMA,
    redirectTo: { type: 'string' },
  },
} as const satisfies DataSchema;

export const VERIFY_OTP_INPUT_SCHEMA = {
  type: 'object',
  required: ['identifier', 'token'],
  properties: {
    identifier: AUTH_IDENTIFIER_SCHEMA,
    token: { type: 'string' },
    redirectTo: { type: 'string' },
    metadata: { type: 'object', additionalProperties: {} },
  },
} as const satisfies DataSchema;

export const AUTH_SUCCESS_SCHEMA = {
  type: 'object',
  required: ['ok'],
  properties: { ok: { const: true } },
} as const satisfies DataSchema;

export const AUTH_ERROR_RESULT_SCHEMA = {
  type: 'object',
  required: ['ok', 'error'],
  properties: {
    ok: { const: false },
    error: AUTH_ADAPTER_ERROR_SCHEMA,
  },
} as const satisfies DataSchema;

export const SIGN_IN_RESULT_SCHEMA = {
  oneOf: [
    {
      ...AUTH_SUCCESS_SCHEMA,
      properties: { ...AUTH_SUCCESS_SCHEMA.properties, data: AUTH_SESSION_SCHEMA },
    },
    AUTH_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const SIGN_UP_RESULT_SCHEMA = {
  oneOf: [
    {
      ...AUTH_SUCCESS_SCHEMA,
      properties: {
        ...AUTH_SUCCESS_SCHEMA.properties,
        data: { oneOf: [AUTH_SESSION_SCHEMA, AUTH_USER_SCHEMA] },
      },
    },
    AUTH_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const AUTH_VOID_RESULT_SCHEMA = {
  oneOf: [AUTH_SUCCESS_SCHEMA, AUTH_ERROR_RESULT_SCHEMA],
} as const satisfies DataSchema;

export const AUTH_SESSION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...AUTH_SUCCESS_SCHEMA,
      properties: { ...AUTH_SUCCESS_SCHEMA.properties, data: AUTH_SESSION_SCHEMA },
    },
    AUTH_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const AUTH_NULLABLE_SESSION_RESULT_SCHEMA = {
  oneOf: [
    {
      ...AUTH_SUCCESS_SCHEMA,
      properties: {
        ...AUTH_SUCCESS_SCHEMA.properties,
        data: { oneOf: [AUTH_SESSION_SCHEMA, { type: 'null' }] },
      },
    },
    AUTH_ERROR_RESULT_SCHEMA,
  ],
} as const satisfies DataSchema;

export const AUTH_OAUTH_ERROR_STAGES = [
  'start',
  'transport',
  'callback',
  'exchange',
  'session',
  'profile',
] as const;
export type AuthOAuthErrorStage = (typeof AUTH_OAUTH_ERROR_STAGES)[number];

export const AUTH_OAUTH_ERROR_CODES = [
  'oauth_unavailable',
  'provider_disabled',
  'provider_misconfigured',
  'invalid_redirect_uri',
  'authorization_failed',
  'authorization_attempt_not_found',
  'invalid_callback',
  'state_mismatch',
  'pkce_mismatch',
  'callback_already_completed',
  'code_exchange_failed',
  'network_error',
  'session_persistence_failed',
  'profile_creation_failed',
  'provider_error',
] as const;
export type AuthOAuthErrorCode = (typeof AUTH_OAUTH_ERROR_CODES)[number];

export interface AuthOAuthError extends AuthAdapterError {
  code: AuthOAuthErrorCode;
  recoverable: boolean;
  stage: AuthOAuthErrorStage;
  provider?: AuthOAuthProviderId;
}

export const AUTH_OAUTH_TRANSPORT_CANCELLATION_REASONS = [
  'user_cancelled',
  'browser_dismissed',
] as const;
export type AuthOAuthTransportCancellationReason =
  (typeof AUTH_OAUTH_TRANSPORT_CANCELLATION_REASONS)[number];

export const AUTH_OAUTH_CANCELLATION_REASONS = [
  ...AUTH_OAUTH_TRANSPORT_CANCELLATION_REASONS,
  'provider_denied',
] as const;
export type AuthOAuthCancellationReason = (typeof AUTH_OAUTH_CANCELLATION_REASONS)[number];

export const AUTH_OAUTH_TRANSPORT_ERROR_CODES = [
  'browser_unavailable',
  'transport_failed',
] as const;
export type AuthOAuthTransportErrorCode = (typeof AUTH_OAUTH_TRANSPORT_ERROR_CODES)[number];

export interface AuthOAuthTransportError {
  code: AuthOAuthTransportErrorCode;
  message: string;
  cause?: unknown;
}

export interface StartOAuthAuthorizationInput {
  provider: AuthOAuthProviderId;
  redirectUri: string;
  queryParams?: ValueMap<string, string>;
  scopes?: readonly string[];
}

export interface AuthOAuthAuthorizationRequest {
  attemptId: string;
  authorizationUrl: string;
  provider: AuthOAuthProviderId;
  redirectUri: string;
}

export type AuthOAuthStartResult =
  | {
      data: AuthOAuthAuthorizationRequest;
      ok: true;
    }
  | {
      error: AuthOAuthError;
      ok: false;
    };

export type AuthOAuthAuthorizationResponse =
  | {
      error: AuthOAuthTransportError;
      type: 'error';
    }
  | {
      reason: AuthOAuthTransportCancellationReason;
      type: 'cancelled';
    }
  | {
      type: 'callback';
      url: string;
    };

export interface CompleteOAuthAuthorizationInput {
  attemptId: string;
  response: AuthOAuthAuthorizationResponse;
}

export const AUTH_EMPTY_INPUT_SCHEMA = {
  type: 'object',
} as const satisfies DataSchema;

export const START_OAUTH_AUTHORIZATION_INPUT_SCHEMA = {
  type: 'object',
  required: ['provider', 'redirectUri'],
  properties: {
    provider: { type: 'string' },
    redirectUri: { type: 'string' },
    scopes: { type: 'array', items: { type: 'string' } },
    queryParams: { type: 'object', additionalProperties: { type: 'string' } },
  },
} as const satisfies DataSchema;

export const AUTH_OAUTH_AUTHORIZATION_REQUEST_SCHEMA = {
  type: 'object',
  required: ['attemptId', 'provider', 'authorizationUrl', 'redirectUri'],
  properties: {
    attemptId: { type: 'string' },
    provider: { type: 'string' },
    authorizationUrl: { type: 'string' },
    redirectUri: { type: 'string' },
  },
} as const satisfies DataSchema;

export const AUTH_OAUTH_ERROR_SCHEMA = {
  type: 'object',
  required: ['code', 'message', 'stage', 'recoverable'],
  properties: {
    code: { type: 'string', enum: AUTH_OAUTH_ERROR_CODES },
    message: { type: 'string' },
    cause: {},
    stage: { type: 'string', enum: AUTH_OAUTH_ERROR_STAGES },
    provider: { type: 'string' },
    recoverable: { type: 'boolean' },
  },
} as const satisfies DataSchema;

export const AUTH_OAUTH_START_RESULT_SCHEMA = {
  oneOf: [
    {
      type: 'object',
      required: ['ok', 'data'],
      properties: {
        ok: { const: true },
        data: AUTH_OAUTH_AUTHORIZATION_REQUEST_SCHEMA,
      },
    },
    {
      type: 'object',
      required: ['ok', 'error'],
      properties: {
        ok: { const: false },
        error: AUTH_OAUTH_ERROR_SCHEMA,
      },
    },
  ],
} as const satisfies DataSchema;

export const AUTH_OAUTH_AUTHORIZATION_RESPONSE_SCHEMA = {
  oneOf: [
    {
      type: 'object',
      required: ['type', 'url'],
      properties: { type: { const: 'callback' }, url: { type: 'string' } },
    },
    {
      type: 'object',
      required: ['type', 'reason'],
      properties: {
        type: { const: 'cancelled' },
        reason: { type: 'string', enum: AUTH_OAUTH_TRANSPORT_CANCELLATION_REASONS },
      },
    },
    {
      type: 'object',
      required: ['type', 'error'],
      properties: {
        type: { const: 'error' },
        error: {
          type: 'object',
          required: ['code', 'message'],
          properties: {
            code: { type: 'string', enum: AUTH_OAUTH_TRANSPORT_ERROR_CODES },
            message: { type: 'string' },
            cause: {},
          },
        },
      },
    },
  ],
} as const satisfies DataSchema;

export const COMPLETE_OAUTH_AUTHORIZATION_INPUT_SCHEMA = {
  type: 'object',
  required: ['attemptId', 'response'],
  properties: {
    attemptId: { type: 'string' },
    response: AUTH_OAUTH_AUTHORIZATION_RESPONSE_SCHEMA,
  },
} as const satisfies DataSchema;

export const AUTH_OAUTH_COMPLETION_RESULT_SCHEMA = {
  oneOf: [
    {
      type: 'object',
      required: ['ok', 'status', 'provider', 'session'],
      properties: {
        ok: { const: true },
        status: { const: 'authenticated' },
        provider: { type: 'string' },
        session: AUTH_SESSION_SCHEMA,
      },
    },
    {
      type: 'object',
      required: ['ok', 'status', 'provider', 'reason'],
      properties: {
        ok: { const: false },
        status: { const: 'cancelled' },
        provider: { type: 'string' },
        reason: { type: 'string', enum: AUTH_OAUTH_CANCELLATION_REASONS },
      },
    },
    {
      type: 'object',
      required: ['ok', 'status', 'error'],
      properties: {
        ok: { const: false },
        status: { const: 'error' },
        error: AUTH_OAUTH_ERROR_SCHEMA,
      },
    },
  ],
} as const satisfies DataSchema;

export type AuthOAuthCompletionResult =
  | {
      error: AuthOAuthError;
      ok: false;
      status: 'error';
    }
  | {
      ok: false;
      provider: AuthOAuthProviderId;
      reason: AuthOAuthCancellationReason;
      status: 'cancelled';
    }
  | {
      ok: true;
      provider: AuthOAuthProviderId;
      session: AuthSession;
      status: 'authenticated';
    };

export interface AuthOAuthCapabilities {
  /** Enabled providers for which start and callback completion are operational. */
  providers: readonly [AuthOAuthProviderId, ...AuthOAuthProviderId[]];
}

export interface AuthOAuthAdapter {
  readonly capabilities: AuthOAuthCapabilities;

  completeAuthorization(input: CompleteOAuthAuthorizationInput): Promise<AuthOAuthCompletionResult>;
  startAuthorization(input: StartOAuthAuthorizationInput): Promise<AuthOAuthStartResult>;
}

export interface AuthAdapterCapabilities {
  signInIdentifiers: AuthIdentifierKind[];
  supportsOtp: boolean;
  supportsPasswordReset: boolean;
  supportsSessionRefresh: boolean;
  supportsSignUp: boolean;
}

export interface AuthAdapter {
  readonly capabilities?: AuthAdapterCapabilities;
  /**
   * Presence is the canonical OAuth capability signal. When present, both authorization start and
   * callback completion are mandatory and operational for every advertised provider.
   */
  readonly oauth?: AuthOAuthAdapter;

  getSession(): Promise<AuthResult<AuthSession | null>>;
  signIn(input: SignInInput): Promise<AuthResult<AuthSession>>;
  signOut(input?: SignOutInput): Promise<AuthResult>;

  signUp(input: SignUpInput): Promise<AuthResult<AuthSession | AuthUser>>;
  refreshSession?(): Promise<AuthResult<AuthSession | null>>;

  requestPasswordReset?(input: PasswordResetInput): Promise<AuthResult>;
  verifyOtp?(input: VerifyOtpInput): Promise<AuthResult<AuthSession>>;
}
