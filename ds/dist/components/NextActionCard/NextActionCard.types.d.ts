/**
 * NextActionCard.types.ts — DELIVERY 3.1 §2.1.3 (أ10) + §2.2.6's
 * suggestion section.
 *
 * The first thing under the ContextBar on the booking page: the
 * DriverApprovalStatus anatomy (badge, sentence, buttons) with the
 * optional suggestion section or the driver's balance block inside.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** One of the card's buttons: the primary (one max), the alternative
 *  decision (secondary full width), or the link («أرسل لسائق آخر»). */
export interface NextAction {
    /** The button's word(s). */
    readonly label: string;
    /** primary · secondary · text. */
    readonly variant?: 'primary' | 'secondary' | 'text';
    /** Fires the decision. */
    readonly onPress: () => void;
}
/** §2.2.6's open suggestion section — the decision pattern INSIDE the
 *  card, as a Well (no card-in-card). */
export interface SuggestionSection {
    /** «اقترح السائق تغيير الموعد.» body-strong. */
    readonly sentence: string;
    /** The two rows («الحالي» / «المقترح») — values are the app's nodes
     *  (Money for the price). */
    readonly rows?: ReadonlyArray<{
        label: string;
        value: ReactNode;
    }>;
    /** The responding side's «وافق» button (who must answer) — the
     *  suggesting side instead sees the sentence only. */
    readonly approve?: NextAction;
    /** The suggesting side's own sentence («اقترحت 5 د بدل 4 د.»). */
    readonly ownSentence?: string;
}
export interface NextActionCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** The StatusBadge's own props (label/tone/icon) — the card's head. */
    status: {
        label: string;
        tone: 'neutral' | 'waiting' | 'done' | 'problem' | 'info';
        icon?: ReactNode;
    };
    /**
     * ت8 (القرار 23, B3): the card's LABEL LINE — the card's own name
     * («الخطوة التالية»، or «بانتظار قرارك» when several await the
     * decision) in `brand-signal-text`† and `type.caption-strong`,
     * above the badge as the card's first line. Micro's terracotta
     * voice in the most important card of delivery (ت8's own reason).
     * No default — the card stays as it was (P7's screens that label
     * the section around the card pass it; the region name rides
     * `nextAction.region` as before).
     */
    label?: string;
    /** The sentence title-section text-primary (≤3 lines). */
    sentence: string;
    /** The explanation body text-secondary (optional). */
    explanation?: string;
    /** The suggestion section (2.2.6) or the driver's balance block —
     *  passed as nodes, rendered in the slot after the explanation. */
    children?: ReactNode;
    /** The primary button — ONE per card (ق1). */
    primary?: NextAction;
    /** The alternative decision (secondary full width) or the link. */
    secondary?: NextAction;
    /** The deadline line caption («ينتهي الرد بعد ساعتين»). */
    deadline?: string;
    /** saveState on the primary (the spinner after motion.pending). */
    saving?: boolean;
    /** The card's own density (driver buttons touch-driver at large). */
    density?: 'regular' | 'large';
    /** The skeleton state. */
    loading?: boolean;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLElement>;
}
