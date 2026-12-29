import type {
  ColorHarmony,
  ColorSwatchStep,
  DefaultSemanticStatusRole,
  SemanticColorRole,
  SemanticColorToken,
} from '@ankhorage/color-theory';
import type { EntityRegistry, ValueMap } from '@ankhorage/structure';

import type { AuthIdentifierKind, AuthSignUpField } from './auth.js';
import type {
  BindingExpression,
  ComponentDataBindingRegistry,
  ScreenDataLoaderDefinition,
} from './bindings.js';
import type { DataSourceRegistry } from './data/index.js';
import type { AppDeployManifest } from './deploy.js';
import type { DeviceAuthenticationPolicy } from './deviceAuthentication.js';
import type { InfraManifest } from './infra.js';
import type { AppLocalStoresManifest } from './localStores.js';
import type { MediaAssetReference, MediaManifest } from './media.js';
import type { AppNavigatorManifest } from './navigator.js';
import type { RepositoryManifest } from './repository.js';
import type { AppRequirements, ScreenRequirements } from './requirements.js';
import type { SerializableValue } from './serializable.js';
import type { AppStateSpec } from './state.js';
import type { ThemeGlobalTokenOverrides, ThemeRecipeOverrides } from './theme.js';

export interface ThemeModeConfig {
  harmony: ColorHarmony;
  primaryColor: string;
}

/** A named opaque hexadecimal anchor used to generate one color swatch. */
export type ThemeColorDefinitionRegistry = ValueMap<string, string>;

/** A selected step from either a generated palette role or a named color definition. */
export interface ThemeColorSwatchReference {
  color: string;
  step: ColorSwatchStep;
  /** Per-paint transparency from fully transparent (0) to fully opaque (1); omitted is opaque. */
  alpha?: number;
}

/** Opaque swatch selection for the semantic theme `background`, which is the root backdrop. */
export interface ThemeOpaqueColorSwatchReference extends ThemeColorSwatchReference {
  alpha?: 1;
}

/** The existing Color Theory semantic-token, palette, and status-role vocabulary. */
export type ThemeColorMappingRole =
  /** `error` is the legacy manual-mapping alias for the canonical `danger` status role. */
  'error' | DefaultSemanticStatusRole | SemanticColorRole | SemanticColorToken;

/** Explicit swatch selections for the existing semantic tokens and generated palette roles. */
export interface ThemeColorManualRoleMappings {
  readonly action?: ThemeColorSwatchReference;
  readonly actionEmphasis?: ThemeColorSwatchReference;
  /** Root backdrop; `alpha` must be omitted or `1`. */
  readonly background?: ThemeOpaqueColorSwatchReference;
  readonly border?: ThemeColorSwatchReference;
  readonly brand?: ThemeColorSwatchReference;
  readonly brandEmphasis?: ThemeColorSwatchReference;
  readonly danger?: ThemeColorSwatchReference;
  readonly disabledBg?: ThemeColorSwatchReference;
  readonly disabledText?: ThemeColorSwatchReference;
  readonly divider?: ThemeColorSwatchReference;
  /** Legacy alias for `danger`; it cannot be authored beside `danger` in one mode. */
  readonly error?: ThemeColorSwatchReference;
  readonly info?: ThemeColorSwatchReference;
  readonly neutral?: ThemeColorSwatchReference;
  readonly primary?: ThemeColorSwatchReference;
  readonly quaternary?: ThemeColorSwatchReference;
  readonly secondary?: ThemeColorSwatchReference;
  readonly success?: ThemeColorSwatchReference;
  readonly surface?: ThemeColorSwatchReference;
  readonly surfaceRaised?: ThemeColorSwatchReference;
  readonly tertiary?: ThemeColorSwatchReference;
  readonly text?: ThemeColorSwatchReference;
  readonly textMuted?: ThemeColorSwatchReference;
  readonly warning?: ThemeColorSwatchReference;
}

/** Keep the generated swatches and semantic defaults for one color mode. */
export interface ThemeColorGeneratedMapping {
  strategy: 'generated';
}

/** Select complete generated swatches for individual semantic or palette roles. */
export interface ThemeColorManualMapping {
  roles: ThemeColorManualRoleMappings;
  strategy: 'manual';
}

export type ThemeColorModeMapping = ThemeColorGeneratedMapping | ThemeColorManualMapping;

/** Per-mode generation or explicit swatch-selection policy. */
export interface ThemeColorMapping {
  dark: ThemeColorModeMapping;
  light: ThemeColorModeMapping;
}

/** Shared color anchors and per-mode mapping policy for a generated theme. */
export interface ThemeColorConfig {
  definitions: ThemeColorDefinitionRegistry;
  mapping: ThemeColorMapping;
}

