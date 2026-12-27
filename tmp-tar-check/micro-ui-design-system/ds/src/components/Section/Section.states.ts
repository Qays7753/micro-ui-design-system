/**
 * Section.states.ts — applicable states from BRIEF 9.0 + 9.2.
 *
 * The Section is a layout container; its header link carries the press
 * state (23.2) but the section itself has no selection/data axis. The lab
 * axis is the composition: empty (no «الكل», owner decision) vs filled, and
 * the count's tone (ر-05/ف-ت6, DIAGNOSIS-PHONE #19): neutral by default,
 * the waiting badge opt-in where the section means «يحتاجك», and the
 * القرار 79 end action («حوّل») which replaces «الكل» while passed.
 */
export const SectionStates = [
  'default',
  'withCount',
  'waitingCount',
  'withSeeAll',
  'withAction',
  'empty',
] as const;

export type SectionStateId = (typeof SectionStates)[number];
