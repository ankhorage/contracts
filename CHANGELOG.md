# @ankhorage/contracts

## 31.18.1

### Patch Changes

- b4c1327: Update dependencies: @ankhorage/ankh, @ankhorage/color-theory, @ankhorage/devtools, @ankhorage/paradox, @ankhorage/structure, @ankhorage/utility.

## 31.18.0

### Minor Changes

- 5585225: Add a portable alphabetical array ordering descriptor and recursive sort binding expression.

### Patch Changes

- 5da3a83: Clarify that the existing sidebar artwork reference applies to both vertical navigation placements (rail and sidebar), not bottom navigation.

## 31.17.1

### Patch Changes

- c02caf6: Update dependencies: `@ankhorage/utility`.

## 31.17.0

### Minor Changes

- f06dc50: Publish the `navigator-master-detail` structure root for the existing `MasterDetailRelationship`, and
  replace the unresolvable `Omit` descriptor of the federated search schedule with the portable
  `BindingDebounceSchedule`.

## 31.16.1

### Patch Changes

- 84ba986: Update dependencies: `@ankhorage/utility`.

## 31.16.0

### Minor Changes

- a413162: Add the portable responsive master-detail relationship: `StackNavigatorNode.masterDetail`, `NavigatorNodePlan.masterDetail`, and their validation.

## 31.15.0

### Minor Changes

- 0e8d8ee: Declare portable federated search: query classification rules, provider input and output mapping, identity merge, per-provider pagination and partial results as `EventBinding` targets.

## 31.14.0

### Minor Changes

- 1b7f482: Add the optional `requestBudget` of an Infra environment (`limit`, `windowMs`, `minIntervalMs`, `timeoutMs`), so an application can declare the external request budget of its trusted host per environment.

## 31.13.0

### Minor Changes

- a78b766: Describe source-linked geometry and alignment observed while the primary mobile navigation panel is open.

## 31.12.0

### Minor Changes

- d619f12: Let compute-bound environments declare the Neon connection string as a control-plane credential reference (`database.connection.credentials`).

## 31.11.0

### Minor Changes

- f64ec92: Allow themes to author per-mode navigation role color references with manifest validation.

## 31.10.0

### Minor Changes

- 3d5d23b: Add a validated portable expression for selecting, removing, and editing one indexed array record.

## 31.9.0

### Minor Changes

- 892a236: Declare bounded, allow-listed failure outcome records for data operations.

## 31.8.0

### Minor Changes

- fdde7f1: Declare additive nested destinations for collection item enrichment reads.

## 31.7.0

### Minor Changes

- b0f7313: Add portable event collection invocation contracts with explicit aggregate item outcomes.

## 31.6.0

### Minor Changes

- aa11d94: Preserve browser-observed light and dark color evidence on website scheme verdicts.

## 31.5.0

### Minor Changes

- 01029fb: Add the optional `DataOperationConfig.failureDetail` declaration for explicitly matched HTTP
  status-and-code failure details. It permits only typed integer, row-number list and allow-listed
  reason-code projections; undeclared or malformed failure bodies remain generic diagnostics.

## 31.4.0

### Minor Changes

- 08d5ffe: Add the optional `DataOperationConfig.conflictError` declaration (`DataOperationConflictError`: `codePath` and `codes`) for HTTP 409 conflict codes, with structural validation. The HTTP 400 `validationError` declaration is unchanged.

## 31.3.0

### Minor Changes

- df8dcba: Declare server-generated UUID and UTC receipt-time database fields for authorized insert handlers.

## 31.2.0

### Minor Changes

- ab9bffc: Add optional color-scheme evidence to website observations: `WebsiteSchemeDependence` on `theme` and
  `explicit` foreground and background origins, and on authored divider colors through
  `WebsiteAuthoredColor`. An omitted verdict means unproven.

## 31.1.0

### Minor Changes

- 5466e86: Add optional source-authored margin evidence (`WebsiteAuthoredStyle.margin`) so recognizers can tell an authored `auto` margin from the capture pixels the browser computed for it.

## 31.0.0

### Major Changes

- 9e42321: Color values no longer vary by breakpoint. At a published color position
  `findInvalidThemeColorReferences` accepts only a string that the `colorDomain` accepts or a valid
  swatch reference, and reports everything else with the new reason `unsupported-color-value`:
  responsive records and color lists, arrays at a single color, scalars at a color list, and strings outside a
  declared domain. Author one color or color list instead. Bound swatch fields that are only known at runtime
  are not reported; their literal parts still are. Responsive non-color values are unaffected.

## 30.3.0

### Minor Changes

- 32a0674: Publish the canonical `isThemeConfig` validator and add `findInvalidThemeColorReferences`, which checks Component props and literal bindings against owner-supplied `UiComponentMetaRegistry` color schemas in every applicable Theme scope and mode. Structural AppManifest parsing is unchanged.

## 30.2.0

### Minor Changes

- 648a1f1: Complete the component prop metadata contract: element schemas for arrays, an explicit color value domain (also on binding metadata), discriminated and recursive schemas by reference, and typed data fields for objects and actions. All additions are optional.

## 30.1.0

### Minor Changes

- c2f1a19: Add optional portable authored foreground-origin evidence for website observations. Existing
  serialized observations without this evidence remain evidence-unobserved.

## 30.0.0

### Major Changes

- e5c15c6: Require the semantic theme `background` mapping, the root backdrop, to be opaque: `alpha` must be omitted or `1` in both color modes. It is now typed as `ThemeOpaqueColorSwatchReference`, and theme validation rejects lower values. Every other swatch reference keeps its alpha support. To migrate, remove `alpha` from `colors.mapping.<mode>.roles.background` or set it to `1`.

### Patch Changes

- a2243c6: Update dependencies: `@ankhorage/color-theory`.

## 29.27.1

### Patch Changes

- bb9b966: Update dependencies: `@ankhorage/structure`.

## 29.27.0

### Minor Changes

- 82d314e: Add the optional `DataOperationConfig.validationError` declaration (`DataOperationValidationError`: `codePath` and `codes`) for HTTP 400 validation error codes, separate from the success `response`, with structural validation.

## 29.26.1

### Patch Changes

- 05681df: Update dependencies: `@ankhorage/structure`.

## 29.26.0

### Minor Changes

- d53dba6: Add `schedule.sequence` to share one durable-write sequence across component events, and
  `awaitSequence` for invocations that must wait for its pending writes.

## 29.25.0

### Minor Changes

- a42fce2: Add optional shared generated theme color anchors, per-mode manual or generated swatch mappings, and reusable per-paint transparency references.

## 29.24.0

### Minor Changes

