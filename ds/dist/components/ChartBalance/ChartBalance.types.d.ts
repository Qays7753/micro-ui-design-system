/**
 * ChartBalance.types.ts — هل زاد معي أم نقص؟ دخل مقابل خرج.
 * النموذج المعتمد: 2-finance-week (W01 إلى W08).
 */
import type { HTMLAttributes, Ref } from 'react';
import type { ChartNumber, ChartReaderWords } from '../../lib/chart-kit/index';
export interface ChartBalanceSide extends ChartNumber {
    /** الاسم تحت الميزان: «دخل»، «خرج». */
    name: string;
    /** اللون. الافتراضي: الدخل `money-in`، والخرج `money-out`. */
    color?: string;
}
export interface ChartBalanceCenter {
    /** الكلمة: «زاد معك»، أو «نقص معك»، أو «لا زاد ولا نقص». */
    label: string;
    /** الفرق جاهزاً من التطبيق، بلا إشارة: «158.000». `null`: ناقص، يظهر «—». */
    text: string | null;
    unit?: string;
    /** لون الفرق. الافتراضي `text-primary`. */
    color?: string;
}
/** سهم إلى فترة أخرى. */
export interface ChartBalanceStep {
    /** «الأسبوع السابق»، «الأسبوع التالي». */
    label: string;
    onPress: () => void;
    disabled?: boolean;
}
/** MICRO-R7 (2/09-week-and-month §أ): رجوع الأسبوع الحي — حين تُمرَّر
 *  يصير وسط الرأس كله زراً (العنوان والتاريخ) وتظهر كلمة الرجوع بعد
 *  التاريخ. مرّرها فقط حين back > 0. */
export interface ChartBalanceReturn {
    /** الكلمة الظاهرة بعد التاريخ: «ارجع». */
    label: string;
    /** ما يسمعه القارئ مع العنوان: «ارجع لهذا الأسبوع». */
    srLabel: string;
    onPress: () => void;
}
export interface ChartBalanceProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'>, ChartReaderWords {
    /** عنوان البطاقة: «هذا الأسبوع». */
    title: string;
    /** تحت العنوان: «22 إلى 28/11». */
    caption?: string;
    /** ما دخل. يبدأ من اليمين. */
    income: ChartBalanceSide;
    /** ما خرج. يبدأ من اليسار. */
    expense: ChartBalanceSide;
    /** وسط الميزان. */
    center: ChartBalanceCenter;
    /** مكان الوسط حين يكون الاثنان صفراً: «لا شيء مسجّل في هذا الأسبوع». */
    emptyText: string;
    /** كلمة الوسط حين تُخفى المبالغ: «زاد أو نقص». لا تقول أيهما أكبر. */
    hiddenCenterLabel: string;
    /** إخفاء المبالغ: «••••»، والميزان رمادي كله. */
    hidden?: boolean;
    previous?: ChartBalanceStep;
    next?: ChartBalanceStep;
    /** MICRO-R7 (2/09 §أ): الوسط يرجع — انظر ChartBalanceReturn. */
    onReturn?: ChartBalanceReturn;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLElement>;
}
