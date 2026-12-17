import { describe, expect, it } from 'bun:test';

import { type InfraEnvironmentSpec, isInfraEnvironmentSpec, parseInfraManifest } from './infra';

const local = {
  deployment: { compute: { provider: 'local' }, runtime: { provider: 'minikube' } },
} as const satisfies InfraEnvironmentSpec;

const secret = (key: string) =>
  ({
    source: 'secret-store',
    projectId: 'project',
    environment: 'production',
    ref: 'smtp',
    key,
  }) as const;

const smtp = {
  transport: 'smtp',
  host: 'smtp.example.ch',
  port: 587,
  encryption: 'starttls',
  sender: { address: 'no-reply@example.ch', name: 'Example' },
  credentials: {
    username: secret('username'),
    password: { name: 'smtp-password', source: 'control-plane' },
  },
} as const satisfies InfraEnvironmentSpec['mail'];

describe('Infra mail transport selection', () => {
  it('accepts local capture and SMTP with secret references', () => {
    expect(isInfraEnvironmentSpec({ ...local, mail: { transport: 'capture' } })).toBe(true);
    expect(isInfraEnvironmentSpec({ ...local, mail: smtp })).toBe(true);
    expect(isInfraEnvironmentSpec(local)).toBe(true);
  });

  it('parses mail selection inside a manifest and survives serialization', () => {
    const manifest = { environments: { local: { ...local, mail: smtp } }, modules: {} };
    const parsed = parseInfraManifest(JSON.parse(JSON.stringify(manifest)));
    expect(parsed.ok).toBe(true);
  });

  it.each<unknown>([
    { transport: 'mailpit' },
    { transport: 'capture', port: 1025 },
    { ...smtp, credentials: { password: 'pass', username: 'user' } },
    { ...smtp, credentials: { ...smtp.credentials, password: { source: 'literal', value: 'x' } } },
    { ...smtp, credentials: { username: smtp.credentials.username } },
    { ...smtp, host: 'smtp://smtp.example.ch' },
    { ...smtp, host: 'smtp.example.ch:587' },
    { ...smtp, port: 0 },
    { ...smtp, port: 70000 },
    { ...smtp, encryption: 'none' },
    { ...smtp, sender: { address: 'Example <no-reply@example.ch>' } },
    { ...smtp, sender: { address: 'no-reply@example.ch', name: '' } },
    { ...smtp, password: 'plaintext' },
  ])('rejects malformed mail selection: %j', (mail) => {
    expect(isInfraEnvironmentSpec({ ...local, mail })).toBe(false);
  });
});
