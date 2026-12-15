import type { DataSchemaSlot } from './data/schemas.js';

export type CapabilityAccess = 'emit' | 'invoke' | 'read' | 'subscribe' | 'write';

export type CapabilityBindingKind =
  | 'action'
  | 'api'
  | 'auth'
  | 'authorization'
  | 'context'
  | 'event'
  | 'permission'
  | 'state'
  | 'storage';

export type CapabilityBindingRole = 'source' | 'target';

/**
 * Portable description of one bindable or executable Ankhorage capability.
 *
 * Packages publish capability catalogs from `src/capabilities/index.ts`. Runtime registries,
 * handlers, adapters, transport details, and framework objects remain package-owned and are not
 * part of this serializable contract.
 */
export interface Capability {
  readonly access: readonly CapabilityAccess[];
  readonly binding: {
    readonly bindableAs: readonly CapabilityBindingRole[];
    readonly kind: CapabilityBindingKind;
  };
  readonly id: `${string}.${string}`;
  readonly owner: string;
  readonly description?: string;
  readonly input?: DataSchemaSlot;
  readonly label?: string;
  readonly output?: DataSchemaSlot;
}
