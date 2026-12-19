import type { MediaAssetReference } from './media.js';
import type { WebsiteMissingValue } from './website.js';

/*** A visible glyph with its computed typography and the source node or pseudo-element that rendered it. */
export interface WebsiteFontGlyphObservation {
  readonly color: string;
  readonly fontFamily: string;
  readonly fontSize: string;
  readonly fontSource: WebsiteFontGlyphSource;
  readonly fontStyle: string;
  readonly fontWeight: string;
  readonly glyph: string;
  readonly pseudo: '::after' | '::before' | null;
  readonly sourceRef: string;
}

/*** The source association for a visible glyph. A font media reference is present only after its
 * family, weight, and style mapping has been verified. `absent` records that no source association
 * was observed, while `unresolved` preserves why an expected association could not be established.
 */
export type WebsiteFontGlyphSource =
  | { readonly asset: MediaAssetReference; readonly status: 'verified' }
  | { readonly missing: WebsiteMissingValue; readonly status: 'unresolved' }
  | { readonly status: 'absent' };

/*** A recognized visible glyph linked to its verified canonical font media asset. It remains a glyph,
 * not a substitute SVG or image.
 */
export interface WebsiteRecognizedFontGlyph {
  readonly font: MediaAssetReference;
  readonly glyph: string;
  readonly id: string;
  readonly observations: readonly WebsiteRecognizedFontGlyphObservation[];
  readonly sourceRefs: readonly string[];
}

/*** One source-linked glyph observation retained by recognition without converting the glyph into image media. */
export interface WebsiteRecognizedFontGlyphObservation {
  readonly color: string;
  readonly fontFamily: string;
  readonly fontSize: string;
  readonly fontStyle: string;
  readonly fontWeight: string;
  readonly pseudo: WebsiteFontGlyphObservation['pseudo'];
  readonly sourceRef: string;
  readonly stateId: string;
  readonly viewportId: string;
}
