/*** Source-authored layout, color origin, and color-scheme evidence for one observed node.
 * Computed CSS and rects describe the capture; this describes only what the author declared.
 * Omitted foreground evidence is neither an authored declaration nor an unknown origin.
 */
export interface WebsiteAuthoredStyle {
  readonly background: WebsiteBackgroundOrigin;
  readonly colorScheme: WebsiteColorSchemeEvidence;
  readonly divider: WebsiteAuthoredDivider;
  readonly layout: WebsiteAuthoredLayout;
  /** Omitted when this serialized observation contains no foreground-origin evidence. */
  readonly foreground?: WebsiteForegroundOrigin;
  /** Omitted when this serialized observation contains no margin evidence. */
  readonly margin?: WebsiteAuthoredMargin;
}

/*** Source-authored margin declarations per physical side. Computed margins resolve `auto` and
 * percentages into capture pixels, so only these declarations state the author's placement intent.
 */
export interface WebsiteAuthoredMargin {
  readonly bottom: WebsiteAuthoredValue;
  readonly left: WebsiteAuthoredValue;
  readonly right: WebsiteAuthoredValue;
  readonly top: WebsiteAuthoredValue;
}

/*** A declaration exactly as authored, or unknown when no authored declaration was observed.
 * Never fill authored values from computed or measured capture pixels.
 */
export type WebsiteAuthoredValue =
  | {
      /** Media or container condition the declaration applies under; null when unconditional. */
      readonly condition: null | string;
      readonly status: 'authored';
      /** The author's literal value, such as `50%`, `1fr 2fr`, `clamp(1rem, 4vw, 3rem)`, or `cover`. */
      readonly value: string;
      /** Present only when `value` references custom properties through `var()`. */
      readonly resolved?: WebsiteResolvedAuthoredValue;
    }
  | { readonly status: 'unknown' };

/*** An authored color declaration together with its own color-scheme verdict, when one was derived. */
export type WebsiteAuthoredColor =
  | (Extract<WebsiteAuthoredValue, { readonly status: 'authored' }> & {
      /** Omitted means unproven; never read an absent verdict as invariant. */
      readonly scheme?: WebsiteSchemeDependence;
    })
  | Extract<WebsiteAuthoredValue, { readonly status: 'unknown' }>;

/*** Browser-resolved color values observed under each preferred color-scheme state. `computed`
 * identifies these as browser capture evidence rather than authored literals. Both values belong
 * to the same node and color context that carries this evidence; omitted evidence stays unknown.
 */
export interface WebsiteSchemeColorObservation {
  readonly context: 'computed';
  readonly dark: string;
  readonly light: string;
}

/*** Whether one color differs between color schemes. The verdict belongs to a single declaration
 * and its substituted custom properties, or to an inherited foreground when no local declaration
 * exists; it never applies to the whole document. Observed values retain the browser's actual
 * light and dark states independently from whether their authored cause was proven. A class or
 * attribute name such as `.dark` or `data-theme` alone never proves `dependent`.
 */
export type WebsiteSchemeDependence =
  /** Neither was proven: a redefinition may switch it, a source was unreadable, or substitution failed. */
  | {
      readonly reason: 'redefinition' | 'uninspectable' | 'unresolved';
      readonly status: 'unproven';
      /** Present only when the browser stably observed both preferred-scheme states. */
      readonly observed?: WebsiteSchemeColorObservation;
    }
  /** Proven by standard CSS: the value differs between light and dark. */
  | { readonly status: 'dependent'; readonly observed?: WebsiteSchemeColorObservation }
  /**
   * Both schemes and every inspected redefinition give the same value. This is a statement about the
   * inspected stylesheets only; it does not cover scripts that later set styles or swap stylesheets.
   */
  | { readonly status: 'invariant'; readonly observed?: WebsiteSchemeColorObservation };

/*** The authored value after substituting the custom properties its `var()` references name.
 * Units stay as authored, so percentages remain percentages. `unknown` means the substitution could
 * not be proven from the observed source; never guess it from computed or measured capture pixels.
 */
export type WebsiteResolvedAuthoredValue =
  | {
      /** Every condition the substituted custom properties and the declaration depend on; null when none. */
      readonly condition: null | string;
      readonly status: 'resolved';
      /** The substituted value, such as `50%` for `var(--width)`. */
      readonly value: string;
    }
  | { readonly status: 'unknown' };

