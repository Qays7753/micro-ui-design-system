/**
 * StatusBadge.states.ts — the badge's axis: its five tones (BRIEF 23.6, 5.2)
 * plus the tight-space case of 23.20 (a long word truncates at 160).
 *
 * The badge appears only when the state needs attention or differs from the
 * expected one (23.6) — the lab renders all five tones and the truncation.
 * MANAGE §3.7: the neutral badge may carry a passed icon (ن-خ23) — «مجدول»
 * rides a neutral calendar in every order row, outside the 6-badge
 * attention limit (the limit never counts the neutral ones). The neutral
 * tone's own icon is the calm Minus (owner decision 2026-12-13) — the
 * `neutralIcon` state keeps proving the passed-icon override on top of it.
 */
export const StatusBadgeStates = [
  'neutral',
  'info',
  'done',
  'waiting',
  'problem',
  'longLabel',
  'neutralIcon',
] as const;

export type StatusBadgeStateId = (typeof StatusBadgeStates)[number];
