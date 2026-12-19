import type { SerializableValue } from './serializable.js';
import type { UiNode } from './types.js';
import type { WebsiteAuthoredStyle } from './websiteAuthoredStyle.js';
import type {
  WebsiteFontGlyphObservation,
  WebsiteRecognizedFontGlyph,
} from './websiteFontGlyph.js';
import type { WebsiteDesignToken, WebsiteRecognizedMedia } from './websiteRecognition.js';
import type { WebsiteSiteChromeRecognition } from './websiteSiteChrome.js';
import type { WebsiteSkipLinkRecognition } from './websiteSkipLink.js';

export type {
  WebsiteAuthoredDivider,
  WebsiteAuthoredLayout,
  WebsiteAuthoredStyle,
  WebsiteAuthoredValue,
  WebsiteBackgroundOrigin,
  WebsiteColorSchemeEvidence,
  WebsiteResolvedAuthoredValue,
} from './websiteAuthoredStyle.js';
export type {
  WebsiteFontGlyphObservation,
  WebsiteFontGlyphSource,
  WebsiteRecognizedFontGlyph,
  WebsiteRecognizedFontGlyphObservation,
} from './websiteFontGlyph.js';
export type { WebsiteDesignToken, WebsiteRecognizedMedia } from './websiteRecognition.js';
export type {
  WebsiteSiteChromeCandidate,
  WebsiteSiteChromeMembership,
  WebsiteSiteChromeRecognition,
  WebsiteSiteChromeSemantics,
  WebsiteSiteChromeSourceEvidence,
  WebsiteSiteChromeSubtree,
  WebsiteSiteChromeViewportObservation,
} from './websiteSiteChrome.js';
export type { WebsiteSkipLinkEvidence, WebsiteSkipLinkRecognition } from './websiteSkipLink.js';

/*** A versioned, portable capture of the observable state of one website. */
export interface WebsiteObservationDocument {
  readonly collectedAt: string;
  readonly documentId: string;
  readonly pages: readonly WebsitePageObservation[];
  readonly schemaVersion: 1;
  readonly site: WebsiteSite;
  readonly source: WebsiteSource;
}

/*** The scraper identity and immutable crawl revision that produced a website document. */
export interface WebsiteSource {
  readonly crawlerId: string;
  readonly crawlerVersion: string;
  readonly crawlId: string;
  readonly revision: null | string;
}

/*** A site identity and its canonical entry URL. */
export interface WebsiteSite {
  readonly id: string;
  readonly url: string;
}

/*** One observed page, including its ordered navigation and captured render states. */
export interface WebsitePageObservation {
  readonly assets: readonly WebsiteAsset[];
  readonly id: string;
  readonly navigation: readonly WebsiteNavigationItem[];
  readonly nodes: readonly WebsiteObservedNode[];
  readonly path: string;
  readonly states: readonly WebsiteState[];
  readonly url: string;
  readonly viewports: readonly WebsiteViewport[];
}

/*** One ordered, source-linked navigation target observed on a page. */
export interface WebsiteNavigationItem {
  readonly id: string;
  readonly label: string;
  readonly sourceRef: string;
  readonly url: string;
}

/*** A rendered viewport used while observing responsive website state. */
export interface WebsiteViewport {
  readonly devicePixelRatio: number;
  readonly height: number;
  readonly id: string;
  readonly width: number;
}

/*** A named rendered state, such as default, hover, or expanded. */
export interface WebsiteState {
  readonly id: string;
  readonly name: string;
}

/*** A stable DOM node and every source-linked observation collected for it. */
export interface WebsiteObservedNode {
  readonly ancestorSourceRefs: readonly string[];
  readonly dom: WebsiteDomNode;
  readonly links: readonly WebsiteLink[];
  readonly media: readonly WebsiteMediaReference[];
  readonly observations: readonly WebsiteNodeObservation[];
  readonly parentSourceRef: null | string;
  readonly sourceRef: string;
  readonly textRuns: readonly WebsiteTextRun[];
}

/*** A portable DOM identity with safe semantic attributes only. */
export interface WebsiteDomNode {
  readonly attributes: Readonly<Record<string, string>>;
  readonly childIndex: number;
  readonly tagName: string;
  /** Zero-based position in the parent's complete DOM childNodes sequence, if observed. */
  readonly domChildIndex?: number;
}

/*** A text run retained separately from its DOM node so inline styled spans are not lost.
 * When DOM child positions are observed, retain separate direct text nodes and their whitespace.
 * Omitted positions mean mixed-content ordering is unavailable; offsets alone do not establish it.
 */
