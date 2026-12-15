---
'@ankhorage/contracts': major
---

Migrate generic structure and collection ownership to `@ankhorage/structure` 0.2.0 and Devtools 3.3.0.

Breaking: remove the `@ankhorage/contracts/structure` subpath and the generic `StructureDescriptor*` types, `isStructureDescriptor`, `isStructureDescriptorDocument`, `EntityRegistry`, `ValueMap`, `SerializableSet` and `isSerializableSet` exports from the package root. Import them from `@ankhorage/structure` instead. No compatibility re-exports remain. The domain-owned `STRUCTURE_DESCRIPTOR` artifact and its roots stay exported and are regenerated with the published Structure compiler.
