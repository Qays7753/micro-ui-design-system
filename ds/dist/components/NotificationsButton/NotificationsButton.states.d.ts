/**
 * NotificationsButton.states.ts — applicable states from BRIEF 9.0 +
 * 23.24(2).
 *
 * The bell at rest, pressed, focused, with and without the unread dot.
 * micro-r4/1 §2's count states (countVariant وcountNinePlus
 * وswingOnArrival) moved to the `NotificationsBell` component
 * (micro-r5/2-notifications-search، القرار 91) — deleted from here
 * with the variant itself.
 */
export declare const NotificationsButtonStates: readonly ["default", "pressed", "focused", "unreadDot"];
export type NotificationsButtonStateId = (typeof NotificationsButtonStates)[number];
