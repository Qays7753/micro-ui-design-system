/**
 * DecisionCard.types.ts — props of the listing decision sheet
 * (BATCH2-SPECS §6.2).
 *
 * The reviewer's decision on a listing: a 92% Sheet with the listing
 * preview as the shopper will see it (the app passes its own
 * ListingCard + PriceTierTable node), the «قبل الاعتماد» check items
 * from the app, and the ActionBar's ONE primary «اعتمد العرض» —
 * disabled until every item is checked, its reason above it bound
 * through aria-describedby — with the text «ارفض العرض» that swaps the
 * sheet's content (no third sheet) to the reject form: ready reason
 * chips (multi) + the required-if-no-chip «سبب الرفض» + «أرسل الرفض».
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** The decision payload the app receives on change. */
export interface DecisionDetails {
    /** The chosen ready reasons' values (the reject form). */
    readonly reasons: readonly string[];
    /** The free-text reason (the reject form). */
    readonly text: string;
}
export interface DecisionCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'items'> {
    /** The checks and the ready reject reasons — both from the app
     *  (question 11, «لا قوائم ثابتة داخل المكوّن»). */
    items: {
        /** The «قبل الاعتماد» check lines. */
        readonly checks: readonly string[];
        /** The ready reject reasons (chips, multi-select). */
        readonly reasons: readonly string[];
    };
    /** The listing preview as the shopper sees it — the app's own
     *  ListingCard + PriceTierTable node, rendered at the container's
     *  width. */
    preview?: ReactNode;
    /** 'sending' puts the bar's primary in the loading state (§6.2 item 4). */
    state?: 'idle' | 'sending';
    /** Fires when the reject form is requested (the bar's text action) —
     *  the app may remount its specimen instead of letting the content swap
     *  (the lab's press-stable discipline; the swap stays the default). */
    onRetry?: () => void;
    /** Fires when the sheet closes (drag, scrim, X — the honest close). */
    onDismiss: () => void;
    /** Fires with the decision the moment it is sent: 'approve' when every
     *  check is on, 'reject' with the chosen reasons and the text. */
    onChange?: (decision: 'approve' | 'reject', details: DecisionDetails) => void;
    /** React 19 ref-as-prop on the sheet's root. */
    ref?: Ref<HTMLDivElement>;
}
