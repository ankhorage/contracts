# Public API

## AdapterId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:7:1`

## AdapterKind

Kind: `unknown`
Module: `src/data/refs.ts`
Source: `src/data/refs.ts:13:1`

## AdapterRef

Kind: `type`
Module: `src/data/refs.ts`
Source: `src/data/refs.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| config | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| exportName | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `AdapterKind` | yes |  |
| packageName | property | `string \| undefined` | no |  |

## AdaptiveTabsConfig

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:212:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| implementation | property | `"adaptive" \| undefined` | no |  |
| native | property | `NativeTabsConfig \| undefined` | no |  |
| web | property | `HeadlessTabsPresentationConfig \| undefined` | no |  |

## AdsAccount

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currencyCode | property | `Uppercase<string> \| undefined` | no |  |
| displayName | property | `string \| undefined` | no |  |
| extensions | property | `readonly AdsProviderExtension[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| status | property | `AdsResourceStatus \| undefined` | no |  |

## AdsAd

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accountId | property | `string` | yes |  |
| adGroupId | property | `string \| undefined` | no |  |
| campaignId | property | `string` | yes |  |
| extensions | property | `readonly AdsProviderExtension[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| status | property | `AdsResourceStatus` | yes |  |

## AdsAdGroup

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accountId | property | `string` | yes |  |
| campaignId | property | `string` | yes |  |
| extensions | property | `readonly AdsProviderExtension[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| name | property | `string` | yes |  |
| status | property | `AdsResourceStatus` | yes |  |

## AdsCampaign

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accountId | property | `string` | yes |  |
| extensions | property | `readonly AdsProviderExtension[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| name | property | `string` | yes |  |
| status | property | `AdsResourceStatus` | yes |  |

## AdsChangeDescriptor

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| extensions | property | `readonly AdsProviderExtension[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| operation | property | `"create" \| "delete" \| "update"` | yes |  |
| resource | property | `{ readonly accountId: string; readonly kind: AdsResourceKind; readonly adGroupId?: string; readonly campaignId?: string; readonly resourceId?: string; }` | yes |  |
| stage | property | `AdsChangeStage` | yes |  |
| values | property | `Readonly<Record<string, AdsValue>>` | yes |  |

## AdsChangeStage

Kind: `unknown`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:109:1`

## AdsConversionSummary

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:69:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| count | property | `number` | yes |  |
| value | property | `AdsMoney \| undefined` | no |  |

## AdsCurrencyCode

Kind: `unknown`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:9:1`

## AdsError

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| extensions | property | `readonly AdsProviderExtension[] \| undefined` | no |  |
| message | property | `string` | yes |  |
| path | property | `readonly string[] \| undefined` | no |  |

## AdsFailureResult

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:97:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| errors | property | `readonly AdsError[]` | yes |  |
| ok | property | `false` | yes |  |

## AdsMoney

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| amountMicros | property | `string` | yes |  |
| currencyCode | property | `Uppercase<string>` | yes |  |

## AdsPerformanceSummary

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:75:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| clicks | property | `number \| undefined` | no |  |
| conversions | property | `AdsConversionSummary \| undefined` | no |  |
| cost | property | `AdsMoney \| undefined` | no |  |
| impressions | property | `number \| undefined` | no |  |

## AdsProviderExtension

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| provider | property | `string` | yes |  |
| values | property | `Readonly<Record<string, AdsValue>>` | yes |  |

## AdsResourceKind

Kind: `unknown`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:106:1`

## AdsResourceStatus

Kind: `unknown`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:18:1`

## AdsResult

Kind: `unknown`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:103:1`

## AdsSuccessResult

Kind: `type`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:91:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ok | property | `true` | yes |  |
| value | property | `T` | yes |  |

## AdsValue

Kind: `unknown`
Module: `src/types/ads.ts`
Source: `src/types/ads.ts:21:1`

## ANDROID_DEPLOYMENT_TRACKS

Kind: `value`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:167:14`

## ANDROID_RELEASE_STATUSES

Kind: `value`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:170:14`

## AndroidBuildArtifact

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:195:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| archiveUrl | property | `string` | yes |  |
| buildId | property | `string` | yes |  |
| buildProfile | property | `string` | yes |  |
| fingerprint | property | `string` | yes |  |
| provider | property | `string` | yes |  |
| versionCode | property | `number` | yes |  |

## AndroidBuildInspection

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:187:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fingerprint | property | `string` | yes |  |

## AndroidBuildInspectionRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:179:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildProfile | property | `string` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| packageName | property | `string` | yes |  |
| projectRoot | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## AndroidBuildRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:191:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildProfile | property | `string` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| expectedFingerprint | property | `string` | yes |  |
| packageName | property | `string` | yes |  |
| projectRoot | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## AndroidDeploymentBuilder

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:204:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildAsync | method | `(request: AndroidBuildRequest) => Promise<DeploymentProviderResult<AndroidBuildArtifact>>` | yes |  |
| inspectAsync | method | `(request: AndroidBuildInspectionRequest) => Promise<DeploymentProviderResult<AndroidBuildInspection>>` | yes |  |

## AndroidDeploymentIntent

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:173:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildProfile | property | `string` | yes |  |
| releaseStatus | property | `"draft" \| "completed"` | yes |  |
| track | property | `"production" \| "internal" \| "alpha" \| "beta"` | yes |  |

## AndroidDeploymentPublication

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:229:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildId | property | `string` | yes |  |
| buildProvider | property | `string` | yes |  |
| publishProvider | property | `string` | yes |  |
| releaseStatus | property | `"draft" \| "completed"` | yes |  |
| revision | property | `string` | yes |  |
| target | property | `"android"` | yes |  |
| track | property | `"production" \| "internal" \| "alpha" \| "beta"` | yes |  |
| versionCode | property | `number` | yes |  |

## AndroidDeploymentPublisher

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:240:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inspectAsync | method | `(request: AndroidPublishInspectionRequest) => Promise<DeploymentProviderResult<AndroidPublishInspection>>` | yes |  |
| publishAsync | method | `(request: AndroidPublishRequest) => Promise<DeploymentProviderResult<AndroidDeploymentPublication>>` | yes |  |
| verifyAsync | method | `(request: AndroidPublishRequest) => Promise<DeploymentProviderResult<AndroidPublishInspection>>` | yes |  |

## AndroidDeploymentTrack

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:168:1`

## AndroidPublishInspection

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:218:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeVersionCodes | property | `readonly number[]` | yes |  |
| track | property | `"production" \| "internal" \| "alpha" \| "beta"` | yes |  |

## AndroidPublishInspectionRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:211:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| packageName | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| track | property | `"production" \| "internal" \| "alpha" \| "beta"` | yes |  |

## AndroidPublishRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:223:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifact | property | `AndroidBuildArtifact` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| packageName | property | `string` | yes |  |
| releaseStatus | property | `"draft" \| "completed"` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| revision | property | `string` | yes |  |
| track | property | `"production" \| "internal" \| "alpha" \| "beta"` | yes |  |

## AndroidReleaseStatus

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:171:1`

## AnkhCommandCategory

Kind: `unknown`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:3:1`

## AnkhCommandDescriptor

Kind: `type`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| aliases | property | `readonly string[] \| undefined` | no |  |
| capability | property | ``${string}.${string}`` | yes |  |
| examples | property | `readonly string[] \| undefined` | no |  |
| path | property | `readonly string[]` | yes |  |
| summary | property | `string` | yes |  |

## AnkhCommandProviderManifest

Kind: `type`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `readonly Capability[]` | yes |  |
| category | property | `string` | yes |  |
| commands | property | `readonly AnkhCommandDescriptor[]` | yes |  |
| id | property | `string` | yes |  |
| version | property | `string` | yes |  |

## ANKHORAGE_CAPABILITY_NAMES

Kind: `value`
Module: `src/requirements.ts`
Source: `src/requirements.ts:19:14`

## ANKHORAGE_PERMISSION_NAMES

Kind: `value`
Module: `src/requirements.ts`
Source: `src/requirements.ts:5:14`

## AnkhorageCapabilityName

Kind: `unknown`
Module: `src/requirements.ts`
Source: `src/requirements.ts:30:1`

## AnkhoragePermissionName

Kind: `unknown`
Module: `src/requirements.ts`
Source: `src/requirements.ts:17:1`

## AnkhPackageMetadata

Kind: `type`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `readonly Capability[]` | yes |  |
| category | property | `string` | yes |  |
| provider | property | ``./${string}` \| null` | yes |  |
| structure | property | `AnkhStructureMetadata \| undefined` | no |  |

## AnkhProviderReference

Kind: `unknown`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:5:1`

## AnkhStructureMetadata

Kind: `type`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:33:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| output | property | `string` | yes |  |
| roots | property | `Readonly<Record<string, AnkhStructureRootMetadata>>` | yes |  |

## AnkhStructureRootMetadata

Kind: `type`
Module: `src/cli/index.ts`
Source: `src/cli/index.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| export | property | `string` | yes |  |
| source | property | `string` | yes |  |

## ApiBaseDefinition

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpoints | property | `DataEndpointRegistry` | yes |  |
| id | property | `string` | yes |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| origin | property | `ApiOrigin` | yes |  |
| protocol | property | `ApiProtocol` | yes |  |
| schemas | property | `Readonly<Record<string, import("./schemas.js").DataSchema>> \| undefined` | no |  |

## ApiDefinition

Kind: `unknown`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:77:1`

## ApiDefinitionRegistry

Kind: `unknown`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:80:1`

## ApiId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:1:1`

## ApiOrigin

Kind: `unknown`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:22:1`

## ApiProtocol

Kind: `unknown`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:23:1`

## APP_CATEGORIES

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:185:14`

## APP_DEPLOY_TARGET_IDS

Kind: `value`
Module: `src/deploy.ts`
Source: `src/deploy.ts:1:14`

## APP_ENVIRONMENT_IDS

Kind: `value`
Module: `src/environments.ts`
Source: `src/environments.ts:2:14`

## AppCapabilityProviderReference

Kind: `type`
Module: `src/requirements.ts`
Source: `src/requirements.ts:43:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| packageName | property | `string` | yes |  |

## AppCapabilityRequirement

Kind: `type`
Module: `src/requirements.ts`
Source: `src/requirements.ts:48:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | ``${string}.${string}`` | yes |  |
| provider | property | `AppCapabilityProviderReference \| undefined` | no |  |

## AppCategory

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:210:1`

## AppDeployAndroidTargetConfig

Kind: `type`
Module: `src/deploy.ts`
Source: `src/deploy.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| enabled | property | `boolean` | yes |  |
| package | property | `string` | yes |  |
| providers | property | `AppDeployProviderSelection \| undefined` | no |  |
| scheme | property | `string \| undefined` | no |  |

## AppDeployIosTargetConfig

Kind: `type`
Module: `src/deploy.ts`
Source: `src/deploy.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bundleIdentifier | property | `string` | yes |  |
| enabled | property | `boolean` | yes |  |
| providers | property | `AppDeployProviderSelection \| undefined` | no |  |
| scheme | property | `string \| undefined` | no |  |

## AppDeployManifest

Kind: `type`
Module: `src/deploy.ts`
Source: `src/deploy.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| targets | property | `AppDeployTargets` | yes |  |

## AppDeployProviderSelection

Kind: `type`
Module: `src/deploy.ts`
Source: `src/deploy.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| build | property | `string \| undefined` | no |  |
| publish | property | `string \| undefined` | no |  |

## AppDeployTargetId

Kind: `unknown`
Module: `src/deploy.ts`
Source: `src/deploy.ts:3:1`

## AppDeployTargets

Kind: `type`
Module: `src/deploy.ts`
Source: `src/deploy.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| android | property | `AppDeployAndroidTargetConfig \| undefined` | no |  |
| ios | property | `AppDeployIosTargetConfig \| undefined` | no |  |
| web | property | `AppDeployWebTargetConfig \| undefined` | no |  |

## AppDeployWebTargetConfig

Kind: `type`
Module: `src/deploy.ts`
Source: `src/deploy.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| enabled | property | `boolean` | yes |  |
| providers | property | `AppDeployProviderSelection \| undefined` | no |  |

## AppEnvironmentId

Kind: `unknown`
Module: `src/environments.ts`
Source: `src/environments.ts:4:1`

## AppLocalStoresManifest

Kind: `type`
Module: `src/localStores.ts`
Source: `src/localStores.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| consumers | property | `LocalStoreConsumers \| undefined` | no |  |
| stores | property | `Readonly<Record<string, LocalStoreSpec>>` | yes |  |

## AppLockPolicy

Kind: `type`
Module: `src/deviceAuthentication.ts`
Source: `src/deviceAuthentication.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| backgroundTimeoutMs | property | `number \| undefined` | no |  |
| launchLock | property | `boolean \| undefined` | no |  |

## AppManifest

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:341:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeThemeId | property | `string` | yes |  |
| activeThemeMode | property | `"dark" \| "light" \| undefined` | no |  |
| dataBindings | property | `ComponentDataBindingRegistry \| undefined` | no |  |
| dataSources | property | `DataSourceRegistry \| undefined` | no |  |
| deploy | property | `AppDeployManifest \| undefined` | no |  |
| deviceAuthentication | property | `DeviceAuthenticationPolicy \| undefined` | no |  |
| infra | property | `InfraManifest` | yes |  |
| localStores | property | `AppLocalStoresManifest \| undefined` | no |  |
| media | property | `MediaManifest \| undefined` | no |  |
| metadata | property | `{ category: AppCategory; name: string; slug: string; themeId: ThemeId; version: string; created?: string; updated?: string; }` | yes |  |
| navigator | property | `AppNavigatorManifest` | yes |  |
| repository | property | `RepositoryManifest \| undefined` | no |  |
| requires | property | `AppRequirements \| undefined` | no |  |
| screens | property | `ScreenRegistry` | yes |  |
| settings | property | `AppSettings` | yes |  |
| splashScreen | property | `SplashScreenSpec \| undefined` | no |  |
| state | property | `AppStateSpec \| undefined` | no |  |
| statusBar | property | `StatusBarSpec \| undefined` | no |  |
| themes | property | `ThemeRegistry` | yes |  |

## AppManifestParseResult

Kind: `unknown`
Module: `src/types/appManifest.ts`
Source: `src/types/appManifest.ts:3:1`

## AppNavigatorManifest

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:336:1`

## AppRequirements

Kind: `type`
Module: `src/requirements.ts`
Source: `src/requirements.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `readonly AppCapabilityRequirement[] \| undefined` | no |  |

## AppSettings

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:313:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| localization | property | `{ defaultLocale: string; locales: string[]; }` | yes |  |

## AppStatePersistence

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| paths | property | `readonly string[]` | yes |  |

## AppStateSpec

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| persistence | property | `false \| AppStatePersistence \| undefined` | no |  |
| provider | property | `"legend"` | yes |  |

## ArrayTextOrdering

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| direction | property | `"asc" \| "desc" \| undefined` | no |  |
| locale | property | `string \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |

## AUTH_ADAPTER_ERROR_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:303:14`

## AUTH_EMPTY_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:531:14`

## AUTH_ERROR_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:368:14`

## AUTH_IDENTIFIER_KINDS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:9:14`

## AUTH_IDENTIFIER_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:268:14`

## AUTH_NULLABLE_SESSION_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:414:14`

## AUTH_OAUTH_AUTHORIZATION_REQUEST_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:546:14`

## AUTH_OAUTH_AUTHORIZATION_RESPONSE_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:591:14`

## AUTH_OAUTH_CANCELLATION_REASONS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:470:14`

## AUTH_OAUTH_COMPLETION_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:634:14`

## AUTH_OAUTH_ERROR_CODES

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:437:14`

## AUTH_OAUTH_ERROR_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:557:14`

## AUTH_OAUTH_ERROR_STAGES

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:427:14`

## AUTH_OAUTH_PROVIDER_IDS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:22:14`

## AUTH_OAUTH_SETUP_CALLBACK_ROLES

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:60:14`

## AUTH_OAUTH_SETUP_FIELD_PERSISTENCE_KINDS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:50:14`

## AUTH_OAUTH_SETUP_FIELD_SENSITIVITIES

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:57:14`

## AUTH_OAUTH_START_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:570:14`

## AUTH_OAUTH_TRANSPORT_CANCELLATION_REASONS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:463:14`

## AUTH_OAUTH_TRANSPORT_ERROR_CODES

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:476:14`

## AUTH_OAUTH_TRANSPORT_IDS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:46:14`

## AUTH_PROFILE_CREATE_STRATEGIES

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:234:14`

## AUTH_PROFILE_FIELDS

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:221:14`

## AUTH_PROFILE_PRIMARY_KEY_STRATEGIES

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:231:14`

## AUTH_PROFILE_UPDATE_STRATEGIES

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:237:14`

## AUTH_SCOPES

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:212:14`

## AUTH_SESSION_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:404:14`

## AUTH_SESSION_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:291:14`

## AUTH_SIGN_IN_IDENTIFIERS

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:215:14`

## AUTH_SIGN_UP_FIELDS

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:12:14`

## AUTH_SIGN_UP_POLICIES

Kind: `value`
Module: `src/types.ts`
Source: `src/types.ts:218:14`

## AUTH_SUCCESS_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:362:14`

## AUTH_USER_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:277:14`

## AUTH_VOID_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:400:14`

## AuthAdapter

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:707:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `AuthAdapterCapabilities \| undefined` | no |  |
| getSession | method | `() => Promise<AuthResult<AuthSession \| null>>` | yes |  |
| oauth | property | `AuthOAuthAdapter \| undefined` | no |  |
| refreshSession | method | `(() => Promise<AuthResult<AuthSession \| null>>) \| undefined` | no |  |
| requestPasswordReset | method | `((input: PasswordResetInput) => Promise<AuthResult>) \| undefined` | no |  |
| signIn | method | `(input: SignInInput) => Promise<AuthResult<AuthSession>>` | yes |  |
| signOut | method | `(input?: SignOutInput) => Promise<AuthResult>` | yes |  |
| signUp | method | `(input: SignUpInput) => Promise<AuthResult<AuthSession \| AuthUser>>` | yes |  |
| verifyOtp | method | `((input: VerifyOtpInput) => Promise<AuthResult<AuthSession>>) \| undefined` | no |  |

## AuthAdapterCapabilities

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:699:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| signInIdentifiers | property | `("email" \| "phone" \| "username")[]` | yes |  |
| supportsOtp | property | `boolean` | yes |  |
| supportsPasswordReset | property | `boolean` | yes |  |
| supportsSessionRefresh | property | `boolean` | yes |  |
| supportsSignUp | property | `boolean` | yes |  |

## AuthAdapterError

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:214:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |

## AuthFlowConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:114:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| forgotPasswordRoute | property | `string \| undefined` | no |  |
| otpRoute | property | `string \| undefined` | no |  |
| postSignInRoute | property | `string` | yes |  |
| signInRoute | property | `string` | yes |  |
| signOutRoute | property | `string \| undefined` | no |  |
| signUpRoute | property | `string \| undefined` | no |  |
| unauthorizedRoute | property | `string \| undefined` | no |  |

## AuthIdentifier

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:109:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"email" \| "phone" \| "username"` | yes |  |
| value | property | `string` | yes |  |

## AuthIdentifierKind

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:10:1`

## AuthOAuthAdapter

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:692:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `AuthOAuthCapabilities` | yes |  |
| completeAuthorization | method | `(input: CompleteOAuthAuthorizationInput) => Promise<AuthOAuthCompletionResult>` | yes |  |
| startAuthorization | method | `(input: StartOAuthAuthorizationInput) => Promise<AuthOAuthStartResult>` | yes |  |

## AuthOAuthAuthorizationRequest

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:495:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attemptId | property | `string` | yes |  |
| authorizationUrl | property | `string` | yes |  |
| provider | property | `AuthOAuthProviderId` | yes |  |
| redirectUri | property | `string` | yes |  |

## AuthOAuthAuthorizationResponse

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:512:1`

## AuthOAuthCancellationReason

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:474:1`

## AuthOAuthCapabilities

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:687:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| providers | property | `readonly [AuthOAuthProviderId, ...AuthOAuthProviderId[]]` | yes |  |

## AuthOAuthCompletionResult

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:668:1`

## AuthOAuthConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:157:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| callbackRoute | property | `string` | yes |  |
| enabled | property | `boolean` | yes |  |
| providers | property | `AuthOAuthProviderConfig[]` | yes |  |

## AuthOAuthError

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:456:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `"oauth_unavailable" \| "provider_disabled" \| "provider_misconfigured" \| "invalid_redirect_uri" \| "authorization_failed" \| "authorization_attempt_not_found" \| "invalid_callback" \| "state_mismatch" \| "pkce_mismatch" \| "callback_already_completed" \| "code_exchange_failed" \| "network_error" \| "session_persistence_failed" \| "profile_creation_failed" \| "provider_error"` | yes |  |
| message | property | `string` | yes |  |
| provider | property | `AuthOAuthProviderId \| undefined` | no |  |
| recoverable | property | `boolean` | yes |  |
| stage | property | `"callback" \| "start" \| "transport" \| "exchange" \| "session" \| "profile"` | yes |  |

## AuthOAuthErrorCode

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:454:1`

## AuthOAuthErrorStage

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:435:1`

## AuthOAuthProviderConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:146:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentialsRef | property | `string \| undefined` | no |  |
| enabled | property | `boolean \| undefined` | no |  |
| icon | property | `IconSpec \| undefined` | no |  |
| id | property | `AuthOAuthProviderId` | yes |  |
| label | property | `string \| undefined` | no |  |
| queryParams | property | `Record<string, string> \| undefined` | no |  |
| scopes | property | `string[] \| undefined` | no |  |

## AuthOAuthProviderId

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:44:1`

## AuthOAuthSetupCallbackRequirement

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:76:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| kind | property | `"callback"` | yes |  |
| label | property | `string` | yes |  |
| required | property | `boolean` | yes |  |
| role | property | `"provider" \| "app"` | yes |  |
| target | property | `"web" \| "android" \| "ios" \| undefined` | no |  |

## AuthOAuthSetupCallbackRole

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:61:1`

## AuthOAuthSetupCapabilities

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:104:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| providers | property | `readonly AuthOAuthProviderId[]` | yes |  |
| transports | property | `readonly AuthOAuthTransportId[]` | yes |  |

## AuthOAuthSetupFieldPersistence

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:54:1`

## AuthOAuthSetupFieldRequirement

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:63:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| key | property | `string` | yes |  |
| kind | property | `"field"` | yes |  |
| label | property | `string` | yes |  |
| persistence | property | `"trustedCredential" \| "publicConfig"` | yes |  |
| required | property | `boolean` | yes |  |
| sensitivity | property | `"public" \| "secret"` | yes |  |
| target | property | `"web" \| "android" \| "ios" \| undefined` | no |  |

## AuthOAuthSetupFieldSensitivity

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:58:1`

## AuthOAuthSetupPlan

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| provider | property | `AuthOAuthProviderId` | yes |  |
| requirements | property | `readonly AuthOAuthSetupRequirement[]` | yes |  |
| targets | property | `readonly ("web" \| "android" \| "ios")[]` | yes |  |
| transport | property | `AuthOAuthTransportId` | yes |  |

## AuthOAuthSetupRequirement

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:86:1`

## AuthOAuthStartResult

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:502:1`

## AuthOAuthTransportCancellationReason

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:467:1`

## AuthOAuthTransportError

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:482:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `"browser_unavailable" \| "transport_failed"` | yes |  |
| message | property | `string` | yes |  |

## AuthOAuthTransportErrorCode

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:480:1`

## AuthOAuthTransportId

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:48:1`

## AuthorizationAttributes

Kind: `unknown`
Module: `src/authorization.ts`
Source: `src/authorization.ts:4:1`

## AuthorizationDecision

Kind: `type`
Module: `src/authorization.ts`
Source: `src/authorization.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| effect | property | `"allow" \| "deny"` | yes |  |

## AuthorizationDecisionRequest

Kind: `type`
Module: `src/authorization.ts`
Source: `src/authorization.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| action | property | `string` | yes |  |
| context | property | `Readonly<Record<string, SerializableValue>> \| undefined` | no |  |
| principal | property | `AuthorizationPrincipal` | yes |  |
| resource | property | `AuthorizationResource` | yes |  |

## AuthorizationPrincipal

Kind: `type`
Module: `src/authorization.ts`
Source: `src/authorization.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attributes | property | `Readonly<Record<string, SerializableValue>> \| undefined` | no |  |
| id | property | `string` | yes |  |
| roles | property | `readonly string[] \| undefined` | no |  |

## AuthorizationResource

Kind: `type`
Module: `src/authorization.ts`
Source: `src/authorization.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attributes | property | `Readonly<Record<string, SerializableValue>> \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |

## AuthProfileCreateStrategy

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:235:1`

## AuthProfileField

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:229:1`

## AuthProfilePrimaryKeyStrategy

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:232:1`

## AuthProfileSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:305:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| createStrategy | property | `"app" \| "trigger" \| "api" \| undefined` | no |  |
| fields | property | `AuthProfileField[]` | yes |  |
| primaryKey | property | `"authUserId" \| undefined` | no |  |
| table | property | `string \| undefined` | no |  |
| updateStrategy | property | `"app" \| "api" \| undefined` | no |  |

## AuthProfileUpdateStrategy

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:238:1`

## AuthProviderConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:183:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| oauth | property | `AuthOAuthConfig \| undefined` | no |  |
| otp | property | `{ enabled: boolean; } \| undefined` | no |  |
| passwordReset | property | `{ enabled: boolean; } \| undefined` | no |  |
| provider | property | `string` | yes |  |
| signIn | property | `AuthSignInConfig` | yes |  |
| signUp | property | `AuthSignUpConfig \| undefined` | no |  |

## AuthResult

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:220:1`

## AuthScope

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:213:1`

## AuthSession

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:206:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessToken | property | `string` | yes |  |
| expiresAt | property | `number \| undefined` | no |  |
| refreshToken | property | `string \| undefined` | no |  |
| tokenType | property | `string \| undefined` | no |  |
| user | property | `AuthUser` | yes |  |

## AuthSignInConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:137:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifiers | property | `("email" \| "phone" \| "username")[]` | yes |  |

## AuthSignInIdentifier

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:216:1`

## AuthSignInSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:295:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifiers | property | `("email" \| "phone" \| "username")[]` | yes |  |

## AuthSignUpConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:141:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| optionalFields | property | `AuthSignUpField[] \| undefined` | no |  |
| requiredFields | property | `AuthSignUpField[]` | yes |  |

## AuthSignUpField

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:20:1`

## AuthSignUpPolicy

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:219:1`

## AuthSignUpSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:299:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| optionalFields | property | `AuthSignUpField[] \| undefined` | no |  |
| requiredFields | property | `AuthSignUpField[]` | yes |  |
| signUpPolicy | property | `"autoSignIn" \| "requireVerification" \| undefined` | no |  |

## AuthUser

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:196:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| avatarUrl | property | `string \| undefined` | no |  |
| displayName | property | `string \| undefined` | no |  |
| email | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| metadata | property | `Record<string, unknown> \| undefined` | no |  |
| phone | property | `string \| undefined` | no |  |
| username | property | `string \| undefined` | no |  |

## AvailableFactEnvelope

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:41:1`

A fact whose serializable value was available to the producing adapter.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHash | property | `string` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| provenance | property | `RulesProvenance` | yes |  |
| schemaVersion | property | `1` | yes |  |
| scope | property | `Scope` | yes |  |
| status | property | `"available"` | yes |  |
| value | property | `SerializableValue` | yes |  |

## AvailableRuleEvidence

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:68:1`

Evidence whose serializable observations are available to consumers.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHash | property | `string` | yes |  |
| factIds | property | `readonly string[]` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| provenance | property | `RulesProvenance` | yes |  |
| schemaVersion | property | `1` | yes |  |
| status | property | `"available"` | yes |  |
| value | property | `SerializableValue` | yes |  |

## BindingArrayExistenceRule

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| operator | property | `"exists" \| "notExists"` | yes |  |
| path | property | `string` | yes |  |
| when | property | `BindingCondition \| undefined` | no |  |

## BindingArrayFilterRule

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| path | property | `string` | yes |  |
| value | property | `BindingExpression` | yes |  |
| when | property | `BindingCondition \| undefined` | no |  |

## BindingArraySortExpression

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| direction | property | `"asc" \| "desc" \| undefined` | no |  |
| kind | property | `"sort"` | yes |  |
| locale | property | `string \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |
| source | property | `BindingExpression` | yes |  |

## BindingCapabilityReference

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:58:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | ``${string}.${string}`` | yes |  |
| path | property | `string \| undefined` | no |  |
| result | property | `string \| undefined` | no |  |

## BindingCollectionItemEnrichment

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| item | property | `BindingInvocation` | yes |  |
| path | property | `string` | yes |  |
| targetPath | property | `string \| undefined` | no |  |

## BindingCondition

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:280:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| operator | property | `BindingConditionOperator` | yes |  |
| source | property | `BindingExpression` | yes |  |
| value | property | `BindingExpression \| undefined` | no |  |

## BindingConditionOperator

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:277:1`

## BindingDataPath

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:12:1`

## BindingDataPathAlternatives

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:14:1`

## BindingDebounceSchedule

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:77:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| delayMs | property | `number` | yes |  |
| kind | property | `"debounce"` | yes |  |

## BindingEventCollectionInvocation

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:123:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| item | property | `BindingEventCollectionItemInvocation` | yes |  |
| result | property | `string` | yes |  |
| source | property | `BindingExpression` | yes |  |

## BindingEventCollectionInvocationEmptyResult

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:144:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outcomes | property | `readonly []` | yes |  |
| source | property | `"empty"` | yes |  |
| status | property | `"empty"` | yes |  |

## BindingEventCollectionInvocationError

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:200:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| error | property | `BindingEventCollectionInvocationErrorDetail \| undefined` | no |  |
| index | property | `number` | yes |  |
| item | property | `SerializableValue` | yes |  |
| status | property | `"error"` | yes |  |

## BindingEventCollectionInvocationErrorDetail

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:208:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string \| undefined` | no |  |
| details | property | `SerializableValue \| undefined` | no |  |

## BindingEventCollectionInvocationErrorResult

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:165:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outcomes | property | `readonly BindingEventCollectionInvocationUnsuccessfulOutcome[]` | yes |  |
| source | property | `"resolved"` | yes |  |
| status | property | `"error"` | yes |  |

## BindingEventCollectionInvocationInvalidSourceResult

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:151:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outcomes | property | `readonly []` | yes |  |
| source | property | `"invalid" \| "missing"` | yes |  |
| status | property | `"error"` | yes |  |

## BindingEventCollectionInvocationOutcome

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:179:1`

## BindingEventCollectionInvocationPartialResult

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:172:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outcomes | property | `readonly BindingEventCollectionInvocationOutcome[]` | yes |  |
| source | property | `"resolved"` | yes |  |
| status | property | `"partial"` | yes |  |

## BindingEventCollectionInvocationResult

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:136:1`

## BindingEventCollectionInvocationSuccess

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:192:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| index | property | `number` | yes |  |
| item | property | `SerializableValue` | yes |  |
| result | property | `SerializableValue` | yes |  |
| status | property | `"success"` | yes |  |

## BindingEventCollectionInvocationSuccessResult

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:158:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outcomes | property | `readonly BindingEventCollectionInvocationSuccess[]` | yes |  |
| source | property | `"resolved"` | yes |  |
| status | property | `"success"` | yes |  |

## BindingEventCollectionInvocationUnattempted

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:214:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| index | property | `number` | yes |  |
| item | property | `SerializableValue` | yes |  |
| status | property | `"unattempted"` | yes |  |

## BindingEventCollectionInvocationUnknown

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:221:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| index | property | `number` | yes |  |
| item | property | `SerializableValue` | yes |  |
| status | property | `"unknown"` | yes |  |

## BindingEventCollectionInvocationUnsuccessfulOutcome

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:186:1`

## BindingEventCollectionItemInvocation

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:130:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | ``${string}.${string}`` | yes |  |
| input | property | `Readonly<Record<string, BindingExpression>> \| undefined` | no |  |

## BindingExpression

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:228:1`

## BindingFederatedSearch

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:33:1`

One federated search over a single query input. `rules` are tried in order; the first rule whose
normalized query matches selects the providers. A blank query or an unmatched query dispatches
nothing and leaves the result `idle`.

A `BindingSearchResult` is retained in the `result` slot and read with the capability reference
`{ capability: 'runtime.search', result, path? }`. Provider inputs read the normalized query with
`{ capability: 'runtime.search.query' }`.

A filter is active unless its value is missing, null or an empty string. A provider that does not
declare every active filter is not dispatched and reports `skipped`; a filter is never dropped or
emulated.

`rules[].providers` order is priority order. Records whose normalized `identity` values are equal
merge into one item: the highest-priority record supplies each field, and lower-priority records
only fill fields that are missing or null. Records without an identity never merge. Items keep
provider priority and then provider-native order; later pages merge into existing items or append.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| filters | property | `Readonly<Record<string, BindingExpression>> \| undefined` | no |  |
| identity | property | `BindingSearchIdentity` | yes |  |
| query | property | `BindingExpression` | yes |  |
| result | property | `string` | yes |  |
| rules | property | `readonly BindingSearchRule[]` | yes |  |
| schedule | property | `BindingDebounceSchedule \| undefined` | no |  |

## BindingInputMap

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:276:1`

## BindingInputValue

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:275:1`

## BindingInvocation

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:93:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| awaitSequence | property | `BindingExpression \| undefined` | no |  |
| capability | property | ``${string}.${string}`` | yes |  |
| enrich | property | `BindingCollectionItemEnrichment \| undefined` | no |  |
| input | property | `Readonly<Record<string, BindingExpression>> \| undefined` | no |  |
| result | property | `string \| undefined` | no |  |
| schedule | property | `BindingInvocationSchedule \| undefined` | no |  |

## BindingInvocationSchedule

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| delayMs | property | `number` | yes |  |
| kind | property | `"debounce"` | yes |  |
| sequence | property | `BindingExpression \| undefined` | no |  |

## BindingLifecycleBehavior

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:287:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| message | property | `string \| undefined` | no |  |
| state | property | `BindingLifecycleState` | yes |  |
| value | property | `BindingExpression \| undefined` | no |  |

## BindingLifecycleState

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:293:1`

## BindingLookupCase

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| key | property | `BindingLookupKey` | yes |  |
| value | property | `BindingExpression` | yes |  |

## BindingLookupKey

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:17:1`

## BindingSearchContinuation

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:46:1`

Requests the next page of the search retained in the named result slot, for every provider of its
current query that reports `hasMore`. Each provider advances independently.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| continueSearch | property | `string` | yes |  |

## BindingSearchIdentity

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:51:1`

The projected field that identifies the same record across providers.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| field | property | `string` | yes |  |
| normalize | property | `BindingSearchNormalization \| undefined` | no |  |

## BindingSearchItem

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:120:1`

One merged record and the providers that contributed to it, in priority order.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identity | property | `string \| undefined` | no |  |
| sources | property | `readonly string[]` | yes |  |
| value | property | `Readonly<Record<string, import("./serializable.js").SerializableValue>>` | yes |  |

## BindingSearchNormalization

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:57:1`

Literal substrings are removed first, then the transforms apply in their declared order.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| remove | property | `readonly string[] \| undefined` | no |  |
| transforms | property | `readonly ("lowercase" \| "trim" \| "uppercase")[] \| undefined` | no |  |

## BindingSearchPagination

Kind: `unknown`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:96:1`

How one provider continues. `input` names the invocation input that receives the continuation. A
`cursor` is the opaque value at output path `next` and ends when it is missing, null or empty. A
`page` number starts at `start` and increments by one; an `offset` starts at zero and advances by
the number of records returned. Both end on an empty page.

## BindingSearchProvider

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:79:1`

One provider capability, its input mapping and the projection of its output into the shared
collection. `items` is the output path of the record array; without it the output is the array.
`fields` and `fallbacks` map shared field names to record-relative paths, like a `project`
expression. `filters` maps each supported search filter to the input that receives its value.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | ``${string}.${string}`` | yes |  |
| fallbacks | property | `Readonly<Record<string, BindingDataPathAlternatives>> \| undefined` | no |  |
| fields | property | `Readonly<Record<string, string>>` | yes |  |
| filters | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| id | property | `string` | yes |  |
| input | property | `Readonly<Record<string, BindingExpression>> \| undefined` | no |  |
| items | property | `string \| undefined` | no |  |
| pagination | property | `BindingSearchPagination \| undefined` | no |  |

## BindingSearchProviderOutcome

Kind: `unknown`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:130:1`

The state of one provider for the current query. A failed page keeps `hasMore` when it can be
retried by continuing the search.

## BindingSearchResult

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:109:1`

The retained result of a federated search. `queryId` identifies the normalized query, matched rule
and active filter values; outcomes arriving for any other identity are stale and are discarded.

`status` is `loading` while any provider is loading (earlier items remain). Once settled it is
`success` or `empty` when every provider succeeded, `partial` when only some did, and `error` when
none did. `idle` means no rule was dispatched.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| hasMore | property | `boolean` | yes |  |
| items | property | `readonly BindingSearchItem[]` | yes |  |
| providers | property | `readonly BindingSearchProviderOutcome[]` | yes |  |
| query | property | `string` | yes |  |
| queryId | property | `string \| undefined` | no |  |
| ruleId | property | `string \| undefined` | no |  |
| status | property | `"success" \| "partial" \| BindingLifecycleState \| "idle"` | yes |  |

## BindingSearchRule

Kind: `type`
Module: `src/bindingSearch.ts`
Source: `src/bindingSearch.ts:66:1`

One classification of the query. `pattern` is an ECMAScript Unicode-mode regular expression that
must match the whole normalized query. A rule without `pattern` matches every non-blank query.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| normalize | property | `BindingSearchNormalization \| undefined` | no |  |
| pattern | property | `string \| undefined` | no |  |
| providers | property | `readonly BindingSearchProvider[]` | yes |  |

## BindingStateExpression

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:65:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"state"` | yes |  |
| path | property | `BindingExpression` | yes |  |

## BindingStringExpression

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"string"` | yes |  |
| parts | property | `readonly BindingExpression[]` | yes |  |

## BindingValue

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:11:1`

## BindingValueTransform

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:15:1`

## ButtonPressEventDto

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:167:1`

## CognitoUserPoolConfig

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:169:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| clientId | property | `string` | yes |  |
| hostedDomain | property | `string \| undefined` | no |  |
| providers | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| redirectUris | property | `readonly string[] \| undefined` | no |  |
| region | property | `string` | yes |  |
| scopes | property | `readonly string[] \| undefined` | no |  |
| userPoolId | property | `string` | yes |  |

## CollectionItemPressEventDto

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:174:1`

## CollectionItemPressPayload

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:169:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| item | property | `Record<string, SerializableValue>` | yes |  |
| itemId | property | `string \| number` | yes |  |

## COMPLETE_OAUTH_AUTHORIZATION_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:625:14`

## CompleteOAuthAuthorizationInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:526:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attemptId | property | `string` | yes |  |
| response | property | `AuthOAuthAuthorizationResponse` | yes |  |

## ComponentDataBinding

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:314:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| componentId | property | `string` | yes |  |
| componentType | property | `string \| undefined` | no |  |
| events | property | `Readonly<Record<string, readonly EventBinding[]>> \| undefined` | no |  |
| props | property | `Readonly<Record<string, PropBinding>> \| undefined` | no |  |

## ComponentDataBindingRegistry

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:321:1`

## ComponentEventDto

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:149:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| payload | property | `TPayload` | yes |  |
| sourceNodeId | property | `string` | yes |  |
| type | property | `TType` | yes |  |

## ComponentEventDtoKind

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:179:1`

## ComponentEventPayloadValue

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:147:1`

## ComponentInstanceId

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:9:1`

## ComponentRequirements

Kind: `type`
Module: `src/requirements.ts`
Source: `src/requirements.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `Readonly<Partial<Record<"barcodeScanner" \| "cameraPreview" \| "ebookReader" \| "mediaPicker" \| "filePicker" \| "location" \| "notifications" \| "clipboard", true>>> \| undefined` | no |  |
| permissions | property | `Readonly<Partial<Record<"notifications" \| "clipboard" \| "camera" \| "microphone" \| "mediaLibrary" \| "mediaLibraryWrite" \| "locationForeground" \| "locationBackground" \| "biometrics", true>>> \| undefined` | no |  |

## ComponentTypeId

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:10:1`

## CreateNavigatorPlanOptions

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| customNavigators | property | `CustomNavigatorRegistry \| undefined` | no |  |
| expoRouterVersion | property | `string` | yes |  |
| platform | property | `NavigatorRuntimePlatform` | yes |  |
| responsiveSize | property | `NavigatorResponsiveSize \| undefined` | no |  |

## CredentialId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:6:1`

## CredentialKind

Kind: `unknown`
Module: `src/data/refs.ts`
Source: `src/data/refs.ts:4:1`

## CredentialRef

Kind: `type`
Module: `src/data/refs.ts`
Source: `src/data/refs.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| kind | property | `(string & {}) \| CredentialKind` | yes |  |
| label | property | `string \| undefined` | no |  |
| scope | property | `string \| undefined` | no |  |

## CustomNavigatorConfigIssue

Kind: `type`
Module: `src/navigator/extensions.ts`
Source: `src/navigator/extensions.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| path | property | `string \| undefined` | no |  |

## CustomNavigatorNode

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:260:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| config | property | `Readonly<Record<string, import("./serializable.js").SerializableValue>> \| undefined` | no |  |
| initialRouteName | property | `string \| undefined` | no |  |
| navigatorId | property | `string` | yes |  |
| routes | property | `RouteDefinition[]` | yes |  |
| type | property | `"custom"` | yes |  |

## CustomNavigatorRegistration

Kind: `type`
Module: `src/navigator/extensions.ts`
Source: `src/navigator/extensions.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| exportName | property | `string` | yes |  |
| id | property | `string` | yes |  |
| integration | property | `"expo-router-standard"` | yes |  |
| module | property | `string` | yes |  |
| platforms | property | `readonly NavigatorRuntimePlatform[]` | yes |  |
| router | property | `"stack" \| "tab"` | yes |  |
| stability | property | `NavigatorApiStability` | yes |  |
| validateConfig | property | `(config: CustomNavigatorNode["config"]) => readonly CustomNavigatorConfigIssue[]` | yes |  |

## CustomNavigatorRegistry

Kind: `unknown`
Module: `src/navigator/extensions.ts`
Source: `src/navigator/extensions.ts:23:1`

## DatabaseAdapterRef

Kind: `type`
Module: `src/data/refs.ts`
Source: `src/data/refs.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| config | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| exportName | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `"database"` | yes |  |
| packageName | property | `string \| undefined` | no |  |

## DatabaseDataSourceConfig

Kind: `type`
Module: `src/data/sources.ts`
Source: `src/data/sources.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| adapter | property | `DatabaseAdapterRef` | yes |  |
| collections | property | `Readonly<Record<string, DbCollectionDefinition>> \| undefined` | no |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpoints | property | `DataEndpointRegistry` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `"database"` | yes |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| schemas | property | `Readonly<Record<string, import("./schemas.js").DataSchema>> \| undefined` | no |  |

## DataContractValue

Kind: `unknown`
Module: `src/data/values.ts`
Source: `src/data/values.ts:3:1`

## DataDiagnosticCode

Kind: `unknown`
Module: `src/data/diagnostics.ts`
Source: `src/data/diagnostics.ts:5:1`

## DataDiagnosticSeverity

Kind: `unknown`
Module: `src/data/diagnostics.ts`
Source: `src/data/diagnostics.ts:3:1`

## DataEndpointConfig

Kind: `type`
Module: `src/data/endpoints.ts`
Source: `src/data/endpoints.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| baseUrl | property | `string \| undefined` | no |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `DataEndpointKind` | yes |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| operations | property | `DataOperationRegistry` | yes |  |
| path | property | `string \| undefined` | no |  |

## DataEndpointKind

Kind: `unknown`
Module: `src/data/endpoints.ts`
Source: `src/data/endpoints.ts:8:1`

## DataEndpointRegistry

Kind: `unknown`
Module: `src/data/endpoints.ts`
Source: `src/data/endpoints.ts:22:1`

## DataOperationConfig

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:171:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| conflictError | property | `DataOperationConflictError \| undefined` | no |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| database | property | `DataOperationDatabaseTarget \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpointId | property | `string \| undefined` | no |  |
| failureDetail | property | `DataOperationFailureDetail \| undefined` | no |  |
| id | property | `string` | yes |  |
| intent | property | `DataOperationIntent` | yes |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| method | property | `DataOperationMethod \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| pagination | property | `DataOperationPagination \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |
| protocol | property | `DataOperationProtocol` | yes |  |
| request | property | `DataOperationRequest \| undefined` | no |  |
| response | property | `DataOperationResponse \| undefined` | no |  |
| validationError | property | `DataOperationValidationError \| undefined` | no |  |

## DataOperationConflictError

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:98:1`

Declares which HTTP 409 conflict codes of an operation a consumer may surface. It is opt-in per
operation and independent of both `response` and `validationError`.

`codePath` is a dot-separated chain of own properties in the parsed JSON error body, for example
`error.code`. `codes` is the complete allow-list of lowercase snake_case identifiers of at most
64 characters.


Apply the declaration only to HTTP 409. Surface the value at `codePath` only when it is
a string that exactly equals a declared code, for example as the diagnostic `code`, with a
consumer-owned message. In every other case (undeclared operation or code, other status, missing
or malformed body) keep the normal diagnostic. Never forward the raw body, server messages or
credentials.

Security tests: `conflictError.test.ts#admits only a body path and allow-listed codes, never server messages`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| codePath | property | `string` | yes |  |
| codes | property | `readonly string[]` | yes |  |

## DataOperationDatabaseTarget

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| collection | property | `string` | yes |  |
| dataSourceId | property | `string` | yes |  |
| operations | property | `readonly DbCrudOperation[]` | yes |  |
| schema | property | `string \| undefined` | no |  |

## DataOperationFailureDetail

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:113:1`

Declares an explicitly permitted, typed projection from one operation failure response. A case
applies only when both its exact HTTP `status` and the code at the enclosing `codePath` match.

Consumers expose only these fields after validating their paths and types. They must distinguish
a matched failure from a success response. An undeclared, unmatched or malformed response keeps
the normal diagnostic.

Security tests: `failureDetail.test.ts#admits only declared typed details for an exact status-and-code pair`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cases | property | `readonly DataOperationFailureDetailCase[]` | yes |  |
| codePath | property | `string` | yes |  |

## DataOperationFailureDetailCase

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:119:1`

Declares the only status-and-code pair that may expose its listed failure detail fields.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| details | property | `readonly DataOperationFailureDetailField[]` | yes |  |
| status | property | `number` | yes |  |

## DataOperationFailureDetailCodeField

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:150:1`

Declares one approved reason-code projection from an exact failure response.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| codes | property | `readonly string[]` | yes |  |
| name | property | `string` | yes |  |
| path | property | `string` | yes |  |
| type | property | `"code"` | yes |  |

## DataOperationFailureDetailField

Kind: `unknown`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:126:1`

Declares one caller-safe failure detail field and the body path from which it may be read.

## DataOperationFailureDetailIntegerArrayField

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:165:1`

Declares one safe list of row-number integers from an exact failure response.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| path | property | `string` | yes |  |
| type | property | `"integer-array"` | yes |  |

## DataOperationFailureDetailIntegerField

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:158:1`

Declares one safe integer projection from an exact failure response.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| path | property | `string` | yes |  |
| type | property | `"integer"` | yes |  |

## DataOperationFailureDetailOutcomeArrayField

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:133:1`

Declares a bounded list of sanitized row outcomes from an exact failure response.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| codes | property | `readonly string[]` | yes |  |
| maxItems | property | `number` | yes |  |
| name | property | `string` | yes |  |
| path | property | `string` | yes |  |
| statuses | property | `readonly string[]` | yes |  |
| type | property | `"outcome-array"` | yes |  |

## DataOperationFailureOutcome

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:143:1`

Carries only the input row index, approved outcome status and optional approved error code.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string \| undefined` | no |  |
| rowIndex | property | `number` | yes |  |
| status | property | `string` | yes |  |

## DataOperationIntent

Kind: `unknown`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:10:1`

## DataOperationMethod

Kind: `unknown`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:12:1`

## DataOperationPagination

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cursorPath | property | `string \| undefined` | no |  |
| kind | property | `"unknown" \| (string & {}) \| "cursor" \| "limit-offset" \| "page"` | yes |  |
| limitParameter | property | `string \| undefined` | no |  |
| offsetParameter | property | `string \| undefined` | no |  |
| pageParameter | property | `string \| undefined` | no |  |
| pageSizeParameter | property | `string \| undefined` | no |  |

## DataOperationParameter

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| location | property | `DataOperationParameterLocation` | yes |  |
| name | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| schema | property | `DataSchema \| undefined` | no |  |
| schemaRef | property | `DataSchemaRef \| undefined` | no |  |

## DataOperationParameterLocation

Kind: `unknown`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:17:1`

## DataOperationProtocol

Kind: `unknown`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:15:1`

## DataOperationRegistry

Kind: `unknown`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:191:1`

## DataOperationRequest

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentType | property | `string \| undefined` | no |  |
| parameters | property | `readonly DataOperationParameter[] \| undefined` | no |  |
| schema | property | `DataSchema \| undefined` | no |  |
| schemaRef | property | `DataSchemaRef \| undefined` | no |  |

## DataOperationResponse

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentType | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| schema | property | `DataSchema \| undefined` | no |  |
| schemaRef | property | `DataSchemaRef \| undefined` | no |  |
| status | property | `string \| number \| undefined` | no |  |

## DataOperationValidationError

Kind: `type`
Module: `src/data/operations.ts`
Source: `src/data/operations.ts:77:1`

Declares which HTTP 400 validation error codes of an operation a consumer may surface. It is
independent of `response`, which keeps describing the success response.

`codePath` is a dot-separated chain of own properties in the parsed JSON error body, for example
`error.code`. `codes` is the complete allow-list of lowercase snake_case identifiers of at most
64 characters.


Apply the declaration only to HTTP 400. Surface the value at `codePath` only when it is
a string that exactly equals a declared code, for example as the diagnostic `code`, with a
consumer-owned message. In every other case (undeclared operation or code, other status, missing
or malformed body) keep the normal diagnostic. Never forward the raw body, server messages or
credentials.

Security tests: `validationError.test.ts#admits only a body path and allow-listed codes, never server messages`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| codePath | property | `string` | yes |  |
| codes | property | `readonly string[]` | yes |  |

## DataPath

Kind: `unknown`
Module: `src/data/values.ts`
Source: `src/data/values.ts:5:1`

## DataSchema

Kind: `type`
Module: `src/data/schemas.ts`
Source: `src/data/schemas.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| additionalProperties | property | `boolean \| DataSchema \| undefined` | no |  |
| allOf | property | `readonly DataSchema[] \| undefined` | no |  |
| anyOf | property | `readonly DataSchema[] \| undefined` | no |  |
| const | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| default | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| enum | property | `readonly import("../serializable.js").SerializableValue[] \| undefined` | no |  |
| format | property | `string \| undefined` | no |  |
| items | property | `DataSchema \| undefined` | no |  |
| nullable | property | `boolean \| undefined` | no |  |
| oneOf | property | `readonly DataSchema[] \| undefined` | no |  |
| properties | property | `Readonly<Record<string, DataSchema>> \| undefined` | no |  |
| ref | property | `DataSchemaRef \| undefined` | no |  |
| required | property | `readonly string[] \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |
| type | property | `DataSchemaPrimitiveType \| readonly DataSchemaPrimitiveType[] \| undefined` | no |  |

## DataSchemaPrimitiveType

Kind: `unknown`
Module: `src/data/schemas.ts`
Source: `src/data/schemas.ts:6:1`

## DataSchemaProperty

Kind: `type`
Module: `src/data/schemas.ts`
Source: `src/data/schemas.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| schema | property | `DataSchema` | yes |  |

## DataSchemaRef

Kind: `type`
Module: `src/data/schemas.ts`
Source: `src/data/schemas.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## DataSchemaRegistry

Kind: `unknown`
Module: `src/data/schemas.ts`
Source: `src/data/schemas.ts:37:1`

## DataSchemaSlot

Kind: `type`
Module: `src/data/schemas.ts`
Source: `src/data/schemas.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| schema | property | `DataSchema \| undefined` | no |  |
| schemaRef | property | `DataSchemaRef \| undefined` | no |  |

## DataSourceCollectionRegistry

Kind: `unknown`
Module: `src/data/sources.ts`
Source: `src/data/sources.ts:11:1`

## DataSourceConfig

Kind: `unknown`
Module: `src/data/sources.ts`
Source: `src/data/sources.ts:28:1`

## DataSourceDiagnostic

Kind: `type`
Module: `src/data/diagnostics.ts`
Source: `src/data/diagnostics.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| apiId | property | `string \| undefined` | no |  |
| code | property | `DataDiagnosticCode` | yes |  |
| dataSourceId | property | `string \| undefined` | no |  |
| endpointId | property | `string \| undefined` | no |  |
| hint | property | `string \| undefined` | no |  |
| message | property | `string` | yes |  |
| operationId | property | `string \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |
| severity | property | `DataDiagnosticSeverity` | yes |  |

## DataSourceDiagnosticResult

Kind: `unknown`
Module: `src/data/diagnostics.ts`
Source: `src/data/diagnostics.ts:34:1`

## DataSourceId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:2:1`

## DataSourceKind

Kind: `unknown`
Module: `src/data/sources.ts`
Source: `src/data/sources.ts:13:1`

## DataSourceRegistry

Kind: `unknown`
Module: `src/data/sources.ts`
Source: `src/data/sources.ts:29:1`

## DbAdapter

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `DbAdapterCapabilities` | yes |  |
| delete | method | `<TRecord extends object = DbRecord>(input: DbDeleteInput) => Promise<DbResult<TRecord[]>>` | yes |  |
| findById | method | `<TRecord extends object = DbRecord>(input: DbFindByIdInput) => Promise<DbResult<null \| TRecord>>` | yes |  |
| insert | method | `<TRecord extends object = DbRecord>(input: DbInsertInput<TRecord>) => Promise<DbResult<TRecord[]>>` | yes |  |
| select | method | `<TRecord extends object = DbRecord>(input: DbSelectInput) => Promise<DbResult<TRecord[]>>` | yes |  |
| transaction | method | `(<TResult>(run: (adapter: DbAdapter) => Promise<TResult>) => Promise<DbResult<TResult>>) \| undefined` | no |  |
| update | method | `<TRecord extends object = DbRecord>(input: DbUpdateInput<TRecord>) => Promise<DbResult<TRecord[]>>` | yes |  |

## DbAdapterCapabilities

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:77:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| realtime | property | `boolean` | yes |  |
| returning | property | `boolean` | yes |  |
| transactions | property | `boolean` | yes |  |

## DbAdapterError

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |

## DbAdminAdapter

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:238:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `DbAdminAdapterCapabilities` | yes |  |
| createCollection | method | `(input: DbCollectionDefinition) => Promise<DbAdminResult>` | yes |  |
| deleteCollection | method | `(input: DbCollectionReference) => Promise<DbAdminResult>` | yes |  |
| generateCreateCollectionSql | method | `(input: DbCollectionDefinition) => DbAdminResult` | yes |  |
| generateDeleteCollectionSql | method | `(input: DbCollectionReference) => DbAdminResult` | yes |  |

## DbAdminAdapterCapabilities

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:233:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| directExecution | property | `boolean` | yes |  |
| schemaGeneration | property | `boolean` | yes |  |

## DbAdminResult

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:214:1`

## DbChangeEvent

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:106:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| committedAt | property | `string \| undefined` | no |  |
| kind | property | `DbChangeKind` | yes |  |
| previousRecord | property | `TRecord \| undefined` | no |  |
| record | property | `TRecord \| null` | yes |  |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |

## DbChangeKind

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:104:1`

## DbChangeListener

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:115:1`

## DbCollectionConflict

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:176:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| field | property | `string \| undefined` | no |  |
| message | property | `string` | yes |  |

## DbCollectionDefinition

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:163:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fields | property | `readonly DbFieldDefinition[]` | yes |  |
| name | property | `string` | yes |  |
| primaryKey | property | `string \| undefined` | no |  |
| schema | property | `string \| undefined` | no |  |

## DbCollectionProvisioning

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:194:1`

## DbCollectionReference

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:170:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| schema | property | `string \| undefined` | no |  |

## DbCollectionSubscriptionInput

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:123:1`

## DbCrudOperation

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:102:1`

## DbDeleteInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:73:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| filters | property | `readonly DbFilter[]` | yes |  |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |

## DbFieldDefinition

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:154:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultValue | property | `string \| number \| boolean \| null \| undefined` | no |  |
| generatedOnInsert | property | `DbFieldGeneration \| undefined` | no |  |
| name | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| type | property | `DbFieldType` | yes |  |
| unique | property | `boolean \| undefined` | no |  |

## DbFieldGeneration

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:152:1`

## DbFieldType

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:143:1`

## DbFilter

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| field | property | `string` | yes |  |
| operator | property | `DbFilterOperator` | yes |  |
| value | property | `unknown` | yes |  |

## DbFilterOperator

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:37:1`

## DbFindByIdInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:58:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| columns | property | `readonly string[] \| undefined` | no |  |
| id | property | `string \| number` | yes |  |
| idField | property | `string \| undefined` | no |  |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |

## DbInsertInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:64:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |
| values | property | `TRecord \| readonly TRecord[]` | yes |  |

## DbPage

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| limit | property | `number \| undefined` | no |  |
| offset | property | `number \| undefined` | no |  |

## DbRealtimeAdapter

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:130:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| realtime | property | `{ subscribeToCollection<TRecord extends object = DbRecord>(input: DbCollectionSubscriptionInput, listener: DbChangeListener<TRecord>): DbSubscription; subscribeToRecord<TRecord extends object = DbRecord>(input: DbRecordSubscriptionInput, listener: DbChangeListener<TRecord>): DbSubscription; }` | yes |  |

## DbRecord

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:1:1`

## DbRecordSubscriptionInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:125:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string \| number` | yes |  |
| idField | property | `string \| undefined` | no |  |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |

## DbResult

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:18:1`

## DbSelectInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| columns | property | `readonly string[] \| undefined` | no |  |
| filters | property | `readonly DbFilter[] \| undefined` | no |  |
| page | property | `DbPage \| undefined` | no |  |
| schema | property | `string \| undefined` | no |  |
| sort | property | `readonly DbSort[] \| undefined` | no |  |
| table | property | `string` | yes |  |

## DbSort

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| direction | property | `DbSortDirection \| undefined` | no |  |
| field | property | `string` | yes |  |

## DbSortDirection

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:25:1`

## DbSubscription

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:119:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| unsubscribe | method | `() => Promise<void> \| void` | yes |  |

## DbSuccess

Kind: `unknown`
Module: `src/db.ts`
Source: `src/db.ts:9:1`

## DbTableInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |

## DbUpdateInput

Kind: `type`
Module: `src/db.ts`
Source: `src/db.ts:68:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| filters | property | `readonly DbFilter[]` | yes |  |
| schema | property | `string \| undefined` | no |  |
| table | property | `string` | yes |  |
| values | property | `Partial<TRecord>` | yes |  |

## DEFAULT_AUTH_FLOW

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:124:14`

## DEPLOYMENT_CAPABILITIES

Kind: `value`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:7:14`

## DEPLOYMENT_PROVIDER_CAPABILITY_IDS

Kind: `value`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:17:14`

## DeploymentAuthenticationRequiredAction

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:62:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| provider | property | `string` | yes |  |
| target | property | `"web" \| "android" \| "ios" \| undefined` | no |  |
| type | property | `"authentication"` | yes |  |

## DeploymentAuthenticationState

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:87:1`

## DeploymentAutomatedProvisioningRequirement

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:100:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| id | property | `string` | yes |  |
| message | property | `string` | yes |  |
| provider | property | `string` | yes |  |
| target | property | `"web" \| "android" \| "ios" \| undefined` | no |  |
| type | property | `"automated"` | yes |  |

## DeploymentCapability

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:15:1`

## DeploymentCredentialReference

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:43:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| provider | property | `string` | yes |  |

## DeploymentFailure

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:55:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| provider | property | `string \| undefined` | no |  |
| target | property | `"web" \| "android" \| "ios" \| undefined` | no |  |

## DeploymentManualAction

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| provider | property | `string \| undefined` | no |  |
| target | property | `"web" \| "android" \| "ios"` | yes |  |
| type | property | `"manual-action"` | yes |  |
| url | property | `string \| undefined` | no |  |

## DeploymentMonetizationAdapter

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:98:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inspectAsync | method | `(context: MonetizationAdapterContext) => Promise<DeploymentProviderResult<MonetizationTargetState>>` | yes |  |
| syncAsync | method | `(request: MonetizationSyncRequest) => Promise<DeploymentProviderResult<MonetizationTargetState>>` | yes |  |
| target | property | `"android" \| "ios"` | yes |  |

## DeploymentProviderCapabilityDescriptor

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `"setup" \| "web-publish" \| "android-build" \| "android-publish" \| "ios-build" \| "ios-publish" \| "store-listing" \| "monetization" \| "release"` | yes |  |
| targets | property | `readonly ("web" \| "android" \| "ios")[]` | yes |  |

## DeploymentProviderCapabilityId

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:29:1`

## DeploymentProviderCapabilityState

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | `"prepare" \| "provision" \| "build" \| "publish" \| "verify"` | yes |  |
| reason | property | `string \| undefined` | no |  |
| status | property | `"available" \| "unavailable"` | yes |  |

## DeploymentProviderDescriptor

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `readonly DeploymentProviderCapabilityDescriptor[]` | yes |  |
| displayName | property | `string` | yes |  |
| id | property | `string` | yes |  |
| packageName | property | `string` | yes |  |

## DeploymentProviderRegistration

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:329:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| androidBuilder | property | `AndroidDeploymentBuilder \| undefined` | no |  |
| androidPublisher | property | `AndroidDeploymentPublisher \| undefined` | no |  |
| descriptor | property | `DeploymentProviderDescriptor` | yes |  |
| iosBuilder | property | `IosDeploymentBuilder \| undefined` | no |  |
| iosPublisher | property | `IosDeploymentPublisher \| undefined` | no |  |
| monetization | property | `DeploymentMonetizationAdapter \| undefined` | no |  |
| release | property | `DeploymentReleaseAdapter \| undefined` | no |  |
| setup | property | `DeploymentProviderSetupAdapter \| undefined` | no |  |
| storeListing | property | `DeploymentStoreListingAdapter \| undefined` | no |  |
| webPublisher | property | `WebDeploymentPublisher \| undefined` | no |  |

## DeploymentProviderResult

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:82:1`

## DeploymentProviderSetupAdapter

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:128:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inspectSetup | method | `(context: DeploymentProviderSetupContext) => Promise<DeploymentProviderSetupInspection>` | yes |  |
| provider | property | `string` | yes |  |

## DeploymentProviderSetupContext

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:114:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| projectRoot | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| target | property | `"web" \| "android" \| "ios" \| undefined` | no |  |

## DeploymentProviderSetupInspection

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:121:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| authentication | property | `DeploymentAuthenticationState` | yes |  |
| capabilities | property | `readonly DeploymentProviderCapabilityState[]` | yes |  |
| provider | property | `string` | yes |  |
| provisioning | property | `readonly DeploymentProvisioningRequirement[]` | yes |  |

## DeploymentProvisioningRequirement

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:109:1`

## DeploymentReleaseAdapter

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:146:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| controlAsync | method | `(request: ReleaseControlRequest) => Promise<ReleaseControlExecutionResult>` | yes |  |
| executeStepAsync | method | `(request: ReleaseStepExecutionRequest) => Promise<ReleaseMutationResult>` | yes |  |
| inspectAsync | method | `(request: ReleaseInspectionRequest) => Promise<DeploymentProviderResult<ReleaseObservedNativeState>>` | yes |  |
| target | property | `"android" \| "ios"` | yes |  |

## DeploymentRequiredAction

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:79:1`

## DeploymentSecretMaterial

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:49:1`

## DeploymentSecretResolver

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:51:1`

## DeploymentStoreIdentity

Kind: `unknown`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:133:1`

## DeploymentStoreListingAdapter

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:117:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inspectAsync | method | `(context: StoreListingAdapterContext) => Promise<DeploymentProviderResult<StoreListingTargetState>>` | yes |  |
| syncAsync | method | `(request: StoreListingSyncRequest) => Promise<DeploymentProviderResult<StoreListingTargetState>>` | yes |  |
| target | property | `StoreListingTarget` | yes |  |

## DeviceAuthenticationPolicy

Kind: `type`
Module: `src/deviceAuthentication.ts`
Source: `src/deviceAuthentication.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| appLock | property | `AppLockPolicy \| undefined` | no |  |
| biometricSecurityLevel | property | `DeviceBiometricSecurityLevel \| undefined` | no |  |
| deviceCredentialFallback | property | `boolean \| undefined` | no |  |
| protectedSession | property | `boolean \| undefined` | no |  |

## DeviceBiometricSecurityLevel

Kind: `unknown`
Module: `src/deviceAuthentication.ts`
Source: `src/deviceAuthentication.ts:2:1`

## DRAWER_POSITIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:90:14`

## DRAWER_TYPES

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:93:14`

## DrawerNavigatorNode

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:238:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| initialRouteName | property | `string \| undefined` | no |  |
| options | property | `DrawerNavigatorOptions \| undefined` | no |  |
| routes | property | `RouteDefinition[]` | yes |  |
| type | property | `"drawer"` | yes |  |

## DrawerNavigatorOptions

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:96:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| drawerPosition | property | `"left" \| "right" \| undefined` | no |  |
| drawerType | property | `"front" \| "back" \| "slide" \| "permanent" \| undefined` | no |  |
| headerShown | property | `boolean \| undefined` | no |  |
| swipeEnabled | property | `boolean \| undefined` | no |  |

## DrawerPosition

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:91:1`

## DrawerType

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:94:1`

## EndpointId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:3:1`

## EventBinding

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:305:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| target | property | `BindingInvocation \| BindingEventCollectionInvocation \| BindingFederatedSearch \| BindingSearchContinuation` | yes |  |
| when | property | `BindingCondition \| undefined` | no |  |

## ExpoRouterNavigatorModule

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:51:1`

## ExternalGraphQlApiDefinition

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:55:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpoints | property | `DataEndpointRegistry` | yes |  |
| endpointUrl | property | `string` | yes |  |
| id | property | `string` | yes |  |
| introspection | property | `GraphQlIntrospectionConfig \| undefined` | no |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| origin | property | `"external"` | yes |  |
| protocol | property | `"graphql"` | yes |  |
| schemas | property | `Readonly<Record<string, import("./schemas.js").DataSchema>> \| undefined` | no |  |

## ExternalRestApiDefinition

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:43:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| baseUrl | property | `string` | yes |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpoints | property | `DataEndpointRegistry` | yes |  |
| id | property | `string` | yes |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| openApi | property | `OpenApiDocumentRef \| undefined` | no |  |
| origin | property | `"external"` | yes |  |
| protocol | property | `"rest"` | yes |  |
| schemas | property | `Readonly<Record<string, import("./schemas.js").DataSchema>> \| undefined` | no |  |

## FactEnvelope

Kind: `unknown`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:38:1`

A versioned portable fact with content integrity, provenance, and explicit availability.

## findForbiddenInlineSecretFields

Kind: `function`
Module: `src/secrets.ts`
Source: `src/secrets.ts:183:1`

### Signatures

- `(value: unknown) => readonly string[]`
  - value: `unknown`
  - returns: `readonly string[]`

## findInvalidThemeColorReferences

Kind: `function`
Module: `src/appManifest/findInvalidThemeColorReferences.ts`
Source: `src/appManifest/findInvalidThemeColorReferences.ts:24:1`

Report Component color values that are not a string accepted by their `colorDomain` or a swatch
reference resolving in the applicable Theme and color mode. Input must already be structurally
valid; `components` is the metadata published by the packages that own the node types, and nodes
without metadata are not inspected.

Both modes apply unless a node or ancestor pins a literal `mode`. A `themeId` naming a registered
Theme selects it for that subtree; otherwise the inherited Theme applies.

### Signatures

- `(source: ThemeColorReferenceSource, components: Readonly<Record<string, import("../ui.js").UiComponentMeta>>) => readonly ThemeColorReferenceIssue[]`
  - components: `Readonly<Record<string, import("../ui.js").UiComponentMeta>>`
  - source: `ThemeColorReferenceSource`
  - returns: `readonly ThemeColorReferenceIssue[]`

## FIXED_HEADLESS_TABS_PRESENTATIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:103:14`

## FixedHeadlessTabsPresentation

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:104:1`

## FlowApprovalRequest

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:242:1`

A serializable human-approval request associated with one durable run.

An approval starts `pending` and transitions exactly once to `approved`, `rejected`, `expired`,
or `cancelled`; those states are terminal. A step approval identifies its exact attempt so a
later retry cannot resolve an earlier request. Consumers validate timestamps and transitions.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| context | property | `FlowDataRef \| undefined` | no |  |
| expiresAt | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| message | property | `string \| undefined` | no |  |
| requestedAt | property | `string` | yes |  |
| requestedBy | property | `string \| undefined` | no |  |
| resolvedAt | property | `string \| undefined` | no |  |
| resolvedBy | property | `string \| undefined` | no |  |
| runId | property | `string` | yes |  |
| status | property | `FlowApprovalStatus` | yes |  |
| step | property | `FlowStepRef \| undefined` | no |  |

## FlowApprovalStatus

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:234:1`

## FlowArtifactId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:11:1`

## FlowArtifactRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifactId | property | `string` | yes |  |
| byteLength | property | `number \| undefined` | no |  |
| checksum | property | `string \| undefined` | no |  |
| kind | property | `"artifact"` | yes |  |
| mediaType | property | `string \| undefined` | no |  |

## FlowDataRef

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:41:1`

## FlowDefinition

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:132:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| edges | property | `readonly FlowEdge[]` | yes |  |
| id | property | `string` | yes |  |
| nodes | property | `readonly FlowNode[]` | yes |  |
| title | property | `string` | yes |  |
| triggers | property | `readonly FlowTrigger[]` | yes |  |
| version | property | `number` | yes |  |

## FlowDefinitionRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:143:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| version | property | `number` | yes |  |

## FlowEdge

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:99:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| condition | property | `FlowEdgeCondition \| undefined` | no |  |
| id | property | `string` | yes |  |
| source | property | `{ readonly nodeId: FlowNodeId; readonly portId: FlowPortId; }` | yes |  |
| target | property | `{ readonly nodeId: FlowNodeId; readonly portId: FlowPortId; }` | yes |  |

## FlowEdgeCondition

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:93:1`

A condition declared on an edge without embedding executable expressions.

A `value` condition evaluates `path` as an RFC 6901 JSON Pointer against the source port's
JSON value; the empty string denotes the complete value. Missing-pointer evaluation does not
match. `equals` uses JSON structural equality: values have the same type and recursive array
order and object member/value pairs, independent of object member order. Engines must not use
coercion, locale comparison, or executable expressions.

## FlowEdgeId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:8:1`

## FlowError

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:158:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| details | property | `FlowDataRef \| undefined` | no |  |
| message | property | `string` | yes |  |
| retryable | property | `boolean` | yes |  |

## FlowExecutionStatus

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:148:1`

## FlowId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:5:1`

## FlowInlineDataRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:35:1`

A schema-agnostic inline data reference.

Inline values are ordinary non-secret data. Consumers must reject a value at a credential
configuration position and require a `FlowSecretRef` there; TypeScript cannot prove that
invariant after JSON has crossed a trust boundary.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"inline"` | yes |  |
| value | property | `import("./serializable.js").SerializableValue` | yes |  |

## FlowNode

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:77:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | `FlowProviderCapabilityRef` | yes |  |
| config | property | `Readonly<Record<string, FlowNodeConfigValue>> \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string \| undefined` | no |  |
| ports | property | `readonly FlowPortDescriptor[]` | yes |  |

## FlowNodeConfig

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:64:1`

## FlowNodeConfigValue

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:63:1`

JSON-safe node configuration references.

A configuration value is always explicitly either non-secret data or a secret-store reference;
raw JSON values are intentionally not accepted. Provider consumers own validation of the
declared configuration shape and credential positions before execution.

## FlowNodeId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:6:1`

## FlowPortDescriptor

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:67:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| data | property | `DataSchemaSlot \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| direction | property | `"input" \| "output"` | yes |  |
| id | property | `string` | yes |  |
| label | property | `string \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |

## FlowPortId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:7:1`

## FlowProviderCapabilityId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:12:1`

## FlowProviderCapabilityRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilityId | property | `string` | yes |  |
| providerId | property | `string` | yes |  |

## FlowRunId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:9:1`

## FlowRunRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:229:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| flow | property | `FlowDefinitionRef` | yes |  |
| id | property | `string` | yes |  |

## FlowRunSnapshot

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:213:1`

A durable snapshot of an execution against one immutable flow revision.

A run begins `pending`, may move to `running` or `cancelled`, and is terminal once
`cancelled`, `failed`, `succeeded`, or `timed_out`. `waiting_for_approval` pauses an otherwise
running run; resolving its pending approval resumes it or ends it as cancelled or failed.
Consumers must validate these transitions and must retain the referenced definition revision.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| completedAt | property | `string \| undefined` | no |  |
| createdAt | property | `string` | yes |  |
| error | property | `FlowError \| undefined` | no |  |
| flow | property | `FlowDefinitionRef` | yes |  |
| id | property | `string` | yes |  |
| input | property | `Readonly<Record<string, FlowDataRef>> \| undefined` | no |  |
| output | property | `Readonly<Record<string, FlowDataRef>> \| undefined` | no |  |
| startedAt | property | `string \| undefined` | no |  |
| status | property | `FlowExecutionStatus` | yes |  |
| steps | property | `readonly FlowStepSnapshot[]` | yes |  |
| trace | property | `readonly FlowTraceEvent[] \| undefined` | no |  |
| trigger | property | `FlowRunTrigger` | yes |  |

## FlowRunTrigger

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:200:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| data | property | `FlowDataRef \| undefined` | no |  |
| kind | property | `"event" \| "schedule" \| "manual" \| "webhook"` | yes |  |
| triggerId | property | `string` | yes |  |

## FlowSecretRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:52:1`

A secret-store reference that deliberately excludes secret material.


Credential configuration must use this reference. Flow consumers must validate provider
configuration at their boundary, reject inline credentials, and redact secrets from errors and
traces. This portable DTO cannot determine which arbitrary provider fields are credentials, so
it provides no runtime validation and makes no static guarantee for untyped JSON.

Security tests: `flow.test.ts#accepts secret references but excludes inline secret material from their contract`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"secret"` | yes |  |
| ref | property | `string` | yes |  |

## FlowStepId

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:10:1`

## FlowStepRef

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:192:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attempt | property | `number` | yes |  |
| id | property | `string` | yes |  |
| nodeId | property | `string` | yes |  |
| runId | property | `string` | yes |  |

## FlowStepSnapshot

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:178:1`

A durable snapshot of one execution attempt for a graph node.

`attempt` is a one-based, monotonically increasing number for this run and node. A retry has a
new step snapshot and attempt number; consumers must not overwrite a completed attempt.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attempt | property | `number` | yes |  |
| completedAt | property | `string \| undefined` | no |  |
| error | property | `FlowError \| undefined` | no |  |
| id | property | `string` | yes |  |
| input | property | `Readonly<Record<string, FlowDataRef>> \| undefined` | no |  |
| nodeId | property | `string` | yes |  |
| output | property | `Readonly<Record<string, FlowDataRef>> \| undefined` | no |  |
| startedAt | property | `string \| undefined` | no |  |
| status | property | `FlowExecutionStatus` | yes |  |
| trace | property | `readonly FlowTraceEvent[] \| undefined` | no |  |

## FlowTraceEvent

Kind: `type`
Module: `src/flow.ts`
Source: `src/flow.ts:166:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attributes | property | `Readonly<Record<string, import("./serializable.js").SerializableValue>> \| undefined` | no |  |
| level | property | `"error" \| "info" \| "debug" \| "warn"` | yes |  |
| message | property | `string` | yes |  |
| timestamp | property | `string` | yes |  |

## FlowTrigger

Kind: `unknown`
Module: `src/flow.ts`
Source: `src/flow.ts:115:1`

A portable trigger declaration; runtime scheduling and delivery remain provider-owned.

A schedule uses a five-field POSIX cron expression: minute, hour, day of month, month, and day
of week. Seconds, years, macros, and implementation-specific extensions are invalid. `timezone`
is an IANA time-zone name and defaults to `Etc/UTC`. Match it against local wall-clock time; a
spring-forward nonexistent local time is skipped and each occurrence of a repeated local time
during a fall-back transition fires separately. When both day-of-month and day-of-week are
restricted, either match is sufficient, following POSIX cron semantics.

## FORBIDDEN_INLINE_SECRET_FIELDS

Kind: `value`
Module: `src/secrets.ts`
Source: `src/secrets.ts:174:14`

## FormSubmitEventDto

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:160:1`

## FormSubmitValues

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:158:1`

## GraphProjection

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:166:1`

A serializable Rules DAG projection for consumers such as graph visualizations.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| edges | property | `readonly GraphProjectionEdge[]` | yes |  |
| nodes | property | `readonly GraphProjectionNode[]` | yes |  |
| projectionHash | property | `string` | yes |  |
| schemaVersion | property | `1` | yes |  |
| scope | property | `Scope` | yes |  |

## GraphProjectionEdge

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:175:1`

One directed dependency edge in a portable Rules graph projection.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fromNodeId | property | `string` | yes |  |
| toNodeId | property | `string` | yes |  |

## GraphProjectionNode

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:181:1`

One evaluated rule node in a portable Rules graph projection.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| result | property | `RuleResultDto` | yes |  |

## GraphQlIntrospectionConfig

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:50:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| enabled | property | `boolean` | yes |  |
| schemaVersion | property | `string \| undefined` | no |  |

## HEADLESS_TABS_PRESENTATIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:106:14`

## HeadlessTabsAppearance

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:158:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| background | property | `NavigationThemeRoleReference` | yes |  |
| branding | property | `NavigationBranding \| undefined` | no |  |
| divider | property | `NavigationThemeRoleReference` | yes |  |
| foreground | property | `NavigationThemeRoleReference` | yes |  |
| interaction | property | `NavigationInteractionAppearance` | yes |  |
| sidebarBackground | property | `MediaAssetReference \| undefined` | no |  |

## HeadlessTabsConfig

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:189:1`

## HeadlessTabsPresentation

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:111:1`

## HeadlessTabsPresentationConfig

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:168:1`

## HeadlessTabsWebConfig

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:193:1`

## IconSpec

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:257:1`

## ImageAssetSource

Kind: `unknown`
Module: `src/storage.ts`
Source: `src/storage.ts:133:1`

## ImageMetadata

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:104:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| createdAt | property | `string \| undefined` | no |  |
| fileName | property | `string \| undefined` | no |  |
| sizeBytes | property | `number \| undefined` | no |  |

## INFRA_ADAPTER_CATALOG

Kind: `value`
Module: `src/infraCatalog.ts`
Source: `src/infraCatalog.ts:9:14`

## INFRA_RUNTIME_COMPATIBILITY

Kind: `value`
Module: `src/infraCatalog.ts`
Source: `src/infraCatalog.ts:2:14`

## InfraAdapterDescriptor

Kind: `unknown`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:29:1`

## InfraAdapterId

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:12:1`

## InfraAuthConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:205:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cognito | property | `CognitoUserPoolConfig & { readonly flow?: AuthFlowConfig; readonly profile?: AuthProfileSpec; readonly scope?: AuthScope; readonly signIn?: AuthSignInSpec; readonly signUp?: AuthSignUpSpec; }` | yes |  |
| neon | property | `{ readonly flow?: AuthFlowConfig; readonly oauth?: AuthOAuthConfig; readonly profile?: AuthProfileSpec; readonly scope?: AuthScope; readonly signIn?: AuthSignInSpec; readonly signUp?: AuthSignUpSpec; }` | yes |  |
| supabase | property | `{ readonly flow?: AuthFlowConfig; readonly oauth?: AuthOAuthConfig; readonly profile?: AuthProfileSpec; readonly scope?: AuthScope; readonly signIn?: AuthSignInSpec; readonly signUp?: AuthSignUpSpec; }` | yes |  |

## InfraAuthSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:258:1`

## InfraAuthzConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:231:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cerbos | property | `{ readonly kind: "ABAC" \| "RBAC"; readonly policies?: ValueMap<string, string>; }` | yes |  |

## InfraAuthzSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:260:1`

## InfraCapability

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:13:1`

## InfraComputeAdapter

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:75:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| descriptor | property | `InfraAdapterDescriptor<P>` | yes |  |
| destroyAsync | method | `(context: InfraExecutionContext, request: InfraDestroyRequest) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| ensureAsync | method | `(context: InfraExecutionContext, selection: InfraComputeSelection<P>) => Promise<InfraResult<InfraComputeSnapshot>>` | yes |  |
| inspectAsync | method | `(context: InfraExecutionContext, selection: InfraComputeSelection<P>) => Promise<InfraResult<InfraComputeSnapshot>>` | yes |  |
| planAsync | method | `(context: InfraExecutionContext, selection: InfraComputeSelection<P>) => Promise<InfraResult<readonly InfraPlanAction[]>>` | yes |  |
| statusAsync | method | `(context: InfraExecutionContext) => Promise<InfraResult<readonly InfraResourceStatus[]>>` | yes |  |
| validateAsync | method | `(context: InfraExecutionContext, selection: InfraComputeSelection<P>) => Promise<InfraResult<null>>` | yes |  |

## InfraComputeConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ec2 | property | `{ readonly ami: string; readonly architecture: "arm64" \| "x86_64"; readonly instanceType: string; readonly region: string; readonly securityGroupIds: readonly string[]; readonly ssh: { readonly authorizedCidrs: readonly string[]; readonly credentials: InfraControlPlaneCredentialRef; readonly hostKeyFingerprint: string; readonly keyName: string; readonly port?: number; readonly user?: string; }; readonly subnetId: string; readonly vpcId: string; readonly credentials?: InfraControlPlaneCredentialRef; readonly iamInstanceProfile?: string; readonly rootVolume?: { readonly deleteOnTermination?: boolean; readonly iops?: number; readonly sizeGiB?: number; readonly throughputMiBps?: number; readonly type?: "gp2" \| "gp3" \| "io1" \| "io2"; }; readonly tags?: Readonly<Record<string, string>>; }` | yes |  |
| hetzner | property | `{ readonly location: string; readonly credentials?: InfraControlPlaneCredentialRef; readonly image?: string; readonly serverType?: string; readonly ssh?: { readonly credentials?: InfraControlPlaneCredentialRef; readonly port?: number; readonly user?: string; }; }` | yes |  |
| local | property | `{ readonly workingDirectory?: string; }` | yes |  |

## InfraComputeDeploymentSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:118:1`

## InfraComputeProviderId

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:20:1`

## InfraComputeSelection

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:104:1`

## InfraComputeSnapshot

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outputs | property | `readonly InfraOutput[]` | yes |  |
| resources | property | `readonly InfraOwnedResource[]` | yes |  |
| targets | property | `readonly InfraComputeTarget[]` | yes |  |

## InfraComputeTarget

Kind: `unknown`
Module: `src/types/infraTargets.ts`
Source: `src/types/infraTargets.ts:4:1`

## InfraControlPlaneCredentialRef

Kind: `type`
Module: `src/types/infraSecrets.ts`
Source: `src/types/infraSecrets.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| source | property | `"control-plane"` | yes |  |

## InfraCredentialPort

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| findAsync | method | `(reference: InfraControlPlaneCredentialRef) => Promise<InfraResult<null \| Readonly<Record<string, string>>>>` | yes |  |
| persistAsync | method | `(reference: InfraControlPlaneCredentialRef, values: Readonly<Record<string, string>>) => Promise<InfraResult<null>>` | yes |  |
| resolveAsync | method | `(reference: InfraControlPlaneCredentialRef) => Promise<InfraResult<Readonly<Record<string, string>>>>` | yes |  |

## InfraDatabaseConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:150:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| neon | property | `{ readonly project: { readonly credentials: InfraControlPlaneCredentialRef; readonly name: string; readonly regionId: string; }; readonly branch?: { readonly name: string; }; readonly connection?: { readonly credentials: InfraControlPlaneCredentialRef; }; readonly database?: { readonly name: string; }; readonly role?: { readonly name: string; }; }` | yes |  |
| supabase | property | `{ readonly backup?: InfraScheduledDatabaseBackupSpec; readonly tier?: "dev" \| "prod"; }` | yes |  |

## InfraDatabaseSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:241:1`

## InfraDeploymentSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:132:1`

## InfraDestroyRequest

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:103:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| confirmation | property | `{ readonly environment: AppEnvironmentId; readonly projectId: string; }` | yes |  |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| persistence | property | `{ readonly confirmedResources: readonly InfraResourceIdentity[]; readonly policy: "delete"; } \| { readonly policy: "retain"; }` | yes |  |
| projectId | property | `string` | yes |  |

## InfraDiagnostic

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| owner | property | `InfraResourceIdentity \| undefined` | no |  |
| path | property | `readonly (string \| number)[] \| undefined` | no |  |
| severity | property | `"error" \| "info" \| "warning"` | yes |  |

## InfraEnvironmentSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:322:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| auth | property | `InfraAuthSpec \| undefined` | no |  |
| authz | property | `({ readonly provider: "cerbos"; } & { readonly kind: "ABAC" \| "RBAC"; readonly policies?: ValueMap<string, string>; }) \| undefined` | no |  |
| database | property | `InfraDatabaseSpec \| undefined` | no |  |
| deployment | property | `InfraDeploymentSpec` | yes |  |
| graphDatabase | property | `InfraGraphDatabaseSpec \| undefined` | no |  |
| mail | property | `InfraMailSpec \| undefined` | no |  |
| networking | property | `InfraNetworkingSpec \| undefined` | no |  |
| objectStorage | property | `InfraObjectStorageSpec \| undefined` | no |  |
| requestBudget | property | `InfraRequestBudgetSpec \| undefined` | no |  |
| secretStore | property | `({ readonly provider: "supabase-vault"; } & { readonly schema?: string; }) \| undefined` | no |  |
| workloads | property | `InfraWorkloadRegistry \| undefined` | no |  |

## InfraExecutionContext

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:53:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `InfraCredentialPort` | yes |  |
| desired | property | `InfraEnvironmentSpec` | yes |  |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| previous | property | `InfraLedger \| undefined` | no |  |
| projectId | property | `string` | yes |  |
| secrets | property | `{ resolveAsync(reference: InfraSecretReference): Promise<InfraResult<string>>; }` | yes |  |
| signal | property | `AbortSignal \| undefined` | no |  |

## InfraGeneratedArtifact

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:82:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| content | property | `string` | yes |  |
| executable | property | `boolean \| undefined` | no |  |
| owner | property | `InfraResourceIdentity` | yes |  |
| path | property | `string` | yes |  |

## InfraGraphDatabaseConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:180:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| hydradb | property | `InfraGraphDatabaseConnectionSpec & { readonly cypherEngine: "datafusion"; readonly mutationAtomicity: "statement"; }` | yes |  |
| neo4j | property | `InfraGraphDatabaseConnectionSpec` | yes |  |
| neptune | property | `InfraGraphDatabaseConnectionSpec` | yes |  |

## InfraGraphDatabaseConnectionSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:176:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `InfraSecretReference` | yes |  |
| endpoint | property | `string` | yes |  |

## InfraGraphDatabaseSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:244:1`

## InfraLedger

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:90:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifacts | property | `readonly { readonly owner: InfraResourceIdentity; readonly path: string; }[]` | yes |  |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| outputs | property | `readonly InfraOutput[]` | yes |  |
| projectId | property | `string` | yes |  |
| resources | property | `readonly InfraOwnedResource[]` | yes |  |
| schemaVersion | property | `1` | yes |  |
| targets | property | `readonly InfraComputeTarget[]` | yes |  |

## InfraMailCaptureSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:287:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| transport | property | `"capture"` | yes |  |

## InfraMailCredentialRef

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:284:1`

## InfraMailSmtpSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:292:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `{ readonly password: InfraMailCredentialRef; readonly username: InfraMailCredentialRef; }` | yes |  |
| encryption | property | `"implicit-tls" \| "starttls"` | yes |  |
| host | property | `string` | yes |  |
| port | property | `number` | yes |  |
| sender | property | `{ readonly address: string; readonly name?: string; }` | yes |  |
| transport | property | `"smtp"` | yes |  |

## InfraMailSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:305:1`

## InfraManifest

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:344:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| apis | property | `ApiDefinitionRegistry \| undefined` | no |  |
| environments | property | `Readonly<Record<"local", InfraEnvironmentSpec> & Partial<Record<"preview" \| "production", InfraEnvironmentSpec>>>` | yes |  |
| modules | property | `InfraModuleRegistry` | yes |  |

## InfraModuleId

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:336:1`

## InfraModuleRegistry

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:342:1`

## InfraModuleSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:338:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| config | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |

## InfraNetworkingSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:274:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| domain | property | `string \| undefined` | no |  |
| publicBaseUrl | property | `string \| undefined` | no |  |
| tls | property | `InfraNetworkingTlsSpec \| undefined` | no |  |

## InfraNetworkingTlsSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:267:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contactEmail | property | `string` | yes |  |
| mode | property | `"acme-http-01"` | yes |  |

## InfraObjectStorageConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:189:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| r2 | property | `{ readonly accountId?: string; readonly buckets?: SerializableSet; readonly credentials?: InfraControlPlaneCredentialRef; }` | yes |  |
| s3 | property | `{ readonly bucket: string; readonly credentials: InfraControlPlaneCredentialRef; readonly region: string; }` | yes |  |
| supabase | property | `{ readonly backend?: InfraS3PersistenceTarget; readonly buckets?: SerializableSet; }` | yes |  |

## InfraObjectStorageSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:249:1`

## InfraOutput

Kind: `unknown`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:67:1`

## InfraOwnedResource

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dependsOn | property | `readonly InfraResourceIdentity[]` | yes |  |
| externalId | property | `string \| undefined` | no |  |
| identity | property | `InfraResourceIdentity` | yes |  |
| persistent | property | `boolean` | yes |  |
| retention | property | `"delete-on-destroy" \| "retain"` | yes |  |

## InfraPlan

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `readonly InfraPlanAction[]` | yes |  |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| projectId | property | `string` | yes |  |

## InfraPlanAction

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dependsOn | property | `readonly InfraResourceIdentity[]` | yes |  |
| detail | property | `string` | yes |  |
| impact | property | `"deletes-data" \| "interrupts-service" \| "none"` | yes |  |
| operation | property | `"create" \| "delete" \| "update" \| "retain" \| "noop"` | yes |  |
| owner | property | `InfraResourceIdentity` | yes |  |

## InfraProviderFor

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:15:1`

## InfraReconcileResult

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:65:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outputs | property | `readonly InfraOutput[]` | yes |  |
| resources | property | `readonly InfraOwnedResource[]` | yes |  |

## InfraRequestBudgetSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:311:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| limit | property | `number` | yes |  |
| minIntervalMs | property | `number \| undefined` | no |  |
| timeoutMs | property | `number \| undefined` | no |  |
| windowMs | property | `number \| undefined` | no |  |

## InfraResourceIdentity

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| adapter | property | `"local" \| "hetzner" \| "ec2" \| "minikube" \| "k3s" \| "docker-compose" \| "workers" \| "supabase" \| "neon" \| "neo4j" \| "neptune" \| "hydradb" \| "cerbos" \| "r2" \| "s3" \| "supabase-vault"` | yes |  |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| projectId | property | `string` | yes |  |
| resourceId | property | `string` | yes |  |

## InfraResourceStatus

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| detail | property | `string \| undefined` | no |  |
| diagnostics | property | `readonly InfraDiagnostic[] \| undefined` | no |  |
| owner | property | `InfraResourceIdentity` | yes |  |
| state | property | `"unknown" \| "failed" \| "pending" \| "absent" \| "degraded" \| "ready" \| "retained" \| "stopped"` | yes |  |

## InfraResult

Kind: `unknown`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:32:1`

## InfraRuntimeAdapter

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| descriptor | property | `InfraAdapterDescriptor<P>` | yes |  |
| destroyAsync | method | `(context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>, request: InfraDestroyRequest) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| ensureAsync | method | `(context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| generateAsync | method | `((context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>) => Promise<InfraResult<readonly InfraGeneratedArtifact[]>>) \| undefined` | no |  |
| planAsync | method | `(context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>) => Promise<InfraResult<readonly InfraPlanAction[]>>` | yes |  |
| statusAsync | method | `(context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>) => Promise<InfraResult<readonly InfraResourceStatus[]>>` | yes |  |
| suspendAsync | method | `(context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| validateAsync | method | `(context: InfraExecutionContext, desired: InfraRuntimeDesiredState<P>) => Promise<InfraResult<null>>` | yes |  |

## InfraRuntimeConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:67:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| docker-compose | property | `{ readonly projectName?: string; }` | yes |  |
| k3s | property | `{ readonly topology?: { readonly agents: number; readonly servers: number; }; readonly version?: string; }` | yes |  |
| minikube | property | `{ readonly cpus?: number; readonly driver?: "docker" \| "podman"; readonly memoryMiB?: number; readonly profile?: string; }` | yes |  |

## InfraRuntimeDesiredState

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:102:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availableOutputs | property | `readonly InfraOutput[]` | yes |  |
| selection | property | `InfraRuntimeSelection<P>` | yes |  |
| targets | property | `readonly InfraComputeTarget[]` | yes |  |
| workloads | property | `readonly InfraWorkloadSpec[]` | yes |  |

## InfraRuntimeProviderId

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:21:1`

## InfraRuntimeSelection

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:107:1`

## InfraS3PersistenceTarget

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:135:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| credentials | property | `InfraControlPlaneCredentialRef` | yes |  |
| endpoint | property | `string` | yes |  |
| forcePathStyle | property | `boolean \| undefined` | no |  |
| region | property | `string` | yes |  |

## InfraScheduledDatabaseBackupSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:144:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| intervalHours | property | `number \| undefined` | no |  |
| mode | property | `"scheduled"` | yes |  |
| target | property | `InfraS3PersistenceTarget` | yes |  |

## InfraSecretReference

Kind: `type`
Module: `src/types/infraSecrets.ts`
Source: `src/types/infraSecrets.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| key | property | `string` | yes |  |
| projectId | property | `string` | yes |  |
| ref | property | `string` | yes |  |
| source | property | `"secret-store"` | yes |  |

## InfraSecretStoreConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:237:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| supabase-vault | property | `{ readonly schema?: string; }` | yes |  |

## InfraSecretStoreSpec

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:263:1`

## InfraServerlessAdapter

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:164:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| descriptor | property | `InfraAdapterDescriptor<P>` | yes |  |
| destroyAsync | method | `(context: InfraExecutionContext, desired: InfraServerlessDesiredState<P>, request: InfraDestroyRequest) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| ensureAsync | method | `(context: InfraExecutionContext, desired: InfraServerlessDesiredState<P>) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| generateAsync | method | `((context: InfraExecutionContext, desired: InfraServerlessDesiredState<P>) => Promise<InfraResult<readonly InfraGeneratedArtifact[]>>) \| undefined` | no |  |
| planAsync | method | `(context: InfraExecutionContext, desired: InfraServerlessDesiredState<P>) => Promise<InfraResult<readonly InfraPlanAction[]>>` | yes |  |
| statusAsync | method | `(context: InfraExecutionContext, desired: InfraServerlessDesiredState<P>) => Promise<InfraResult<readonly InfraResourceStatus[]>>` | yes |  |
| validateAsync | method | `(context: InfraExecutionContext, desired: InfraServerlessDesiredState<P>) => Promise<InfraResult<null>>` | yes |  |

## InfraServerlessArtifact

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:147:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assetsDirectory | property | `string` | yes |  |
| entry | property | `string` | yes |  |

## InfraServerlessConfigMap

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:82:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| workers | property | `{ readonly apiRoutes: readonly string[]; readonly assets: { readonly directory: string; }; readonly compatibilityDate: string; readonly credentials: InfraControlPlaneCredentialRef; readonly accountId?: string; readonly crons?: readonly string[]; readonly domain?: string; readonly name?: string; readonly secrets?: Readonly<Record<string, InfraControlPlaneCredentialRef>>; readonly vars?: Readonly<Record<string, string>>; }` | yes |  |

## InfraServerlessDeploymentSpec

Kind: `type`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:126:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compute | property | `undefined` | no |  |
| runtime | property | `{ readonly provider: "workers"; } & { readonly apiRoutes: readonly string[]; readonly assets: { readonly directory: string; }; readonly compatibilityDate: string; readonly credentials: InfraControlPlaneCredentialRef; readonly accountId?: string; readonly crons?: readonly string[]; readonly domain?: string; readonly name?: string; readonly secrets?: Readonly<Record<string, InfraControlPlaneCredentialRef>>; readonly vars?: Readonly<Record<string, string>>; }` | yes |  |

## InfraServerlessDesiredState

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:154:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifact | property | `InfraServerlessArtifact` | yes |  |
| availableOutputs | property | `readonly InfraOutput[]` | yes |  |
| selection | property | `InfraServerlessSelection<P>` | yes |  |

## InfraServerlessProviderId

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:22:1`

## InfraServerlessSelection

Kind: `unknown`
Module: `src/types/infraManifest.ts`
Source: `src/types/infraManifest.ts:111:1`

## InfraServiceAdapter

Kind: `type`
Module: `src/types/infraAdapters.ts`
Source: `src/types/infraAdapters.ts:197:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| descriptor | property | `InfraAdapterDescriptor<"supabase" \| "neon" \| "neo4j" \| "neptune" \| "hydradb" \| "cerbos" \| "r2" \| "s3" \| "supabase-vault">` | yes |  |
| desiredWorkloadsAsync | method | `(context: InfraExecutionContext) => Promise<InfraResult<readonly InfraWorkloadSpec[]>>` | yes |  |
| destroyAsync | method | `(context: InfraExecutionContext, request: InfraDestroyRequest) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| planAsync | method | `(context: InfraExecutionContext) => Promise<InfraResult<readonly InfraPlanAction[]>>` | yes |  |
| prepareAsync | method | `((context: InfraExecutionContext) => Promise<InfraResult<null>>) \| undefined` | no |  |
| reconcileAsync | method | `(context: InfraExecutionContext, runtimeOutputs: readonly InfraOutput[]) => Promise<InfraResult<InfraReconcileResult>>` | yes |  |
| statusAsync | method | `(context: InfraExecutionContext) => Promise<InfraResult<readonly InfraResourceStatus[]>>` | yes |  |
| suspendAsync | method | `((context: InfraExecutionContext) => Promise<InfraResult<InfraReconcileResult>>) \| undefined` | no |  |
| validateAsync | method | `(context: InfraExecutionContext) => Promise<InfraResult<null>>` | yes |  |

## InfraStatus

Kind: `type`
Module: `src/types/infraLifecycle.ts`
Source: `src/types/infraLifecycle.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| environment | property | `"local" \| "preview" \| "production"` | yes |  |
| projectId | property | `string` | yes |  |
| resources | property | `readonly InfraResourceStatus[]` | yes |  |
| state | property | `"unknown" \| "failed" \| "pending" \| "absent" \| "degraded" \| "ready" \| "retained" \| "stopped"` | yes |  |

## InfraWorkloadApiComposition

Kind: `type`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:62:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| apiIds | property | `Readonly<Partial<Record<string, true>>>` | yes |  |

## InfraWorkloadArtifact

Kind: `type`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| image | property | `string` | yes |  |
| kind | property | `"image"` | yes |  |

## InfraWorkloadFileMap

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:68:1`

## InfraWorkloadHealthSpec

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:36:1`

## InfraWorkloadId

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:66:1`

## InfraWorkloadPort

Kind: `type`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| port | property | `number` | yes |  |
| protocol | property | `"tcp" \| "udp" \| undefined` | no |  |
| publishedPort | property | `number \| undefined` | no |  |

## InfraWorkloadPortRegistry

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:67:1`

## InfraWorkloadRegistry

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:90:1`

## InfraWorkloadResourceSpec

Kind: `type`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cpuMillis | property | `number \| undefined` | no |  |
| memoryMiB | property | `number \| undefined` | no |  |

## InfraWorkloadScalarValue

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:11:1`

## InfraWorkloadSpec

Kind: `type`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| apis | property | `InfraWorkloadApiComposition \| undefined` | no |  |
| args | property | `readonly string[] \| undefined` | no |  |
| artifact | property | `InfraWorkloadArtifact` | yes |  |
| command | property | `readonly string[] \| undefined` | no |  |
| dependsOn | property | `Readonly<Partial<Record<string, true>>> \| undefined` | no |  |
| environment | property | `Readonly<Record<string, InfraWorkloadValue>> \| undefined` | no |  |
| exposure | property | `"public" \| "internal" \| undefined` | no |  |
| files | property | `Readonly<Record<string, InfraWorkloadValue>> \| undefined` | no |  |
| health | property | `InfraWorkloadHealthSpec \| undefined` | no |  |
| id | property | `string` | yes |  |
| persistence | property | `InfraWorkloadVolumeRegistry \| undefined` | no |  |
| ports | property | `InfraWorkloadPortRegistry \| undefined` | no |  |
| replicas | property | `number \| undefined` | no |  |
| resources | property | `InfraWorkloadResourceSpec \| undefined` | no |  |

## InfraWorkloadValue

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:21:1`

## InfraWorkloadVolumeRegistry

Kind: `unknown`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:69:1`

## InfraWorkloadVolumeSpec

Kind: `type`
Module: `src/types/infraWorkload.ts`
Source: `src/types/infraWorkload.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| mountPath | property | `string` | yes |  |
| retention | property | `"delete-on-destroy" \| "retain"` | yes |  |
| seed | property | `"image" \| undefined` | no |  |
| sizeGiB | property | `number` | yes |  |

## InternalApiOperationHandlerDeclaration

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capability | property | ``${string}.${string}`` | yes |  |
| operationId | property | `string` | yes |  |

## InternalApiOperationHandlerRegistry

Kind: `unknown`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:17:1`

## InternalRestApiDefinition

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:69:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| basePath | property | `string` | yes |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpoints | property | `DataEndpointRegistry` | yes |  |
| handlers | property | `InternalApiOperationHandlerRegistry \| undefined` | no |  |
| id | property | `string` | yes |  |
| metadata | property | `import("../serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| origin | property | `"internal"` | yes |  |
| protocol | property | `"rest"` | yes |  |
| schemas | property | `Readonly<Record<string, import("./schemas.js").DataSchema>> \| undefined` | no |  |

## IosBuildArtifact

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:274:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| archiveUrl | property | `string` | yes |  |
| buildId | property | `string` | yes |  |
| buildNumber | property | `string` | yes |  |
| buildProfile | property | `string` | yes |  |
| fingerprint | property | `string` | yes |  |
| provider | property | `string` | yes |  |
| version | property | `string` | yes |  |

## IosBuildInspection

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:265:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fingerprint | property | `string` | yes |  |

## IosBuildInspectionRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:257:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildProfile | property | `string` | yes |  |
| bundleIdentifier | property | `string` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| projectRoot | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## IosBuildRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:269:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildProfile | property | `string` | yes |  |
| bundleIdentifier | property | `string` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| expectedFingerprint | property | `string` | yes |  |
| projectRoot | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| version | property | `string` | yes |  |

## IosDeploymentBuilder

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:284:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildAsync | method | `(request: IosBuildRequest) => Promise<DeploymentProviderResult<IosBuildArtifact>>` | yes |  |
| inspectAsync | method | `(request: IosBuildInspectionRequest) => Promise<DeploymentProviderResult<IosBuildInspection>>` | yes |  |

## IosDeploymentIntent

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:252:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildProfile | property | `string` | yes |  |
| version | property | `string` | yes |  |

## IosDeploymentPublication

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:309:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildId | property | `string` | yes |  |
| buildNumber | property | `string` | yes |  |
| buildProvider | property | `string` | yes |  |
| publishProvider | property | `string` | yes |  |
| revision | property | `string` | yes |  |
| target | property | `"ios"` | yes |  |
| version | property | `string` | yes |  |

## IosDeploymentPublisher

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:319:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inspectAsync | method | `(request: IosPublishInspectionRequest) => Promise<DeploymentProviderResult<IosPublishInspection>>` | yes |  |
| publishAsync | method | `(request: IosPublishRequest) => Promise<DeploymentProviderResult<IosDeploymentPublication>>` | yes |  |
| verifyAsync | method | `(request: IosPublishRequest) => Promise<DeploymentProviderResult<IosPublishInspection>>` | yes |  |

## IosPublishInspection

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:298:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| buildNumber | property | `string \| null` | yes |  |
| bundleIdentifier | property | `string` | yes |  |
| version | property | `string \| null` | yes |  |

## IosPublishInspectionRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:291:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bundleIdentifier | property | `string` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| version | property | `string` | yes |  |

## IosPublishRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:304:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifact | property | `IosBuildArtifact` | yes |  |
| bundleIdentifier | property | `string` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| revision | property | `string` | yes |  |
| version | property | `string` | yes |  |

## isAppDeployManifest

Kind: `function`
Module: `src/appManifest/deploy.ts`
Source: `src/appManifest/deploy.ts:22:1`

Validate authored application deployment configuration.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isAppManifest

Kind: `function`
Module: `src/appManifest/isAppManifest.ts`
Source: `src/appManifest/isAppManifest.ts:26:1`

Return whether an unknown value satisfies the canonical AppManifest shape.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isAppNavigatorManifest

Kind: `function`
Module: `src/appManifest/navigator.ts`
Source: `src/appManifest/navigator.ts:23:1`

Validate the complete serialized `AppManifest.navigator` slice.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isDataSchema

Kind: `function`
Module: `src/data/dataValidation.ts`
Source: `src/data/dataValidation.ts:262:1`

Validate supported schema types, constraints and compositions.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isDataSchemaSlot

Kind: `function`
Module: `src/data/dataValidation.ts`
Source: `src/data/dataValidation.ts:253:1`

Validate an inline schema or named schema-reference slot.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isInfraAdapterDescriptor

Kind: `function`
Module: `src/infra/isInfraAdapterDescriptor.ts`
Source: `src/infra/isInfraAdapterDescriptor.ts:9:1`

Installed adapters must match the canonical identity, capabilities, targets and config version exactly.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isInfraAuthSpec

Kind: `function`
Module: `src/infra/isInfraAuthSpec.ts`
Source: `src/infra/isInfraAuthSpec.ts:20:1`

Preserve application auth configuration while rejecting nested authorization and unknown providers.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isInfraDeploymentSpec

Kind: `function`
Module: `src/infra/isInfraDeploymentSpec.ts`
Source: `src/infra/isInfraDeploymentSpec.ts:19:1`

Validate provider-specific config and the exact same compatibility map used by TypeScript.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isInfraEnvironmentSpec

Kind: `function`
Module: `src/infra/isInfraEnvironmentSpec.ts`
Source: `src/infra/isInfraEnvironmentSpec.ts:26:1`

Validate sibling capabilities and their required relationships within one environment.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isInfraManifest

Kind: `function`
Module: `src/infra/isInfraManifest.ts`
Source: `src/infra/isInfraManifest.ts:13:1`

Validate standalone infrastructure without AppManifest, Deploy or provider package side effects.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isInfraWorkloadSpec

Kind: `function`
Module: `src/infra/isInfraWorkloadSpec.ts`
Source: `src/infra/isInfraWorkloadSpec.ts:15:1`

Validate the portable desired workload; runtime-specific fields and plaintext secret objects fail.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isMediaAssetReference

Kind: `function`
Module: `src/media.ts`
Source: `src/media.ts:63:1`

Validate an authored media reference with exactly one enumerable key and a non-empty media ID.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isSerializableValue

Kind: `function`
Module: `src/serializable.ts`
Source: `src/serializable.ts:12:1`

Validate recursively serializable manifest/config values without accepting functions or host objects.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## isThemeConfig

Kind: `function`
Module: `src/appManifest/isThemeConfig.ts`
Source: `src/appManifest/isThemeConfig.ts:11:1`

Validate one Theme: identity, light and dark modes, color mappings, and recipe references.

### Signatures

- `(value: unknown) => boolean`
  - value: `unknown`
  - returns: `boolean`

## JAVASCRIPT_STACK_PRESENTATIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:46:14`

## JAVASCRIPT_TABS_PRESENTATIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:113:14`

## JavaScriptStackPresentation

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:47:1`

## JavaScriptStackScreenOptions

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:70:1`

## JavaScriptTabsConfig

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:207:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| implementation | property | `"javascript"` | yes |  |
| presentation | property | `"bottom" \| "top" \| undefined` | no |  |

## JavaScriptTabsPresentation

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:114:1`

## KnownAuthOAuthProviderId

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:43:1`

## KnownAuthOAuthTransportId

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:47:1`

## KnownAuthProfileField

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:228:1`

## KnownAuthSignUpField

Kind: `unknown`
Module: `src/auth.ts`
Source: `src/auth.ts:19:1`

## KnownComponentEventDto

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:182:1`

## KnownSecretStoreProvider

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:2:1`

## LocalStoreConsumers

Kind: `type`
Module: `src/localStores.ts`
Source: `src/localStores.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cache | property | `OrdinaryLocalStoreReference \| undefined` | no |  |
| protected | property | `Readonly<Record<string, ProtectedLocalStoreReference>> \| undefined` | no |  |
| settings | property | `OrdinaryLocalStoreReference \| undefined` | no |  |
| state | property | `OrdinaryLocalStoreReference \| undefined` | no |  |

## LocalStorePlatform

Kind: `unknown`
Module: `src/localStores.ts`
Source: `src/localStores.ts:2:1`

## LocalStoreProtection

Kind: `unknown`
Module: `src/localStores.ts`
Source: `src/localStores.ts:5:1`

## LocalStoreProviderSelection

Kind: `type`
Module: `src/localStores.ts`
Source: `src/localStores.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| provider | property | `string` | yes |  |

## LocalStoreSpec

Kind: `type`
Module: `src/localStores.ts`
Source: `src/localStores.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| protection | property | `LocalStoreProtection` | yes |  |
| providers | property | `Readonly<Partial<Record<LocalStorePlatform, LocalStoreProviderSelection>>>` | yes |  |

## ManifestValue

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:145:1`

## MASTER_DETAIL_PRESENTATIONS

Kind: `value`
Module: `src/navigator/masterDetail.ts`
Source: `src/navigator/masterDetail.ts:1:14`

## MasterDetailPresentation

Kind: `unknown`
Module: `src/navigator/masterDetail.ts`
Source: `src/navigator/masterDetail.ts:2:1`

## MasterDetailRelationship

Kind: `type`
Module: `src/navigator/masterDetail.ts`
Source: `src/navigator/masterDetail.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| detailRouteName | property | `string` | yes |  |
| masterRouteName | property | `string` | yes |  |
| presentation | property | `ResponsiveMasterDetailPresentation` | yes |  |

## MEDIA_ASSET_KINDS

Kind: `value`
Module: `src/media.ts`
Source: `src/media.ts:5:14`

## MediaAsset

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:41:1`

Canonical Studio-managed authoring media entry.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentType | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `"image" \| "audio" \| "video" \| "font" \| "file"` | yes |  |
| metadata | property | `MediaAssetMetadata \| undefined` | no |  |
| name | property | `string` | yes |  |
| source | property | `MediaAssetSource` | yes |  |

## MediaAssetKind

Kind: `unknown`
Module: `src/media.ts`
Source: `src/media.ts:7:1`

## MediaAssetMetadata

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| createdAt | property | `string \| undefined` | no |  |
| durationMs | property | `number \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| originalFileName | property | `string \| undefined` | no |  |
| sizeBytes | property | `number \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## MediaAssetReference

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:58:1`

Stable component/property reference to one entry in `AppManifest.media.assets`.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| mediaId | property | `string` | yes |  |

## MediaAssetRegistry

Kind: `unknown`
Module: `src/media.ts`
Source: `src/media.ts:50:1`

## MediaAssetSource

Kind: `unknown`
Module: `src/media.ts`
Source: `src/media.ts:29:1`

## MediaBundledSource

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"bundled"` | yes |  |
| path | property | `string` | yes | App-relative bundled asset path resolved by the generated/runtime host. |

## MediaManifest

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:53:1`

App-authoring media pool. Runtime/user-generated uploads do not belong here.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assets | property | `MediaAssetRegistry` | yes |  |

## MediaStorageAdapter

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:157:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| getImageMetadata | method | `((input: StorageAssetReference) => Promise<StorageResult<ImageMetadata>>) \| undefined` | no |  |
| list | method | `(input: StorageListInput) => Promise<StorageResult<StorageListResult>>` | yes |  |
| publicUrl | method | `(input: StoragePublicUrlInput) => Promise<StorageResult<StoragePublicUrlResult>>` | yes |  |
| remove | method | `(input: StorageRemoveInput) => Promise<StorageResult>` | yes |  |
| resolve | method | `(input: StorageResolveInput) => Promise<StorageResult<StorageResolveResult>>` | yes |  |
| upload | method | `(input: StorageUploadInput) => Promise<StorageResult<StorageUploadResult>>` | yes |  |

## MediaStorageSource

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| kind | property | `"storage"` | yes |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no | Optional logical storage connection identifier for future multi-storage apps. |

## MediaUrlSource

Kind: `type`
Module: `src/media.ts`
Source: `src/media.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"url"` | yes |  |
| url | property | `string` | yes | Stable remote URL. Transient/local URL schemes are not canonical media sources. |

## MissingData

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:32:1`

An explicit reason that a fact or evidence value could not be supplied.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |

## MissingFactEnvelope

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:53:1`

A fact whose required value was unavailable without fabricating a replacement.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHash | property | `string` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| missing | property | `MissingData` | yes |  |
| provenance | property | `RulesProvenance` | yes |  |
| schemaVersion | property | `1` | yes |  |
| scope | property | `Scope` | yes |  |
| status | property | `"missing"` | yes |  |

## MissingRuleEvidence

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:80:1`

Evidence that remains explicitly unavailable to prevent implicit passing.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHash | property | `string` | yes |  |
| factIds | property | `readonly string[]` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| missing | property | `MissingData` | yes |  |
| provenance | property | `RulesProvenance` | yes |  |
| schemaVersion | property | `1` | yes |  |
| status | property | `"missing"` | yes |  |

## MonetizationAdapterContext

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:87:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## MonetizationBasePrice

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| amount | property | `string` | yes |  |
| country | property | `string` | yes |  |
| currency | property | `string` | yes |  |

## MonetizationDesiredState

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| products | property | `readonly MonetizationProduct[]` | yes |  |
| revision | property | `string` | yes |  |

## MonetizationDiagnostic

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| locale | property | `string \| undefined` | no |  |
| message | property | `string` | yes |  |
| productId | property | `string \| undefined` | no |  |
| severity | property | `"error" \| "warning"` | yes |  |
| target | property | `"android" \| "ios" \| undefined` | no |  |

## MonetizationLocalization

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string` | yes |  |
| locale | property | `string` | yes |  |
| name | property | `string` | yes |  |

## MonetizationObservedProduct

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| basePrice | property | `MonetizationBasePrice \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `MonetizationProductKind \| "one-time"` | yes |  |
| localizations | property | `readonly MonetizationLocalization[]` | yes |  |
| subscription | property | `MonetizationSubscription \| undefined` | no |  |

## MonetizationPlan

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:79:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currentRevision | property | `string` | yes |  |
| desiredRevision | property | `string` | yes |  |
| diagnostics | property | `readonly MonetizationDiagnostic[]` | yes |  |
| status | property | `"blocked" \| "changes" \| "no-change"` | yes |  |
| steps | property | `readonly MonetizationPlanStep[]` | yes |  |

## MonetizationPlanStep

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:67:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| operation | property | `"create-product" \| "ensure-subscription-family" \| "update-metadata" \| "update-price" \| "update-subscription"` | yes |  |
| productId | property | `string` | yes |  |
| target | property | `"android" \| "ios"` | yes |  |

## MonetizationProduct

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| basePrice | property | `MonetizationBasePrice` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `MonetizationProductKind` | yes |  |
| localizations | property | `readonly MonetizationLocalization[]` | yes |  |
| subscription | property | `MonetizationSubscription \| undefined` | no |  |

## MonetizationProductKind

Kind: `unknown`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:8:1`

## MonetizationSubscription

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| family | property | `string` | yes |  |
| level | property | `number \| undefined` | no |  |
| period | property | `MonetizationSubscriptionPeriod` | yes |  |

## MonetizationSubscriptionPeriod

Kind: `unknown`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:22:1`

## MonetizationSyncRequest

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:93:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| desired | property | `MonetizationDesiredState` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| plan | property | `MonetizationPlan` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## MonetizationTargetState

Kind: `type`
Module: `src/types/deployMonetization.ts`
Source: `src/types/deployMonetization.ts:60:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `readonly MonetizationDiagnostic[]` | yes |  |
| products | property | `readonly MonetizationObservedProduct[]` | yes |  |
| subscriptionFamilies | property | `readonly string[]` | yes |  |
| target | property | `"android" \| "ios"` | yes |  |

## NamedIconSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:245:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `string \| undefined` | no |  |
| name | property | `string` | yes |  |
| provider | property | `string \| undefined` | no |  |
| size | property | `string \| number \| undefined` | no |  |
| source | property | `undefined` | no |  |

## NATIVE_TABS_MINIMIZE_BEHAVIORS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:116:14`

## NativeTabsConfig

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:199:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bottomAccessory | property | `NavigatorScreenReference \| undefined` | no |  |
| implementation | property | `"native"` | yes |  |
| minimizeBehavior | property | `"never" \| "automatic" \| "onScrollDown" \| "onScrollUp" \| undefined` | no |  |

## NativeTabsMinimizeBehavior

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:122:1`

## NavigationBranding

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:145:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inline | property | `boolean \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| logo | property | `MediaAssetReference` | yes |  |

## NavigationInteractionAppearance

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:136:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `NavigationThemeRoleReference` | yes |  |
| focus | property | `NavigationThemeRoleReference` | yes |  |
| hover | property | `NavigationThemeRoleReference` | yes |  |
| pressed | property | `NavigationThemeRoleReference` | yes |  |
| selected | property | `NavigationThemeRoleReference` | yes |  |

## NavigationThemeRoleReference

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:131:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| themeRole | property | `string` | yes |  |

## NAVIGATOR_PRESETS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:12:14`

## NAVIGATOR_TYPES

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:9:14`

## NavigatorAdapterId

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:61:1`

## NavigatorAdapterPlan

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:73:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| exportName | property | `string \| undefined` | no |  |
| id | property | `NavigatorAdapterId` | yes |  |
| limitations | property | `readonly string[]` | yes |  |
| module | property | `string \| undefined` | no |  |
| stability | property | `NavigatorApiStability` | yes |  |
| support | property | `NavigatorSupportStatus` | yes |  |

## NavigatorApiStability

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:83:1`

## NavigatorCapabilityDescriptor

Kind: `type`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:58:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dependencies | property | `readonly NavigatorDependencyRequirement[]` | yes |  |
| id | property | `string` | yes |  |
| implementation | property | `NavigatorImplementation \| undefined` | no |  |
| incompatibilities | property | `readonly string[]` | yes |  |
| limitations | property | `readonly string[]` | yes |  |
| presentation | property | `NavigatorPresentation \| undefined` | no |  |
| requirements | property | `readonly NavigatorCapabilityRequirement[]` | yes |  |
| stability | property | `NavigatorApiStability` | yes |  |
| targets | property | `readonly NavigatorCapabilityTarget[]` | yes |  |
| topology | property | `"custom" \| "slot" \| "drawer" \| "split-view" \| "stack" \| "tabs"` | yes |  |

## NavigatorCapabilityId

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:85:1`

## NavigatorCapabilityRequirement

Kind: `type`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:53:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string` | yes |  |
| id | property | `string` | yes |  |

## NavigatorCapabilityTarget

Kind: `type`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:47:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| platform | property | `NavigatorRuntimePlatform` | yes |  |
| support | property | `NavigatorSupportStatus` | yes |  |
| verification | property | `readonly NavigatorCapabilityVerification[]` | yes |  |

## NavigatorCapabilityVerification

Kind: `type`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `NavigatorVerificationKind` | yes |  |
| status | property | `NavigatorVerificationStatus` | yes |  |

## NavigatorCatalog

Kind: `type`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:77:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `readonly NavigatorCapabilityDescriptor[]` | yes |  |
| presets | property | `readonly NavigatorPresetDescriptor[]` | yes |  |

## NavigatorDefaults

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:314:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| stack | property | `StackImplementationConfig \| undefined` | no |  |
| tabs | property | `TabsImplementationConfig \| undefined` | no |  |

## NavigatorDependencyRequirement

Kind: `type`
Module: `src/navigator/generation.ts`
Source: `src/navigator/generation.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"dependency" \| "peerDependency"` | yes |  |
| packageName | property | `string` | yes |  |
| versionRange | property | `string` | yes |  |

## NavigatorDiagnostic

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:87:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| path | property | `string` | yes |  |
| severity | property | `"error" \| "warning"` | yes |  |

## NavigatorGeneratedFile

Kind: `type`
Module: `src/navigator/generation.ts`
Source: `src/navigator/generation.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contents | property | `string` | yes |  |
| path | property | `string` | yes |  |

## NavigatorGenerationBindings

Kind: `type`
Module: `src/navigator/generation.ts`
Source: `src/navigator/generation.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| brandingMediaResolver | property | `NavigatorScreenModule \| undefined` | no |  |
| guards | property | `Readonly<Record<string, NavigatorScreenModule>>` | yes |  |
| iconSourceResolver | property | `NavigatorScreenModule \| undefined` | no |  |
| screens | property | `Readonly<Record<string, NavigatorScreenModule>>` | yes |  |
| tabPresentations | property | `Readonly<Record<string, NavigatorScreenModule>> \| undefined` | no |  |
| themeRoleResolver | property | `NavigatorScreenModule \| undefined` | no |  |

## NavigatorGenerationOptions

Kind: `type`
Module: `src/navigator/generation.ts`
Source: `src/navigator/generation.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| includeScreenFiles | property | `boolean \| undefined` | no |  |
| rootDirectory | property | `string \| undefined` | no |  |
| rootLayoutWrapper | property | `NavigatorScreenModule \| undefined` | no |  |
| rootRedirect | property | `true \| undefined` | no |  |

## NavigatorGenerationResult

Kind: `type`
Module: `src/navigator/generation.ts`
Source: `src/navigator/generation.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilityIds | property | `readonly string[]` | yes |  |
| dependencies | property | `readonly NavigatorDependencyRequirement[]` | yes |  |
| diagnostics | property | `readonly NavigatorDiagnostic[]` | yes |  |
| files | property | `readonly NavigatorGeneratedFile[]` | yes |  |
| plan | property | `NavigatorPlan` | yes |  |
| support | property | `NavigatorSupportStatus` | yes |  |

## NavigatorImplementation

Kind: `unknown`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:33:1`

## NavigatorNode

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:266:1`

## NavigatorNodePlan

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| adapter | property | `NavigatorAdapterPlan` | yes |  |
| custom | property | `{ navigatorId: string; config?: CustomNavigatorNode["config"]; } \| undefined` | no |  |
| drawer | property | `{ options?: DrawerNavigatorOptions; } \| undefined` | no |  |
| initialRouteName | property | `string \| undefined` | no |  |
| masterDetail | property | `MasterDetailRelationship \| undefined` | no |  |
| pointer | property | `string` | yes |  |
| routes | property | `readonly NavigatorRoutePlan[]` | yes |  |
| splitView | property | `{ columns: { primary: string; supplementary?: string; }; inspector?: string; topColumnForCollapsing?: "primary" \| "secondary" \| "supplementary"; } \| undefined` | no |  |
| stack | property | `{ implementation: StackImplementation; options?: StackScreenOptions; } \| undefined` | no |  |
| tabs | property | `TabsNavigatorPlan \| undefined` | no |  |
| type | property | `"custom" \| "slot" \| "drawer" \| "split-view" \| "stack" \| "tabs"` | yes |  |

## NavigatorPlan

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:123:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilityIds | property | `readonly string[]` | yes |  |
| context | property | `NavigatorValidationContext` | yes |  |
| dependencies | property | `readonly NavigatorDependencyRequirement[]` | yes |  |
| diagnostics | property | `readonly NavigatorDiagnostic[]` | yes |  |
| root | property | `NavigatorNodePlan` | yes |  |
| support | property | `NavigatorSupportStatus` | yes |  |

## NavigatorPlatformConfig

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:319:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| stack | property | `StackImplementationConfig \| undefined` | no |  |
| tabs | property | `TabsImplementationConfig \| undefined` | no |  |

## NavigatorPlatforms

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:324:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| android | property | `NavigatorPlatformConfig \| undefined` | no |  |
| ios | property | `NavigatorPlatformConfig \| undefined` | no |  |
| web | property | `NavigatorPlatformConfig \| undefined` | no |  |

## NavigatorPresentation

Kind: `unknown`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:35:1`

## NavigatorPreset

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:30:1`

## NavigatorPresetDescriptor

Kind: `type`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string` | yes |  |
| id | property | `"custom" \| "slot" \| "drawer" \| "split-view" \| "stack" \| "tabs" \| "tabs-stack" \| "stack-tabs" \| "stack-tabs-stack" \| "drawer-stack" \| "stack-drawer" \| "stack-drawer-stack" \| "drawer-tabs" \| "drawer-tabs-stack" \| "stack-drawer-tabs" \| "stack-drawer-tabs-stack"` | yes |  |
| topology | property | `readonly ("custom" \| "slot" \| "drawer" \| "split-view" \| "stack" \| "tabs")[]` | yes |  |

## NavigatorResponsiveSize

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:132:1`

## NavigatorRoutePlan

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:134:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| expoRouterPath | property | `string \| undefined` | no |  |
| guards | property | `readonly string[]` | yes |  |
| icon | property | `import("../types.js").IconSpec \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| name | property | `string` | yes |  |
| navigator | property | `NavigatorNodePlan \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |
| primaryNavigation | property | `import("../navigator.js").RoutePrimaryNavigation \| undefined` | no |  |
| screenId | property | `string \| undefined` | no |  |
| showInPrimaryNavigation | property | `boolean \| undefined` | no |  |
| stackOptions | property | `StackScreenOptions \| undefined` | no |  |

## NavigatorRuntimePlatform

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:148:1`

## NavigatorScreenModule

Kind: `type`
Module: `src/navigator/generation.ts`
Source: `src/navigator/generation.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| exportName | property | `string` | yes |  |
| module | property | `string` | yes |  |

## NavigatorScreenReference

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:195:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| screenId | property | `string` | yes |  |

## NavigatorSupportStatus

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:150:1`

## NavigatorType

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:10:1`

## NavigatorValidationContext

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:152:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| expoRouterVersion | property | `string` | yes |  |
| platform | property | `NavigatorRuntimePlatform` | yes |  |

## NavigatorVerificationKind

Kind: `unknown`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:17:1`

## NavigatorVerificationStatus

Kind: `unknown`
Module: `src/navigator/catalog.ts`
Source: `src/navigator/catalog.ts:31:1`

## normalizeSecretRef

Kind: `function`
Module: `src/secrets.ts`
Source: `src/secrets.ts:105:1`

### Signatures

- `(value: string) => SecretStoreResult<string>`
  - value: `string`
  - returns: `SecretStoreResult<string>`

## normalizeSecretScope

Kind: `function`
Module: `src/secrets.ts`
Source: `src/secrets.ts:129:1`

### Signatures

- `(scope: SecretScope) => SecretStoreResult<SecretScope>`
  - scope: `SecretScope`
  - returns: `SecretStoreResult<SecretScope>`

## OpenApiDocumentRef

Kind: `type`
Module: `src/data/apis.ts`
Source: `src/data/apis.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| documentId | property | `string \| undefined` | no |  |
| url | property | `string \| undefined` | no |  |
| version | property | `string \| undefined` | no |  |

## OperationId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:4:1`

## OrdinaryLocalStoreReference

Kind: `type`
Module: `src/localStores.ts`
Source: `src/localStores.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| protection | property | `"ordinary"` | yes |  |
| store | property | `string` | yes |  |

## parseAppManifest

Kind: `function`
Module: `src/appManifest/parseAppManifest.ts`
Source: `src/appManifest/parseAppManifest.ts:12:1`

### Signatures

- `(value: unknown) => AppManifestParseResult`
  - value: `unknown`
  - returns: `AppManifestParseResult`

## parseInfraManifest

Kind: `function`
Module: `src/infra/parseInfraManifest.ts`
Source: `src/infra/parseInfraManifest.ts:7:1`

### Signatures

- `(value: unknown) => InfraResult<InfraManifest>`
  - value: `unknown`
  - returns: `InfraResult<InfraManifest>`

## PASSWORD_RESET_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:342:14`

## PasswordResetInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:250:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifier | property | `AuthIdentifier` | yes |  |
| redirectTo | property | `string \| undefined` | no |  |

## PropBinding

Kind: `type`
Module: `src/bindings.ts`
Source: `src/bindings.ts:295:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| empty | property | `BindingLifecycleBehavior \| undefined` | no |  |
| error | property | `BindingLifecycleBehavior \| undefined` | no |  |
| loading | property | `BindingLifecycleBehavior \| undefined` | no |  |
| value | property | `BindingExpression` | yes |  |

## ProtectedLocalStoreReference

Kind: `type`
Module: `src/localStores.ts`
Source: `src/localStores.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| protection | property | `"protected"` | yes |  |
| store | property | `string` | yes |  |

## ReleaseAdapterContext

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:124:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## ReleaseControlExecutionResult

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:119:1`

## ReleaseControlRequest

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:139:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| control | property | `ReleaseLifecycleControl` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| desired | property | `ReleaseDesiredState` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## ReleaseDesiredState

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| notes | property | `readonly ReleaseNote[]` | yes |  |
| revision | property | `string` | yes |  |
| rollout | property | `ReleaseRollout` | yes |  |
| targets | property | `readonly ReleaseTarget[]` | yes |  |
| version | property | `string` | yes |  |

## ReleaseDiagnostic

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |
| severity | property | `"error" \| "warning"` | yes |  |
| target | property | `"release" \| ReleaseTarget \| undefined` | no |  |

## ReleaseInspectionRequest

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:130:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| version | property | `string` | yes |  |

## ReleaseLifecycleControl

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:107:1`

## ReleaseMutationResult

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:114:1`

## ReleaseNote

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| locale | property | `string` | yes |  |
| text | property | `string` | yes |  |

## ReleaseObservedAndroidState

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifactRevision | property | `string \| null` | yes |  |
| releaseNotes | property | `readonly ReleaseNote[]` | yes |  |
| rolloutStatus | property | `"missing" \| "draft" \| "completed" \| "halted" \| "inProgress"` | yes |  |
| target | property | `"android"` | yes |  |
| userFraction | property | `string \| undefined` | no |  |
| version | property | `string \| null` | yes |  |
| versionCodes | property | `readonly string[]` | yes |  |

## ReleaseObservedIosState

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| appVersionState | property | `string \| undefined` | no |  |
| artifactRevision | property | `string \| null` | yes |  |
| buildNumber | property | `string \| null` | yes |  |
| phasedReleaseState | property | `"ACTIVE" \| "COMPLETE" \| "INACTIVE" \| "PAUSED" \| null` | yes |  |
| releaseNotes | property | `readonly ReleaseNote[]` | yes |  |
| releaseType | property | `string \| undefined` | no |  |
| reviewState | property | `string \| undefined` | no |  |
| target | property | `"ios"` | yes |  |
| version | property | `string \| null` | yes |  |

## ReleaseObservedNativeState

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:144:1`

## ReleaseObservedState

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:66:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| targets | property | `readonly ReleaseObservedTargetState[]` | yes |  |

## ReleaseObservedTargetState

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:63:1`

## ReleaseObservedWebState

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifactRevision | property | `string \| null` | yes |  |
| target | property | `"web"` | yes |  |
| version | property | `string \| null` | yes |  |

## ReleasePlan

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:99:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currentRevision | property | `string` | yes |  |
| desiredRevision | property | `string` | yes |  |
| diagnostics | property | `readonly ReleaseDiagnostic[]` | yes |  |
| status | property | `ReleasePlanStatus` | yes |  |
| steps | property | `readonly ReleasePlanStep[]` | yes |  |

## ReleasePlanStatus

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:70:1`

## ReleasePlanStep

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:90:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dependsOn | property | `readonly string[]` | yes |  |
| id | property | `string` | yes |  |
| irreversible | property | `boolean` | yes |  |
| operation | property | `ReleaseStepOperation` | yes |  |
| retry | property | `ReleaseStepRetry` | yes |  |
| target | property | `"release" \| ReleaseTarget` | yes |  |

## ReleaseRollout

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| android | property | `ReleaseTargetRollout \| undefined` | no |  |
| ios | property | `ReleaseTargetRollout \| undefined` | no |  |
| web | property | `ReleaseTargetRollout \| undefined` | no |  |

## ReleaseRolloutMode

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:9:1`

## ReleaseStepExecutionRequest

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:134:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| desired | property | `ReleaseDesiredState` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| step | property | `ReleasePlanStep` | yes |  |

## ReleaseStepOperation

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:72:1`

## ReleaseStepRetry

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:71:1`

## ReleaseTarget

Kind: `unknown`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:8:1`

## ReleaseTargetRollout

Kind: `type`
Module: `src/types/deployRelease.ts`
Source: `src/types/deployRelease.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| initialFraction | property | `string \| undefined` | no |  |
| mode | property | `ReleaseRolloutMode` | yes |  |

## RepositoryImplementationRef

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:57:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interfaceId | property | `string \| undefined` | no |  |
| packageName | property | `string` | yes |  |
| subpath | property | `string \| undefined` | no |  |

## RepositoryManifest

Kind: `type`
Module: `src/repository.ts`
Source: `src/repository.ts:1:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultBranch | property | `"main"` | yes |  |
| name | property | `string` | yes |  |
| owner | property | `string` | yes |  |
| provider | property | `"github"` | yes |  |
| url | property | `string` | yes |  |

## RepositoryMetadata

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:6:1`

Portable, authored metadata that describes one repository without duplicating package manifests.

The document is static JSON. It deliberately excludes derivable package identity, source-control
location, dependency graphs, exported APIs, contributor data, and executable package metadata.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| architecture | property | `RepositoryMetadataArchitecture \| undefined` | no |  |
| audience | property | `readonly string[] \| undefined` | no |  |
| boundaries | property | `readonly string[] \| undefined` | no |  |
| build | property | `RepositoryMetadataBuild \| undefined` | no |  |
| constraints | property | `RepositoryMetadataConstraints \| undefined` | no |  |
| domain | property | `string \| undefined` | no |  |
| implements | property | `readonly RepositoryImplementationRef[] \| undefined` | no |  |
| kind | property | `RepositoryMetadataKind` | yes |  |
| purpose | property | `string` | yes |  |
| responsibilities | property | `readonly string[] \| undefined` | no |  |
| schemaVersion | property | `1` | yes |  |
| summary | property | `string` | yes |  |
| title | property | `string` | yes |  |
| useCases | property | `readonly string[] \| undefined` | no |  |

## RepositoryMetadataArchitecture

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| invariants | property | `readonly string[] \| undefined` | no |  |
| role | property | `string \| undefined` | no |  |

## RepositoryMetadataBuild

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:67:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| targets | property | `Readonly<Record<string, RepositoryMetadataBuildTarget>>` | yes |  |

## RepositoryMetadataBuildTarget

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:73:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| builder | property | `RepositoryMetadataBuildTargetBuilder \| undefined` | no |  |
| compilation | property | `RepositoryMetadataBuildTargetCompilation \| undefined` | no |  |
| entry | property | `string` | yes |  |
| framework | property | `string` | yes |  |
| language | property | `string` | yes |  |
| outDir | property | `string` | yes |  |
| platforms | property | `readonly string[]` | yes |  |
| sourceCompiler | property | `RepositoryMetadataBuildTargetSourceCompiler \| undefined` | no |  |
| sources | property | `RepositoryMetadataBuildTargetSources \| undefined` | no |  |

## RepositoryMetadataBuildTargetBuilder

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:130:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| script | property | `string` | yes |  |

## RepositoryMetadataBuildTargetCompilation

Kind: `unknown`
Module: `src/metadata.ts`
Source: `src/metadata.ts:108:1`

## RepositoryMetadataBuildTargetSourceCompiler

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:116:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| config | property | `string` | yes |  |

## RepositoryMetadataBuildTargetSources

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:122:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| entries | property | `readonly string[] \| undefined` | no |  |
| include | property | `readonly string[] \| undefined` | no |  |

## RepositoryMetadataConstraints

Kind: `type`
Module: `src/metadata.ts`
Source: `src/metadata.ts:136:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| configuration | property | `readonly string[] \| undefined` | no |  |
| limitations | property | `readonly string[] \| undefined` | no |  |
| platforms | property | `readonly string[] \| undefined` | no |  |
| security | property | `readonly string[] \| undefined` | no |  |

## RepositoryMetadataKind

Kind: `unknown`
Module: `src/metadata.ts`
Source: `src/metadata.ts:38:1`

## resolveAuthFlow

Kind: `function`
Module: `src/auth.ts`
Source: `src/auth.ts:133:1`

### Signatures

- `(flow?: AuthFlowConfig | undefined) => AuthFlowConfig`
  - flow: `AuthFlowConfig | undefined` (optional)
  - returns: `AuthFlowConfig`

## ResolvedHeadlessTabsPresentation

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| appearance | property | `HeadlessTabsAppearance \| undefined` | no |  |
| customPresentationId | property | `string \| undefined` | no |  |
| presentation | property | `ResolvedTabsPresentation` | yes |  |

## ResolvedTabsImplementation

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:21:1`

## ResolvedTabsPresentation

Kind: `unknown`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:23:1`

## ResponsiveMasterDetailPresentation

Kind: `type`
Module: `src/navigator/masterDetail.ts`
Source: `src/navigator/masterDetail.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `"stack" \| "split"` | yes |  |
| expanded | property | `"stack" \| "split"` | yes |  |
| medium | property | `"stack" \| "split"` | yes |  |

## ResponsivePrimaryNavigationVisibility

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:300:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `boolean \| undefined` | no |  |
| expanded | property | `boolean \| undefined` | no |  |
| medium | property | `boolean \| undefined` | no |  |

## ResponsiveTabsPresentation

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:124:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `"bottom" \| "top" \| "rail" \| "sidebar"` | yes |  |
| expanded | property | `"bottom" \| "top" \| "rail" \| "sidebar"` | yes |  |
| medium | property | `"bottom" \| "top" \| "rail" \| "sidebar" \| undefined` | no |  |

## RouteDefinition

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:274:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| expoRouterPath | property | `string \| undefined` | no |  |
| guards | property | `string[] \| undefined` | no |  |
| icon | property | `IconSpec \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| name | property | `string` | yes |  |
| navigator | property | `NavigatorNode \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |
| primaryNavigation | property | `RoutePrimaryNavigation \| undefined` | no |  |
| screenId | property | `string \| undefined` | no |  |
| showInPrimaryNavigation | property | `boolean \| undefined` | no |  |
| stackOptions | property | `StackScreenOptions \| undefined` | no |  |

## RoutePrimaryNavigation

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:307:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeRouteName | property | `string \| undefined` | no |  |
| visibility | property | `ResponsivePrimaryNavigationVisibility \| undefined` | no |  |

## RuleEvidence

Kind: `unknown`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:65:1`

Evidence retained by a rule result, including explicit unavailable evidence.

## RuleFinding

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:114:1`

One serializable finding emitted by a published Rules evaluation.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| evidence | property | `SerializableValue` | yes |  |
| message | property | `string` | yes |  |
| ruleId | property | `string` | yes |  |
| severity | property | `RuleFindingSeverity` | yes |  |
| sourceLocation | property | `RuleFindingSourceLocation \| undefined` | no |  |
| subjects | property | `readonly RuleFindingSubject[]` | yes |  |

## RuleFindingSeverity

Kind: `unknown`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:124:1`

The canonical impact levels emitted by the published Rules evaluator.

## RuleFindingSourceLocation

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:105:1`

An optional source location retained with a portable rule finding.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| column | property | `number \| undefined` | no |  |
| endColumn | property | `number \| undefined` | no |  |
| endLine | property | `number \| undefined` | no |  |
| line | property | `number` | yes |  |
| path | property | `string` | yes |  |

## RuleFindingSubject

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:98:1`

One subject affected by a rule finding, preserved independently of a presentation consumer.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| path | property | `string \| undefined` | no |  |

## RuleIdentity

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:92:1`

The stable, versioned identity of a provider-owned rule.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| version | property | `string` | yes |  |

## RuleResultDiagnostic

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:127:1`

A serializable evaluator diagnostic retained with a versioned wire result.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `"invalid-config" \| "ambiguous-rule-id" \| "cycle" \| "dependency-error" \| "dependency-incomplete" \| "dependency-scope-mismatch" \| "disabled-dependency" \| "invalid-options" \| "missing-capability" \| "missing-dependency" \| "rule-error" \| "unknown-rule" \| "unresolved-dependencies"` | yes |  |
| message | property | `string` | yes |  |
| ruleId | property | `string \| undefined` | no |  |

## RuleResultDto

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:152:1`

The versioned, serializable wire form of one `@ankhorage/rules` evaluation result.

This mirrors the published engine result while adding only wire metadata. Engine-native types,
evaluation, validation, and mappings belong to the consuming adapter, not Contracts.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `readonly RuleResultDiagnostic[]` | yes |  |
| findings | property | `readonly RuleFinding[]` | yes |  |
| resultHash | property | `string` | yes |  |
| rule | property | `RuleIdentity` | yes |  |
| schemaVersion | property | `1` | yes |  |
| scope | property | `Scope` | yes |  |
| status | property | `RuleResultStatus` | yes |  |

## RuleResultStatus

Kind: `unknown`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:163:1`

The canonical status set for a portable rule result.

## RulesProvenance

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:19:1`

The producer and source revision from which portable Rules data was observed.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| collectedAt | property | `string` | yes |  |
| producer | property | `{ readonly id: string; readonly version: string; }` | yes |  |
| source | property | `{ readonly id: string; readonly revision: null \| string; }` | yes |  |

## RuntimeCallback

Kind: `unknown`
Module: `src/runtimeCallbacks.ts`
Source: `src/runtimeCallbacks.ts:18:1`

## RuntimeCallbackArgs

Kind: `type`
Module: `src/runtimeCallbacks.ts`
Source: `src/runtimeCallbacks.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| node | property | `UiNode \| undefined` | no |  |
| payload | property | `unknown` | yes |  |
| resolvedPayload | property | `object \| undefined` | no |  |

## RuntimeCallbackMap

Kind: `unknown`
Module: `src/runtimeCallbacks.ts`
Source: `src/runtimeCallbacks.ts:19:1`

## RuntimeNodePropsResolver

Kind: `unknown`
Module: `src/runtimeCallbacks.ts`
Source: `src/runtimeCallbacks.ts:8:1`

## RuntimeResolveNodePropsArgs

Kind: `type`
Module: `src/runtimeCallbacks.ts`
Source: `src/runtimeCallbacks.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| node | property | `UiNode` | yes |  |
| props | property | `Record<string, unknown>` | yes |  |

## SchemaId

Kind: `unknown`
Module: `src/data/ids.ts`
Source: `src/data/ids.ts:5:1`

## Scope

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:12:1`

The exact semantic scope of a fact or rule evaluation.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| target | property | `TargetIdentity` | yes |  |

## ScreenDataLoaderDefinition

Kind: `unknown`
Module: `src/bindings.ts`
Source: `src/bindings.ts:303:1`

## ScreenMetadataSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:278:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| name | property | `string` | yes |  |
| title | property | `string \| undefined` | no |  |

## ScreenRegistry

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:293:1`

## ScreenRequirements

Kind: `type`
Module: `src/requirements.ts`
Source: `src/requirements.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `Readonly<Partial<Record<"barcodeScanner" \| "cameraPreview" \| "ebookReader" \| "mediaPicker" \| "filePicker" \| "location" \| "notifications" \| "clipboard", true>>> \| undefined` | no |  |
| permissions | property | `Readonly<Partial<Record<"notifications" \| "clipboard" \| "camera" \| "microphone" \| "mediaLibrary" \| "mediaLibraryWrite" \| "locationForeground" \| "locationBackground" \| "biometrics", true>>> \| undefined` | no |  |

## ScreenSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:285:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataLoaders | property | `readonly import("./bindings.js").BindingInvocation[] \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| name | property | `string` | yes |  |
| requires | property | `ScreenRequirements \| undefined` | no |  |
| root | property | `UiNode` | yes |  |
| statusBar | property | `StatusBarSpec \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |

## SECRET_STORE_ERROR_CODES

Kind: `value`
Module: `src/secrets.ts`
Source: `src/secrets.ts:24:14`

## SECRET_STORE_PROVIDERS

Kind: `value`
Module: `src/secrets.ts`
Source: `src/secrets.ts:1:14`

## SecretCreateInput

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:64:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `string` | yes |  |
| payload | property | `Readonly<Record<string, string>>` | yes |  |
| provider | property | `string \| undefined` | no |  |
| ref | property | `string` | yes |  |
| scope | property | `SecretScope` | yes |  |

## SecretGetMetadataInput

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ref | property | `string` | yes |  |
| scope | property | `SecretScope` | yes |  |

## SecretListInput

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:53:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `string \| undefined` | no |  |
| provider | property | `string \| undefined` | no |  |
| scope | property | `SecretScope` | yes |  |

## SecretMetadata

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| configuredFields | property | `readonly string[]` | yes |  |
| createdAt | property | `string` | yes |  |
| kind | property | `string` | yes |  |
| provider | property | `string \| undefined` | no |  |
| ref | property | `string` | yes |  |
| scope | property | `SecretScope` | yes |  |
| updatedAt | property | `string` | yes |  |

## SecretPayload

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:12:1`

## SecretRef

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:5:1`

## SecretRemoveInput

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:78:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ref | property | `string` | yes |  |
| scope | property | `SecretScope` | yes |  |

## SecretReplaceInput

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:72:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| payload | property | `Readonly<Record<string, string>>` | yes |  |
| ref | property | `string` | yes |  |
| scope | property | `SecretScope` | yes |  |

## SecretResolveInput

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ref | property | `string` | yes |  |
| scope | property | `SecretScope` | yes |  |

## SecretScope

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| environment | property | `string` | yes |  |
| projectId | property | `string` | yes |  |

## SecretStoreAdapter

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| create | method | `(input: SecretCreateInput) => Promise<SecretStoreResult<SecretMetadata>>` | yes |  |
| getMetadata | method | `(input: SecretGetMetadataInput) => Promise<SecretStoreResult<SecretMetadata>>` | yes |  |
| list | method | `(input: SecretListInput) => Promise<SecretStoreResult<readonly SecretMetadata[]>>` | yes |  |
| remove | method | `(input: SecretRemoveInput) => Promise<SecretStoreResult>` | yes |  |
| replace | method | `(input: SecretReplaceInput) => Promise<SecretStoreResult<SecretMetadata>>` | yes |  |
| resolve | method | `(input: SecretResolveInput) => Promise<SecretStoreResult<SecretPayload>>` | yes |  |

## SecretStoreError

Kind: `type`
Module: `src/secrets.ts`
Source: `src/secrets.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `"provider_error" \| "unavailable" \| "invalid_config" \| "invalid_reference" \| "invalid_payload" \| "not_found" \| "conflict" \| "permission_denied"` | yes |  |
| message | property | `string` | yes |  |

## SecretStoreErrorCode

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:34:1`

## SecretStoreOkResult

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:42:1`

## SecretStoreProvider

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:3:1`

## SecretStoreResult

Kind: `unknown`
Module: `src/secrets.ts`
Source: `src/secrets.ts:46:1`

## SerializableValue

Kind: `unknown`
Module: `src/serializable.ts`
Source: `src/serializable.ts:8:1`

## SerializableValueMap

Kind: `type`
Module: `src/serializable.ts`
Source: `src/serializable.ts:4:1`

## SIGN_IN_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:313:14`

## SIGN_IN_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:377:14`

## SIGN_OUT_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:337:14`

## SIGN_UP_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:325:14`

## SIGN_UP_RESULT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:387:14`

## SignInInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:230:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifier | property | `AuthIdentifier` | yes |  |
| metadata | property | `Record<string, unknown> \| undefined` | no |  |
| otp | property | `string \| undefined` | no |  |
| password | property | `string \| undefined` | no |  |
| redirectTo | property | `string \| undefined` | no |  |

## SignOutInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:246:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allDevices | property | `boolean \| undefined` | no |  |

## SignUpInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:238:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifier | property | `AuthIdentifier` | yes |  |
| metadata | property | `Record<string, unknown> \| undefined` | no |  |
| password | property | `string \| undefined` | no |  |
| profile | property | `Record<string, unknown> \| undefined` | no |  |
| redirectTo | property | `string \| undefined` | no |  |

## SlotNavigatorNode

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:229:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| initialRouteName | property | `string \| undefined` | no |  |
| routes | property | `RouteDefinition[]` | yes |  |
| type | property | `"slot"` | yes |  |

## SplashScreenModeSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:322:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| backgroundColor | property | `string \| undefined` | no |  |
| image | property | `MediaAssetReference \| undefined` | no |  |

## SplashScreenResizeMode

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:320:1`

## SplashScreenSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:327:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| backgroundColor | property | `string \| undefined` | no |  |
| dark | property | `SplashScreenModeSpec \| undefined` | no |  |
| image | property | `MediaAssetReference \| undefined` | no |  |
| imageWidth | property | `number \| undefined` | no |  |
| resizeMode | property | `SplashScreenResizeMode \| undefined` | no |  |

## SplitViewNavigatorNode

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:249:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| columns | property | `{ primary: NavigatorScreenReference; supplementary?: NavigatorScreenReference; }` | yes |  |
| initialRouteName | property | `string \| undefined` | no |  |
| inspector | property | `NavigatorScreenReference \| undefined` | no |  |
| routes | property | `RouteDefinition[]` | yes |  |
| topColumnForCollapsing | property | `"primary" \| "secondary" \| "supplementary" \| undefined` | no |  |
| type | property | `"split-view"` | yes |  |

## STACK_IMPLEMENTATIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:32:14`

## STACK_PRESENTATIONS

Kind: `value`
Module: `src/navigator.ts`
Source: `src/navigator.ts:35:14`

## StackHeaderOptions

Kind: `type`
Module: `src/navigator.ts`
Source: `src/navigator.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| headerBackVisible | property | `boolean \| undefined` | no |  |
| headerShown | property | `boolean \| undefined` | no |  |
| headerTransparent | property | `boolean \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |

## StackImplementation

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:33:1`

## StackImplementationConfig

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:74:1`

## StackNavigatorNode

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:233:1`

## StackPresentation

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:44:1`

## StackScreenOptions

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:56:1`

## START_OAUTH_AUTHORIZATION_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:535:14`

## StartOAuthAuthorizationInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:488:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| provider | property | `AuthOAuthProviderId` | yes |  |
| queryParams | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| redirectUri | property | `string` | yes |  |
| scopes | property | `readonly string[] \| undefined` | no |  |

## StateAdapter

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capabilities | property | `StateAdapterCapabilities` | yes |  |
| delete | method | `((path: StatePath) => StateResult) \| undefined` | no |  |
| get | method | `<TValue extends StateValue = SerializableValue>(path: StatePath) => StateResult<TValue \| undefined>` | yes |  |
| set | method | `<TValue extends StateValue = SerializableValue>(path: StatePath, value: TValue) => StateResult` | yes |  |
| subscribe | method | `<TValue extends StateValue = SerializableValue>(path: StatePath, listener: StateListener<TValue>) => StateResult<StateSubscription>` | yes |  |
| update | method | `(<TValue extends StateValue = SerializableValue>(path: StatePath, update: StateUpdate) => StateResult<TValue>) \| undefined` | no |  |

## StateAdapterCapabilities

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| computed | property | `boolean` | yes |  |
| persistence | property | `boolean` | yes |  |
| subscriptions | property | `boolean` | yes |  |

## StateAdapterError

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |

## StateAppendUpdate

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"append"` | yes |  |
| value | property | `SerializableValue` | yes |  |

## StateListener

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:62:1`

## StatePath

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:18:1`

## StatePrimitive

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:14:1`

## StateResult

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:50:1`

## StateSnapshot

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:57:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| path | property | `StatePath` | yes |  |
| value | property | `TValue \| undefined` | yes |  |

## StateSubscription

Kind: `type`
Module: `src/state.ts`
Source: `src/state.ts:66:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| unsubscribe | method | `() => Promise<void> \| void` | yes |  |

## StateSuccess

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:41:1`

## StateUpdate

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:27:1`

## StateValue

Kind: `unknown`
Module: `src/state.ts`
Source: `src/state.ts:16:1`

## StatusBarSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:336:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| hidden | property | `boolean \| undefined` | no |  |
| style | property | `StatusBarStyle \| undefined` | no |  |

## StatusBarStyle

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:333:1`

## STORAGE_ADAPTER_ERROR_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:283:14`

## STORAGE_ASSET_REFERENCE_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:182:14`

## STORAGE_BYTES_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:167:14`

## STORAGE_ERROR_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:298:14`

## STORAGE_IDENTITY_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:172:14`

## STORAGE_LIST_INPUT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:236:14`

## STORAGE_LIST_OPERATION_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:333:14`

## STORAGE_LIST_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:248:14`

## STORAGE_OBJECT_METADATA_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:190:14`

## STORAGE_PUBLIC_URL_INPUT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:225:14`

## STORAGE_PUBLIC_URL_OPERATION_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:322:14`

## STORAGE_PUBLIC_URL_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:230:14`

## STORAGE_READ_INPUT_SCHEMA

Kind: `value`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:57:14`

## STORAGE_READ_OPERATION_RESULT_SCHEMA

Kind: `value`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:77:14`

## STORAGE_READ_RESULT_SCHEMA

Kind: `value`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:65:14`

## STORAGE_REMOVE_INPUT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:220:14`

## STORAGE_RESOLVE_INPUT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:257:14`

## STORAGE_RESOLVE_OPERATION_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:344:14`

## STORAGE_RESOLVE_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:277:14`

## STORAGE_RESOLVED_ASSET_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:266:14`

## STORAGE_SUCCESS_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:292:14`

## STORAGE_UPLOAD_INPUT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:202:14`

## STORAGE_UPLOAD_OPERATION_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:311:14`

## STORAGE_UPLOAD_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:214:14`

## STORAGE_VOID_RESULT_SCHEMA

Kind: `value`
Module: `src/storage.ts`
Source: `src/storage.ts:307:14`

## StorageAdapter

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:135:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| getImageMetadata | method | `((input: StorageAssetReference) => Promise<StorageResult<ImageMetadata>>) \| undefined` | no |  |
| publicUrl | method | `(input: StoragePublicUrlInput) => Promise<StorageResult<StoragePublicUrlResult>>` | yes |  |
| remove | method | `(input: StorageRemoveInput) => Promise<StorageResult>` | yes |  |
| upload | method | `(input: StorageUploadInput) => Promise<StorageResult<StorageUploadResult>>` | yes |  |

## StorageAdapterError

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cause | property | `unknown` | no |  |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |

## StorageAssetReference

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| path | property | `string` | yes |  |
| publicUrl | property | `string \| undefined` | no |  |
| storageId | property | `string \| undefined` | no |  |

## StorageImageAssetSource

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:110:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alt | property | `string \| undefined` | no |  |
| bucket | property | `string` | yes |  |
| contentType | property | `string \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| kind | property | `"storage"` | yes |  |
| metadata | property | `ImageMetadata \| undefined` | no |  |
| path | property | `string` | yes |  |
| publicUrl | property | `string \| undefined` | no |  |
| storageId | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## StorageListAdapter

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:142:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| list | method | `(input: StorageListInput) => Promise<StorageResult<StorageListResult>>` | yes |  |

## StorageListInput

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:68:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| cursor | property | `string \| undefined` | no |  |
| limit | property | `number \| undefined` | no |  |
| prefix | property | `string \| undefined` | no |  |
| storageId | property | `string \| undefined` | no |  |

## StorageListResult

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:76:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| nextCursor | property | `string \| undefined` | no |  |
| objects | property | `readonly StorageObjectMetadata[]` | yes |  |

## StorageObjectMetadata

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:57:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| contentType | property | `string \| undefined` | no |  |
| createdAt | property | `string \| undefined` | no |  |
| etag | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| sizeBytes | property | `number \| undefined` | no |  |
| storageId | property | `string \| undefined` | no |  |
| updatedAt | property | `string \| undefined` | no |  |

## StorageOkResult

Kind: `unknown`
Module: `src/storage.ts`
Source: `src/storage.ts:9:1`

## StoragePublicUrlInput

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:47:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no |  |

## StoragePublicUrlResult

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:53:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| publicUrl | property | `string` | yes |  |

## StorageReadAdapter

Kind: `type`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| read | method | `(input: StorageReadInput) => Promise<StorageResult<StorageReadResult>>` | yes |  |

## StorageReadErrorCode

Kind: `unknown`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:23:1`

## StorageReadInput

Kind: `type`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| maxBytes | property | `number \| undefined` | no |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no |  |

## StorageReadResult

Kind: `type`
Module: `src/storageRead.ts`
Source: `src/storageRead.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| body | property | `Uint8Array<ArrayBufferLike>` | yes |  |
| bucket | property | `string` | yes |  |
| contentType | property | `string \| undefined` | no |  |
| etag | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| sizeBytes | property | `number` | yes |  |
| storageId | property | `string \| undefined` | no |  |

## StorageRemoveInput

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bucket | property | `string` | yes |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no |  |

## StorageResolveAdapter

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:146:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| resolve | method | `(input: StorageResolveInput) => Promise<StorageResult<StorageResolveResult>>` | yes |  |

## StorageResolvedAccess

Kind: `unknown`
Module: `src/storage.ts`
Source: `src/storage.ts:81:1`

## StorageResolvedAsset

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:91:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| access | property | `StorageResolvedAccess` | yes |  |
| bucket | property | `string` | yes |  |
| expiresAt | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no |  |
| url | property | `string` | yes |  |

## StorageResolveInput

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| access | property | `StorageResolvedAccess \| undefined` | no |  |
| bucket | property | `string` | yes |  |
| expiresInSeconds | property | `number \| undefined` | no |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no |  |

## StorageResolveResult

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:100:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| asset | property | `StorageResolvedAsset` | yes |  |

## StorageResult

Kind: `unknown`
Module: `src/storage.ts`
Source: `src/storage.ts:13:1`

## StorageUploadInput

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| body | property | `Uint8Array<ArrayBufferLike>` | yes |  |
| bucket | property | `string` | yes |  |
| cacheControl | property | `string \| undefined` | no |  |
| contentType | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| storageId | property | `string \| undefined` | no |  |
| upsert | property | `boolean \| undefined` | no |  |

## StorageUploadResult

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| asset | property | `StorageAssetReference` | yes |  |

## StoreListingAdapterContext

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## StoreListingAsset

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| md5 | property | `string` | yes |  |
| mediaType | property | `StoreListingAssetMediaType` | yes |  |
| relativePath | property | `string` | yes |  |
| sha256 | property | `string` | yes |  |
| size | property | `number` | yes |  |

## StoreListingAssetMediaType

Kind: `unknown`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:34:1`

## StoreListingAssetReader

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:101:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| readAsync | method | `(relativePath: string) => Promise<Uint8Array>` | yes |  |

## StoreListingAssetSet

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assets | property | `readonly StoreListingAsset[]` | yes |  |
| locale | property | `string` | yes |  |
| target | property | `StoreListingTarget` | yes |  |
| variant | property | `string` | yes |  |

## StoreListingDesiredState

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assetSets | property | `readonly StoreListingAssetSet[]` | yes |  |
| locales | property | `readonly StoreListingLocale[]` | yes |  |
| revision | property | `string` | yes |  |

## StoreListingDiagnostic

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:65:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| field | property | `StoreListingField \| undefined` | no |  |
| locale | property | `string \| undefined` | no |  |
| message | property | `string` | yes |  |
| severity | property | `"error" \| "warning"` | yes |  |
| target | property | `StoreListingTarget \| undefined` | no |  |
| variant | property | `string \| undefined` | no |  |

## StoreListingField

Kind: `unknown`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:10:1`

## StoreListingLocale

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| keywords | property | `readonly string[] \| undefined` | no |  |
| locale | property | `string` | yes |  |
| marketingUrl | property | `string \| undefined` | no |  |
| name | property | `string` | yes |  |
| privacyPolicyUrl | property | `string \| undefined` | no |  |
| promotionalText | property | `string \| undefined` | no |  |
| promoVideoUrl | property | `string \| undefined` | no |  |
| summary | property | `string \| undefined` | no |  |
| supportUrl | property | `string \| undefined` | no |  |

## StoreListingPlan

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:93:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currentRevision | property | `string` | yes |  |
| desiredRevision | property | `string` | yes |  |
| diagnostics | property | `readonly StoreListingDiagnostic[]` | yes |  |
| status | property | `"blocked" \| "changes" \| "no-change"` | yes |  |
| steps | property | `readonly StoreListingPlanStep[]` | yes |  |

## StoreListingPlanOperation

Kind: `unknown`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:83:1`

## StoreListingPlanStep

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:85:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| locale | property | `string` | yes |  |
| operation | property | `StoreListingPlanOperation` | yes |  |
| target | property | `StoreListingTarget` | yes |  |
| variant | property | `string \| undefined` | no |  |

## StoreListingRemoteAssetSet

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| checksum | property | `"md5" \| "sha256"` | yes |  |
| hashes | property | `readonly string[]` | yes |  |
| locale | property | `string` | yes |  |
| target | property | `StoreListingTarget` | yes |  |
| variant | property | `string` | yes |  |

## StoreListingSyncRequest

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:111:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assets | property | `StoreListingAssetReader` | yes |  |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| desired | property | `StoreListingDesiredState` | yes |  |
| identity | property | `DeploymentStoreIdentity` | yes |  |
| plan | property | `StoreListingPlan` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |

## StoreListingTarget

Kind: `unknown`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:8:1`

## StoreListingTargetState

Kind: `type`
Module: `src/types/deployStoreListing.ts`
Source: `src/types/deployStoreListing.ts:75:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assetSets | property | `readonly StoreListingRemoteAssetSet[]` | yes |  |
| diagnostics | property | `readonly StoreListingDiagnostic[]` | yes |  |
| locales | property | `readonly StoreListingLocale[]` | yes |  |
| supportedFields | property | `readonly StoreListingField[]` | yes |  |
| target | property | `StoreListingTarget` | yes |  |

## STRUCTURE_DESCRIPTOR

Kind: `value`
Module: `src/structure/generated.ts`
Source: `src/structure/generated.ts:7:14`

## STRUCTURE_DESCRIPTOR_COMPILER_VERSION

Kind: `value`
Module: `src/structure/generated.ts`
Source: `src/structure/generated.ts:4:14`

## STRUCTURE_DESCRIPTOR_FINGERPRINT

Kind: `value`
Module: `src/structure/generated.ts`
Source: `src/structure/generated.ts:5:14`

## SvgIconSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:251:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `string \| undefined` | no |  |
| name | property | `undefined` | no |  |
| provider | property | `undefined` | no |  |
| size | property | `string \| number \| undefined` | no |  |
| source | property | `MediaAssetReference` | yes |  |

## TabsImplementationConfig

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:221:1`

## TabsNavigatorConfig

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:243:1`

## TabsNavigatorNode

Kind: `unknown`
Module: `src/navigator.ts`
Source: `src/navigator.ts:247:1`

## TabsNavigatorPlan

Kind: `type`
Module: `src/navigator/planning.ts`
Source: `src/navigator/planning.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| appearance | property | `HeadlessTabsAppearance \| undefined` | no |  |
| bottomAccessoryScreenId | property | `string \| undefined` | no |  |
| customPresentationId | property | `string \| undefined` | no |  |
| exportName | property | `string` | yes |  |
| implementation | property | `ResolvedTabsImplementation` | yes |  |
| minimizeBehavior | property | `"never" \| "automatic" \| "onScrollDown" \| "onScrollUp" \| undefined` | no |  |
| module | property | `ExpoRouterNavigatorModule` | yes |  |
| presentation | property | `ResolvedTabsPresentation \| undefined` | no |  |
| presentations | property | `Readonly<Record<NavigatorResponsiveSize, ResolvedTabsPresentation>> \| undefined` | no |  |
| stability | property | `NavigatorApiStability` | yes |  |

## TargetIdentity

Kind: `type`
Module: `src/types/rules.ts`
Source: `src/types/rules.ts:4:1`

A tenant, project, and semantic target partitioning one Rules evaluation.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `string` | yes |  |
| projectId | property | `string` | yes |  |
| targetId | property | `string` | yes |  |
| tenantId | property | `string` | yes |  |

## ThemeColorConfig

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:104:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| definitions | property | `Readonly<Record<string, string>>` | yes |  |
| mapping | property | `ThemeColorMapping` | yes |  |

## ThemeColorDefinitionRegistry

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:35:1`

## ThemeColorGeneratedMapping

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:85:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| strategy | property | `"generated"` | yes |  |

## ThemeColorManualMapping

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:90:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| roles | property | `ThemeColorManualRoleMappings` | yes |  |
| strategy | property | `"manual"` | yes |  |

## ThemeColorManualRoleMappings

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:56:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| action | property | `ThemeColorSwatchReference \| undefined` | no |  |
| actionEmphasis | property | `ThemeColorSwatchReference \| undefined` | no |  |
| background | property | `ThemeOpaqueColorSwatchReference \| undefined` | no |  |
| border | property | `ThemeColorSwatchReference \| undefined` | no |  |
| brand | property | `ThemeColorSwatchReference \| undefined` | no |  |
| brandEmphasis | property | `ThemeColorSwatchReference \| undefined` | no |  |
| danger | property | `ThemeColorSwatchReference \| undefined` | no |  |
| disabledBg | property | `ThemeColorSwatchReference \| undefined` | no |  |
| disabledText | property | `ThemeColorSwatchReference \| undefined` | no |  |
| divider | property | `ThemeColorSwatchReference \| undefined` | no |  |
| error | property | `ThemeColorSwatchReference \| undefined` | no |  |
| info | property | `ThemeColorSwatchReference \| undefined` | no |  |
| neutral | property | `ThemeColorSwatchReference \| undefined` | no |  |
| primary | property | `ThemeColorSwatchReference \| undefined` | no |  |
| quaternary | property | `ThemeColorSwatchReference \| undefined` | no |  |
| secondary | property | `ThemeColorSwatchReference \| undefined` | no |  |
| success | property | `ThemeColorSwatchReference \| undefined` | no |  |
| surface | property | `ThemeColorSwatchReference \| undefined` | no |  |
| surfaceRaised | property | `ThemeColorSwatchReference \| undefined` | no |  |
| tertiary | property | `ThemeColorSwatchReference \| undefined` | no |  |
| text | property | `ThemeColorSwatchReference \| undefined` | no |  |
| textMuted | property | `ThemeColorSwatchReference \| undefined` | no |  |
| warning | property | `ThemeColorSwatchReference \| undefined` | no |  |

## ThemeColorMapping

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:98:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dark | property | `ThemeColorModeMapping` | yes |  |
| light | property | `ThemeColorModeMapping` | yes |  |

## ThemeColorMappingRole

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:51:1`

## ThemeColorModeMapping

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:95:1`

## ThemeColorReferenceIssue

Kind: `type`
Module: `src/types/themeColorReferences.ts`
Source: `src/types/themeColorReferences.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| mode | property | `"dark" \| "light"` | yes |  |
| nodeId | property | `string` | yes |  |
| path | property | `string` | yes |  |
| reason | property | `"invalid-reference" \| "reference-not-accepted" \| "unsupported-color-value"` | yes |  |
| screenId | property | `string` | yes |  |
| themeId | property | `string` | yes |  |

## ThemeColorReferenceSource

Kind: `unknown`
Module: `src/types/themeColorReferences.ts`
Source: `src/types/themeColorReferences.ts:4:1`

## ThemeColorSwatchReference

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alpha | property | `number \| undefined` | no |  |
| color | property | `string` | yes |  |
| step | property | `50 \| 100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 950` | yes |  |

## ThemeConfig

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:128:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colors | property | `ThemeColorConfig \| undefined` | no |  |
| dark | property | `ThemeModeConfig` | yes |  |
| id | property | `string` | yes |  |
| light | property | `ThemeModeConfig` | yes |  |
| name | property | `string` | yes |  |
| navigation | property | `ThemeNavigationMapping \| undefined` | no |  |
| recipes | property | `ThemeRecipeOverrides \| undefined` | no |  |
| tokens | property | `ThemeGlobalTokenOverrides \| undefined` | no |  |

## ThemeGlobalTokenOverrides

Kind: `type`
Module: `src/theme.ts`
Source: `src/theme.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| radii | property | `Readonly<Record<string, number>> \| undefined` | no |  |
| shadows | property | `Readonly<Record<string, number>> \| undefined` | no |  |
| spacing | property | `Readonly<Record<string, number>> \| undefined` | no |  |
| typography | property | `ThemeTypographyTokenOverrides \| undefined` | no |  |

## ThemeId

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:126:1`

## ThemeModeConfig

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square"` | yes |  |
| primaryColor | property | `string` | yes |  |

## ThemeNavigationMapping

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:121:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dark | property | `ThemeNavigationRoleMappings \| undefined` | no |  |
| light | property | `ThemeNavigationRoleMappings \| undefined` | no |  |

## ThemeNavigationRoleMappings

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:110:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| background | property | `ThemeColorSwatchReference \| undefined` | no |  |
| disabled | property | `ThemeColorSwatchReference \| undefined` | no |  |
| divider | property | `ThemeColorSwatchReference \| undefined` | no |  |
| focus | property | `ThemeColorSwatchReference \| undefined` | no |  |
| foreground | property | `ThemeColorSwatchReference \| undefined` | no |  |
| hover | property | `ThemeColorSwatchReference \| undefined` | no |  |
| pressed | property | `ThemeColorSwatchReference \| undefined` | no |  |
| selected | property | `ThemeColorSwatchReference \| undefined` | no |  |

## ThemeNumericTokenOverrides

Kind: `unknown`
Module: `src/theme.ts`
Source: `src/theme.ts:6:1`

## ThemeOpaqueColorSwatchReference

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alpha | property | `1 \| undefined` | no |  |
| color | property | `string` | yes |  |
| step | property | `50 \| 100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 950` | yes |  |

## ThemeRecipeFieldOverrides

Kind: `unknown`
Module: `src/theme.ts`
Source: `src/theme.ts:43:1`

## ThemeRecipeOverrides

Kind: `type`
Module: `src/theme.ts`
Source: `src/theme.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| components | property | `Readonly<Record<string, Readonly<Record<string, ThemeRecipeOverrideValue>>>> \| undefined` | no |  |
| patterns | property | `Readonly<Record<string, Readonly<Record<string, ThemeRecipeOverrideValue>>>> \| undefined` | no |  |

## ThemeRecipeOverrideValue

Kind: `unknown`
Module: `src/theme.ts`
Source: `src/theme.ts:40:1`

## ThemeRegistry

Kind: `unknown`
Module: `src/types.ts`
Source: `src/types.ts:143:1`

## ThemeStringTokenOverrides

Kind: `unknown`
Module: `src/theme.ts`
Source: `src/theme.ts:9:1`

## ThemeTypographyHeadingOverrides

Kind: `type`
Module: `src/theme.ts`
Source: `src/theme.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| lineHeight | property | `number \| undefined` | no |  |
| size | property | `number \| undefined` | no |  |
| weight | property | `string \| undefined` | no |  |

## ThemeTypographyTokenOverrides

Kind: `type`
Module: `src/theme.ts`
Source: `src/theme.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| headings | property | `Readonly<Record<string, ThemeTypographyHeadingOverrides>> \| undefined` | no |  |
| sizes | property | `Readonly<Record<string, number>> \| undefined` | no |  |
| weights | property | `Readonly<Record<string, string>> \| undefined` | no |  |

## UiBindableEventMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:191:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| payload | property | `UiBindableEventPayloadMeta \| undefined` | no |  |

## UiBindableEventPayloadMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:186:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| eventType | property | `UiComponentEventPayloadKind` | yes |  |
| fields | property | `readonly UiComponentEventPayloadFieldMeta[] \| undefined` | no |  |

## UiBindablePropMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:177:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| acceptsFallback | property | `boolean \| undefined` | no |  |
| acceptsTransforms | property | `boolean \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| value | property | `UiBindableValueMeta` | yes |  |

## UiBindableValueFieldMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:158:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorDomain | property | `UiComponentColorDomain \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| type | property | `UiBindableValueType` | yes |  |

## UiBindableValueMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:167:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorDomain | property | `UiComponentColorDomain \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| fields | property | `readonly UiBindableValueFieldMeta[] \| undefined` | no |  |
| itemType | property | `UiBindableValueType \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| type | property | `UiBindableValueType` | yes |  |

## UiBindableValueType

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:146:1`

## UiComponentBindingMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:197:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| events | property | `Readonly<Record<string, UiBindableEventMeta>> \| undefined` | no |  |
| props | property | `Readonly<Record<string, UiBindablePropMeta>> \| undefined` | no |  |

## UiComponentBlueprint

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultProps | property | `Readonly<Record<string, UiComponentPropValue>> \| undefined` | no |  |
| icon | property | `UiComponentBlueprintIcon \| undefined` | no |  |
| label | property | `string` | yes |  |

## UiComponentBlueprintIcon

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:107:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| provider | property | `string \| undefined` | no |  |

## UiComponentCategory

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:10:1`

## UiComponentColorDomain

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| roles | property | `readonly ThemeColorMappingRole[] \| undefined` | no |  |
| scalar | property | `"opaqueHex" \| "paint" \| undefined` | no |  |
| swatchReference | property | `boolean \| undefined` | no |  |

## UiComponentColorValue

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:30:1`

## UiComponentEventMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:139:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| eventType | property | `UiComponentEventPayloadKind` | yes |  |
| label | property | `string` | yes |  |
| payloadFields | property | `readonly UiComponentEventPayloadFieldMeta[] \| undefined` | no |  |

## UiComponentEventPayloadFieldMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:132:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| type | property | `UiComponentEventPayloadFieldType` | yes |  |

## UiComponentEventPayloadFieldType

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:129:1`

## UiComponentEventPayloadKind

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:127:1`

## UiComponentI18nFieldMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:118:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultTextProp | property | `string` | yes |  |
| keyProp | property | `string` | yes |  |

## UiComponentI18nMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:123:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fields | property | `readonly UiComponentI18nFieldMeta[]` | yes |  |

## UiComponentMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:207:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allowedChildren | property | `readonly string[]` | yes |  |
| bindings | property | `UiComponentBindingMeta \| undefined` | no |  |
| blueprint | property | `UiComponentBlueprint \| undefined` | no |  |
| category | property | `UiComponentCategory` | yes |  |
| description | property | `string \| undefined` | no |  |
| directManifestNode | property | `boolean` | yes |  |
| events | property | `Readonly<Record<string, UiComponentEventMeta>> \| undefined` | no |  |
| i18n | property | `UiComponentI18nMeta \| undefined` | no |  |
| name | property | `string` | yes |  |
| note | property | `string \| undefined` | no |  |
| props | property | `Readonly<Record<string, UiComponentPropSchema>>` | yes |  |
| slots | property | `Readonly<Record<string, UiComponentSlotMeta>> \| undefined` | no |  |

## UiComponentMetaRegistry

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:222:1`

## UiComponentPackageManifest

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:224:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| components | property | `Readonly<Record<string, UiComponentMeta>>` | yes |  |
| displayName | property | `string \| undefined` | no |  |
| packageName | property | `string` | yes |  |

## UiComponentPropArrayItemSchema

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:97:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| key | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| schema | property | `UiComponentPropSchema` | yes |  |

## UiComponentPropFieldSchema

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:84:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| key | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| schema | property | `UiComponentPropValueSchema` | yes |  |

## UiComponentPropSchema

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:101:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| category | property | `string` | yes |  |
| colorDomain | property | `UiComponentColorDomain \| undefined` | no |  |
| default | property | `UiComponentPropValue \| undefined` | no |  |
| definitions | property | `Readonly<Record<string, UiComponentPropValueSchema>> \| undefined` | no |  |
| discriminator | property | `string \| undefined` | no |  |
| elementSchema | property | `UiComponentPropValueSchema \| undefined` | no |  |
| enum | property | `readonly (string \| number)[] \| undefined` | no |  |
| fields | property | `readonly UiComponentPropFieldSchema[] \| undefined` | no |  |
| format | property | `"dataField" \| undefined` | no |  |
| itemSchema | property | `readonly UiComponentPropArrayItemSchema[] \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| mediaKinds | property | `readonly ("image" \| "audio" \| "video" \| "font" \| "file")[] \| undefined` | no |  |
| ref | property | `string \| undefined` | no |  |
| type | property | `UiComponentPropType` | yes |  |
| variants | property | `readonly UiComponentPropVariantSchema[] \| undefined` | no |  |

## UiComponentPropType

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:12:1`

## UiComponentPropValue

Kind: `unknown`
Module: `src/ui.ts`
Source: `src/ui.ts:32:1`

## UiComponentPropValueSchema

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:56:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorDomain | property | `UiComponentColorDomain \| undefined` | no |  |
| default | property | `UiComponentPropValue \| undefined` | no |  |
| discriminator | property | `string \| undefined` | no |  |
| elementSchema | property | `UiComponentPropValueSchema \| undefined` | no |  |
| enum | property | `readonly (string \| number)[] \| undefined` | no |  |
| fields | property | `readonly UiComponentPropFieldSchema[] \| undefined` | no |  |
| format | property | `"dataField" \| undefined` | no |  |
| itemSchema | property | `readonly UiComponentPropArrayItemSchema[] \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| mediaKinds | property | `readonly ("image" \| "audio" \| "video" \| "font" \| "file")[] \| undefined` | no |  |
| ref | property | `string \| undefined` | no |  |
| type | property | `UiComponentPropType` | yes |  |
| variants | property | `readonly UiComponentPropVariantSchema[] \| undefined` | no |  |

## UiComponentPropVariantSchema

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:91:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fields | property | `readonly UiComponentPropFieldSchema[]` | yes |  |
| label | property | `string \| undefined` | no |  |
| value | property | `string` | yes |  |

## UiComponentSlotMeta

Kind: `type`
Module: `src/ui.ts`
Source: `src/ui.ts:202:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allowedChildren | property | `readonly string[] \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |

## UiNode

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:266:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alias | property | `string \| undefined` | no |  |
| children | property | `UiNode[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| props | property | `Record<string, unknown> \| undefined` | no |  |
| repeat | property | `UiNodeRepeatSpec \| undefined` | no |  |
| slots | property | `Record<string, UiNode[]> \| undefined` | no |  |
| style | property | `Record<string, string \| number> \| undefined` | no |  |
| type | property | `string` | yes |  |

## UiNodeRepeatSpec

Kind: `type`
Module: `src/types.ts`
Source: `src/types.ts:259:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| empty | property | `readonly UiNode[] \| undefined` | no |  |
| itemAlias | property | `string \| undefined` | no |  |
| keyPath | property | `string \| undefined` | no |  |
| source | property | `BindingExpression` | yes |  |

## UrlImageAssetSource

Kind: `type`
Module: `src/storage.ts`
Source: `src/storage.ts:123:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alt | property | `string \| undefined` | no |  |
| contentType | property | `string \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| kind | property | `"url"` | yes |  |
| metadata | property | `ImageMetadata \| undefined` | no |  |
| url | property | `string` | yes |  |
| width | property | `number \| undefined` | no |  |

## validateInfraAdapterSelection

Kind: `function`
Module: `src/infra/validateInfraAdapterSelection.ts`
Source: `src/infra/validateInfraAdapterSelection.ts:9:1`

### Signatures

- `(environment: InfraEnvironmentSpec, installed: readonly unknown[]) => InfraResult<readonly InfraAdapterDescriptor[]>`
  - environment: `InfraEnvironmentSpec`
  - installed: `readonly unknown[]`
  - returns: `InfraResult<readonly InfraAdapterDescriptor[]>`

## validateSecretPayload

Kind: `function`
Module: `src/secrets.ts`
Source: `src/secrets.ts:146:1`

### Signatures

- `(payload: Readonly<Record<string, string>>) => SecretStoreResult<Readonly<Record<string, string>>>`
  - payload: `Readonly<Record<string, string>>`
  - returns: `SecretStoreResult<Readonly<Record<string, string>>>`

## VERIFY_OTP_INPUT_SCHEMA

Kind: `value`
Module: `src/auth.ts`
Source: `src/auth.ts:351:14`

## VerifyOtpInput

Kind: `type`
Module: `src/auth.ts`
Source: `src/auth.ts:255:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifier | property | `AuthIdentifier` | yes |  |
| metadata | property | `Record<string, unknown> \| undefined` | no |  |
| redirectTo | property | `string \| undefined` | no |  |
| token | property | `string` | yes |  |

## WebDeploymentPublication

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:143:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| deploymentId | property | `string` | yes |  |
| production | property | `boolean` | yes |  |
| provider | property | `string` | yes |  |
| revision | property | `string` | yes |  |
| target | property | `"web"` | yes |  |
| url | property | `string` | yes |  |

## WebDeploymentPublisher

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:161:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| publishAsync | method | `(request: WebDeploymentPublishRequest) => Promise<DeploymentProviderResult<WebDeploymentPublication>>` | yes |  |

## WebDeploymentPublishIntent

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:137:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alias | property | `string \| undefined` | no |  |
| environment | property | `string \| undefined` | no |  |
| mode | property | `"preview" \| "production"` | yes |  |

## WebDeploymentPublishRequest

Kind: `type`
Module: `src/types/deployProvider.ts`
Source: `src/types/deployProvider.ts:152:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credentials | property | `readonly DeploymentCredentialReference[]` | yes |  |
| exportDirectory | property | `string` | yes |  |
| intent | property | `WebDeploymentPublishIntent` | yes |  |
| projectRoot | property | `string` | yes |  |
| resolveSecret | property | `DeploymentSecretResolver` | yes |  |
| revision | property | `string` | yes |  |

## WebsiteAnimationEvidence

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:206:1`

State-specific browser evidence for an animation-capable target without inventing unobserved CSS.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| pseudoElements | property | `readonly WebsitePseudoElementObservation[]` | yes |  |
| target | property | `WebsiteAnimationTarget` | yes |  |
| trigger | property | `"unknown" \| "scroll-into-view"` | yes |  |
| uncertainty | property | `readonly WebsiteMissingValue[]` | yes |  |

## WebsiteAnimationProperty

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:221:1`

One animation-related computed property with explicit missing-source semantics.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `WebsiteAvailability` | yes |  |
| value | property | `string \| null` | yes |  |

## WebsiteAnimationTarget

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:214:1`

Computed animation properties of the observed DOM target.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| animation | property | `WebsiteAnimationProperty` | yes |  |
| transform | property | `WebsiteAnimationProperty` | yes |  |
| transition | property | `WebsiteAnimationProperty` | yes |  |

## WebsiteAsset

Kind: `type`
Module: `src/websiteResource.ts`
Source: `src/websiteResource.ts:18:1`

A reusable media asset discovered during the crawl.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentType | property | `string \| null` | yes |  |
| id | property | `string` | yes |  |
| kind | property | `"image" \| "audio" \| "video" \| "document" \| "embed"` | yes |  |
| sourceRefs | property | `readonly string[]` | yes |  |
| url | property | `string` | yes |  |

## WebsiteAuthoredBorder

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:130:1`

Source-authored border facts for one physical side of a divider.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `WebsiteAuthoredColor` | yes |  |
| style | property | `WebsiteAuthoredValue` | yes |  |
| width | property | `WebsiteAuthoredValue` | yes |  |

## WebsiteAuthoredColor

Kind: `unknown`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:42:1`

An authored color declaration together with its own color-scheme verdict, when one was derived.

## WebsiteAuthoredDivider

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:116:1`

Source-authored border facts that can render a divider without classifying the node as one.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `WebsiteAuthoredColor` | yes |  |
| sides | property | `{ readonly bottom?: WebsiteAuthoredBorder; readonly left?: WebsiteAuthoredBorder; readonly right?: WebsiteAuthoredBorder; readonly top?: WebsiteAuthoredBorder; } \| undefined` | no |  |
| style | property | `WebsiteAuthoredValue` | yes |  |
| width | property | `WebsiteAuthoredValue` | yes |  |

## WebsiteAuthoredLayout

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:96:1`

Authored responsive sizing, flex, grid, and image-fit declarations of one node.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alignItems | property | `WebsiteAuthoredValue` | yes |  |
| aspectRatio | property | `WebsiteAuthoredValue` | yes |  |
| flexBasis | property | `WebsiteAuthoredValue` | yes |  |
| flexDirection | property | `WebsiteAuthoredValue` | yes |  |
| flexGrow | property | `WebsiteAuthoredValue` | yes |  |
| flexShrink | property | `WebsiteAuthoredValue` | yes |  |
| flexWrap | property | `WebsiteAuthoredValue` | yes |  |
| gap | property | `WebsiteAuthoredValue` | yes |  |
| gridTemplateColumns | property | `WebsiteAuthoredValue` | yes |  |
| height | property | `WebsiteAuthoredValue` | yes |  |
| justifyContent | property | `WebsiteAuthoredValue` | yes |  |
| maxWidth | property | `WebsiteAuthoredValue` | yes |  |
| minWidth | property | `WebsiteAuthoredValue` | yes |  |
| objectFit | property | `WebsiteAuthoredValue` | yes |  |
| objectPosition | property | `WebsiteAuthoredValue` | yes |  |
| width | property | `WebsiteAuthoredValue` | yes |  |

## WebsiteAuthoredMargin

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:19:1`

Source-authored margin declarations per physical side. Computed margins resolve `auto` and
percentages into capture pixels, so only these declarations state the author's placement intent.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bottom | property | `WebsiteAuthoredValue` | yes |  |
| left | property | `WebsiteAuthoredValue` | yes |  |
| right | property | `WebsiteAuthoredValue` | yes |  |
| top | property | `WebsiteAuthoredValue` | yes |  |

## WebsiteAuthoredStyle

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:5:1`

Source-authored layout, color origin, and color-scheme evidence for one observed node.
Computed CSS and rects describe the capture; this describes only what the author declared.
Omitted foreground evidence is neither an authored declaration nor an unknown origin.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| background | property | `WebsiteBackgroundOrigin` | yes |  |
| colorScheme | property | `WebsiteColorSchemeEvidence` | yes |  |
| divider | property | `WebsiteAuthoredDivider` | yes |  |
| foreground | property | `WebsiteForegroundOrigin \| undefined` | no |  |
| layout | property | `WebsiteAuthoredLayout` | yes |  |
| margin | property | `WebsiteAuthoredMargin \| undefined` | no |  |

## WebsiteAuthoredValue

Kind: `unknown`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:29:1`

A declaration exactly as authored, or unknown when no authored declaration was observed.
Never fill authored values from computed or measured capture pixels.

## WebsiteAvailability

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:194:1`

Whether a source value was available without fabricating a replacement.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| missing | property | `WebsiteMissingValue \| null` | yes |  |
| status | property | `"missing" \| "available"` | yes |  |

## WebsiteBackgroundOrigin

Kind: `unknown`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:139:1`

Where a node's background color comes from. Equal computed colors on different nodes never
prove a shared origin; each node states its own origin.

## WebsiteBoundingRect

Kind: `type`
Module: `src/websiteVisual.ts`
Source: `src/websiteVisual.ts:2:1`

A bounding rectangle measured in CSS pixels.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| height | property | `number` | yes |  |
| width | property | `number` | yes |  |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## WebsiteBoxEdges

Kind: `type`
Module: `src/websiteVisual.ts`
Source: `src/websiteVisual.ts:71:1`

The four computed edges of a CSS box value.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bottom | property | `string` | yes |  |
| left | property | `string` | yes |  |
| right | property | `string` | yes |  |
| top | property | `string` | yes |  |

## WebsiteColorSchemeEvidence

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:191:1`

Observable light/dark scheme evidence; unobserved parts stay null or unknown.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| declared | property | `WebsiteAuthoredValue` | yes |  |
| emulated | property | `"unknown" \| "dark" \| "light"` | yes |  |
| variants | property | `readonly ("dark" \| "light")[] \| null` | yes |  |

## WebsiteComputedCss

Kind: `type`
Module: `src/websiteVisual.ts`
Source: `src/websiteVisual.ts:10:1`

Computed visual CSS values needed to describe, not assess, a rendered website.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alignContent | property | `string` | yes |  |
| alignItems | property | `string` | yes |  |
| alignSelf | property | `string` | yes |  |
| animation | property | `string \| undefined` | no |  |
| backgroundColor | property | `string` | yes |  |
| backgroundImage | property | `string` | yes |  |
| backgroundPosition | property | `string` | yes |  |
| backgroundRepeat | property | `string` | yes |  |
| backgroundSize | property | `string` | yes |  |
| borderColor | property | `string` | yes |  |
| borderRadius | property | `string` | yes |  |
| borderWidth | property | `string` | yes |  |
| boxShadow | property | `string` | yes |  |
| color | property | `string` | yes |  |
| display | property | `string` | yes |  |
| flexBasis | property | `string` | yes |  |
| flexDirection | property | `string` | yes |  |
| flexGrow | property | `string` | yes |  |
| flexShrink | property | `string` | yes |  |
| flexWrap | property | `string` | yes |  |
| fontFamily | property | `string` | yes |  |
| fontSize | property | `string` | yes |  |
| fontStyle | property | `string` | yes |  |
| fontWeight | property | `string` | yes |  |
| gap | property | `string` | yes |  |
| gridAutoColumns | property | `string` | yes |  |
| gridAutoFlow | property | `string` | yes |  |
| gridAutoRows | property | `string` | yes |  |
| gridColumn | property | `string` | yes |  |
| gridColumnEnd | property | `string` | yes |  |
| gridColumnStart | property | `string` | yes |  |
| gridRow | property | `string` | yes |  |
| gridRowEnd | property | `string` | yes |  |
| gridRowStart | property | `string` | yes |  |
| gridTemplateColumns | property | `string` | yes |  |
| gridTemplateRows | property | `string` | yes |  |
| justifyContent | property | `string` | yes |  |
| justifyItems | property | `string` | yes |  |
| justifySelf | property | `string` | yes |  |
| letterSpacing | property | `string` | yes |  |
| lineHeight | property | `string` | yes |  |
| margin | property | `WebsiteBoxEdges` | yes |  |
| opacity | property | `string` | yes |  |
| order | property | `string` | yes |  |
| overflow | property | `string` | yes |  |
| overflowX | property | `string` | yes |  |
| overflowY | property | `string` | yes |  |
| padding | property | `WebsiteBoxEdges` | yes |  |
| placeContent | property | `string` | yes |  |
| placeItems | property | `string` | yes |  |
| placeSelf | property | `string` | yes |  |
| position | property | `string` | yes |  |
| textAlign | property | `string` | yes |  |
| textDecoration | property | `string` | yes |  |
| transform | property | `string \| undefined` | no |  |
| transition | property | `string \| undefined` | no |  |
| visibility | property | `string` | yes |  |

## WebsiteDesignToken

Kind: `type`
Module: `src/websiteRecognition.ts`
Source: `src/websiteRecognition.ts:5:1`

A normalized design token with its exact source values retained.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| kind | property | `"color" \| "radius" \| "shadow" \| "spacing" \| "typography"` | yes |  |
| originalValues | property | `readonly SerializableValue[]` | yes |  |
| sourceRefs | property | `readonly string[]` | yes |  |
| value | property | `SerializableValue` | yes |  |

## WebsiteDomNode

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:142:1`

A portable DOM identity with safe semantic attributes only.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attributes | property | `Readonly<Record<string, string>>` | yes |  |
| childIndex | property | `number` | yes |  |
| domChildIndex | property | `number \| undefined` | no |  |
| tagName | property | `string` | yes |  |

## WebsiteFontGlyphObservation

Kind: `type`
Module: `src/websiteFontGlyph.ts`
Source: `src/websiteFontGlyph.ts:5:1`

A visible glyph with its computed typography and the source node or pseudo-element that rendered it.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `string` | yes |  |
| fontFamily | property | `string` | yes |  |
| fontSize | property | `string` | yes |  |
| fontSource | property | `WebsiteFontGlyphSource` | yes |  |
| fontStyle | property | `string` | yes |  |
| fontWeight | property | `string` | yes |  |
| glyph | property | `string` | yes |  |
| pseudo | property | `"::after" \| "::before" \| null` | yes |  |
| sourceRef | property | `string` | yes |  |

## WebsiteFontGlyphSource

Kind: `unknown`
Module: `src/websiteFontGlyph.ts`
Source: `src/websiteFontGlyph.ts:21:1`

The source association for a visible glyph. A font media reference is present only after its
family, weight, and style mapping has been verified. `absent` records that no source association
was observed, while `unresolved` preserves why an expected association could not be established.

## WebsiteForegroundOrigin

Kind: `unknown`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:163:1`

Where a node's effective foreground comes from. `inherited` records the absence of a local
authored color declaration, preserving default and ancestor-provided text semantics without
claiming a computed color was authored.

## WebsiteLink

Kind: `type`
Module: `src/websiteResource.ts`
Source: `src/websiteResource.ts:2:1`

A source-linked hyperlink observed on a DOM node.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| label | property | `string \| null` | yes |  |
| sourceRef | property | `string` | yes |  |
| url | property | `string` | yes |  |

## WebsiteMediaReference

Kind: `type`
Module: `src/websiteResource.ts`
Source: `src/websiteResource.ts:9:1`

An image, video, audio, or embedded media reference observed on a DOM node.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alt | property | `string \| null` | yes |  |
| assetId | property | `string \| null` | yes |  |
| kind | property | `"image" \| "audio" \| "video" \| "document" \| "embed"` | yes |  |
| sourceRef | property | `string` | yes |  |
| url | property | `string` | yes |  |

## WebsiteMissingValue

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:200:1`

The explicit reason a website source value could not be observed.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `string` | yes |  |
| message | property | `string` | yes |  |

## WebsiteMobileNavigationEvidence

Kind: `type`
Module: `src/websiteMobileNavigation.ts`
Source: `src/websiteMobileNavigation.ts:4:1`

Source-linked evidence measured only while the primary mobile menu is open.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `WebsiteAvailability` | yes |  |
| containingBlock | property | `WebsiteBoundingRect \| null` | yes |  |
| containingBlockSourceRef | property | `string \| null` | yes |  |
| direction | property | `string \| null` | yes |  |
| headerSourceRef | property | `string \| null` | yes |  |
| linkTextAlign | property | `string \| null` | yes |  |
| panel | property | `WebsiteBoundingRect \| null` | yes |  |
| panelSourceRef | property | `string \| null` | yes |  |
| position | property | `string \| null` | yes |  |
| textAlign | property | `string \| null` | yes |  |
| triggerSourceRef | property | `string \| null` | yes |  |
| viewport | property | `WebsiteBoundingRect` | yes |  |
| viewportId | property | `string` | yes |  |

## WebsiteNavigationItem

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:102:1`

One ordered, source-linked navigation target observed on a page.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currentPageBackground | property | `WebsiteBackgroundOrigin \| undefined` | no |  |
| currentPageColor | property | `string \| undefined` | no |  |
| currentPageTextDecoration | property | `WebsiteAuthoredValue \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |
| sourceRef | property | `string` | yes |  |
| url | property | `string` | yes |  |

## WebsiteNodeObservation

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:164:1`

One viewport/state-specific visual observation of a DOM node.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| animationEvidence | property | `WebsiteAnimationEvidence \| undefined` | no |  |
| authored | property | `WebsiteAuthoredStyle \| undefined` | no |  |
| availability | property | `WebsiteAvailability` | yes |  |
| css | property | `WebsiteComputedCss \| null` | yes |  |
| glyphs | property | `readonly WebsiteFontGlyphObservation[] \| undefined` | no |  |
| provenance | property | `WebsiteObservationProvenance` | yes |  |
| rect | property | `WebsiteBoundingRect \| null` | yes |  |
| semanticAttributes | property | `Readonly<Partial<Record<WebsiteSemanticAttributeName, WebsiteSemanticAttributeValue>>> \| undefined` | no |  |
| stateId | property | `string` | yes |  |
| viewportId | property | `string` | yes |  |

## WebsiteObservationDocument

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:64:1`

A versioned, portable capture of the observable state of one website.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| collectedAt | property | `string` | yes |  |
| documentId | property | `string` | yes |  |
| pages | property | `readonly WebsitePageObservation[]` | yes |  |
| schemaVersion | property | `1` | yes |  |
| site | property | `WebsiteSite` | yes |  |
| source | property | `WebsiteSource` | yes |  |

## WebsiteObservationProvenance

Kind: `type`
Module: `src/websiteVisual.ts`
Source: `src/websiteVisual.ts:79:1`

How an observation was obtained from the source page.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| capturedAt | property | `string` | yes |  |
| method | property | `"browser" \| "html" \| "network"` | yes |  |
| sourceUrl | property | `string` | yes |  |

## WebsiteObservedNode

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:130:1`

A stable DOM node and every source-linked observation collected for it.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ancestorSourceRefs | property | `readonly string[]` | yes |  |
| dom | property | `WebsiteDomNode` | yes |  |
| links | property | `readonly WebsiteLink[]` | yes |  |
| media | property | `readonly WebsiteMediaReference[]` | yes |  |
| observations | property | `readonly WebsiteNodeObservation[]` | yes |  |
| parentSourceRef | property | `string \| null` | yes |  |
| sourceRef | property | `string` | yes |  |
| textRuns | property | `readonly WebsiteTextRun[]` | yes |  |

## WebsitePageObservation

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:88:1`

One observed page, including its ordered navigation and captured render states.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assets | property | `readonly WebsiteAsset[]` | yes |  |
| id | property | `string` | yes |  |
| mobileNavigation | property | `readonly WebsiteMobileNavigationEvidence[] \| undefined` | no |  |
| navigation | property | `readonly WebsiteNavigationItem[]` | yes |  |
| nodes | property | `readonly WebsiteObservedNode[]` | yes |  |
| path | property | `string` | yes |  |
| states | property | `readonly WebsiteState[]` | yes |  |
| url | property | `string` | yes |  |
| viewports | property | `readonly WebsiteViewport[]` | yes |  |

## WebsitePageRecognition

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:260:1`

A recognized page with its canonical UiNode tree and retained source mapping.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| mobileNavigation | property | `readonly WebsiteMobileNavigationEvidence[] \| undefined` | no |  |
| nodes | property | `readonly WebsiteRecognizedNode[]` | yes |  |
| path | property | `string` | yes |  |
| root | property | `UiNode` | yes |  |
| skipLinks | property | `readonly WebsiteSkipLinkRecognition[] \| undefined` | no |  |
| url | property | `string` | yes |  |

## WebsitePseudoElementBoxSize

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:236:1`

Computed pseudo-element dimensions retained as CSS evidence rather than a fabricated DOM rectangle.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| height | property | `WebsiteAnimationProperty` | yes |  |
| width | property | `WebsiteAnimationProperty` | yes |  |

## WebsitePseudoElementObservation

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:227:1`

A CSS-generated pseudo-element observed as evidence, never represented as a fabricated DOM child.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `WebsiteAvailability` | yes |  |
| boxSize | property | `WebsitePseudoElementBoxSize` | yes |  |
| content | property | `WebsiteAnimationProperty` | yes |  |
| css | property | `WebsiteComputedCss \| null` | yes |  |
| pseudo | property | `"::after" \| "::before"` | yes |  |

## WebsiteRecognitionDocument

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:242:1`

A versioned canonical component recognition derived from website observations.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| designTokens | property | `readonly WebsiteDesignToken[]` | yes |  |
| documentId | property | `string` | yes |  |
| glyphs | property | `readonly WebsiteRecognizedFontGlyph[] \| undefined` | no |  |
| media | property | `readonly WebsiteRecognizedMedia[]` | yes |  |
| navigation | property | `readonly WebsiteNavigationItem[]` | yes |  |
| observedDocumentId | property | `string` | yes |  |
| pages | property | `readonly WebsitePageRecognition[]` | yes |  |
| recognizedAt | property | `string` | yes |  |
| schemaVersion | property | `1` | yes |  |
| site | property | `WebsiteSite` | yes |  |
| siteChrome | property | `WebsiteSiteChromeRecognition \| undefined` | no |  |
| source | property | `WebsiteSource` | yes |  |

## WebsiteRecognizedFontGlyph

Kind: `type`
Module: `src/websiteFontGlyph.ts`
Source: `src/websiteFontGlyph.ts:29:1`

A recognized visible glyph linked to its verified canonical font media asset. It remains a glyph,
not a substitute SVG or image.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| font | property | `MediaAssetReference` | yes |  |
| glyph | property | `string` | yes |  |
| id | property | `string` | yes |  |
| observations | property | `readonly WebsiteRecognizedFontGlyphObservation[]` | yes |  |
| sourceRefs | property | `readonly string[]` | yes |  |

## WebsiteRecognizedFontGlyphObservation

Kind: `type`
Module: `src/websiteFontGlyph.ts`
Source: `src/websiteFontGlyph.ts:38:1`

One source-linked glyph observation retained by recognition without converting the glyph into image media.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `string` | yes |  |
| fontFamily | property | `string` | yes |  |
| fontSize | property | `string` | yes |  |
| fontStyle | property | `string` | yes |  |
| fontWeight | property | `string` | yes |  |
| pseudo | property | `"::after" \| "::before" \| null` | yes |  |
| sourceRef | property | `string` | yes |  |
| stateId | property | `string` | yes |  |
| viewportId | property | `string` | yes |  |

## WebsiteRecognizedMedia

Kind: `type`
Module: `src/websiteRecognition.ts`
Source: `src/websiteRecognition.ts:14:1`

A recognized portable media reference, optionally compatible with an app media asset.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| asset | property | `MediaAssetReference \| null` | yes |  |
| id | property | `string` | yes |  |
| originalUrl | property | `string` | yes |  |
| sourceRefs | property | `readonly string[]` | yes |  |

## WebsiteRecognizedNode

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:278:1`

A source-linked canonical UiNode mapping; component shape remains owned by UiNode.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| componentType | property | `string` | yes |  |
| confidence | property | `number` | yes |  |
| id | property | `string` | yes |  |
| props | property | `readonly WebsiteRecognizedProp[]` | yes |  |
| responsive | property | `readonly WebsiteResponsiveVariant[]` | yes |  |
| sourceRefs | property | `readonly string[]` | yes |  |
| status | property | `"recognized" \| "unresolved"` | yes |  |
| unresolved | property | `WebsiteUnresolvedNode \| null` | yes |  |

## WebsiteRecognizedProp

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:290:1`

A normalized UiNode property and the exact serializable values observed before normalization.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| originalValues | property | `readonly SerializableValue[]` | yes |  |
| value | property | `SerializableValue` | yes |  |

## WebsiteResolvedAuthoredValue

Kind: `unknown`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:85:1`

The authored value after substituting the custom properties its `var()` references name.
Units stay as authored, so percentages remain percentages. `unknown` means the substitution could
not be proven from the observed source; never guess it from computed or measured capture pixels.

## WebsiteResponsiveVariant

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:297:1`

A viewport-specific UiNode property override retained by the recognition.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| props | property | `readonly WebsiteRecognizedProp[]` | yes |  |
| viewportId | property | `string` | yes |  |

## WebsiteSchemeColorObservation

Kind: `type`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:53:1`

Browser-resolved color values observed under each preferred color-scheme state. `computed`
identifies these as browser capture evidence rather than authored literals. Both values belong
to the same node and color context that carries this evidence; omitted evidence stays unknown.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| context | property | `"computed"` | yes |  |
| dark | property | `string` | yes |  |
| light | property | `string` | yes |  |

## WebsiteSchemeDependence

Kind: `unknown`
Module: `src/websiteAuthoredStyle.ts`
Source: `src/websiteAuthoredStyle.ts:65:1`

Whether one color differs between color schemes. The verdict belongs to a single declaration
and its substituted custom properties, or to an inherited foreground when no local declaration
exists; it never applies to the whole document. Observed values retain the browser's actual
light and dark states independently from whether their authored cause was proven. A class or
attribute name such as `.dark` or `data-theme` alone never proves `dependent`.

## WebsiteSemanticAttributeName

Kind: `unknown`
Module: `src/website.ts`
Source: `src/website.ts:181:1`

A safe semantic attribute that may differ for one DOM node across observed states.

## WebsiteSemanticAttributeValue

Kind: `unknown`
Module: `src/website.ts`
Source: `src/website.ts:191:1`

An explicitly observed semantic value; omission means absent and null remains a real value.

## WebsiteSite

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:82:1`

A site identity and its canonical entry URL.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| url | property | `string` | yes |  |

## WebsiteSiteChromeCandidate

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:18:1`

A header or footer candidate that remains page evidence until a consumer compares pages.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| classification | property | `"ambiguous" \| "page-local" \| "site-candidate"` | yes |  |
| confidence | property | `number` | yes |  |
| id | property | `string` | yes |  |
| memberships | property | `readonly WebsiteSiteChromeMembership[]` | yes |  |
| role | property | `"header" \| "footer"` | yes |  |
| uncertainty | property | `readonly WebsiteMissingValue[]` | yes |  |

## WebsiteSiteChromeMembership

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:33:1`

The observed state of one candidate on one page, including an explicit absence when evaluated.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| pageId | property | `string` | yes |  |
| source | property | `WebsiteSiteChromeSourceEvidence \| null` | yes |  |
| state | property | `"missing" \| "present" \| "variant"` | yes |  |
| subtree | property | `WebsiteSiteChromeSubtree \| null` | yes |  |

## WebsiteSiteChromeRecognition

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:13:1`

Source-grounded header and footer evidence collected without asserting cross-page identity.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| candidates | property | `readonly WebsiteSiteChromeCandidate[]` | yes |  |

## WebsiteSiteChromeSemantics

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:51:1`

Landmark semantics retained separately from generic DOM attributes for direct classification audit.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ariaLabel | property | `string \| null` | yes |  |
| role | property | `string \| null` | yes |  |

## WebsiteSiteChromeSourceEvidence

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:41:1`

DOM, ARIA, ancestry, and viewport evidence for a page-local chrome membership.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| ancestorSourceRefs | property | `readonly string[]` | yes |  |
| dom | property | `WebsiteDomNode` | yes |  |
| observations | property | `readonly WebsiteSiteChromeViewportObservation[]` | yes |  |
| parentSourceRef | property | `string \| null` | yes |  |
| semantics | property | `WebsiteSiteChromeSemantics` | yes |  |
| sourceRef | property | `string` | yes |  |

## WebsiteSiteChromeSubtree

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:69:1`

The ordered recursive component tree and every source-linked recognition it contains.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| nodes | property | `readonly WebsiteRecognizedNode[]` | yes |  |
| root | property | `UiNode` | yes |  |

## WebsiteSiteChromeViewportObservation

Kind: `type`
Module: `src/websiteSiteChrome.ts`
Source: `src/websiteSiteChrome.ts:57:1`

One measured viewport and state, preserving conditional visibility without inferring a fallback.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `WebsiteAvailability` | yes |  |
| rect | property | `WebsiteBoundingRect \| null` | yes |  |
| semanticAttributes | property | `Readonly<Partial<Record<WebsiteSemanticAttributeName, WebsiteSemanticAttributeValue>>> \| undefined` | no |  |
| stateId | property | `string` | yes |  |
| viewportId | property | `string` | yes |  |
| visibility | property | `"unknown" \| "hidden" \| "visible"` | yes |  |

## WebsiteSkipLinkEvidence

Kind: `unknown`
Module: `src/websiteSkipLink.ts`
Source: `src/websiteSkipLink.ts:4:1`

Source evidence a producer verified before declaring a link to be a skip link.

## WebsiteSkipLinkRecognition

Kind: `type`
Module: `src/websiteSkipLink.ts`
Source: `src/websiteSkipLink.ts:8:1`

Page-local accessibility navigation that a producer verified as a skip link.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| evidence | property | `readonly [WebsiteSkipLinkEvidence, ...WebsiteSkipLinkEvidence[]]` | yes |  |
| id | property | `string` | yes |  |
| nodeId | property | `string` | yes |  |
| sourceRef | property | `string` | yes |  |
| targetSourceRef | property | `string` | yes |  |

## WebsiteSource

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:74:1`

The scraper identity and immutable crawl revision that produced a website document.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| crawlerId | property | `string` | yes |  |
| crawlerVersion | property | `string` | yes |  |
| crawlId | property | `string` | yes |  |
| revision | property | `string \| null` | yes |  |

## WebsiteState

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:124:1`

A named rendered state, such as default, hover, or expanded.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |
| name | property | `string` | yes |  |

## WebsiteTextRun

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:154:1`

A text run retained separately from its DOM node so inline styled spans are not lost.
When DOM child positions are observed, retain separate direct text nodes and their whitespace.
Omitted positions mean mixed-content ordering is unavailable; offsets alone do not establish it.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| domChildIndex | property | `number \| undefined` | no |  |
| end | property | `number` | yes |  |
| sourceRef | property | `string` | yes |  |
| start | property | `number` | yes |  |
| text | property | `string` | yes |  |

## WebsiteUnresolvedNode

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:303:1`

A visible source node that could not be mapped without silently discarding it.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| reason | property | `string` | yes |  |
| sourceRefs | property | `readonly string[]` | yes |  |

## WebsiteViewport

Kind: `type`
Module: `src/website.ts`
Source: `src/website.ts:116:1`

A rendered viewport used while observing responsive website state.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| devicePixelRatio | property | `number` | yes |  |
| height | property | `number` | yes |  |
| id | property | `string` | yes |  |
| width | property | `number` | yes |  |
