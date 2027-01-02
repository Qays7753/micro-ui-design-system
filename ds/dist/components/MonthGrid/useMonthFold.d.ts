import type { MonthGridFoldHandle } from './MonthGrid.types';
export interface UseMonthFoldOptions {
    /** The grid's fold handle — the same ref passed to MonthGrid's
     *  foldRef. */
    grid: React.RefObject<MonthGridFoldHandle | null>;
    /** The horizontal swipe's step while the month is OPEN: ±1 month
     *  (the screen applies ج3's own rule). */
    onMonthStep?: (delta: 1 | -1) => void;
    /** The horizontal swipe's step while folded to the week: ±7 days. */
    onWeekStep?: (delta: 1 | -1) => void;
    /** The page's scroller — the window by default (the sim's own single
     *  scroller, ت7). Injectable for hosts with a local scroller. */
    scroller?: () => HTMLElement | null;
}
export interface UseMonthFoldResult {
    /** The calendar sits at its folded (week) end — flips only at the
     *  boundary, so React re-renders on the mode change alone. */
    isWeek: boolean;
    /** The handle's press target: the page scrolls to the other end —
     *  animated at motion.duration.lg; reduced motion jumps (ب4). */
    toggle: () => void;
    /** Scroll the page to a fold end — 'week' the full fold, 'month'
     *  back to the top. ج3's snaps («إلى D الجديدة») ride 'auto'. */
    scrollTo: (end: 'week' | 'month', behavior?: 'auto' | 'animated') => void;
}
export declare function useMonthFold(options: UseMonthFoldOptions): UseMonthFoldResult;