- 5061df5: Add collection item read enrichment for screen loader results.
- 38668f6: Add optional sidebar artwork and inline branding appearance data for Headless Tabs.

## 29.23.0

### Minor Changes

- c7535b9: Add source-evidenced current-page navigation background and text-decoration contracts.

## 29.22.2

### Patch Changes

- 4ba5910: Expose primary-navigation metadata in navigator route plans.

## 29.22.1

### Patch Changes

- 5a2cb88: Update dependencies: `@ankhorage/structure`.

## 29.22.0

### Minor Changes

- 51346bf: Preserve source-bound current-page navigation color evidence in website contracts.

## 29.21.0

### Minor Changes

- d6ac916: Publish canonical Structure descriptor roots for manifest authoring.

## 29.20.0

### Minor Changes

- 95259e0: Add responsive primary navigation visibility and selected-item route proxies.

## 29.19.1

### Patch Changes

- c5cbd22: Update dependencies: `@ankhorage/structure`.

## 29.19.0

### Minor Changes

- f6feb85: Allow AppManifest state configuration to persist explicitly selected ordinary state paths through its configured local state store.

## 29.18.1

### Patch Changes

- 45d46b5: Update dependencies: `@ankhorage/structure`.

## 29.18.0

### Minor Changes

- 1129527: Add a serializable Cognito User Pool client selection for existing environment authentication.

## 29.17.0

### Minor Changes

- 9c2bcca: Add source-linked website font glyph observations and recognition contracts.

## 29.16.0

### Minor Changes

- db32fb5: Retain source-authored divider border evidence for individual physical sides.

## 29.15.0

### Minor Changes

- a9fe00c: Retain authored theme-background, flex-layout, and divider evidence in website observations.

## 29.14.0

### Minor Changes

- 3db309e: Add the canonical `biometrics` permission and the optional declarative `AppManifest.deviceAuthentication` policy with deterministic validation, reusing protected `localStores` references (`authSession`) for protected-session persistence.

## 29.13.0

### Minor Changes

- 001dd19: Add `'object'` to `UiComponentPropType` so published ZORA component metadata is compatible with the canonical UI contract.

## 29.12.0

### Minor Changes

- 1f24683: Add optional `resolved` evidence to authored website values so a `var()` reference keeps its authored literal and states the substituted value, its conditions, or unknown.

## 29.11.0

### Minor Changes

- 217e64b: Add optional source-authored layout, background-origin, and color-scheme evidence to website node observations.

## 29.10.0

### Minor Changes

- bbec498: Add recursive string binding compositions that resolve missing operands without stringifying them.

## 29.9.0

### Minor Changes

- 36e7d1e: Add optional `existence` rules (`exists`, `notExists`) to binding `filter` expressions and optional ordered `fallbacks` paths to binding `project` expressions, without changing existing binding types. Condition operators that are not strings are now rejected.
- 6470779: Add the optional serializable `provisioning` outcome (`created`, `compatible`, `incompatible`, `failed`) to `DbAdminResult` so `createCollection` can report idempotent provisioning without a new call signature. Generated SQL never carries a provisioning outcome.

## 29.8.0

### Minor Changes

- 6d4027e: Add serializable `AppManifest.localStores` configuration for named local stores, platform-specific provider selection, and explicit ordinary or protected consumer references. Manifests without `localStores` are unchanged.

## 29.7.0

### Minor Changes

- 3428996: Add portable app-level status bar defaults and screen-level overrides to the app manifest.

## 29.6.1

### Patch Changes

- 3caacc8: Update dependencies: `@ankhorage/paradox`, `@ankhorage/structure`.

## 29.6.0

### Minor Changes

- 0355c89: Add declarative persistence contracts: database operation targets, data source collections, named UI node slots, and a generic array `project` binding expression.

## 29.5.0

### Minor Changes

- 8f19e7c: Add the provider-neutral `InfraEnvironmentSpec.mail` transport selection (`capture` or `smtp`) to `@ankhorage/contracts/infra`. SMTP credentials are expressed only through existing control-plane and secret-store references.

## 29.4.0

### Minor Changes

- e5f2a79: Add `WebsitePageRecognition.skipLinks` with `WebsiteSkipLinkRecognition` so Rules Design can publish producer-verified, source-linked skip-link evidence for WordPress, kept separate from global `siteChrome` ownership.

## 29.3.0

### Minor Changes

- b6f2138: Add provider-neutral authorization decision contracts.

## 29.2.0

### Minor Changes

- a7cf931: Add a provider-neutral storage byte-read operation at `@ankhorage/contracts/storage-read`: `StorageReadAdapter`, `StorageReadInput`, `StorageReadResult`, `StorageReadErrorCode` and the matching `STORAGE_READ_*` schemas.

## 29.1.0

### Minor Changes

- c3581da: Add the canonical `string` member to `BindingValueTransform` and accept it in the manifest binding validator.

## 29.0.0

### Major Changes

- d4370f9: Migrate generic structure and collection ownership to `@ankhorage/structure` 0.2.0 and Devtools 3.3.0.

  Breaking: remove the `@ankhorage/contracts/structure` subpath and the generic `StructureDescriptor*` types, `isStructureDescriptor`, `isStructureDescriptorDocument`, `EntityRegistry`, `ValueMap`, `SerializableSet` and `isSerializableSet` exports from the package root. Import them from `@ankhorage/structure` instead. No compatibility re-exports remain. The domain-owned `STRUCTURE_DESCRIPTOR` artifact and its roots stay exported and are regenerated with the published Structure compiler.

## 28.7.1

### Patch Changes

- 31b7b31: Update dependencies: `@ankhorage/utility`.

## 28.7.0

### Minor Changes

- bb3a908: Add an optional `sourceCompiler` reference to `RepositoryMetadataBuildTarget` that points to the repository-owned compiler configuration for `compilation: 'source'` targets.

## 28.6.0

### Minor Changes

- e41d79c: Add the optional `compilation` declaration (`'emit' | 'source'`) to `RepositoryMetadataBuildTarget`.

## 28.5.0

### Minor Changes

- 3258ca5: Add declarative trailing-edge scheduling to capability invocations.

## 28.4.0

### Minor Changes

- f0a082a: Preserve Headless Tabs appearance through navigator planning and expose theme-role and branding-media generation bindings.

## 28.3.0

### Minor Changes

- ff922ed: Add portable conditional array-filter binding expressions.

## 28.2.0

### Minor Changes

- 9b24fc6: Add portable Headless Tabs appearance and branding contracts for themed responsive navigation.

## 28.1.1

### Patch Changes

- a4f72c4: Update dependencies: `@ankhorage/color-theory`.