export interface WebsiteTextRun {
  readonly end: number;
  readonly sourceRef: string;
  readonly start: number;
  readonly text: string;
  /** Zero-based position of the direct text node in the owning element's complete childNodes sequence. */
  readonly domChildIndex?: number;
}

/*** A source-linked hyperlink observed on a DOM node. */
export interface WebsiteLink {
  readonly label: null | string;
  readonly sourceRef: string;
  readonly url: string;
}

/*** An image, video, audio, or embedded media reference observed on a DOM node. */
export interface WebsiteMediaReference {
  readonly alt: null | string;
  readonly assetId: null | string;
  readonly kind: 'audio' | 'document' | 'embed' | 'image' | 'video';
  readonly sourceRef: string;
  readonly url: string;
}

/*** One viewport/state-specific visual observation of a DOM node. */
export interface WebsiteNodeObservation {
  readonly availability: WebsiteAvailability;
  readonly css: null | WebsiteComputedCss;
  readonly provenance: WebsiteObservationProvenance;
  readonly rect: null | WebsiteBoundingRect;
  readonly stateId: string;
  readonly viewportId: string;
  readonly animationEvidence?: WebsiteAnimationEvidence;
  /** Source-authored declarations; omission means authored evidence was not collected. */
  readonly authored?: WebsiteAuthoredStyle;
  /** Visible font glyphs; omission means glyph evidence was not collected. */
  readonly glyphs?: readonly WebsiteFontGlyphObservation[];
  readonly semanticAttributes?: Readonly<
    Partial<Record<WebsiteSemanticAttributeName, WebsiteSemanticAttributeValue>>
  >;
}

/*** A safe semantic attribute that may differ for one DOM node across observed states. */
export type WebsiteSemanticAttributeName =
  | 'aria-label'
  | 'aria-valuemax'
  | 'aria-valuemin'
  | 'aria-valuenow'
  | 'aria-valuetext'
  | 'role'
  | 'value';

/*** An explicitly observed semantic value; omission means absent and null remains a real value. */
export type WebsiteSemanticAttributeValue = boolean | null | number | string;

/*** Whether a source value was available without fabricating a replacement. */
export interface WebsiteAvailability {
  readonly missing: null | WebsiteMissingValue;
  readonly status: 'available' | 'missing';
}

/*** The explicit reason a website source value could not be observed. */
export interface WebsiteMissingValue {
  readonly code: string;
  readonly message: string;
}

/*** State-specific browser evidence for an animation-capable target without inventing unobserved CSS. */
export interface WebsiteAnimationEvidence {
  readonly pseudoElements: readonly WebsitePseudoElementObservation[];
  readonly target: WebsiteAnimationTarget;
  readonly trigger: 'scroll-into-view' | 'unknown';
  readonly uncertainty: readonly WebsiteMissingValue[];
}

/*** Computed animation properties of the observed DOM target. */
export interface WebsiteAnimationTarget {
  readonly animation: WebsiteAnimationProperty;
  readonly transform: WebsiteAnimationProperty;
  readonly transition: WebsiteAnimationProperty;
}

/*** One animation-related computed property with explicit missing-source semantics. */
export interface WebsiteAnimationProperty {
  readonly availability: WebsiteAvailability;
  readonly value: null | string;
}

/*** A CSS-generated pseudo-element observed as evidence, never represented as a fabricated DOM child. */
export interface WebsitePseudoElementObservation {
  readonly availability: WebsiteAvailability;
  readonly boxSize: WebsitePseudoElementBoxSize;
  readonly content: WebsiteAnimationProperty;
  readonly css: null | WebsiteComputedCss;
  readonly pseudo: '::after' | '::before';
}

/*** Computed pseudo-element dimensions retained as CSS evidence rather than a fabricated DOM rectangle. */
export interface WebsitePseudoElementBoxSize {
  readonly height: WebsiteAnimationProperty;
  readonly width: WebsiteAnimationProperty;
}

