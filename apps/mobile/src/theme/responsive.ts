/** Width at which list/detail screens show two panes (iPhone Duo inner display, tablets). */
export const SPLIT_MIN_WIDTH = 600;
/** Maximum single-column content width on phones before centring. */
export const MAX_CONTENT_WIDTH = 440;
/**
 * Band kept clear around the centre fold of a wide landscape window (iPhone Duo
 * inner display: fold at half width). Panes meet either side of it, never on it.
 */
export const FOLD_GAP = 32;

export interface Layout {
  width: number;
  height: number;
  gutter: number;
  /** Reading/content column width, capped at 440 on single-pane phones. */
  contentWidth: number;
  /** Compact phone width (< 380, e.g. 320, 360, 375). */
  isCompact: boolean;
  /** Short viewport height (<= 700, e.g. 568, 667, 669). */
  isShort: boolean;
  /** Two panes side by side. */
  split: boolean;
  /** Width of the leading (list) pane when split. */
  leadWidth: number;
  /** Gap between the panes when split. */
  paneGap: number;
}

/** Responsive horizontal side gutter scaled cleanly across 320–440+ viewports. */
export function computeGutter(width: number): number {
  if (width < 340) return 14;
  if (width < 380) return 16;
  return 20;
}

/** Responsive ad card width so active card never overflows and next banner peeks cleanly. */
export function computeAdCardWidth(contentWidth: number, gutter: number): number {
  return Math.min(Math.max(contentWidth - gutter * 2 - 44, 240), 312);
}

/** Responsive floating dock dimensions across 320–440+ viewports and iOS/Android. */
export function computeDockMetrics(width: number, platformOS: string = "ios") {
  const horizontalMargin = width < 360 ? 12 : 16;
  const maxWidth = 440;
  const dockWidth = Math.min(Math.max(width - horizontalMargin * 2, 240), maxWidth);
  const tabMinHeight = platformOS === "android" ? 48 : 44;
  return { horizontalMargin, maxWidth, dockWidth, tabMinHeight };
}

/** Pure responsive layout computation for any window dimensions (unit-testable). */
export function computeLayout(width: number, height: number): Layout {
  const split = width >= SPLIT_MIN_WIDTH;
  // Landscape windows on a foldable split at the centre, so the gap straddles the fold.
  const landscape = width > height;
  const paneGap = split ? (landscape ? FOLD_GAP : 1) : 0;
  const leadWidth = split ? (landscape ? Math.floor((width - paneGap) / 2) : Math.max(300, Math.floor(width * 0.46))) : width;
  const gutter = computeGutter(width);
  const contentWidth = split ? leadWidth : Math.min(width, MAX_CONTENT_WIDTH);
  return {
    width,
    height,
    gutter,
    contentWidth,
    isCompact: width < 380,
    isShort: height <= 700,
    split,
    leadWidth,
    paneGap,
  };
}
