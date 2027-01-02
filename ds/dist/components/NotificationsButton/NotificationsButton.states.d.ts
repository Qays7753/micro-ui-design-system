/**
 * NotificationsButton.states.ts — الحالات الواجبة (الموجز 9.0 + D9).
 *
 * الجرس ساكناً، مضغوطاً، وحلقة الوصول؛ وبلا عدد، وبعدد من 1 إلى 9،
 * وبعدد فوق التسعة («9+»).
 */
export declare const NotificationsButtonStates: readonly ["default", "pressed", "focused", "noCount", "count", "countNinePlus"];
export type NotificationsButtonStateId = (typeof NotificationsButtonStates)[number];
