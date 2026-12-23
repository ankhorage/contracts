import type { ValueMap } from '@ankhorage/structure';

import type { MediaAssetKind } from './media.js';
import type {
  ComponentEventDtoKind,
  ThemeColorMappingRole,
  ThemeColorSwatchReference,
} from './types.js';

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

/**
 * The values a color accepts. Only the declared members are accepted, and each is independent: a
 * role list does not exclude swatch references.
 */
export interface UiComponentColorDomain {
  /** Accepted semantic role names. */
  readonly roles?: readonly ThemeColorMappingRole[];
  /** Accepted free strings: any scalar paint value, or only an opaque hexadecimal color. */
  readonly scalar?: 'opaqueHex' | 'paint';
  /** Whether a `ThemeColorSwatchReference`, including its `alpha`, is accepted. */
  readonly swatchReference?: boolean;
}

/** The serializable shape of one prop value, at any depth. */
export interface UiComponentPropValueSchema {
  readonly type: UiComponentPropType;
  /** Authoritative accepted values of a `color`; when omitted the domain is unspecified. */
  readonly colorDomain?: UiComponentColorDomain;
  readonly default?: UiComponentPropValue;
  /** The key that selects one of the `variants` of a discriminated `object`. */
  readonly discriminator?: string;
  /** The schema of every element of an `array` that is not described by keyed `itemSchema`. */
  readonly elementSchema?: UiComponentPropValueSchema;
  /** Listed choices. On a `color` with `colorDomain` they do not narrow that domain. */
  readonly enum?: readonly (number | string)[];
  /** The data fields of an `object` or `action`. Executable behavior is never a field. */
  readonly fields?: readonly UiComponentPropFieldSchema[];
  /** A `dataField` string names a field of the data records the component renders. */
  readonly format?: 'dataField';
  readonly itemSchema?: readonly UiComponentPropArrayItemSchema[];
  readonly label?: string;
  readonly mediaKinds?: readonly MediaAssetKind[];
  /**
   * Names an entry in the `definitions` of the enclosing component prop, which then describes the
   * shape of this value. Both declare the same `type`.
   */
  readonly ref?: string;
  /** The alternatives of a discriminated `object`. */
  readonly variants?: readonly UiComponentPropVariantSchema[];
}

/** One keyed data field of a structured value. */
export interface UiComponentPropFieldSchema {
  readonly key: string;
  readonly schema: UiComponentPropValueSchema;
  readonly required?: boolean;
}

/** One alternative of a discriminated object; its fields exclude the discriminator itself. */
export interface UiComponentPropVariantSchema {
  readonly fields: readonly UiComponentPropFieldSchema[];
  readonly value: string;
  readonly label?: string;
}

export interface UiComponentPropArrayItemSchema extends UiComponentPropFieldSchema {
  readonly schema: UiComponentPropSchema;
}

export interface UiComponentPropSchema extends UiComponentPropValueSchema {
  readonly category: string;
  /** Schemas that `ref` may name; read only from the top-level schema of a component prop. */
  readonly definitions?: ValueMap<string, UiComponentPropValueSchema>;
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
  readonly colorDomain?: UiComponentColorDomain;
  readonly description?: string;
  readonly label?: string;
  readonly required?: boolean;
}

export interface UiBindableValueMeta {
  readonly type: UiBindableValueType;
  /** Accepted colors of a `color` value, or of each item when `itemType` is `color`. */
  readonly colorDomain?: UiComponentColorDomain;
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