## 28.1.0

### Minor Changes

- ab3d921: Preserve mixed DOM child ordering with optional positions for elements and direct text runs.

## 28.0.0

### Major Changes

- d3459a9: Add the compute-free Cloudflare Workers deployment selection (`runtime.provider: 'workers'`), the `InfraServerlessAdapter` port with its desired-state and artifact types, and Neon Auth (`auth.provider: 'neon'`) provisioned by the Neon infrastructure adapter. `InfraDeploymentSpec.compute` is now optional for serverless deployments.

## 27.1.0

### Minor Changes

- 7856533: Add a portable expression for reading state through a dynamically resolved path.

## 27.0.1

### Patch Changes

- 0ef4bb0: Include the S3 catalog descriptor in the infrastructure service adapter contract.

## 27.0.0

### Major Changes

- 0122ce6: Normalize the EC2 provider ID from `aws-ec2` to `ec2`, update the EC2 and Supabase Vault adapter package catalog entries, and add the `s3` object-storage provider.

## 26.20.1

### Patch Changes

- 8f24df7: Fix the HydraDB infrastructure adapter catalog package identity.

## 26.20.0

### Minor Changes

- 979e536: Add the HydraDB graph-database contract with the verified DataFusion engine, statement-level mutation atomicity, and server-side credential reference.

## 26.19.0

### Minor Changes

- 5c0d86f: Add portable AWS EC2 compute selection, configuration validation, and SSH runtime compatibility.

## 26.18.0

### Minor Changes

- 0a44d78: Add portable Navigator generation options for an opt-in root redirect and static root layout wrapper binding.

## 26.17.1

### Patch Changes

- 8aabac2: Update dependencies: `@ankhorage/utility`.

## 26.17.0

### Minor Changes

- ab185d9: Add declarative build-target source inputs and repository-owned builder script references to repository metadata.

## 26.16.0

### Minor Changes

- 64e8f9c: Add provider-neutral Infra graph database selections for Neo4j and Neptune.

## 26.15.0

### Minor Changes

- 15f4a6c: Add portable repository build target metadata contracts.

## 26.14.0

### Minor Changes

- 8013f57: Add serializable primitive-key closed lookup binding expressions with required fallback results.

## 26.13.1

### Patch Changes

- b181ba9: Update dependencies: `@ankhorage/color-theory`.

## 26.13.0

### Minor Changes

- 9678548: Add the canonical Neon database infrastructure adapter contract.

## 26.12.0

### Minor Changes

- 425ef05: Add portable page-observed site chrome recognition evidence.

## 26.11.1

### Patch Changes

- c0679d9: Publish the authored canonical repository metadata document.

## 26.11.0

### Minor Changes

- 6d618e6: Add portable, versioned repository metadata contracts at `@ankhorage/contracts/metadata`.

## 26.10.0

### Minor Changes

- b44b92a: Add portable app capability, internal API handler declaration, and workload API composition contracts.

## 26.9.0

### Minor Changes

- 70c5179: Add portable website animation target and CSS pseudo-element evidence contracts.

## 26.8.0

### Minor Changes

- 736ef0a: Preserve safe state-specific semantic attributes in website observations.

## 26.7.0

### Minor Changes

- 63ff295: Add portable Flow graph, execution, approval, data-reference, secret-reference, and provider-capability contracts through the `@ankhorage/contracts/flow` public subpath.

## 26.6.0

### Minor Changes

- d3ef62e: Add versioned portable website observation and recognition contracts.

## 26.5.0

### Minor Changes

- 57a702a: Add the portable `number` binding transform for finite numeric presentation values.

## 26.4.0

### Minor Changes

- d6162e6: Add versioned portable Rules fact, evidence, result, scope, and graph projection contracts.

## 26.3.0

### Minor Changes

- 00b6b21: Add provider-neutral, serializable Ads contracts at `@ankhorage/contracts/ads`.

## 26.2.2

### Patch Changes

- be64e00: Fix native Node ESM resolution for published package entrypoints.

## 26.2.1

### Patch Changes

- 132c230: Update canonical Infra adapter package identities to the published `@ankhorage/infra-*` packages while preserving provider IDs.

## 26.2.0

### Minor Changes

- e1d625b: Add serializable atomic StateAdapter append updates and array-length binding transforms.

## 26.1.0

### Minor Changes

- ced3803: Declare the optional Expo Router route-module identity separately from semantic route names and public URLs.

## 26.0.2

### Patch Changes

- 7d83df6: Update dependencies: `@ankhorage/utility`.

## 26.0.1

### Patch Changes

- 023bc8d: Update dependencies: `@ankhorage/utility`.

## 26.0.0

### Major Changes

- 74eb129: Replace action and operation binding targets with portable capability invocations and unify readable values as recursive capability binding expressions.

## 25.2.0

### Minor Changes

- c5aa105: Add portable storage capability schema sources with Base64 upload-byte serialization.

## 25.1.0

### Minor Changes

- 5acd8d2: Add portable auth and session capability schema sources.

## 25.0.1

### Patch Changes

- 3e37fdc: Remove stale `contracts.cli` discovery metadata from the Contracts package.

## 25.0.0

### Major Changes

- 7d6e71f: Replace the runtime-bearing `./capabilities` export with the declaration-only `./capability` surface. Capability validation, normalization, comparison, and runtime vocabularies are no longer exported from Contracts.

## 24.2.1

### Patch Changes

- cbd383d: Make the published capabilities runtime entrypoint and its schema-validation dependency chain importable under native Node ESM.

## 24.2.0

### Minor Changes

- 9fd3cb7: Add the portable `storage` capability binding family for trusted-only storage descriptors.

## 24.1.0

### Minor Changes

- c71a377: Add canonical Capability runtime literals, validation, normalization, equality, and reusable DataSchema validation exports.

## 24.0.0

### Major Changes

- 5d0d166: Add required binding kind and source/target role metadata to the portable Capability contract.

## 23.0.0

### Major Changes

- 3dbd28c: Replace the parallel generic action and CLI capability identifier contracts with one portable
  Capability descriptor for bindable and executable package capabilities.

## 22.8.103

### Patch Changes

- 5843fbe: Publish the canonical internal REST API definition, endpoint, and operation contracts already present
  on main for framework-neutral API runtimes and transport adapters.

## 22.8.102

### Patch Changes

- ab136a0: Update dependencies: `@ankhorage/utility`.

## 22.8.101

### Patch Changes

- 1ced66c: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.100

### Patch Changes

- 18c1820: Update dependencies: `@ankhorage/utility`.

## 22.8.99

### Patch Changes

- ad33ae6: Update dependencies: `@ankhorage/utility`.

