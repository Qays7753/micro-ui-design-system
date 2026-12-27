/**
 * ListingStatusBadge.types.ts — props of the listing status badge
 * (BATCH2-SPECS §5.7, open per 17-item-6).
 *
 * A listing's moderation status in the SUPPLIER's list and detail:
 * «قيد المراجعة» (waiting), «معتمد» (done), «مرفوض» (problem) — a
 * rejection ALWAYS carries its reason caption under the row/card (ق1).
 * The market grid for browsers is NOT this (they only see approved).
 */
import type { HTMLAttributes, Ref } from 'react';

/** The three moderation states of the closed library shape. */
export type ListingStatus = 'waiting' | 'done' | 'rejected';

/**
 * Market §2.1.10 (A9): the nine listing states with their tone and icon
 * (Phosphor) — the LABELS are the app's words (the market's 3.1 table);
 * the caption under the badge rides for the four that carry a reason
 * (ق1 of §5.7 stays).
 */
export type ListingMarketState =
  | 'draft'            /* مسودة — neutral، PencilSimple */
  | 'inReview'         /* قيد المراجعة — info، HourglassSimple */
  | 'needsEdits'       /* يحتاج تعديلاً — waiting، NotePencil */
  | 'rejected'         /* مرفوض — problem، XCircle */
  | 'published'        /* منشور — done، CheckCircle */
  | 'needsAvailability' /* يحتاج تأكيد التوفر — waiting، ClockCountdown */
  | 'hiddenUnconfirmed' /* مخفي لعدم التأكيد — waiting، EyeSlash */
  | 'paused'           /* موقوف — neutral، PauseCircle */
  | 'pausedByAdmin';   /* موقوف من الإدارة — problem، Prohibit */

export interface ListingStatusBadgeProps extends HTMLAttributes<HTMLDivElement> {
  /** The moderation state — required when `state` is not passed (one of
   *  the two shape keys is mandatory; the component guards). */
  tone?: ListingStatus;
  /** Market §2.1.10 (A9): one of the nine listing states — renders the
   *  state's tone + icon (the label comes from the app through `label`).
   *  Mutually exclusive with the three-tone `tone` by convention: pass
   *  `state` INSTEAD of `tone` for the market's own states. */
  state?: ListingMarketState;
  /** The app's state label («مسودة») — required with `state`. */
  label?: string;
  /** The rejection reason — REQUIRED with rejected (ق1). */
  caption?: string;
  /** React 19 ref-as-prop on the root element. */
  ref?: Ref<HTMLDivElement>;
}
