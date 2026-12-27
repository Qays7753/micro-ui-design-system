export { MonthGrid } from './MonthGrid';
export type {
  MonthGridProps,
  MonthGridMode,
  MonthGridRange,
  MonthGridValue,
  MonthGridDayItems,
  MonthGridFoldHandle,
} from './MonthGrid.types';
export { MonthGridStates, type MonthGridStateId } from './MonthGrid.states';
// MICRO-ORDERS-CALENDAR-1.0 Part B (ب1–ب5): the fold engine — the host
// reads the page scroll through it and drives the grid's fold handle.
export { useMonthFold } from './useMonthFold';
export type { UseMonthFoldOptions, UseMonthFoldResult } from './useMonthFold';