## 22.8.98

### Patch Changes

- 4589106: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.97

### Patch Changes

- 0133ecd: Update Renovate-managed workflows.

## 22.8.96

### Patch Changes

- 99960a8: Update dependencies: `@ankhorage/devtools`.

## 22.8.95

### Patch Changes

- 4747e89: Update Renovate-managed workflows.

## 22.8.94

### Patch Changes

- 4808bec: Update dependencies: `@ankhorage/devtools`.

## 22.8.93

### Patch Changes

- e4e2b13: Update dependencies: `@ankhorage/utility`.

## 22.8.92

### Patch Changes

- 7ea20b8: Update Renovate-managed workflows.
- 3d642d1: Update dependencies: `@ankhorage/devtools`.

## 22.8.91

### Patch Changes

- 743603e: Update dependencies: `@ankhorage/utility`.

## 22.8.90

### Patch Changes

- 60d62ab: Update Renovate-managed workflows.
- 1323124: Update dependencies: `@ankhorage/devtools`.

## 22.8.89

### Patch Changes

- d487a73: Update Renovate-managed workflows.
- d6fe8a3: Update dependencies: `@ankhorage/devtools`.
- ffba4a0: Update dependencies: `@ankhorage/utility`.

## 22.8.88

### Patch Changes

- 2dbc2a2: Update Renovate-managed workflows.
- 2a6f391: Update dependencies: `@ankhorage/devtools`.
- affb8da: Update dependencies: `@ankhorage/utility`.

## 22.8.87

### Patch Changes

- 48ac6df: Update dependencies: `@ankhorage/devtools`.

## 22.8.86

### Patch Changes

- 1de477f: Update Renovate-managed workflows.

## 22.8.85

### Patch Changes

- 80d9f1a: Update Renovate-managed workflows.
- 1a36971: Update dependencies: `@ankhorage/devtools`.
- b30d15d: Update dependencies: `@ankhorage/utility`.

## 22.8.84

### Patch Changes

- 532cf38: Update Renovate-managed workflows.
- ee31534: Update dependencies: `@ankhorage/devtools`.
- 51ddda2: Update dependencies: `@ankhorage/utility`.

## 22.8.83

### Patch Changes

- bc49b2c: Update Renovate-managed workflows.
- 6d652d6: Update dependencies: `@ankhorage/devtools`.
- dc88bfc: Update dependencies: `@ankhorage/utility`.

## 22.8.82

### Patch Changes

- 5592a9d: Update Renovate-managed workflows.
- 11fa261: Update dependencies: `@ankhorage/utility`.

## 22.8.81

### Patch Changes

- a14c73b: Update dependencies: `@ankhorage/devtools`.
- a5e8c8a: Update dependencies: `@ankhorage/utility`.

## 22.8.80

### Patch Changes

- 60c721b: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- cf35580: Update Renovate-managed workflows.

## 22.8.79

### Patch Changes

- eba8e99: Update dependencies: `@ankhorage/devtools`.

## 22.8.78

### Patch Changes

- 39fb9d6: Update Renovate-managed workflows.
- ef1c0ab: Update dependencies: `@ankhorage/devtools`.

## 22.8.77

### Patch Changes

- 234e82e: Update dependencies: `@ankhorage/devtools`.

## 22.8.76

### Patch Changes

- b6697a4: Update Renovate-managed workflows.

## 22.8.75

### Patch Changes

- 5a56ea1: Update dependencies: `@ankhorage/devtools`.
- f80c601: Update dependencies: `@ankhorage/utility`.

## 22.8.74

### Patch Changes

- cc06152: Update Renovate-managed workflows.

## 22.8.73

### Patch Changes

- 611633e: Update dependencies: `@ankhorage/utility`.

## 22.8.72

### Patch Changes

- 0219c68: Update dependencies: `@ankhorage/utility`.

## 22.8.71

### Patch Changes

- 773b4e9: Update dependencies: `@ankhorage/devtools`.
- 12b5e67: Update Renovate-managed workflows.

## 22.8.70

### Patch Changes

- 7344fa5: Update Renovate-managed workflows.
- 1b8186e: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.69

### Patch Changes

- 5cadb15: Update dependencies: `@ankhorage/devtools`.
- 867da85: Update Renovate-managed workflows.

## 22.8.68

### Patch Changes

- a37fce7: Update dependencies: `@ankhorage/utility`.

## 22.8.67

### Patch Changes

- d875671: Update Renovate-managed workflows.

## 22.8.66

### Patch Changes

- 3569f96: Update dependencies: `@ankhorage/devtools`.

## 22.8.65

### Patch Changes

- 18c593c: Update Renovate-managed workflows.

## 22.8.64

### Patch Changes

- 18149f3: Update dependencies: `@ankhorage/utility`.

## 22.8.63

### Patch Changes

- a9a2cd9: Update Renovate-managed workflows.
- 04e5b11: Update dependencies: `@ankhorage/devtools`.

## 22.8.62

### Patch Changes

- 2eed83b: Update Renovate-managed workflows.
- 8c1d43f: Update dependencies: `@ankhorage/devtools`.
- 1dfa3e1: Update dependencies: `@ankhorage/utility`.

## 22.8.61

### Patch Changes

- 64a13e9: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- 1d8693d: Update Renovate-managed workflows.

## 22.8.60

### Patch Changes

- 64c9c79: Update dependencies: `@ankhorage/devtools`.

## 22.8.59

### Patch Changes

- 79193a8: Update Renovate-managed workflows.

## 22.8.58

### Patch Changes

- 882b263: Update dependencies: `@ankhorage/devtools`.
- b747180: Update dependencies: `@ankhorage/utility`.

## 22.8.57

### Patch Changes

- 2face96: Update Renovate-managed workflows.
- 88d9c7a: Update dependencies: `@ankhorage/paradox`.

## 22.8.56

### Patch Changes

- d158bd3: Update dependencies: `@ankhorage/devtools`.
- df9142e: Update dependencies: `@ankhorage/utility`.

## 22.8.55

### Patch Changes

- 6c4fce4: Update Renovate-managed workflows.
- 9f5792d: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.54

### Patch Changes

- 0c45fa7: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.53

### Patch Changes

- 6f0c929: Update dependencies: `@ankhorage/devtools`.

## 22.8.52

### Patch Changes

- 3a7285d: Update Renovate-managed workflows.

## 22.8.51

### Patch Changes

- 491806e: Update dependencies: `@ankhorage/devtools`.
- 49bc211: Update Renovate-managed workflows.

## 22.8.50

### Patch Changes

- cc0aacd: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.49

### Patch Changes

