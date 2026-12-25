/**
 * Tile.states.ts — applicable states from BRIEF 9.0 + 23.9.
 *
 * The tile is pressable (scale .98, 23.9) with an attention dot state and
 * a sparkline variant (finance tile only). Loading/error live in the
 * numbers the app passes, not the tile chrome.
 * القرار 88 (بطاقات المال §5): the money-tile variant's own states —
 * the below-zero badge and the hidden/unknown forms ride the VALUE
 * (the host's Money node) and the `status` badge; the tile chrome
 * itself adds the centered variant and its reserved word line.
 */
export const TileStates = [
  'default',
  'withDot',
  'withSparkline',
  'pressed',
  'focused',
  'disabled',
  'contentHeight',
  'moneyCenter',
  'moneyWithStatus',
] as const;

export type TileStateId = (typeof TileStates)[number];
