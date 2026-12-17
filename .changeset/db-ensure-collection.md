---
'@ankhorage/contracts': minor
---

Add the optional serializable `provisioning` outcome (`created`, `compatible`, `incompatible`, `failed`) to `DbAdminResult` so `createCollection` can report idempotent provisioning without a new call signature. Generated SQL never carries a provisioning outcome.
