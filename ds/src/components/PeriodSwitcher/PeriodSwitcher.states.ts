/**
 * PeriodSwitcher.states.ts — applicable states from BRIEF 9.0 +
 * BATCH2-SPECS §1.27 + MICRO-R7 2/09-week-and-month §ب (the one-size bar:
 * current month with «اليوم 27», away month where the middle returns,
 * the static DatePicker middle, the folded week on the same card).
 *
 * the spec's month data (11/2026, current), stepped back (10/2026 with
 * the jump button), the week at a past week, the day at today («اليوم»),
 * the size sheet open, the custom row armed, «التالي» at max, and the
 * month-only anatomy (the DatePicker composition's single size) — plus
 * ج6: the trailing tile at the row's END (the orders strip's view
 * toggle).
 */
export const PeriodSwitcherStates = [
  'default',
  'month-current',
  'stepped-back',
  'week-past',
  'day-today',
  'sheet-open',
  'custom-armed',
  'next-disabled',
  'month-only',
  'trailing-tile',
  'bar-current',
  'bar-away',
  'bar-static',
  'bar-week-fold',
] as const;

export type PeriodSwitcherStateId = (typeof PeriodSwitcherStates)[number];