- 1d494b5: Update Renovate-managed workflows.

## 22.8.48

### Patch Changes

- 13b090f: Update dependencies: `@ankhorage/utility`.

## 22.8.47

### Patch Changes

- f882533: Update dependencies: `@ankhorage/devtools`.

## 22.8.46

### Patch Changes

- d295e08: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.45

### Patch Changes

- 52fc87c: Update Renovate-managed workflows.

## 22.8.44

### Patch Changes

- 2640f2d: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- 05f8c21: Update dependencies: `@types/node`.

## 22.8.43

### Patch Changes

- 4e9e793: Update Renovate-managed workflows.

## 22.8.42

### Patch Changes

- 1c8af9f: Update Renovate-managed workflows.

## 22.8.41

### Patch Changes

- 4f7dc5d: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.8.40

### Patch Changes

- cefa297: Update Renovate-managed workflows.

## 22.8.39

### Patch Changes

- faa49cb: Update dependencies: `@ankhorage/devtools`.

## 22.8.38

### Patch Changes

- 1216c62: Update Renovate-managed workflows.

## 22.8.37

### Patch Changes

- 43eb8a2: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- 362af84: Update Renovate-managed workflows.

## 22.8.36

### Patch Changes

- 3f51605: Update dependencies: `@ankhorage/utility`.

## 22.8.35

### Patch Changes

- 0ec0e5e: Update dependencies: `@ankhorage/devtools`.

## 22.8.34

### Patch Changes

- 593dcdd: Update dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- 0d092a2: Update Renovate-managed workflows.

## 22.8.33

### Patch Changes

- f7ddd1b: Update Renovate-managed workflows.
- 8a8484d: Update dependencies: `@ankhorage/devtools`.

## 22.8.32

### Patch Changes

- 9f17da9: Update Renovate-managed workflows.
- 3c1c7aa: Update dependencies: `@ankhorage/devtools`.

## 22.8.31

### Patch Changes

- 8c89a52: Update dependencies: `@ankhorage/devtools`.
- c4ffb6d: Update dependencies: `@ankhorage/utility`.

## 22.8.30

### Patch Changes

- c5a65dd: Update Renovate-managed workflows.

## 22.8.29

### Patch Changes

- 5b6513b: Update dependencies: `@ankhorage/utility`.

## 22.8.28

### Patch Changes

- 832f41a: Update dependencies: `@ankhorage/devtools`.

## 22.8.27

### Patch Changes

- 0e048cf: Update dependencies: `@ankhorage/devtools`.

## 22.8.26

### Patch Changes

- 7e40a3b: Update Renovate-managed workflows.

## 22.8.25

### Patch Changes

- 91bfa7c: Update dependencies: `@ankhorage/devtools`.
- e94d5ea: Update dependencies: `@ankhorage/utility`.

## 22.8.24

### Patch Changes

- cda6e64: Update dependencies: `@ankhorage/utility`.
- ed7ccc4: Update Renovate-managed workflows.

## 22.8.23

### Patch Changes

- fb96fe5: Update Renovate-managed workflows.

## 22.8.22

### Patch Changes

- 46c80bb: Update dependencies: `@ankhorage/devtools`.

## 22.8.21

### Patch Changes

- 32714ef: Update dependencies: `@ankhorage/devtools`.

## 22.8.20

### Patch Changes

- f3657b0: Update dependencies: `@ankhorage/utility`.

## 22.8.19

### Patch Changes

- af2a1e8: Update Renovate-managed workflows.

## 22.8.18

### Patch Changes

- e2d55d5: Update Renovate-managed workflows.
- 8135b26: Update dependencies: `@ankhorage/devtools`.
- 2373dca: Update dependencies: `@ankhorage/utility`.

## 22.8.17

### Patch Changes

- 041aec6: Update dependencies: `@ankhorage/devtools`.
- d5def21: Update dependencies: `@ankhorage/utility`.

## 22.8.16

### Patch Changes

- 4678489: Update Renovate-managed workflows.

## 22.8.15

### Patch Changes

- f3de56b: Update dependencies: `@ankhorage/devtools`.

## 22.8.14

### Patch Changes

- 9e19e19: Update dependencies: `@ankhorage/utility`.

## 22.8.13

### Patch Changes

- 68e0b63: Update Renovate-managed workflows.

## 22.8.12

### Patch Changes

- 14ed49e: Update dependencies: `@ankhorage/utility`.

## 22.8.11

### Patch Changes

- 4f38385: Update dependencies: `@ankhorage/devtools`.

## 22.8.10

### Patch Changes

- 0b0634d: Update Renovate-managed workflows.

## 22.8.9

### Patch Changes

- cd19ccf: Update dependencies: `@ankhorage/devtools`.

## 22.8.8

### Patch Changes

- 7fbe89a: Update dependencies: `@ankhorage/utility`.

## 22.8.7

### Patch Changes

- e03d261: Update Renovate-managed workflows.
- f27465a: Update dependencies: `@ankhorage/devtools`.

## 22.8.6

### Patch Changes

- 22cf48d: Update dependencies: `@ankhorage/utility`.

## 22.8.5

### Patch Changes

- 6eeb7d8: Update dependencies: `@ankhorage/devtools`.

## 22.8.4

### Patch Changes

- 86e6c78: Update Renovate-managed workflows.

## 22.8.3

### Patch Changes

- dc17765: Keep repository-only Renovate configuration out of published documentation.
- b0933b1: Update Ankhorage dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.
- 43079fc: Update Ankhorage dependencies: `@ankhorage/utility`.
- d57e66e: Break the AppManifest/Infra source cycle without restructuring unrelated contract modules.

## 22.8.2

### Patch Changes

- 5a80e9c: Update Ankhorage dependencies: `@ankhorage/utility`.

## 22.8.1

### Patch Changes

- c591e04: Update Ankhorage dependencies: `@ankhorage/utility`.

## 22.8.0

### Minor Changes

- c8c704f: Publish the canonical ThemeConfig structure root for descriptor-driven Theme authoring.

## 22.7.0

### Minor Changes

- 37357e8: Publish the canonical auth profile structure root for descriptor-driven Studio authoring.

## 22.6.0

### Minor Changes

- fbdb926: Publish the canonical auth sign-up structure root, including open-string ordered field lists, for descriptor-driven Studio authoring.

## 22.5.1

### Patch Changes

- cf891bc: Update Ankhorage dependencies: `@ankhorage/utility`.

## 22.5.0

### Minor Changes

- a55ea34: Publish the canonical auth sign-in structure root with ordered identifier semantics for Studio authoring.

## 22.4.0

### Minor Changes

