import type { WebsiteAvailability, WebsiteBoundingRect } from './website.js';

/*** Source-linked evidence measured only while the primary mobile menu is open. */
export interface WebsiteMobileNavigationEvidence {
  readonly availability: WebsiteAvailability;
  readonly containingBlock: null | WebsiteBoundingRect;
  readonly containingBlockSourceRef: null | string;
  readonly direction: null | string;
  readonly headerSourceRef: null | string;
  readonly linkTextAlign: null | string;
  readonly panel: null | WebsiteBoundingRect;
  readonly panelSourceRef: null | string;
  readonly position: null | string;
  readonly textAlign: null | string;
  readonly triggerSourceRef: null | string;
  readonly viewport: WebsiteBoundingRect;
  readonly viewportId: string;
}
