/**
 * WeekStrip.types.ts — props of the week strip (BATCH2-SPECS §3.2; BRIEF
 * 23.18 unified vocabulary; م-خ1 items/weekStart).
 *
 * The week-day picker at the top of the calendar: a full-width surface
 * strip with 7 equal cells (screen ÷ 7), each the short day name (micro,
 * secondary), the date number in a day-mark 36 circle (no leading zero)
 * and up to 3 item dots. Today carries the today-ring; the selected day
 * fills brand-anchor. Choosing a date in a form is DatePicker/MonthGrid,
 * NOT this strip.
 */
import type { HTMLAttributes, Ref } from 'react';
import type { DataState } from '../../lib/types';
/** One day's data: the ISO date key and its item count. */
export interface WeekStripDay {
    /** The date, e.g. '2026-11-27'. */
    date: string;
    /** How many items this day carries (drives the dots / count — or, with
     *  the manage header on, ONE dot per day, no counts: ن-خ25's dots). */
    items?: number;
    /** MANAGE 3.9 (ن-خ25): per-day dot flag — when the header is on, a
     *  true day draws ONE dot regardless of count. */
    dots?: boolean;
}
export interface WeekStripProps extends Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'onChange'> {
    /** The 7 days of the visible week, in order from weekStart. */
    items: readonly WeekStripDay[];
    /** The selected day's date key (ISO). */
    value?: string;
    /** Today's date key (ISO) — the today ring applies to it. */
    today?: string;
    /** 0 (Sunday) per the owner decision; drives nothing here (the caller
     *  orders `items`), kept for the unified vocabulary (م-خ1). */
    weekStart?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    /** Fires with the pressed day's date key. */
    onChange?: (date: string) => void;
    /** Loading: the day cells render, the dots do not (§3.2 item 4). */
    state?: DataState;
    /** MANAGE 3.9 (ن-خ25): the tracker header — a touch-min row on
     *  surface above the cells: the back IconButton («الأسبوع السابق»),
     *  the month label («11/2026», label-strong inside a text Button that
     *  opens the DatePicker jump), «اليوم» (text Button), the forward
     *  IconButton («الأسبوع التالي»). All the handlers are the app's. */
    header?: {
        /** The month label from formatPeriod month («11/2026»). */
        readonly monthLabel: string;
        /** The month's screen-reader name («تشرين الثاني 2026»). */
        readonly monthSr?: string;
        /** The prev-week press. */
        readonly onPrev?: () => void;
        /** The next-week press. */
        readonly onNext?: () => void;
        /** The «اليوم» press — jumps to the current week. */
        readonly onToday?: () => void;
        /** The month-label press — opens the DatePicker jump. */
        readonly onMonthPress?: () => void;
        /** True when the CURRENT week is displayed: «اليوم» disables (ق2). */
        readonly isCurrentWeek?: boolean;
    };
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
