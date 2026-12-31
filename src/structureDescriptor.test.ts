import { expect, test } from 'bun:test';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { isStructureDescriptorDocument, resolveStructure } from '@ankhorage/structure';

import {
  STRUCTURE_DESCRIPTOR,
  STRUCTURE_DESCRIPTOR_COMPILER_VERSION,
  STRUCTURE_DESCRIPTOR_FINGERPRINT,
} from './structure/generated.js';

interface PackageManifest {
  readonly dependencies?: Readonly<Record<string, string>>;
  readonly exports?: Readonly<Record<string, unknown>>;
}

const readManifestAsync = async (): Promise<PackageManifest> =>
  JSON.parse(await readFile(join(process.cwd(), 'package.json'), 'utf8')) as PackageManifest;

test('publishes a descriptor document that the Structure package accepts', () => {
  expect(isStructureDescriptorDocument(STRUCTURE_DESCRIPTOR)).toBe(true);
  expect(STRUCTURE_DESCRIPTOR.packageName).toBe('@ankhorage/contracts');
  expect(STRUCTURE_DESCRIPTOR_FINGERPRINT).toMatch(/^sha256:[0-9a-f]{64}$/u);
  expect(STRUCTURE_DESCRIPTOR_COMPILER_VERSION).toMatch(/^\d+\.\d+\.\d+$/u);
});

test('resolves every domain-owned root through the Structure package', () => {
  const rootNames = Object.keys(STRUCTURE_DESCRIPTOR.roots);

  expect(rootNames).toEqual([
    'auth-flow',
    'auth-profile',
    'auth-sign-in',
    'auth-sign-up',
    'component-data-binding-registry',
    'navigator-master-detail',
    'screen-metadata',
    'screen-registry',
    'screen-requirements',
    'theme-config',
    'ui-node',
  ]);

  for (const root of rootNames) {
    expect(resolveStructure(STRUCTURE_DESCRIPTOR, root).ok).toBe(true);
  }
});

test('encodes collection semantics through canonical Structure markers', () => {
  const requirements = resolveStructure(STRUCTURE_DESCRIPTOR, 'screen-requirements');

  expect(JSON.stringify(requirements)).toContain('"kind":"set"');
});

test('preserves recursive serializable values as canonical value maps', () => {
  const serializableValue = STRUCTURE_DESCRIPTOR.descriptors.SerializableValue;

  expect(JSON.stringify(serializableValue)).toContain('"kind":"value-map"');
  expect(JSON.stringify(serializableValue)).toContain('"id":"SerializableValue"');
});

test('declares Structure as a dependency and no longer publishes a generic structure subpath', async () => {
  const manifest = await readManifestAsync();

  expect(manifest.dependencies?.['@ankhorage/structure']).toMatch(/^\^\d+\.\d+\.\d+$/u);
  expect(Object.keys(manifest.exports ?? {})).not.toContain('./structure');
});
