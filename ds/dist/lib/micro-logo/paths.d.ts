/**
 * paths.ts — مسارات الشعار حرفاً بحرف من ملفي الشعار الأصليين
 * (micro-symbol وmicro-logo-arabic). لا تُعدَّل.
 */
/** قطعة الرمز. القطع الأربع هي نفسها، مدارة 0 و90 و180 و270. */
export declare const MODULE_PATH = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
/** أماكن الاسم والرمز داخل لوحة الشعار 1440×450، كما في الملف. */
export declare const LOCKUP: {
    readonly viewBox: "0 0 1440 450";
    readonly width: 1440;
    readonly height: 450;
    readonly frame: "translate(80 50) scale(1.041497)";
    readonly lettering: "translate(40 40.00)";
    readonly frameX: 80;
    readonly frameY: 50;
    readonly frameScale: 1.041497;
    readonly symbolX: 945;
    readonly symbolY: 52;
    readonly symbolScale: 1.270833;
};
export interface LetterPath {
    d: string;
    transform: string;
    /** نقطتا الياء. */
    dot?: true;
}
export declare const LETTERS: readonly {
    name: string;
    transform?: string;
    paths: readonly LetterPath[];
}[];
