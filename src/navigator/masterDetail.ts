export const MASTER_DETAIL_PRESENTATIONS = ['stack', 'split'] as const;
export type MasterDetailPresentation = (typeof MASTER_DETAIL_PRESENTATIONS)[number];

/** Presentation of one master-detail relationship at each canonical breakpoint. */
export interface ResponsiveMasterDetailPresentation {
  compact: MasterDetailPresentation;
  expanded: MasterDetailPresentation;
  medium: MasterDetailPresentation;
}

/**
 * One logical master-detail relationship between two sibling screen routes of a Stack.
 *
 * The routes stay the only definition of screens, URLs, and navigation identity: every breakpoint
 * uses the same route tree, and `presentation` only chooses between stacked screens and split
 * panes. The master is the initial route and the back destination of the detail. The selected item
 * is the detail route's parameters, named by the `:name` segments of its `path` (for example
 * `/companies/:uid`). Screen data, collection, and query state are not part of this contract.
 */
export interface MasterDetailRelationship {
  detailRouteName: string;
  masterRouteName: string;
  presentation: ResponsiveMasterDetailPresentation;
}
