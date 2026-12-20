import { expect, it } from 'bun:test';

import type { AppEnvironmentId } from './environments';
import type { INFRA_ADAPTER_CATALOG } from './infra';
import type {
  InfraAdapterDescriptor,
  InfraAuthSpec,
  InfraAuthzSpec,
  InfraComputeAdapter,
  InfraComputeSnapshot,
  InfraControlPlaneCredentialRef,
  InfraCredentialPort,
  InfraDatabaseSpec,
  InfraDeploymentSpec,
  InfraDestroyRequest,
  InfraExecutionContext,
  InfraGraphDatabaseSpec,
  InfraManifest,
  InfraObjectStorageSpec,
  InfraOutput,
  InfraResult,
  InfraRuntimeAdapter,
  InfraRuntimeDesiredState,
  InfraRuntimeProviderId,
  InfraServiceAdapter,
} from './infra';
import type { AppStateSpec } from './state';

type Assignable<T, U> = [T] extends [U] ? true : false;
interface Deployment<C, R> {
  readonly compute: C;
  readonly runtime: R;
}
interface Local {
  readonly provider: 'local';
}
interface Hetzner {
  readonly location: 'nbg1';
  readonly provider: 'hetzner';
}
interface Ec2 {
  readonly ami: 'ami-0123456789abcdef0';
  readonly architecture: 'x86_64';
  readonly instanceType: 't3.large';
  readonly provider: 'ec2';
  readonly region: 'eu-central-1';
  readonly securityGroupIds: readonly ['sg-0123456789abcdef0'];
  readonly ssh: {
    readonly authorizedCidrs: readonly ['203.0.113.10/32'];
    readonly credentials: { readonly name: 'AWS_EC2_SSH'; readonly source: 'control-plane' };
    readonly hostKeyFingerprint: 'SHA256:expected-host-key';
    readonly keyName: 'project-production';
  };
  readonly subnetId: 'subnet-0123456789abcdef0';
  readonly vpcId: 'vpc-0123456789abcdef0';
}
interface S3 {
  readonly bucket: 'ankhorage-assets';
  readonly credentials: { readonly name: 'AWS_S3'; readonly source: 'control-plane' };
  readonly provider: 's3';
  readonly region: 'eu-central-1';
}
interface Runtime<P extends InfraRuntimeProviderId> {
  readonly provider: P;
}

it('compiles the entire deployment matrix with exact assignability', () => {
  const matrix: readonly [
    Assignable<Deployment<Local, Runtime<'minikube'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Local, Runtime<'k3s'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Local, Runtime<'docker-compose'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Hetzner, Runtime<'minikube'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Hetzner, Runtime<'k3s'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Hetzner, Runtime<'docker-compose'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Ec2, Runtime<'k3s'>>, InfraDeploymentSpec>,
    Assignable<Deployment<Ec2, Runtime<'docker-compose'>>, InfraDeploymentSpec>,
    Assignable<Deployment<{ provider: 'gcp' }, { provider: 'ecs' }>, InfraDeploymentSpec>,
    Assignable<Deployment<Hetzner, { provider: 'eks' }>, InfraDeploymentSpec>,
    Assignable<Deployment<{ provider: 'hetzner' }, Runtime<'k3s'>>, InfraDeploymentSpec>,
    Assignable<Deployment<{ provider: string }, { provider: string }>, InfraDeploymentSpec>,
  ] = [true, true, true, false, true, true, true, true, false, false, false, false];
  expect(matrix).toEqual([
    true,
    true,
    true,
    false,
    true,
    true,
    true,
    true,
    false,
    false,
    false,
    false,
  ]);
});

it('closes environment, app-state, bootstrap and privileged-output boundaries', () => {
  const closed: readonly [
    Assignable<'staging', AppEnvironmentId>,
    Assignable<
      { persistence: { paths: ['workspace.currentProject'] }; provider: 'legend' },
      AppStateSpec
    >,
    Assignable<{ provider: 'custom' }, AppStateSpec>,
    Assignable<{ ref: string; source: 'secret-store' }, InfraControlPlaneCredentialRef>,
    Assignable<{ modules: [] }, InfraManifest>,
    Assignable<{ environment: 'production'; projectId: string }, InfraDestroyRequest>,
    Assignable<
      Omit<InfraAdapterDescriptor<'supabase'>, 'package'> & { package: '@ankhorage/db-supabase' },
      InfraAdapterDescriptor
    >,
    Assignable<
      Omit<Extract<InfraOutput, { visibility: 'secret' }>, 'value'> & { value: string },
      InfraOutput
    >,
  ] = [false, true, false, false, false, false, false, false];
  expect(closed).toEqual([false, true, false, false, false, false, false, false]);
});

it('rejects open or fictional service providers while accepting the closed S3 selection', () => {
  const providers: readonly [
    Assignable<{ provider: string }, InfraAuthSpec>,
    Assignable<{ kind: 'RBAC'; provider: 'native' }, InfraAuthzSpec>,
    Assignable<{ provider: 'auto' }, InfraObjectStorageSpec>,
    Assignable<{ provider: 's3' }, InfraObjectStorageSpec>,
    Assignable<S3, InfraObjectStorageSpec>,
  ] = [false, false, false, false, true];
  expect(providers).toEqual([false, false, false, false, true]);
});

