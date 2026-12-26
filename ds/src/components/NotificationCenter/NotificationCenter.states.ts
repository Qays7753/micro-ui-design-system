/**
 * NotificationCenter.states.ts — applicable states from BATCH2-SPECS
 * §1.23-4 (the shared 0.2-1 states ride the composed parts) +
 * micro-r4/1-notifications §1–§7 (دفعة 0.21.0: the page variant).
 *
 * The full sheet with both groups, the loading skeletons, the empty
 * sentence, the read transition of a pressed row — and the PAGE
 * variant's own: the three temporal groups, the action row, the result
 * line, the due badge, «اجعل الكل مقروءاً» and the page's empty state.
 */
export const NotificationCenterStates = [
  'default',
  'loading',
  'empty',
  'pressedRead',
  'page',
  'pageWithActions',
  'pageResult',
  'pageMarkAllRead',
  'pageEmpty',
] as const;

export type NotificationCenterStateId = (typeof NotificationCenterStates)[number];
