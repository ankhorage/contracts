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

/*** A reusable media asset discovered during the crawl. */
export interface WebsiteAsset {
  readonly contentType: null | string;
  readonly id: string;
  readonly kind: WebsiteMediaReference['kind'];
  readonly sourceRefs: readonly string[];
  readonly url: string;
}
