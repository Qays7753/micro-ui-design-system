/**
 * motion/useLiveExpiry.ts — ح23 «الوقت الحي» (الملحق §5-ب): `QuoteCard`
 * يبقى بوقت مطلق «ينتهي 1:00 م» — **لا عدّاد ثوانٍ ولا دقائق متحرك**.
 *
 * الفحص كل `time.tick` 60000 **محاذى لبداية الدقيقة** + عند كل
 * `visibilitychange` إلى ظاهر — لا حلقة زمن ولا تحديث أسرع من دقيقة.
 * ما يتغير عند الفحص:
 *  - قبل الانتهاء بـ60 دقيقة أو أقل: تظهر شارة `waiting` «ينتهي قريباً»
 *    (تلاشٍ xs 120).
 *  - عند الانتهاء: الحالة «انتهى» neutral والأزرار تختفي (exit.sm 120).
 *
 * ق1 المقاسة بساعة مصطنعة: الشارة في أول فحص بعد T−60، والحالة في أول
 * فحص بعد T. عند النقل: الخطاف ينتقل إلى ds/src/motion.
 */

import { useCallback, useEffect, useState } from 'react';
import { MOTION } from './tokens';

export type LiveExpiryPhase = 'plenty' | 'soon' | 'expired';

export interface LiveExpiryApi {
  phase: LiveExpiryPhase;
  /** فحص يدوي (الساعة المصطنعة في الاختبارات تدفع الزمن ثم هذا). */
  recheck: () => void;
  /** ms حتى الفحص التالي المحاذى لبداية الدقيقة (للاختبارات). */
  nextTickInMs: number;
}

function nextMinuteAligned(now: number): number {
  const msIntoMinute = now % MOTION.time.tick;
  return MOTION.time.tick - msIntoMinute;
}

export function useLiveExpiry(expiresAt: number): LiveExpiryApi {
  const [phase, setPhase] = useState<LiveExpiryPhase>('plenty');
  const [nextIn, setNextIn] = useState<number>(MOTION.time.tick);
  const [tick, setTick] = useState(0);

  const recheck = useCallback(() => setTick((v) => v + 1), []);

  // كل فحص: يُحسب الطور من الساعة، ثم يُجدول الفحص التالي **محاذى
  // لبداية الدقيقة** (الممنوع: حلقة زمن أو تحديث أسرع من دقيقة). السلسلة
  // ذاتية الإغلاق في المؤقتات (لا تعتمد إعادة تشغيل التأثير فلا تتجمد
  // بين دفعات React)، والحساب في ردود المؤقتات لا في الرسم.
  useEffect(() => {
    let chain = 0;
    const step = () => {
      const remaining = expiresAt - Date.now();
      setPhase(remaining <= 0 ? 'expired' : remaining <= 60 * 60 * 1000 ? 'soon' : 'plenty');
      const wait = nextMinuteAligned(Date.now());
      setNextIn(wait);
      chain = window.setTimeout(step, wait);
    };
    chain = window.setTimeout(step, 0);
    return () => window.clearTimeout(chain);
  }, [expiresAt, tick]);

  // عند العودة إلى الظاهر: فحص فوري (بلا حلقة زمن).
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'visible') recheck();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [recheck]);

  return { phase, recheck, nextTickInMs: nextIn };
}
