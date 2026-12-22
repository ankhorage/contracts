import type { MediaAssetKind } from './media.js';
import type { ComponentEventDtoKind, ThemeColorSwatchReference } from './types.js';

export type UiComponentCategory = 'component' | 'foundation' | 'layout' | 'pattern';

export type UiComponentPropType =
  | 'action'
  | 'array'
  | 'boolean'
  | 'color'
  | 'enum'
  | 'imageAsset'
  | 'media'
  | 'number'
  | 'object'
  | 'radius'
  | 'shadow'
  | 'spacing'
  | 'string'
  | 'typographySize'
  | 'typographyWeight';

/** A legacy scalar paint value or a canonical Theme color swatch reference. */
export type UiComponentColorValue = string | ThemeColorSwatchReference;

export type UiComponentPropValue =
  | boolean
  | null
  | number
  | readonly UiComponentPropValue[]
  | UiComponentColorValue
  | {
      readonly [key: string]: UiComponentPropValue;
    };

export interface UiComponentPropArrayItemSchema {
  readonly key: string;
  readonly schema: UiComponentPropSchema;
}

export interface UiComponentPropSchema {
  readonly category: string;
  readonly type: UiComponentPropType;
  readonly default?: UiComponentPropValue;
  readonly enum?: readonly (number | string)[];
  readonly itemSchema?: readonly UiComponentPropArrayItemSchema[];
  readonly label?: string;
  readonly mediaKinds?: readonly MediaAssetKind[];
}

export interface UiComponentBlueprintIcon {
  readonly name: string;
  readonly provider?: string;
}

export interface UiComponentBlueprint {
  readonly label: string;
  readonly defaultProps?: Readonly<Record<string, UiComponentPropValue>>;
  readonly icon?: UiComponentBlueprintIcon;
}

export interface UiComponentI18nFieldMeta {
  readonly defaultTextProp: string;
  readonly keyProp: string;
}

export interface UiComponentI18nMeta {
  readonly fields: readonly UiComponentI18nFieldMeta[];
}

export type UiComponentEventPayloadKind = ComponentEventDtoKind | (string & {});

export type UiComponentEventPayloadFieldType =
  'boolean' | 'number' | 'object' | 'record' | 'string' | 'unknown';

export interface UiComponentEventPayloadFieldMeta {
  readonly path: string;
  readonly type: UiComponentEventPayloadFieldType;
  readonly description?: string;
  readonly label?: string;
}

export interface UiComponentEventMeta {
  readonly eventType: UiComponentEventPayloadKind;
  readonly label: string;
  readonly description?: string;
  readonly payloadFields?: readonly UiComponentEventPayloadFieldMeta[];
}

export type UiBindableValueType =
  | 'array'
  | 'boolean'
  | 'color'
  | 'date'
  | 'imageAsset'
  | 'number'
  | 'object'
  | 'record'
  | 'string'
  | 'unknown';

export interface UiBindableValueFieldMeta {
  readonly path: string;
  readonly type: UiBindableValueType;
  readonly description?: string;
  readonly label?: string;
  readonly required?: boolean;
}

export interface UiBindableValueMeta {
  readonly type: UiBindableValueType;
  readonly description?: string;
  readonly fields?: readonly UiBindableValueFieldMeta[];
  readonly itemType?: UiBindableValueType;
  readonly label?: string;
}

export interface UiBindablePropMeta {
  readonly value: UiBindableValueMeta;
  readonly acceptsFallback?: boolean;
  readonly acceptsTransforms?: boolean;
  readonly description?: string;
  readonly label?: string;
  readonly required?: boolean;
}

export interface UiBindableEventPayloadMeta {
  readonly eventType: UiComponentEventPayloadKind;
  readonly fields?: readonly UiComponentEventPayloadFieldMeta[];
}

export interface UiBindableEventMeta {
  readonly description?: string;
  readonly label?: string;
  readonly payload?: UiBindableEventPayloadMeta;
}

export interface UiComponentBindingMeta {
  readonly events?: Readonly<Record<string, UiBindableEventMeta>>;
  readonly props?: Readonly<Record<string, UiBindablePropMeta>>;
}

export interface UiComponentSlotMeta {
  readonly allowedChildren?: readonly string[];
  readonly label?: string;
}

export interface UiComponentMeta {
  readonly allowedChildren: readonly string[];
  readonly category: UiComponentCategory;
  readonly directManifestNode: boolean;
  readonly name: string;
  readonly props: Readonly<Record<string, UiComponentPropSchema>>;
  readonly bindings?: UiComponentBindingMeta;
  readonly blueprint?: UiComponentBlueprint;
  readonly description?: string;
  readonly events?: Readonly<Record<string, UiComponentEventMeta>>;
  readonly i18n?: UiComponentI18nMeta;
  readonly note?: string;
  readonly slots?: Readonly<Record<string, UiComponentSlotMeta>>;
}

export type UiComponentMetaRegistry = Readonly<Record<string, UiComponentMeta>>;

export interface UiComponentPackageManifest {
  readonly components: UiComponentMetaRegistry;
  readonly packageName: string;
  readonly displayName?: string;
}
