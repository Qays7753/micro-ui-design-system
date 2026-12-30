/**
 * AskComputedResult.types.ts — props of the computed-number answer
 * (BATCH2-SPECS §7.5).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyDirection } from '../../lib/format-money';
export interface AskComputedResultProps extends Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'items' | 'onChange'> {
    /** The metric's label («مبيعات الأسبوع»). */
    label: string;
    /** The computed number — number-lg through MetricSmall. */
    value?: string;
    /** MICRO-R8: كلمة مكان الرقم («قادم»). تظهر بمقاس الرقم، ولا وحدة معها. */
    word?: string;
    /** MICRO-R8: فعل مكان «كيف حُسبت؟» («افتح الطلب»). مع `word` وحدها. */
    action?: {
        label: string;
        onPress: () => void;
    };
    /** The value's money meaning (القرار 85 §2.6/§8): the «اسأل» result's
     *  number takes the meaning's color — in green / out petrol /
     *  transfer terracotta / loss red; omitted keeps the ordinary ink
     *  (§2.6: «إن لم يُعرف المعنى فعادي»). The value arrives formatted;
     *  the sign rule is the caller's (no «+», «−» below zero alone). */
    direction?: MoneyDirection;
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