- d31c482: Publish the canonical auth-flow structure descriptor root for descriptor-driven Studio route authoring.

## 22.3.0

### Minor Changes

- 1125463: Publish the generated ScreenRequirements structure root with canonical set semantics for permissions and capabilities.

## 22.2.0

### Minor Changes

- af50e7e: Publish generated structural evidence for canonical ScreenSpec metadata authoring.

## 22.1.2

### Patch Changes

- bc6d757: Make the structure runtime subpath loadable directly under Node ESM by emitting explicit JavaScript module specifiers.

## 22.1.1

### Patch Changes

- 3518d8d: Export the canonical entity-registry, value-map, and serializable-set markers from the structure subpath for descriptor generators.

## 22.1.0

### Minor Changes

- ce696c3: Publish canonical structural descriptor contracts and explicit entity-registry/value-map collection semantics for deterministic authoring metadata generation.

## 22.0.4

### Patch Changes

- 6d1e774: Update Ankhorage dependencies: `@ankhorage/utility`.

## 22.0.3

### Patch Changes

- 481bc15: Update Ankhorage dependencies: `@ankhorage/utility`.

## 22.0.2

### Patch Changes

- ab3dff9: Update Ankhorage dependencies: `@ankhorage/color-theory`, `@ankhorage/paradox`.

## 22.0.1

### Patch Changes

- dae0cab: Keep the portable splash-screen manifest contract independent from Expo package installation.

## 22.0.0

### Major Changes

- 258f45f: Normalize AppManifest collection semantics: keyed registries for stable entities, serializable sets for unordered membership, one module registry, keyed workload collections, and one canonical serializable value shape.

## 21.0.0

### Major Changes

- 94a9eb0: Add a provider-neutral control-plane credential port with optional lookup and explicit persistence, and add an optional service preparation phase for mutating infrastructure lifecycle orchestration.

## 20.0.0

### Major Changes

- 1034b76: Replace the unrealizable continuous database backup intent with provider-neutral scheduled S3
  backups.

## 19.5.0

### Minor Changes

- d078138: Add provider-neutral S3 persistence targets for continuous database backups and external Supabase
  Storage backends.

## 19.4.0

### Minor Changes

- 59277a2: Add portable image-seeded initialization for persistent workload volumes.

## 19.3.0

### Minor Changes

- 03da0f5: Add runtime-neutral ACME HTTP-01 TLS intent to Infra networking, including validation that automatic TLS uses a matching HTTPS public origin and domain.

## 19.2.2

### Patch Changes

- cd59eb6: Make deploy-provider declarations resolvable by NodeNext consumers and validate the built package self-export.

## 19.2.1

### Patch Changes

- e331a1b: Provide the project root to deployment-provider setup adapters so project-aware providers can
  inspect setup without depending on Deploy implementation state.

## 19.2.0

### Minor Changes

- 8644f9c: Add portable deployment provider contracts for provider registration, native builds, store delivery, listings, monetization, and releases.

## 19.1.0

### Minor Changes

- 95ed577: add fixed published ports for public workloads

## 19.0.0

### Major Changes

- cb4bee3: Require compute adapters to implement `inspectAsync` and return an `InfraComputeSnapshot` without
  creating, updating, or deleting resources. `ensureAsync` now returns the same canonical snapshot
  shape.

  This separates read-only target discovery from reconciliation so `infra plan`, `infra generate`,
  and validation can resolve existing portable targets without invoking a mutating lifecycle method.
  Compute-adapter consumers must add `inspectAsync(context, selection)` before upgrading.

## 18.0.0

### Major Changes

- 922bb42: Add runtime-neutral workload value templates for values composed from literals, secrets, bootstrap credentials and resource outputs. Add a canonical public HTTP(S) base URL to environment networking so services can configure external URLs before startup without runtime-specific interpolation. Persist portable compute targets and safe outputs in the canonical Infra ledger so later CLI processes can resume runtime lifecycle and render outputs without resolved credential values.

## 17.0.0

### Major Changes

- ba68b95: Allow runtime-neutral workloads to reference keyed control-plane bootstrap credentials, let Cerbos selections carry explicit portable policy files, and require desired runtime targets for status, suspend and destroy so adapters remain stateless across CLI invocations.

## 16.1.0

### Minor Changes

- 89990ec: Add separate Hetzner SSH bootstrap configuration without conflating it with cloud API credentials.

## 16.0.0

### Major Changes

- 5f7c17d: Require runtime desired state to carry the already resolved outputs available to portable workload output references.

## 15.0.0

### Major Changes

- 8693243: Replace the single-target Infra manifest with canonical local/preview/production environments and
  closed compute/runtime/service selections. The public `@ankhorage/contracts/infra` entrypoint owns
  provider config maps, exact compatibility typing and validation, adapter/package descriptors,
  portable compute targets and workloads, lifecycle results, outputs, diagnostics and ownership/
  retention contracts.

  Move `storage` to environment-local `objectStorage`, move nested authorization to sibling `authz`,
  and remove deployment monitoring, implicit storage providers and unused CDN flags. Move app state
  to optional `AppManifest.state`; Legend can only declare `persistence: false` or omit persistence.
  Superseded Infra types and the secret-store module augmentation are removed, with no compatibility
  aliases or dual manifest shapes. Auth flow, profile and OAuth references remain supported.

  Shared environment IDs now live at `@ankhorage/contracts/environments` as `APP_ENVIRONMENT_IDS` and
  `AppEnvironmentId`, replacing Deploy-specific environment names. App shipment target IDs remain
  unchanged. Existing application runtime SecretStore/DB/Auth/Storage/State adapter ports remain
  separate from infrastructure providers.

  Release Contracts before migrating direct consumers. Templates and Studio must then adopt the
  published API and correct their Legend persistence manifests; this release alone does not complete
  Phase 1 of ankhorage/infra#145 or implement provider lifecycle behavior.

  Use the published Utility object, array and string helpers directly for structural validation.
  Remove local duplicates and the internal AppManifest shared helper module without changing the
  public parser behavior.
  Require Utility `^0.8.0`, which has no reverse Contracts dependency and exports `isOptionalString`.
  Reuse this guard for optional string fields instead of duplicating its predicate inline.

## 14.0.0

### Major Changes

- abe51bb: Derive portable AppManifest splash-screen options from the official Expo splash-screen plugin contract while replacing file paths with media references.

## 13.0.1

### Patch Changes

- 92c401e: Use package metadata as the default Paradox documentation title and description.

## 13.0.0

### Major Changes

- ef01878: Replace raw splash-screen image paths with stable media asset references so generated hosts can resolve the current bundled asset location.

## 12.0.1

### Patch Changes

