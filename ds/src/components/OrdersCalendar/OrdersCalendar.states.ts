/** OrdersCalendar.states.ts — محور حالات تقويم الطلبات. */
export const OrdersCalendarStates = ['month', 'week', 'other-day', 'empty-day', 'late', 'list'] as const;

export type OrdersCalendarStateId = (typeof OrdersCalendarStates)[number];
