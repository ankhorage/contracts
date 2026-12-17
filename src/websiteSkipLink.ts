import type { UiNode } from './types.js';

/*** Source evidence a producer verified before declaring a link to be a skip link. */
export type WebsiteSkipLinkEvidence =
  'landmark-target' | 'leading-focusable' | 'visually-hidden-until-focus';

/*** Page-local accessibility navigation that a producer verified as a skip link. */
export interface WebsiteSkipLinkRecognition {
  /** Verification evidence the producer established; never empty for a declared skip link. */
  readonly evidence: readonly [WebsiteSkipLinkEvidence, ...WebsiteSkipLinkEvidence[]];
  readonly id: string;
  /** Id of the `Link` node in the owning page recognition that renders the skip link. */
  readonly nodeId: UiNode['id'];
  /** Source reference of the skip link element on the owning page. */
  readonly sourceRef: string;
  /** Source reference of the same-document content landmark the link jumps to. */
  readonly targetSourceRef: string;
}