/** Optional navigation chrome colors selected from the theme's canonical swatches. */
export interface ThemeNavigationRoleMappings {
  readonly background?: ThemeColorSwatchReference;
  readonly disabled?: ThemeColorSwatchReference;
  readonly divider?: ThemeColorSwatchReference;
  readonly focus?: ThemeColorSwatchReference;
  readonly foreground?: ThemeColorSwatchReference;
  readonly hover?: ThemeColorSwatchReference;
  readonly pressed?: ThemeColorSwatchReference;
  readonly selected?: ThemeColorSwatchReference;
}

export interface ThemeNavigationMapping {
  readonly dark?: ThemeNavigationRoleMappings;
  readonly light?: ThemeNavigationRoleMappings;
}

export type ThemeId = string;

export interface ThemeConfig {
  dark: ThemeModeConfig;
  id: ThemeId;
  light: ThemeModeConfig;
  name: string;
  /** Optional shared generated-color configuration; legacy theme modes remain valid when omitted. */
  colors?: ThemeColorConfig;
  /** Per-mode navigation roles; omitted roles retain the Runtime's existing defaults. */
  navigation?: ThemeNavigationMapping;
  /** Component/pattern recipe override values; recipe schemas remain package-owned metadata. */
  recipes?: ThemeRecipeOverrides;
  /** Theme-global authored token overrides shared by light and dark mode. */
  tokens?: ThemeGlobalTokenOverrides;
}

export type ThemeRegistry = EntityRegistry<ThemeId, ThemeConfig, 'id'>;

export type ManifestValue = SerializableValue;

export type ComponentEventPayloadValue = ManifestValue;

export interface ComponentEventDto<
  TType extends string = string,
  TPayload extends object = Record<string, ComponentEventPayloadValue>,
> {
  readonly payload: TPayload;
  readonly sourceNodeId: string;
  readonly type: TType;
}

export type FormSubmitValues = Record<string, ComponentEventPayloadValue>;

export type FormSubmitEventDto = ComponentEventDto<
  'form.submit',
  {
    readonly values: FormSubmitValues;
  }
>;

export type ButtonPressEventDto = ComponentEventDto<'button.press', Record<string, never>>;

export interface CollectionItemPressPayload {
  readonly item: Record<string, ComponentEventPayloadValue>;
  readonly itemId: number | string;
}

export type CollectionItemPressEventDto = ComponentEventDto<
  'collection.itemPress',
  CollectionItemPressPayload
>;

export type ComponentEventDtoKind =
  ButtonPressEventDto['type'] | CollectionItemPressEventDto['type'] | FormSubmitEventDto['type'];

export type KnownComponentEventDto =
  ButtonPressEventDto | CollectionItemPressEventDto | FormSubmitEventDto;

export const APP_CATEGORIES = [
  'books_reading',
  'business_productivity',
  'developer_tools',
  'education_learning',
  'entertainment_media',
  'finance_money',
  'food_drink',
  'games',
  'graphics_design',
  'health_fitness',
  'kids_family',
  'lifestyle',
  'medical',
  'music_audio',
  'navigation_travel',
  'news_magazines',
  'photo_video',
  'reference',
  'shopping_commerce',
  'social_community',
  'sports',
  'utilities_tools',
  'weather',
] as const;
export type AppCategory = (typeof APP_CATEGORIES)[number];

export const AUTH_SCOPES = ['global', 'none', 'integrated'] as const;
export type AuthScope = (typeof AUTH_SCOPES)[number];

export const AUTH_SIGN_IN_IDENTIFIERS = ['email', 'username', 'phone'] as const;
export type AuthSignInIdentifier = AuthIdentifierKind;

export const AUTH_SIGN_UP_POLICIES = ['autoSignIn', 'requireVerification'] as const;
export type AuthSignUpPolicy = (typeof AUTH_SIGN_UP_POLICIES)[number];

export const AUTH_PROFILE_FIELDS = [
  ...AUTH_SIGN_IN_IDENTIFIERS,
  'firstName',
  'lastName',
  'displayName',
  'avatarUrl',
] as const;
export type KnownAuthProfileField = (typeof AUTH_PROFILE_FIELDS)[number];
export type AuthProfileField = KnownAuthProfileField | (string & {});

export const AUTH_PROFILE_PRIMARY_KEY_STRATEGIES = ['authUserId'] as const;
export type AuthProfilePrimaryKeyStrategy = (typeof AUTH_PROFILE_PRIMARY_KEY_STRATEGIES)[number];

