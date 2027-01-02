/**
 * ReviewQueueItem.types.ts — props of the review queue row
 * (BATCH2-SPECS §6.1).
 *
 * One item of the review queue (a listing, a driver, a report) riding
 * the ObjectRow anatomy: mark 44, the title, the caption «<النوع> ·
 * <المرسِل>», and at the end the queue age («منذ 3 ساعة») with the
 * unread dot while unopened. The queue's ORDER is the app's (the oldest
 * first, ق1 — measured on the list, the row stays a row).
 */
import type { ObjectRowProps } from '../ObjectRow/index';
export interface ReviewQueueItemProps extends Omit<ObjectRowProps, 'caption' | 'trailing' | 'value'> {
    /** The second line «<النوع> · <المرسِل>» — the app composes it. */
    caption: string;
    /** The queue age words («3 ساعات») — the row prefixes «منذ» (§6.1 item 2). */
    age?: string;
    /** Not opened yet: the dot-unread at the end + «غير مقروء» in the sr name. */
    unread?: boolean;
    /** MICRO-ADMIN: `problem` = the age passed its limit; it takes the problem
     *  colour AND the tone icon, never the colour alone. */
    ageTone?: 'neutral' | 'problem';
    /** MICRO-ADMIN: the item open beside the list (`selected` of ObjectRow)
     *  now paints brand-selected-bg here. */
    selected?: boolean;
}
