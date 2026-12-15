import type { UiNode } from './types.js';
import type {
  WebsiteAvailability,
  WebsiteBoundingRect,
  WebsiteDomNode,
  WebsiteMissingValue,
  WebsiteRecognizedNode,
  WebsiteSemanticAttributeName,
  WebsiteSemanticAttributeValue,
} from './website.js';

/*** Source-grounded header and footer evidence collected without asserting cross-page identity. */
export interface WebsiteSiteChromeRecognition {
  readonly candidates: readonly WebsiteSiteChromeCandidate[];
}

/*** A header or footer candidate that remains page evidence until a consumer compares pages. */
export interface WebsiteSiteChromeCandidate {
  /**
   * `page-local` requires source evidence that the element belongs to local content. HTML tag names
   * alone never establish site scope; `site-candidate` likewise remains unconfirmed until compared
   * across pages, while `ambiguous` preserves evidence that cannot support either classification.
   */
  readonly classification: 'ambiguous' | 'page-local' | 'site-candidate';
  readonly confidence: number;
  readonly id: string;
  readonly memberships: readonly WebsiteSiteChromeMembership[];
  readonly role: 'footer' | 'header';
  readonly uncertainty: readonly WebsiteMissingValue[];
}

/*** The observed state of one candidate on one page, including an explicit absence when evaluated. */
export interface WebsiteSiteChromeMembership {
  readonly pageId: string;
  readonly source: null | WebsiteSiteChromeSourceEvidence;
  readonly state: 'missing' | 'present' | 'variant';
  readonly subtree: null | WebsiteSiteChromeSubtree;
}

/*** DOM, ARIA, ancestry, and viewport evidence for a page-local chrome membership. */
export interface WebsiteSiteChromeSourceEvidence {
  readonly ancestorSourceRefs: readonly string[];
  readonly dom: WebsiteDomNode;
  readonly observations: readonly WebsiteSiteChromeViewportObservation[];
  readonly parentSourceRef: null | string;
  readonly semantics: WebsiteSiteChromeSemantics;
  readonly sourceRef: string;
}

/*** Landmark semantics retained separately from generic DOM attributes for direct classification audit. */
export interface WebsiteSiteChromeSemantics {
  readonly ariaLabel: null | string;
  readonly role: null | string;
}

/*** One measured viewport and state, preserving conditional visibility without inferring a fallback. */
export interface WebsiteSiteChromeViewportObservation {
  readonly availability: WebsiteAvailability;
  readonly rect: null | WebsiteBoundingRect;
  readonly stateId: string;
  readonly viewportId: string;
  readonly visibility: 'hidden' | 'unknown' | 'visible';
  readonly semanticAttributes?: Readonly<
    Partial<Record<WebsiteSemanticAttributeName, WebsiteSemanticAttributeValue>>
  >;
}

/*** The ordered recursive component tree and every source-linked recognition it contains. */
export interface WebsiteSiteChromeSubtree {
  readonly nodes: readonly WebsiteRecognizedNode[];
  readonly root: UiNode;
}