export const AUTH_PROFILE_CREATE_STRATEGIES = ['trigger', 'api', 'app'] as const;
export type AuthProfileCreateStrategy = (typeof AUTH_PROFILE_CREATE_STRATEGIES)[number];

export const AUTH_PROFILE_UPDATE_STRATEGIES = ['api', 'app'] as const;
export type AuthProfileUpdateStrategy = (typeof AUTH_PROFILE_UPDATE_STRATEGIES)[number];

interface IconPresentationSpec {
  color?: string;
  size?: number | string;
}

export interface NamedIconSpec extends IconPresentationSpec {
  name: string;
  provider?: string;
  source?: never;
}

export interface SvgIconSpec extends IconPresentationSpec {
  source: MediaAssetReference;
  name?: never;
  provider?: never;
}

export type IconSpec = NamedIconSpec | SvgIconSpec;

export interface UiNodeRepeatSpec {
  source: BindingExpression;
  empty?: readonly UiNode[];
  itemAlias?: string;
  keyPath?: string;
}

export interface UiNode {
  id: string;
  type: string;
  alias?: string;
  children?: UiNode[];
  props?: Record<string, unknown>;
  repeat?: UiNodeRepeatSpec;
  /** Named slots such as an app bar's actions; `children` remains the default slot. */
  slots?: Record<string, UiNode[]>;
  style?: Record<string, number | string>;
}

export interface ScreenMetadataSpec {
  id: string;
  name: string;
  description?: string;
  title?: string;
}

export interface ScreenSpec extends ScreenMetadataSpec {
  root: UiNode;
  dataLoaders?: readonly ScreenDataLoaderDefinition[];
  requires?: ScreenRequirements;
  /** Overrides the app-wide status bar defaults while this screen is active. */
  statusBar?: StatusBarSpec;
}

export type ScreenRegistry = EntityRegistry<string, ScreenSpec, 'id'>;

export interface AuthSignInSpec {
  identifiers: AuthSignInIdentifier[];
}

export interface AuthSignUpSpec {
  requiredFields: AuthSignUpField[];
  optionalFields?: AuthSignUpField[];
  signUpPolicy?: AuthSignUpPolicy;
}

export interface AuthProfileSpec {
  fields: AuthProfileField[];
  createStrategy?: AuthProfileCreateStrategy;
  primaryKey?: AuthProfilePrimaryKeyStrategy;
  table?: string;
  updateStrategy?: AuthProfileUpdateStrategy;
}

export interface AppSettings {
  localization: {
    defaultLocale: string;
    locales: string[];
  };
}

export type SplashScreenResizeMode = 'contain' | 'cover' | 'native';

export interface SplashScreenModeSpec {
  readonly backgroundColor?: string;
  readonly image?: MediaAssetReference;
}

export interface SplashScreenSpec extends SplashScreenModeSpec {
  readonly dark?: SplashScreenModeSpec;
  readonly imageWidth?: number;
  readonly resizeMode?: SplashScreenResizeMode;
}

export type StatusBarStyle = 'auto' | 'dark' | 'light';

/** Portable application defaults or screen-level overrides for the host status bar. */
export interface StatusBarSpec {
  readonly hidden?: boolean;
  readonly style?: StatusBarStyle;
}

export interface AppManifest {
  activeThemeId: ThemeId;
  infra: InfraManifest;
  metadata: {
    category: AppCategory;
    name: string;
    slug: string;
    themeId: ThemeId;
    version: string;
    created?: string;
    updated?: string;
  };
  navigator: AppNavigatorManifest;
  screens: ScreenRegistry;
  settings: AppSettings;
  themes: ThemeRegistry;
  activeThemeMode?: 'dark' | 'light';
  dataBindings?: ComponentDataBindingRegistry;
  dataSources?: DataSourceRegistry;
  /** App distribution desired state, separate from environment-specific infrastructure. */
  deploy?: AppDeployManifest;
  /** App-wide device authentication policy; absent preserves existing behavior. */
  deviceAuthentication?: DeviceAuthenticationPolicy;
  /** Named local stores and explicit consumer references; absent means no persistence change. */
  localStores?: AppLocalStoresManifest;
  /** Studio-managed authoring media. Runtime/user uploads are intentionally separate. */
  media?: MediaManifest;
  repository?: RepositoryManifest;
  /** App-wide capability composition requirements, separate from screen-local requirements. */
  requires?: AppRequirements;
  splashScreen?: SplashScreenSpec;
  /** Application runtime state is not provisioned by Infra. */
  state?: AppStateSpec;
  /** App-wide status bar defaults; individual screens may override either field. */
  statusBar?: StatusBarSpec;
}