- 4a6a112: Export the standalone AppNavigatorManifest structural type guard from the navigator contract.

## 12.0.0

### Major Changes

- 89dfb46: Align the portable Navigator contract with the standalone catalog lifecycle: remove flow-specific
  manifest and runtime fields, name the headless Tabs implementation explicitly, normalize structural
  preset IDs, and add catalog, capability, dependency, planning, generation, and verification result
  types.

## 11.1.0

### Minor Changes

- 8a62b08: Expose the portable Navigator planning, generation, and custom-registration contracts through the navigator subpath. Group related declarations by topic so Navigator and Studio can consume canonical shared types without depending on another capability's type exports.

## 11.0.0

### Major Changes

- 1696309: Add serializable Slot, typed Stack, Drawer, Tabs, Split View, and Custom navigator variants with matching structural validation.

  This is a breaking contract change: the arbitrary navigator `options` bag is removed, Stack and Drawer options are now finite typed branches, custom tabs use strict presentation discriminants, and invalid or non-JSON custom configuration is rejected. No authored `options` values were found in the current canonical consumers; the major release prevents their existing `^10` ranges from receiving the narrowed contract automatically.

## 10.1.0

### Minor Changes

- 958b0a2: Allow manifest icon specifications to reference SVG media assets through a mutually exclusive
  `source` branch.

## 10.0.0

### Major Changes

- 8835ea2: Replace the legacy `NavigatorSpec` contract with the focused `AppNavigatorManifest` slice, publish it through `@ankhorage/contracts/navigator`, and add typed topology presets plus adaptive, JavaScript, native, and custom tab implementation/presentation desired state.

## 9.0.0

### Major Changes

- f41542b: Rename the serialized `RepositoryConfig` contract to `RepositoryManifest` while keeping `manifest.repository` as the canonical singular repository desired-state property.

## 8.2.0

### Minor Changes

- a2e43e3: Export the reusable `RepositoryConfig` contract slice and compose `AppManifest` from it.

## 8.1.0

### Minor Changes

- 061bba3: Add the canonical optional GitHub repository configuration to `AppManifest`.

## 8.0.2

### Patch Changes

- 19d45dc: Update Ankhorage dependencies: `@ankhorage/color-theory`.

## 8.0.1

### Patch Changes

- f932e26: Add the canonical `ebookReader` platform requirement capability for manifest-authored EPUB and PDF reader surfaces.

## 8.0.0

### Major Changes

- 1eae0ae: Make `infra.apis[]` the canonical API manifest source, bind API operations by `apiId`, and remove the generated-API, API-flavoured data-source, and global `settings.apiBaseUrl` contract paths while keeping explicit database sources separate.

## 7.9.0

### Minor Changes

- 1fa1570: Allow CLI provider manifests to declare category-root commands with an empty command path.

## 7.8.0

### Minor Changes

- e0358fc: Add neutral setup requirement metadata for target-, environment-, and transport-aware administration planning.

## 7.7.0

### Minor Changes

- 00d608f: Add canonical application environment IDs and stable native scheme identity to app deployment target contracts.

## 7.6.0

### Minor Changes

- 49c4b9f: Add provider-neutral `media` component-property authoring metadata with optional canonical `MediaAssetKind` constraints, so authoring tools can identify accepted media kinds without provider-specific or Image-specific fields.

## 7.5.0

### Minor Changes

- 4383dc0: Add canonical provider-neutral app deployment contracts for Web, Android, and iOS, expose them through `AppManifest.deploy` and `@ankhorage/contracts/deploy`, and validate the serialized deployment subtree through the canonical AppManifest parser.

## 7.4.0

### Minor Changes

- 06223da: Add provider-neutral object listing and readable URL resolution capabilities for app-authoring media storage adapters.

## 7.3.0

### Minor Changes

- 09d62a0: Add the canonical app-authoring media catalog, stable media references, provider-neutral storage/URL/bundled media sources, and manifest validation that rejects transient local media URLs.

## 7.2.0

### Minor Changes

- b24a014: Add canonical runtime parsing and validation for `AppManifest` so consumers can share the Contracts-owned manifest shape instead of maintaining structural guards independently.

## 7.1.0

### Minor Changes

- 97fbc01: Add canonical serializable theme-global token overrides and generic component/pattern recipe override values without duplicating runtime token state or package-owned recipe metadata.

## 7.0.0

### Major Changes

- 24d3c97: Remove the unused nutrition contracts and the public `@ankhorage/contracts/nutrition` subpath export.

## 6.0.0

### Major Changes

- 6dd3d50: Replace the Ankhorage module registry fields on `InfraManifest` with the canonical `modules` and `modulesConfig` names. The obsolete `plugins` and `pluginsConfig` fields are removed without compatibility aliases.

## 5.0.0

### Major Changes

- 671bbcb: Replace the tab-specific route visibility field with `showInPrimaryNavigation`. Omitted routes remain visible by default, while `false` hides a route from Tabs and Drawer primary navigation without removing its navigability.
- b125e14: Replace the mixed REST, OpenAPI, GraphQL, and managed-API data-source kinds with an orthogonal API/database model. APIs now declare external/generated origin and REST/GraphQL protocol, while OpenAPI is optional REST description metadata. Preserve generated REST/CRUD desired state in a dedicated manifest registry and keep its normalized runtime data-source projection separate, with no speculative API-server generator adapter.

### Patch Changes

- a804711: Release trigger

## 4.0.1

### Patch Changes

- ee60d69: Update COLOR-THEORY

## 4.0.0

### Major Changes

- 083419b: Add canonical AppManifest metadata category ownership using the shared AppCategory contract.

## 3.0.0

### Major Changes

- d46f70b: Replace the optional URL-only OAuth adapter methods with one canonical provider-neutral OAuth capability that requires authorization start and callback completion, models transport cancellation and failures explicitly, and resolves successful OAuth sign-in to the existing `AuthSession` contract.

## 2.1.0

### Minor Changes

- 7249c06: Add provider-neutral secret-store contracts, canonical `infra.secretStore` provider selection, logical OAuth `credentialsRef` support, and validation helpers that reject inline secret fields.

## 2.0.0

### Major Changes

- 7c7e59f: Make `infra.auth.flow` the only authentication-flow contract, remove auth flow from application settings, make authorization optional, and export the canonical auth-flow resolver.

## 1.19.4

### Patch Changes

- 2001d64: Move the CLI contracts source to the canonical `src/cli/index.ts` layout and align the published subpath output.

## 1.19.3

### Patch Changes

- 01a73ed: Update CLI provider metadata examples.

## 1.19.2

### Patch Changes

