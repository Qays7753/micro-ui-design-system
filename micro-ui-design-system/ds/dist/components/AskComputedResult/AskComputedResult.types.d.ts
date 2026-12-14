/**
 * AskComputedResult.types.ts — props of the computed-number answer
 * (BATCH2-SPECS §7.5).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AskComputedResultProps extends Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'items' | 'onChange'> {
    /** The metric's label («مبيعات الأسبوع»). */
    label: string;
    /** The computed number — number-lg through MetricSmall. */
    value: string;
    /** The number's source — REQUIRED (ق1: no source, no rendering). */
    items: {
        /** The way line («مجموع حركات «داخل» من 23/11 إلى 29/11»). */
        readonly caption: string;
        /** The source rows — the app's MovementRow (or sibling) nodes. */
        readonly rows: readonly ReactNode[];
    };
    /** The unit («د») on the number's baseline. */
    trailing?: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
