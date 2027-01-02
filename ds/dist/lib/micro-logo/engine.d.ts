/**
 * engine.ts — رياضيات الحركة وحدها: زمنٌ يدخل، وشكلٌ يخرج.
 * لا DOM هنا ولا React. الأرقام كلها من values.ts، وما بقي
 * هندسة القطعة نفسها كما في ملف الشعار.
 */
import type { MicroLogoOpeningMotion, MicroLogoSymbolMotion } from './types';
/** شبكة الرمز كما في الملف: 192، القطعة 116×64، والفجوة 12. */
export declare const GRID = 192;
export interface Piece {
    x0: number;
    y0: number;
    x1: number;
    y1: number;
    dx: number;
    dy: number;
    hidden: boolean;
}
/** 0 العليا، 1 اليمنى (التراكوتا)، 2 السفلى، 3 اليسرى. */
export interface LogoState {
    pieces: [Piece, Piece, Piece, Piece];
    /** الخط حول الرمز أثناء الاستماع. */
    ring: {
        gap: number;
        opacity: number;
    };
    /** ضوء ينتقل بين القطع (بديل «يفكر» الهادئ). -1 = لا ضوء. */
    lit: number;
    /** ضوء على القطع كلها (بديل «يستمع» الهادئ). */
    glow: number;
    opacity: number;
}
export interface Point {
    x: number;
    y: number;
    k: number;
}
export declare function restState(): LogoState;
export declare const clamp: (v: number, lo?: number, hi?: number) => number;
export declare const seg: (t: number, at: number, ms: number) => number;
export declare const mix: (a: number, b: number, p: number) => number;
export declare const easeOut: (p: number) => number;
export declare const easeIn: (p: number) => number;
export declare const easeBoth: (p: number) => number;
export declare const settle: (p: number, turns?: number) => number;
/** مركز الفراغ: مكان نقطة «جواب غير مقروء». */
export declare function voidCenter(s: LogoState): {
    x: number;
    y: number;
};
export declare function isRestPiece(q: Piece): boolean;
/** مسار قطعة أثناء الحركة: زواياها هي زوايا الملف (36 و8 و8 و12). */
export declare function piecePath(q: Piece): string;
/** الخط حول الرمز: إطاره الخارجي نفسه، أوسع بمقدار gap. */
export declare function ringPath(gap: number): string;
/** من شكل إلى شكل: هكذا لا تقفز حركة قُطعت في منتصفها. */
export declare function blendState(a: LogoState, b: LogoState, p: number): LogoState;
/** حركات الرمز في مكانه، عدا الاستماع (له ذاكرة: createListener). */
export declare function symbolState(motion: MicroLogoSymbolMotion, t: number): LogoState;
/** متى تنتهي كل حركة وحدها. ما ليس هنا يبقى حتى يغيّره التطبيق. */
export declare function motionEnd(motion: MicroLogoSymbolMotion): number | null;
/** متى يثبت الشكل، فلا حاجة لرسم إطار جديد. null = مستمرة. */
export declare function motionStill(motion: MicroLogoSymbolMotion): number | null;
/** زمن الالتحام بالشكل السابق. */
export declare const joinMs: (motion: MicroLogoSymbolMotion) => number;
export interface Listener {
    step(dt: number, level: number): void;
    state(calm: boolean): LogoState;
}
export declare function createListener(): Listener;
/** التراكوتا تقود، وكل قطعة تلحق التي قبلها بلا تراكب، ثم تتراصّ. */
export declare function flight(a: Point, b: Point, t: number, ms: number, s: LogoState): Point;
/** آخر أثر للانتقال على القطع. */
export declare const flightEnd: (ms: number) => number;
export interface OpeningFrame {
    symbol: LogoState;
    /** الاسم: إزاحته بوحدة لوحته، وما يُخفى منه من اليسار بالمئة. */
    name: {
        shift: number;
        hidden: number;
        opacity: number;
        dots: number;
        behind: boolean;
    };
    /** ظهور الصفحة تحت الشعار، من 0 إلى 1. */
    page: number;
}
export declare const departAt: (motion: MicroLogoOpeningMotion) => number;
export declare const openTravelMs: (motion: MicroLogoOpeningMotion) => number;
export declare function openingFrame(motion: MicroLogoOpeningMotion, t: number): OpeningFrame;
