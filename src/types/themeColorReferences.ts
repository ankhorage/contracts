import type { AppManifest } from '../types.js';

/** The authored manifest parts that hold Themes and the Component values referencing them. */
export type ThemeColorReferenceSource = Pick<
  AppManifest,
  'activeThemeId' | 'dataBindings' | 'screens' | 'themes'
>;

/** One Component color value that does not resolve in one applicable Theme mode. */
export interface ThemeColorReferenceIssue {
  readonly mode: 'dark' | 'light';
  readonly nodeId: string;
  /** Location within the node, such as `props.colors[1]` or `dataBindings.colors`. */
  readonly path: string;
  /**
   * `invalid-reference`: the swatch, step, or alpha is not valid in this Theme mode.
   * `reference-not-accepted`: the declared `colorDomain` does not accept swatch references.
   * `unsupported-color-value`: neither a swatch reference nor a string the `colorDomain` accepts,
   * such as a breakpoint-dependent record or list.
   */
  readonly reason: 'invalid-reference' | 'reference-not-accepted' | 'unsupported-color-value';
  readonly screenId: string;
  readonly themeId: string;
}
