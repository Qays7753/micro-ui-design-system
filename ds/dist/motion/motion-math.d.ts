/**
 * motion/motion-math.ts — قاعدة الإفلات (الملحق §3.5-3) بالأرقام
 * الحرفية من الرموز. منقولة كما هي من المحاكاة (جرد النقل ح38 —
 * TRANSFER-CLEANUP): كانت في `ds/sim/src/motion/motionMath.ts` قبل
 * الجزء 5ج، لأن useSwipeAction تعتمد عليها والمكتبة لا تستورد من المحاكاة.
 */
export interface ReleaseInput {
    /** المسافة المتبقية إلى الهدف (px، موجبة). */
    distanceLeft: number;
    /** المسافة الكاملة للحركة (px، موجبة). */
    distanceFull: number;
    /** سرعة الإفلات (px/ms، إشارتها اتجاه الحركة فقط). */
    velocityPxMs: number;
    /** المدة الأساسية للحركة كاملة (ms). */
    baseMs: number;
}
/** قاعدة الإفلات §3.5-3 بالأرقام الحرفية من الرموز. */
export declare function releaseDuration({ distanceLeft, distanceFull, velocityPxMs, baseMs }: ReleaseInput): number;
