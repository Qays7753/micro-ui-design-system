/**
 * AskComputedResult.types.ts — props of the computed-number answer
 * (BATCH2-SPECS §7.5).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyDirection } from '../../lib/format-money';
import type { StatementSection } from '../Statement/index';
import type { AskPoint } from '../AskPoints/index';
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
        /** ASK-2 (البند 1): طريقة الحساب خطوة خطوة، بصفوف `Statement`:
         *  «المبيعات»، «ناقص المصاريف»، ثم المجموع. قسم لكل رقم في الجملة. */
        readonly lines?: readonly StatementSection[];
        /** عدد العمليات كلها، بجانب عنوانها. */
        readonly count?: number;
        /** «عرض الكل» تحت أول خمس عمليات. */
        readonly onMore?: () => void;
        /** ما قد ينقص الرقم، ولكل سطر زر لإكماله. */
        readonly incomplete?: readonly AskPoint[];
    };
    /** ASK-2: `big` الرقم الكبير وزره (الافتراضي، لـ«ماذا لو»). `link` الزر
     *  وحده، والرقم داخل جملة الجواب. `open` الرقم الكبير وحسابه وعملياته
     *  ظاهرة في المحادثة، للاعتراض على رقم. */
    variant?: 'big' | 'link' | 'open';
    /** The unit («د») on the number's baseline. */
    trailing?: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
