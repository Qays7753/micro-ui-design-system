/**
 * NotificationsButton.states.ts — الحالات الواجبة (الموجز 9.0 + D9).
 *
 * الجرس ساكناً، مضغوطاً، وحلقة الوصول؛ وبلا عدد، وبعدد من 1 إلى 9،
 * وبعدد فوق التسعة («9+»).
 */
export const NotificationsButtonStates = [
  'default',
  'pressed',
  'focused',
  'noCount',
  'count',
  'countNinePlus',
] as const;

export type NotificationsButtonStateId = (typeof NotificationsButtonStates)[number];