/*** A bounding rectangle measured in CSS pixels. */
export interface WebsiteBoundingRect {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

/*** Computed visual CSS values needed to describe, not assess, a rendered website. */
export interface WebsiteComputedCss {
  readonly alignContent: string;
  readonly alignItems: string;
  readonly alignSelf: string;
  readonly backgroundColor: string;
  readonly backgroundImage: string;
  readonly backgroundPosition: string;
  readonly backgroundRepeat: string;
  readonly backgroundSize: string;
  readonly borderColor: string;
  readonly borderRadius: string;
  readonly borderWidth: string;
  readonly boxShadow: string;
  readonly color: string;
  readonly display: string;
  readonly flexBasis: string;
  readonly flexDirection: string;
  readonly flexGrow: string;
  readonly flexShrink: string;
  readonly flexWrap: string;
  readonly fontFamily: string;
  readonly fontSize: string;
  readonly fontStyle: string;
  readonly fontWeight: string;
  readonly gap: string;
  readonly gridAutoColumns: string;
  readonly gridAutoFlow: string;
  readonly gridAutoRows: string;
  readonly gridColumn: string;
  readonly gridColumnEnd: string;
  readonly gridColumnStart: string;
  readonly gridRow: string;
  readonly gridRowEnd: string;
  readonly gridRowStart: string;
  readonly gridTemplateColumns: string;
  readonly gridTemplateRows: string;
  readonly justifyContent: string;
  readonly justifyItems: string;
  readonly justifySelf: string;
  readonly letterSpacing: string;
  readonly lineHeight: string;
  readonly margin: WebsiteBoxEdges;
  readonly opacity: string;
  readonly order: string;
  readonly overflow: string;
  readonly overflowX: string;
  readonly overflowY: string;
  readonly padding: WebsiteBoxEdges;
  readonly placeContent: string;
  readonly placeItems: string;
  readonly placeSelf: string;
  readonly position: string;
  readonly textAlign: string;
  readonly textDecoration: string;
  readonly visibility: string;
  readonly animation?: string;
  readonly transform?: string;
  readonly transition?: string;
}

/*** The four computed edges of a CSS box value. */
export interface WebsiteBoxEdges {
  readonly bottom: string;
  readonly left: string;
  readonly right: string;
  readonly top: string;
}

/*** How an observation was obtained from the source page. */
export interface WebsiteObservationProvenance {
  readonly capturedAt: string;
  readonly method: 'browser' | 'html' | 'network';
  readonly sourceUrl: string;
}

/*** A reusable media asset discovered during the crawl. */
export interface WebsiteAsset {
  readonly contentType: null | string;
  readonly id: string;
  readonly kind: WebsiteMediaReference['kind'];
  readonly sourceRefs: readonly string[];
  readonly url: string;
}

/*** A versioned canonical component recognition derived from website observations. */
export interface WebsiteRecognitionDocument {
  readonly designTokens: readonly WebsiteDesignToken[];
  readonly documentId: string;
  readonly media: readonly WebsiteRecognizedMedia[];
  readonly navigation: readonly WebsiteNavigationItem[];
  readonly observedDocumentId: string;
  readonly pages: readonly WebsitePageRecognition[];
  readonly recognizedAt: string;
  readonly schemaVersion: 1;
  readonly site: WebsiteSite;
  readonly source: WebsiteSource;
  /** Recognized font glyphs; omission means the recognizer did not evaluate glyph evidence. */
  readonly glyphs?: readonly WebsiteRecognizedFontGlyph[];
  /** Page-observed site-chrome candidates; omission means the recognizer did not evaluate chrome. */
  readonly siteChrome?: WebsiteSiteChromeRecognition;
}

/*** A recognized page with its canonical UiNode tree and retained source mapping. */
export interface WebsitePageRecognition {
  readonly id: string;
  readonly nodes: readonly WebsiteRecognizedNode[];
  readonly path: string;
  readonly root: UiNode;
  readonly url: string;
  /**
   * Producer-verified skip links, a page-local accessibility navigation that is distinct from global
   * header and footer ownership in `siteChrome`. Rules Design produces this evidence and WordPress
   * consumes it. A same-document link absent from this list is ordinary page content, and omission
   * means the producer did not evaluate skip links.
   */
  readonly skipLinks?: readonly WebsiteSkipLinkRecognition[];
}

/*** A source-linked canonical UiNode mapping; component shape remains owned by UiNode. */
export interface WebsiteRecognizedNode {
  readonly componentType: UiNode['type'];
  readonly confidence: number;
  readonly id: UiNode['id'];
  readonly props: readonly WebsiteRecognizedProp[];
  readonly responsive: readonly WebsiteResponsiveVariant[];
  readonly sourceRefs: readonly string[];
  readonly status: 'recognized' | 'unresolved';
  readonly unresolved: null | WebsiteUnresolvedNode;
}

/*** A normalized UiNode property and the exact serializable values observed before normalization. */
export interface WebsiteRecognizedProp {
  readonly name: string;
  readonly originalValues: readonly SerializableValue[];
  readonly value: SerializableValue;
}

/*** A viewport-specific UiNode property override retained by the recognition. */
export interface WebsiteResponsiveVariant {
  readonly props: readonly WebsiteRecognizedProp[];
  readonly viewportId: string;
}

/*** A visible source node that could not be mapped without silently discarding it. */
export interface WebsiteUnresolvedNode {
  readonly reason: string;
  readonly sourceRefs: readonly string[];
}
