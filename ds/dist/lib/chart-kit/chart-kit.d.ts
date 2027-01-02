import type { ReactNode, RefObject } from 'react';
import './chart-kit.css';
/** رقم كما يصل من التطبيق. `value` للشكل وحده، و`text` هو ما يُقرأ. */
export interface ChartNumber {
    /** الرقم الخام، لحجم الرسم فقط. `null`: رقم ناقص، يظهر «—». */
    value: number | null;
    /** النص الجاهز من التطبيق: «1,240». المكوّن لا يحسب ولا ينسّق. */
    text: string;
    /** الوحدة بعد الرقم: «د». تُترك للأعداد. */
    unit?: string;
}
/** كلمتان لقارئ الشاشة وحده، مشتركتان في الرسوم الأربعة. */
export interface ChartReaderWords {
    /** مكان المبلغ المخفي. الافتراضي «المبلغ مخفي». */
    hiddenLabel?: string;
    /** مكان الرقم الناقص. الافتراضي «غير معروف». */
    missingLabel?: string;
}
export declare const HIDDEN_LABEL: string;
export declare const MISSING_LABEL: string;
interface ChartFigureProps extends Required<ChartReaderWords> {
    text: string;
    unit?: string;
    missing: boolean;
    hidden: boolean;
    /** يصغّر الفلس بعد النقطة (رسم الميزان وحده). */
    smallFils?: boolean;
    /** نقاط أقل مكان النسبة المخفية. */
    shortMask?: boolean;
}
export declare function ChartFigure({ text, unit, missing, hidden, hiddenLabel, missingLabel, smallFils, shortMask, }: ChartFigureProps): import("react").JSX.Element;
/**
 * ROUND-FIX B5 (R4/2): the chart's own title — the ANSWER the chart gives
 * («مبيعات الأسبوع: 1,400 د، أعلى يوم الخميس») — in the approved place
 * around the chart: the head line ABOVE it, one block, 16 before the
 * chart. It wraps on as many lines as it needs and is never clamped
 * (the retired ChartCard cut it after two lines on the 200% font). A
 * string title is isolated (its digits) and read before the chart's own
 * words; a node title owns its spans.
 */
export declare function ChartTitle({ label }: {
    label: ReactNode;
}): import("react").JSX.Element;
/**
 * ROUND-FIX B4 (R4/3): how many axis labels a chart shows when its text
 * is wider than one slot — «أظهر رقماً ويخفي الذي يليه حين لا يتسع
 * المكان»: `alternate` (every other label) while the text fits in TWO
 * slots, then `ends` (the first and the latest only) when it does not.
 * A text that fits its slot shows `all`.
 */
export declare function labelModeFor(textWidth: number, slotWidth: number): 'all' | 'alternate' | 'ends';
/** Whether the axis label at `index` is hidden in a label mode. In
 *  `alternate` the count starts from the LATEST backwards (the latest
 *  always shows, the one before it hides, and so on), so two shown labels
 *  are never neighbours; in `ends` the first and the latest stay. */
export declare function labelHidden(mode: 'all' | 'alternate' | 'ends', index: number, latest: number): boolean;
/** 4-dashboard §4.4 (ROUND-FIX ب4): the axis top — the smallest rounded
 *  figure (1, 2, 2.5 or 5 × 10ⁿ) at or above `max`, so the tallest bar
 *  stays under the top line and the middle is its honest half. */
export declare function axisCeiling(max: number): number;
/**
 * `seen`: الرسم ظهر مرة، فتبدأ حركة الدخول. و`onScreen`: ظاهر الآن،
 * فتتحرك الأمواج. بلا IntersectionObserver كلاهما صحيح من البداية.
 */
export declare function useOnScreen(ref: RefObject<HTMLElement | null>): {
    seen: boolean;
    onScreen: boolean;
};
/** يجمع أسماء CSS، ويهمل الفارغ. */
export declare function names(...list: Array<string | false | null | undefined>): string;
/**
 * خ92 (قرار المالك 2027-01-02): شارة اللمس داخل الشاشة عند الطرفين —
 * تُقاس بعد كل ظهور (المضيف يقرأ نتيجتها) وتُزاح بخاصية `translate`
 * (مضافةً على تمركزها، لا تُبدله) حتى تدخل كاملة داخل صندوق الرسم.
 * شارة أضيق من الصندوق تُترك مكانها، وأوسع منه تُلصق بأوله.
 */
export declare function keepInside(el: HTMLElement, box: HTMLElement): void;
export {};
