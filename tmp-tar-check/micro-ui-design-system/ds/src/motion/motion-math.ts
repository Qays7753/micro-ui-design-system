/**
 * motion/motion-math.ts — قاعدة الإفلات (الملحق §3.5-3) بالأرقام
 * الحرفية من الرموز. منقولة كما هي من المحاكاة (جرد النقل ح38 —
 * TRANSFER-CLEANUP): كانت في `ds/sim/src/motion/motionMath.ts` قبل
 * الجزء 5ج، لأن useSwipeAction تعتمد عليها والمكتبة لا تستورد من المحاكاة.
 */

import { MOTION } from './tokens';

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
export function releaseDuration({ distanceLeft, distanceFull, velocityPxMs, baseMs }: ReleaseInput): number {
  const speed = Math.abs(velocityPxMs);
  const { 'release-min': min, 'release-max': max, 'velocity-floor': floor, 'release-slope': slope } = MOTION.gesture;
  if (speed >= floor && distanceLeft > 0) {
    const byVelocity = Math.round((slope * distanceLeft) / speed);
    return Math.min(max, Math.max(min, byVelocity));
  }
  if (distanceFull <= 0) return Math.max(min, Math.round(baseMs));
  const byRatio = Math.round((baseMs * Math.min(1, Math.max(0, distanceLeft / distanceFull))));
  return Math.max(min, byRatio);
}
