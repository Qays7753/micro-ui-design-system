/**
 * NotificationsButton.states.ts — applicable states from BRIEF 9.0 +
 * 23.24(2) + micro-r4/1-notifications §2 (دفعة 0.21.0: الجرس بعددِه).
 *
 * The bell at rest, pressed, focused, with and without the unread dot —
 * and the count variant: the tile 40 with the bell 22, the count circle
 * 1–9 and «9+», and the one-swing arrival.
 */
export const NotificationsButtonStates = [
  'default',
  'pressed',
  'focused',
  'unreadDot',
  'countVariant',
  'countNinePlus',
  'swingOnArrival',
] as const;

export type NotificationsButtonStateId = (typeof NotificationsButtonStates)[number];