- 20bd7b6: Add shared runtime callback contracts for node prop resolvers and callback maps.

## 1.19.1

### Patch Changes

- 37105b0: Add published ankh package metadata and document capability naming conventions.

## 1.19.0

### Minor Changes

- b618979: Add `@ankhorage/contracts/cli` metadata contracts for Ankh package discovery.

## 1.18.3

### Patch Changes

- eae9dfc: Add typed screen data-loader definitions for generic operation loaders and support repeat empty-state nodes on UI repeats.

## 1.18.2

### Patch Changes

- ece9644: Add a generic `UiNode.repeat` manifest primitive for repeated child rendering from binding sources.

## 1.18.1

### Patch Changes

- fde5aeb: Add scanner workflow binding coverage to confirm existing generic contracts support runtime-aligned barcode lookup and conditional navigation flows without new domain-specific types.

## 1.18.0

### Minor Changes

- 7db80ba: Add manifest contracts for inferred screen permissions and capabilities.

## 1.17.0

### Minor Changes

- aab2073: Add profile table metadata to auth profile specs.

## 1.16.0

### Minor Changes

- 5105c41: Add API authoring contracts for generated and external APIs with explicit endpoints, generated CRUD presets, and collection-backed resources.

## 1.15.0

### Minor Changes

- 94d5656: Add frontend-first app dataset contracts and state provider selection to app manifests.

## 1.14.0

### Minor Changes

- d55e849: Add a provider-neutral splash screen branding contract to app manifests.

## 1.13.0

### Minor Changes

- 15e9234: Add provider-neutral OAuth2 auth contracts and manifest auth config support.

## 1.12.0

### Minor Changes

- 440f28e: Replace node-local prop bindings with app-level component data-binding contracts that reference data-source operations.

## 1.11.0

### Minor Changes

- 17b8d75: Add bindable component metadata contracts for declaring data-bindable component props and events.

## 1.10.0

### Minor Changes

- d637fdc: Add provider-neutral UI component metadata contracts for component registries and extension package manifests.

## 1.9.0

### Minor Changes

- d1e08cc: Add provider-neutral data-source, endpoint, operation, schema, credential, adapter, and diagnostic contracts.

## 1.8.0

### Minor Changes

- e70556e: Add provider-neutral data and state binding contracts for manifest node props and database collection queries.

## 1.7.0

### Minor Changes

- eff4efc: Add provider-neutral state adapter contracts for path-based reads, writes, subscriptions, and optional removal support.

## 1.6.0

### Minor Changes

- bde43ab: Add provider-neutral action value sources, typed action bindings, and normalized command DTO contracts for event-driven runtime action resolution.

## 1.5.0

### Minor Changes

- 524a288: Add normalized component event DTO contracts for stable component-emitted event envelopes, including form submit, button press, and collection item press events.

## 1.4.0

### Minor Changes

- 3172bd4: Add manifest node event bindings so `UiNode` can declare provider-neutral event-to-action mappings such as `submit` actions for email and database persistence.

## 1.3.1

### Patch Changes

- f7580f4: Update packages

## 1.3.0

### Minor Changes

- 9dadeaf: Replace the database contract surface with canonical provider-neutral CRUD capabilities and add realtime subscription plus privileged admin/schema contracts.

## 1.2.0

### Minor Changes

- f773215: Add provider-neutral storage and image asset contracts.

  This introduces serializable storage asset references, a `StorageAdapter` contract for upload, remove, and public URL workflows, and manifest-safe `ImageAssetSource` variants for storage-backed and URL-backed images.

  The storage upload boundary uses `Uint8Array` only, avoids DOM-specific `File`/`Blob` types, and keeps storage identity provider-neutral through `storageId`, `bucket`, and `path`.

## 1.1.1

### Patch Changes

- 1a4c2b5: update package

## 1.1.0

### Minor Changes

- e7fad36: `ThemeModeConfig.harmony` now uses `ColorHarmony` from `@ankhorage/color-theory` instead of `string`.
  - `ThemeModeConfig.harmony` is now typed as `ColorHarmony` (one of `"monochromatic"`, `"analogous"`, `"complementary"`, `"triadic"`, `"tetradic"`, `"splitComplementary"`).
  - `ColorHarmony` is re-exported as a type-only export from the root entrypoint.
  - Color generation helpers (`generateHarmonyRoleColors`, `generateThemeModeColors`, etc.) are not exported from Contracts; consumers must import them from `@ankhorage/color-theory` directly.
  - Old tone/mood/recommendation APIs (`ColorTone`, `AppMood`, `APP_MOODS`, etc.) are not present in this package.

## 1.0.0

### Major Changes

- b0632c9: Remove the old tone/mood/theme-recommendation contracts and keep theme config serialized-only:
  - Removed `COLOR_TONES`, `ColorTone`, `APP_MOODS`, `AppMood`, recommendation
    types/constants, and `suggestedColorTone`.
  - Removed `ThemeModeConfig.colorTone`; `ThemeModeConfig` is now
    `{ primaryColor: string; harmony: string }`.
  - Removed the legacy `@ankhorage/contracts/color-theory` export.
  - Removed color generation, swatch, contrast, neutral, and semantic color APIs from
    Contracts; color generation now belongs in `@ankhorage/color-theory`.
  - Removed the Contracts dependency on `culori`.

## 0.3.2

### Patch Changes

- bb775a6: Standardize package metadata and workflow files.

## 0.3.1

### Patch Changes

- d5ca119: Release Trigger

## 0.3.0

### Minor Changes

- 9e27c89: Add app category theme recommendation contracts and a partial category recommendation map for theme tooling.

## 0.2.0

### Minor Changes

- 3536f12: Adds shared color-theory contracts and renames theme mode configuration from `systemTone` / `SystemTone` to `colorTone` / `ColorTone`.

## 0.1.3

### Patch Changes

- 7eb0dbc: Add canonical auth flow config types using sign-in, sign-up, and sign-out terminology.

## 0.1.2

### Patch Changes

- fc2928d: update publish config to 'public' access

## 0.1.1

### Patch Changes

- 7075528: add repository metadata

## 0.1.0

### Minor Changes

- 07b8da7: Add shared auth and database adapter contracts.

### Patch Changes

- 5c800d8: add missing script

## 0.0.4

### Patch Changes

- Refresh the README copy so the published package overview and usage example stay aligned with the current messaging.

## 0.0.3

### Patch Changes

- 908b4de: Export `APP_CATEGORIES` and `AppCategory` so template packages can consume the shared category contract instead of redefining it.

## 0.0.2

### Patch Changes

- 2c2e771: Migrate to @ankhorage/devtools for shared ESLint and Prettier configuration.
