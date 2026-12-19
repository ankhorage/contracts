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
