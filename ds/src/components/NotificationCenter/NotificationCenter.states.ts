/**
 * NotificationCenter.states.ts — applicable states from BATCH2-SPECS
 * §1.23-4 (the shared 0.2-1 states ride the composed parts).
 *
 * The full sheet with both groups, the loading skeletons, the empty
 * sentence, and the read transition of a pressed row. micro-r4/1
 * §1–§7's page states moved to the `NotificationsPage` component
 * (micro-r5/2-notifications-search، القرار 91) — the `page*` state ids
 * were deleted from here with the variant itself.
 */
export const NotificationCenterStates = [
  'default',
  'loading',
  'empty',
  'pressedRead',
] as const;

export type NotificationCenterStateId = (typeof NotificationCenterStates)[number];
