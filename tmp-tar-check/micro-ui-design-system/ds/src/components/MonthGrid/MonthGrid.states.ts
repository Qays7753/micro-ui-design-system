/**
 * MonthGrid.states.ts — applicable states from BRIEF 9.0 + BATCH2-SPECS
 * §3.5 + MAIN-SCREENS-1.1 §4.2 (unit ج6).
 *
 * the spec's data (11/2026, today 27, selected 30), a day with items,
 * the today ring, min/max-disabled days, the range draft's three stages
 * (start, growing, complete), the view mode, and the month swap — plus
 * the square shape's own axes: the orders squares (the presence dot,
 * the attention day in role.dot-attention, the today ring around the
 * square, the selected square's fill, and the 200% growth with the
 * number).
 */
export const MonthGridStates = [
  'default',
  'month-data',
  'today-ring',
  'items-dots',
  'day-disabled',
  'range-start',
  'range-growing',
  'range-complete',
  'view-mode',
  'month-swap',
  'square-shape',
  'square-attention',
  'square-today',
  'square-selected',
  'square-200',
] as const;

export type MonthGridStateId = (typeof MonthGridStates)[number];
