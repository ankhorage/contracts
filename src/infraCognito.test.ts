import { describe, expect, it } from 'bun:test';

import {
  INFRA_ADAPTER_CATALOG,
  type InfraEnvironmentSpec,
  isInfraEnvironmentSpec,
  parseInfraManifest,
  validateInfraAdapterSelection,
} from './infra';

const cognitoEnvironment = {
  deployment: { compute: { provider: 'local' }, runtime: { provider: 'minikube' } },
  auth: {
    provider: 'cognito',
    clientId: 'public-client-id',
    region: 'eu-central-1',
    userPoolId: 'eu-central-1_example',
    hostedDomain: 'example.auth.eu-central-1.amazoncognito.com',
    redirectUris: ['example://auth/callback'],
    providers: { google: 'Google' },
    scopes: ['openid', 'email'],
    flow: { postSignInRoute: '/', signInRoute: '/sign-in' },
    signIn: { identifiers: ['email'] },
  },
} as const satisfies InfraEnvironmentSpec;

describe('existing Cognito User Pool configuration', () => {
  it('parses the public client selection without selecting an Infra adapter', () => {
    expect(isInfraEnvironmentSpec(cognitoEnvironment)).toBe(true);
    expect(
      parseInfraManifest({ environments: { local: cognitoEnvironment }, modules: {} }),
    ).toEqual({
      ok: true,
      value: { environments: { local: cognitoEnvironment }, modules: {} },
      diagnostics: [],
    });
    expect(
      validateInfraAdapterSelection(cognitoEnvironment, Object.values(INFRA_ADAPTER_CATALOG)),
    ).toEqual({
      ok: true,
      value: [INFRA_ADAPTER_CATALOG.local, INFRA_ADAPTER_CATALOG.minikube],
      diagnostics: [],
    });
  });

  it.each([
    { clientId: '' },
    { userPoolId: '' },
    { region: '' },
    { hostedDomain: '' },
    { redirectUris: [] },
    {
      hostedDomain: 'example.auth.eu-central-1.amazoncognito.com',
      redirectUris: ['example://auth/callback'],
      clientSecret: 'must-not-be-serialised',
    },
    { deviceKey: 'must-not-be-serialised' },
  ])('rejects invalid or sensitive configuration: %j', (override) => {
    expect(
      isInfraEnvironmentSpec({
        ...cognitoEnvironment,
        auth: { ...cognitoEnvironment.auth, ...override },
      }),
    ).toBe(false);
  });
});
