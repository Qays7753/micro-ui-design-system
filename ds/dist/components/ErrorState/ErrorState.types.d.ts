/**
 * ErrorState.types.ts — props of the fetch-failure state
 * (BATCH2-SPECS §1.21).
 *
 * When fetching a screen's or a sheet's content fails. NEVER a save
 * failure (that is SaveState) and never a field error. Two modes:
 * `caption` present = previous data exists (the InlineBanner rides above
 * it — the data STAYS, criterion 1); no caption = the standalone block in
 * the content's place.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface ErrorStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The failure sentence — «لم تُحمَّل الصفحة. الاتصال انقطع.» and its
     *  gentler sibling come from the dictionary; the app passes its own
     *  through `label` when the domain names the object. */
    label?: string;
    /** The LAST-UPDATE line («آخر تحديث 10:42 ص») — PRESENT = previous data
     *  exists, so the component renders the neutral InlineBanner above it
     *  (§1.21-2) instead of the standalone block. */
    caption?: string;
    /** The 24 icon over the sentence — `offline` (the default) for a lost
     *  connection, `danger` for the rest (§1.21-2); in text-secondary. */
    leading?: ReactNode;
    /** Fires from «أعد المحاولة» (both modes); while `state="loading"` the
     *  button spins (§1.21-4). */
    onRetry?: () => void;
    /** idle · loading — loading = the retry is running (§1.21-4). */
    state?: 'idle' | 'loading';
    /** React 19 ref-as-prop on the component root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
