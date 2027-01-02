import type { Ref, RefObject } from 'react';
import type { MicroLogoMotion, MicroLogoPlace } from '../../lib/micro-logo';
export type { MicroLogoMotion, MicroLogoOpeningMotion, MicroLogoPlace, MicroLogoSnapshot, MicroLogoSymbolMotion, } from '../../lib/micro-logo';
export interface MicroLogoProps {
    /** symbol الرمز وحده، وlockup الرمز والاسم. */
    shape?: 'symbol' | 'lockup';
    /** أي حركة. تغييرها يبدأ الجديدة من الشكل الحالي بلا قفزة. */
    motion?: MicroLogoMotion;
    /** العرض: عرض الرمز نفسه، أو عرض لوحة الشعار كلها مع الاسم. */
    size?: number;
    /** يبدأ الرمز من هذا المكان وينتقل إلى مكانه مع بداية الحركة. */
    from?: MicroLogoPlace;
    /** لحركات open-* وحدها: الرمز الهدف في الشريط العلوي. */
    to?: MicroLogoPlace;
    /**
     * لحركتي open-first وopen-return: ابدأ من صورة البدء الثابتة (الشعار كاملاً)
     * وأخفها بهدوء قبل الحركة، فلا قفزة بينهما.
     */
    splash?: boolean;
    /** غيّره لتعيد الحركة نفسها من أولها. */
    run?: number | string;
    /** إيقاف مؤقت: تقف في مكانها، وتكمل منه. */
    paused?: boolean;
    /** مستوى الصوت من 0 إلى 1 لحركة listen: رقم، أو دالة تُقرأ في كل إطار. */
    level?: number | ((elapsedMs: number) => number);
    /** نقطة «جواب غير مقروء» في مركز الرمز. */
    unread?: boolean;
    /** انتهت الحركة وحدها. وتصل 'none' حين يكتمل الإنهاء بسلاسة. */
    onEnd?: (motion: MicroLogoMotion) => void;
    /** تقليل الحركة. إن لم تُحدد، يُقرأ إعداد الجهاز. */
    reduced?: boolean;
    /** للاختبار والمقارنة: يثبّت الحركة عند هذه اللحظة (ms من بدايتها). */
    at?: number;
    /** للتجربة: 0.25 = ربع السرعة. */
    rate?: number;
    /** اسم لقارئ الشاشة. بلا اسم يكون الشعار زينة مخفية عنه. */
    label?: string;
    className?: string;
    ref?: Ref<HTMLSpanElement>;
}
export interface MicroLogoTipProps {
    /** ظاهر أم لا. يظهر بعد حركة الزر بقليل. */
    open: boolean;
    /** الزر الذي يشير إليه. */
    anchor: RefObject<Element | null>;
    title: string;
    children: React.ReactNode;
    /** أي ضغطة على الشاشة، أو انتهت مدته. الضغطة نفسها تصل إلى هدفها. */
    onDismiss: () => void;
    reduced?: boolean;
    at?: number;
}
export interface MicroLogoWriteProps {
    /** false: النص مخفي ينتظر. true: يُكتب مرة، ثم يبقى. */
    play: boolean;
    children: React.ReactNode;
    onEnd?: () => void;
    paused?: boolean;
    reduced?: boolean;
    at?: number;
    rate?: number;
    className?: string;
}
