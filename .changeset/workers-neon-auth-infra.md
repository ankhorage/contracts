---
'@ankhorage/contracts': major
---

Add the compute-free Cloudflare Workers deployment selection (`runtime.provider: 'workers'`), the `InfraServerlessAdapter` port with its desired-state and artifact types, and Neon Auth (`auth.provider: 'neon'`) provisioned by the Neon infrastructure adapter. `InfraDeploymentSpec.compute` is now optional for serverless deployments.