it('keeps Neon database resources and its control-plane credential reference in the canonical contract', () => {
  const neon: InfraDatabaseSpec = {
    provider: 'neon',
    project: {
      name: 'zefix-leads',
      regionId: 'aws-eu-central-1',
      credentials: { name: 'NEON_API_KEY', source: 'control-plane' },
    },
    branch: { name: 'production' },
    database: { name: 'leads' },
    role: { name: 'lead_writer' },
  };
  const descriptor: InfraServiceAdapter['descriptor'] = {
    id: 'neon',
    package: '@ankhorage/infra-neon',
    kind: 'service',
    configVersion: 1,
    capabilities: ['database', 'auth'],
    targets: [],
    dependencies: [],
  };
  expect([neon.provider, descriptor.id]).toEqual(['neon', 'neon']);
});

it('keeps graph database providers separate from relational database selection', () => {
  const graph: InfraGraphDatabaseSpec = {
    provider: 'neo4j',
    endpoint: 'https://acquisition.databases.neo4j.io',
    credentials: {
      environment: 'production',
      key: 'credentials',
      projectId: 'acquisition',
      ref: 'graph/neo4j',
      source: 'secret-store',
    },
  };
  const descriptor: InfraServiceAdapter['descriptor'] = {
    id: 'neo4j',
    package: '@ankhorage/neo4j',
    kind: 'service',
    configVersion: 1,
    capabilities: ['graphDatabase'],
    targets: [],
    dependencies: [],
  };
  expect([graph.provider, descriptor.id]).toEqual(['neo4j', 'neo4j']);
});

it('keeps the verified HydraDB engine and statement atomicity in the portable graph contract', () => {
  const graph: InfraGraphDatabaseSpec = {
    provider: 'hydradb',
    endpoint: 'https://hydradb.internal.example',
    credentials: {
      environment: 'production',
      key: 'credentials',
      projectId: 'acquisition',
      ref: 'graph/hydradb',
      source: 'secret-store',
    },
    cypherEngine: 'datafusion',
    mutationAtomicity: 'statement',
  };
  const descriptor: InfraServiceAdapter['descriptor'] = {
    id: 'hydradb',
    package: '@ankhorage/infra-hydradb',
    kind: 'service',
    configVersion: 1,
    capabilities: ['graphDatabase'],
    targets: [],
    dependencies: ['workloads'],
  };
  expect([graph.provider, descriptor.id]).toEqual(['hydradb', 'hydradb']);
});

it('requires resolved outputs at the runtime desired-state boundary', () => {
  interface RuntimeInput {
    readonly selection: { readonly provider: 'minikube' };
    readonly targets: readonly [];
    readonly workloads: readonly [];
  }
  const outputBoundary: readonly [
    Assignable<RuntimeInput, InfraRuntimeDesiredState<'minikube'>>,
    Assignable<RuntimeInput & { readonly availableOutputs: readonly [] }, InfraRuntimeDesiredState>,
  ] = [false, true];

  expect(outputBoundary).toEqual([false, true]);
});

it('requires runtime desired state for every target-dependent lifecycle operation', () => {
  type Adapter = InfraRuntimeAdapter<'docker-compose'>;
  type Desired = InfraRuntimeDesiredState<'docker-compose'>;

  const lifecycleBoundary: readonly [
    Assignable<Parameters<Adapter['statusAsync']>, [context: unknown, desired: Desired]>,
    Assignable<Parameters<Adapter['suspendAsync']>, [context: unknown, desired: Desired]>,
    Assignable<
      Parameters<Adapter['destroyAsync']>,
      [context: unknown, desired: Desired, request: InfraDestroyRequest]
    >,
  ] = [true, true, true];

  expect(lifecycleBoundary).toEqual([true, true, true]);
});

it('requires read-only compute discovery separately from mutating ensure', () => {
  type Adapter = InfraComputeAdapter<'local'>;

  const computeBoundary: readonly [
    Assignable<Awaited<ReturnType<Adapter['inspectAsync']>>, InfraResult<InfraComputeSnapshot>>,
    Assignable<Awaited<ReturnType<Adapter['ensureAsync']>>, InfraResult<InfraComputeSnapshot>>,
  ] = [true, true];

  expect(computeBoundary).toEqual([true, true]);
});

it('shares one generic credential port and optional service preparation lifecycle', () => {
  type CredentialBundle = Readonly<Record<string, string>>;
  type Service = InfraServiceAdapter;

  const boundary: readonly [
    Assignable<typeof INFRA_ADAPTER_CATALOG.s3, Service['descriptor']>,
    Assignable<InfraExecutionContext['credentials'], InfraCredentialPort>,
    Assignable<
      Awaited<ReturnType<InfraCredentialPort['findAsync']>>,
      InfraResult<CredentialBundle | null>
    >,
    Assignable<
      Awaited<ReturnType<InfraCredentialPort['resolveAsync']>>,
      InfraResult<CredentialBundle>
    >,
    Assignable<Awaited<ReturnType<InfraCredentialPort['persistAsync']>>, InfraResult<null>>,
    Assignable<
      Exclude<Service['prepareAsync'], undefined>,
      (context: InfraExecutionContext) => Promise<InfraResult<null>>
    >,
  ] = [true, true, true, true, true, true];

  expect(boundary).toEqual([true, true, true, true, true, true]);
});
