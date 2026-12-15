import type { Capability } from '../capability.js';

export type AnkhCommandCategory = string;

export type AnkhProviderReference = `./${string}`;

export interface AnkhCommandDescriptor {
  readonly capability: Capability['id'];
  /**
   * Command path relative to the provider category.
   *
   * An empty path declares the command at the category root.
   */
  readonly path: readonly string[];
  readonly summary: string;
  readonly aliases?: readonly string[];
  readonly examples?: readonly string[];
}

export interface AnkhCommandProviderManifest {
  readonly capabilities: readonly Capability[];
  readonly category: AnkhCommandCategory;
  readonly commands: readonly AnkhCommandDescriptor[];
  readonly id: string;
  readonly version: string;
}

export interface AnkhStructureRootMetadata {
  readonly export: string;
  readonly source: string;
}

export interface AnkhStructureMetadata {
  readonly output: string;
  readonly roots: Readonly<Record<string, AnkhStructureRootMetadata>>;
}

export interface AnkhPackageMetadata {
  readonly capabilities: readonly Capability[];
  readonly category: AnkhCommandCategory;
  readonly provider: AnkhProviderReference | null;
  readonly structure?: AnkhStructureMetadata;
}
