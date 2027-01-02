/** MicroLogoFirst.types.ts — أول دخول إلى التطبيق (MICRO-R7، النقطة 1). */
import type { RefObject } from 'react';
export interface MicroLogoFirstProps {
    /** الشعار الثابت في الشاشة الأولى: الرمز عند حافته اليمنى، وفي وسط ارتفاعه.
     *  تخفيه الحركة وهي تعمل، ثم تكشف الاسم فيه. */
    to: RefObject<HTMLElement | null>;
    /** انتهت الحركة، أو تخطاها المستخدم. أزل المكوّن هنا. */
    onEnd: () => void;
    /** iPhone: ابدأ بإخفاء صورة البدء الثابتة (الشعار كاملاً). */
    splash?: boolean;
    /** تقليل الحركة. إن لم تُحدد، يُقرأ إعداد الجهاز. */
    reduced?: boolean;
    /** للاختبار: يثبّت الحركة عند هذه اللحظة (ms). */
    at?: number;
    /** للتجربة: 0.25 = ربع السرعة. */
    rate?: number;
}