/*** Authored responsive sizing, flex, grid, and image-fit declarations of one node. */
export interface WebsiteAuthoredLayout {
  readonly alignItems: WebsiteAuthoredValue;
  readonly aspectRatio: WebsiteAuthoredValue;
  readonly flexBasis: WebsiteAuthoredValue;
  readonly flexDirection: WebsiteAuthoredValue;
  readonly flexGrow: WebsiteAuthoredValue;
  readonly flexShrink: WebsiteAuthoredValue;
  readonly flexWrap: WebsiteAuthoredValue;
  readonly gap: WebsiteAuthoredValue;
  readonly gridTemplateColumns: WebsiteAuthoredValue;
  readonly height: WebsiteAuthoredValue;
  readonly justifyContent: WebsiteAuthoredValue;
  readonly maxWidth: WebsiteAuthoredValue;
  readonly minWidth: WebsiteAuthoredValue;
  readonly objectFit: WebsiteAuthoredValue;
  readonly objectPosition: WebsiteAuthoredValue;
  readonly width: WebsiteAuthoredValue;
}

/*** Source-authored border facts that can render a divider without classifying the node as one. */
export interface WebsiteAuthoredDivider {
  readonly color: WebsiteAuthoredColor;
  readonly style: WebsiteAuthoredValue;
  readonly width: WebsiteAuthoredValue;
  /** Present when the source retained authored evidence for one or more physical border sides. */
  readonly sides?: {
    readonly bottom?: WebsiteAuthoredBorder;
    readonly left?: WebsiteAuthoredBorder;
    readonly right?: WebsiteAuthoredBorder;
    readonly top?: WebsiteAuthoredBorder;
  };
}

/*** Source-authored border facts for one physical side of a divider. */
export interface WebsiteAuthoredBorder {
  readonly color: WebsiteAuthoredColor;
  readonly style: WebsiteAuthoredValue;
  readonly width: WebsiteAuthoredValue;
}

/*** Where a node's background color comes from. Equal computed colors on different nodes never
 * prove a shared origin; each node states its own origin.
 */
export type WebsiteBackgroundOrigin =
  /** A theme-dependent declaration with its source reference and any proven custom-property value. */
  | {
      readonly declaration: WebsiteAuthoredValue;
      readonly kind: 'theme';
      readonly reference: string;
      /** Omitted means unproven. */
      readonly scheme?: WebsiteSchemeDependence;
    }
  /** The author declared a literal color on this node. */
  | {
      readonly kind: 'explicit';
      readonly value: string;
      /** Omitted means unproven. */
      readonly scheme?: WebsiteSchemeDependence;
    }
  /** The author declared no background, or `transparent`; nothing is painted by this node. */
  | { readonly kind: 'transparent' }
  | { readonly kind: 'unknown' };

/*** Where a node's effective foreground comes from. `inherited` records the absence of a local
 * authored color declaration, preserving default and ancestor-provided text semantics without
 * claiming a computed color was authored.
 */
export type WebsiteForegroundOrigin =
  /** A theme-dependent declaration with its source reference and any proven custom-property value. */
  | {
      readonly declaration: WebsiteAuthoredValue;
      readonly kind: 'theme';
      readonly reference: string;
      /** Omitted means unproven. */
      readonly scheme?: WebsiteSchemeDependence;
    }
  /** The author declared a literal foreground on this node. */
  | {
      readonly kind: 'explicit';
      readonly value: string;
      /** Omitted means unproven. */
      readonly scheme?: WebsiteSchemeDependence;
    }
  /** This node has no local authored foreground declaration. Browser observations still retain
   * its inherited resolved light/dark values when both captures were stable.
   */
  | {
      readonly kind: 'inherited';
      /** Omitted when the browser did not stably observe both scheme states. */
      readonly scheme?: WebsiteSchemeDependence;
    }
  /** Cascade evidence was insufficient to determine the local authored foreground origin. */
  | { readonly kind: 'unknown' };

/*** Observable light/dark scheme evidence; unobserved parts stay null or unknown. */
export interface WebsiteColorSchemeEvidence {
  /** The authored `color-scheme` declaration. */
  readonly declared: WebsiteAuthoredValue;
  /** The prefers-color-scheme the browser emulated for this observation. */
  readonly emulated: 'dark' | 'light' | 'unknown';
  /** Schemes the source has prefers-color-scheme rules for; null when the source was not inspected. */
  readonly variants: null | readonly ('dark' | 'light')[];
}
