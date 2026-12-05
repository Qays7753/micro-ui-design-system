/**
 * DriverApprovalCard.types.ts — props of the driver approval sheet
 * (BATCH2-SPECS §6.3).
 *
 * The reviewer's decision on a driver: a 92% Sheet with the header
 * (mark 64, the name title-section, the region caption), the driver's
 * data rows (the app passes its own node — KeyValueList is a phase-4
 * piece that arrives at the merge), and the ActionBar's ONE primary
 * «اعتمد السائق» with the text «ارفض» that swaps the content to the
 * same reject form as DecisionCard.
 */
import type { ReactNode, Ref } from 'react';
import type { HTMLAttributes } from 'react';
import type { DecisionDetails } from '../DecisionCard/index';
export interface DriverApprovalCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'items' | 'caption'> {
    /** The ready reject reasons — from the app (no fixed lists). */
    items: {
        /** The ready reject reasons (chips, multi-select). */
        readonly reasons: readonly string[];
    };
    /** The driver's name — the header's title-section. */
    label: string;
    /** The driver's region — the header's caption. */
    caption: string;
    /** The driver's data rows node — the app composes its KeyValueList
     *  here (the library's KeyValueList lands at the merge). */
    details?: ReactNode;
    /** The mark's content: a letter string or an icon node (lg = 64). */
    leading?: ReactNode;
    /** 'sending' puts the bar's primary in the loading state (§6.3 item 4). */
    state?: 'idle' | 'sending';
    /** Fires when the reject form is requested (the bar's text action) —
     *  the app may remount its specimen instead of letting the content swap
     *  (the lab's press-stable discipline; the swap stays the default). */
    onRetry?: () => void;
    /** Fires when the sheet closes (drag, scrim, X — the honest close). */
    onDismiss: () => void;
    /** Fires with the decision the moment it is sent (§6.3 item 4). */
    onChange?: (decision: 'approve' | 'reject', details: DecisionDetails) => void;
    /** React 19 ref-as-prop on the sheet's root. */
    ref?: Ref<HTMLDivElement>;
}
