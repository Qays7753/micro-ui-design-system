import type { RefObject } from 'react';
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
export declare const HIDDEN_LABEL = "\u0627\u0644\u0645\u0628\u0644\u063A \u0645\u062E\u0641\u064A";
export declare const MISSING_LABEL = "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641";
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
 * `seen`: الرسم ظهر مرة، فتبدأ حركة الدخول. و`onScreen`: ظاهر الآن،
 * فتتحرك الأمواج. بلا IntersectionObserver كلاهما صحيح من البداية.
 */
export declare function useOnScreen(ref: RefObject<HTMLElement | null>): {
    seen: boolean;
    onScreen: boolean;
};
/** يجمع أسماء CSS، ويهمل الفارغ. */
export declare function names(...list: Array<string | false | null | undefined>): string;
export {};
