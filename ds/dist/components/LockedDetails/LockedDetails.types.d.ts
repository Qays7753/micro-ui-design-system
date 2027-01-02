/**
 * LockedDetails.types.ts — props of the locked details block
 * (BATCH2-SPECS §1.20).
 *
 * For the UNSIGNED visitor, in place of the price, the tiers, and the
 * contact — inside a market listing's details. NEVER for project
 * permissions (that is PermissionNotice). Two sizes: `md` (the full
 * form in the details — the skeleton shapes, the locked icon 20, the
 * sentence, and the GoogleSignInSlot) and `sm` (the compact form in
 * ListingCard — the price-line shape and the locked icon 16 only, no
 * sentence, no button).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface LockedDetailsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
    /** sm = the compact form (ListingCard): the price-line shape and the
     *  locked icon 16 only — no sentence, no button (§1.20-2). md
     *  (default) = the full form (the details). */
    size?: 'sm' | 'md';
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
