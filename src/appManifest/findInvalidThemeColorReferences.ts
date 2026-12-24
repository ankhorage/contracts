import { isRecord } from '@ankhorage/utility/object';

import type { UiNode } from '../types.js';
import type {
  ThemeColorReferenceIssue,
  ThemeColorReferenceSource,
} from '../types/themeColorReferences.js';
import type { UiComponentMetaRegistry } from '../ui.js';

import { findBindingLiterals } from './findBindingLiterals.js';
import { findColorSchemaValues } from './findColorSchemaValues.js';
import { isThemeColorSwatchReference } from './themeColors.js';

/***
 * Report Component color values whose swatch references do not resolve in their applicable Theme
 * and color mode. Input must already be structurally valid; `components` is the metadata published
 * by the packages that own the node types, and nodes without metadata are not inspected.
 *
 * Both modes apply unless a node or ancestor pins a literal `mode`. A `themeId` naming a registered
 * Theme selects it for that subtree; otherwise the inherited Theme applies.
 */
export function findInvalidThemeColorReferences(
  source: ThemeColorReferenceSource,
  components: UiComponentMetaRegistry,
): readonly ThemeColorReferenceIssue[] {
  return Object.values(source.screens).flatMap((screen) =>
    findNodeIssues(screen.root, {
      source,
      components,
      screenId: screen.id,
      themeId: source.activeThemeId,
      modes: ['light', 'dark'],
    }),
  );
}

interface ScopeContext {
  readonly components: UiComponentMetaRegistry;
  readonly modes: readonly ThemeColorReferenceIssue['mode'][];
  readonly screenId: string;
  readonly source: ThemeColorReferenceSource;
  readonly themeId: string;
}

/*** Check one node in its own scope, then its children, slots, and empty-repeat content. */
function findNodeIssues(
  node: UiNode,
  inherited: ScopeContext,
): readonly ThemeColorReferenceIssue[] {
  const context = resolveScope(node, inherited);
  const children = [
    ...(node.children ?? []),
    ...Object.values(node.slots ?? {}).flat(),
    ...(node.repeat?.empty ?? []),
  ];

  return [
    ...findPropIssues(node, context),
    ...children.flatMap((child) => findNodeIssues(child, context)),
  ];
}

/*** Apply a node's Theme scope props to its subtree. */
function resolveScope(node: UiNode, inherited: ScopeContext): ScopeContext {
  return {
    ...inherited,
    themeId: resolveThemeId(node, inherited),
    modes: resolveModes(node, inherited),
  };
}

/*** Select a registered scoped Theme unless the owner declares `themeId` for another purpose. */
function resolveThemeId(node: UiNode, { components, source, themeId }: ScopeContext): string {
  const scoped = components[node.type]?.props.themeId ? undefined : node.props?.themeId;

  return typeof scoped === 'string' && Object.hasOwn(source.themes, scoped) ? scoped : themeId;
}

/*** Pin a literal scoped mode; a bound mode can render either one. */
function resolveModes(node: UiNode, inherited: ScopeContext): ScopeContext['modes'] {
  if (inherited.components[node.type]?.props.mode) return inherited.modes;
  if (inherited.source.dataBindings?.[node.id]?.props?.mode) return ['light', 'dark'];

  const mode = node.props?.mode;

  return mode === 'light' || mode === 'dark' ? [mode] : inherited.modes;
}

/*** Check authored props and literal bindings against the owner's declared prop schemas. */
function findPropIssues(node: UiNode, context: ScopeContext): readonly ThemeColorReferenceIssue[] {
  const schemas = context.components[node.type]?.props;
  if (!schemas) return [];

  const authored = Object.entries(node.props ?? {}).map(
    ([name, value]) => [name, value, `props.${name}`] as const,
  );
  const bound = Object.entries(context.source.dataBindings?.[node.id]?.props ?? {}).flatMap(
    ([name, binding]) =>
      findBindingLiterals(binding).map((value) => [name, value, `dataBindings.${name}`] as const),
  );

  const declared = new Map(Object.entries(schemas));

  return [...authored, ...bound].flatMap(([name, value, path]) => {
    const schema = declared.get(name);

    return schema
      ? findColorSchemaValues(value, schema, schema.definitions, path).flatMap((found) =>
          findValueIssues(found, node.id, context),
        )
      : [];
  });
}

/*** Validate one declared color value in every applicable mode of its scoped Theme. */
function findValueIssues(
  found: ReturnType<typeof findColorSchemaValues>[number],
  nodeId: string,
  context: ScopeContext,
): readonly ThemeColorReferenceIssue[] {
  const { path, value, domain } = found;
  const theme = context.source.themes[context.themeId];
  if (!isRecord(value) || !theme) return [];

  return context.modes.flatMap((mode) => {
    const reason =
      domain && domain.swatchReference !== true
        ? 'reference-not-accepted'
        : isThemeColorSwatchReference(
              value,
              theme.colors?.definitions ?? {},
              mode === 'light' ? theme.light : theme.dark,
            )
          ? undefined
          : 'invalid-reference';

    return reason
      ? [{ screenId: context.screenId, nodeId, path, themeId: context.themeId, mode, reason }]
      : [];
  });
}
