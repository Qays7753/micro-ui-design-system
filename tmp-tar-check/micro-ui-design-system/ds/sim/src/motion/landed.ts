/**
 * motion/landed.tsx — ح26 «وصل هنا» (الملحق §5-ج): الصف الذي أثّر عليه
 * الحفظ يُضاء مرساةً واحدة بعد إغلاق الورقة — بترتيب §6.2-5 ت11:
 * `landed` يبدأ **بعد `onSaveShown` ثم `onClosed`** (لا مع الحفظ).
 *
 * المكتبة تملك الإضاءة وحدها (الجزء 2ج2، 24/12/2026 — حُسم بالتاريخ:
 * القرار 20 في DESIGN-STANDARD-4.0 (2026-12-11) أحدث من قيمة الملحق
 * ح26 (2026-11-28): اللون brand-signal-tint) — mds-landed-hold/
 * mds-landed-fade بصفة data-ds-landed على الصف نفسه، بالقيمتين
 * المتتاليتين (ثبات ثم تلاشٍ) من الرموز: فريكونت 200+600 ورير
 * 400+800 وتقليل الحركة 1000+150. شيم المحاكاة القديمة حُذفت.
 *
 * هذا الملف أدوات التطبيق (تبقى مثالًا عند النقل):
 *  - `landedTotalMs(kind, reduced)`: المدة الكلية (ثبات + تلاشٍ) لإعادة
 *    الخاصية إلى false عند `onLandedEnd` (ت11).
 *  - `useLandedTimer(active, kind, onEnd)`: يجدول النهاية ما دام active —
 *    مرجع الاستدعاء يُحدَّث في تأثير لا في الرسم (react-hooks).
 *
 * التكرار يقلل الحركة (3.6): المحاكاة تستعمل `frequent` افتراضيًا —
 * إضاءة تجيء بعد كل حفظ؛ `rare` متاحة للمختبر والقسم 10.
 */

import { useEffect, useRef, useState } from 'react';
import { MOTION } from './tokens';

export type LandedKind = 'frequent' | 'rare';

/** المدة الكلية للإضاءة (ثبات + تلاشٍ) بحسب المستوى — مبنية من الرموز. */
export function landedTotalMs(kind: LandedKind, reduced: boolean): number {
  if (reduced) return MOTION.landed.reduced.hold + MOTION.landed.reduced.fade;
  const spec = MOTION.landed[kind];
  return spec.hold + spec.fade;
}

/** يُطلق `onEnd` بعد اكتمال الإضاءة — لحظة `onLandedEnd` (ت11). */
export function useLandedTimer(active: boolean, kind: LandedKind, onEnd: () => void): void {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const endRef = useRef<() => void>(() => undefined);
  useEffect(() => {
    endRef.current = onEnd;
  }, [onEnd]);

  useEffect(() => {
    if (!active) return undefined;
    const total = landedTotalMs(kind, reduced);
    const t = window.setTimeout(() => endRef.current(), total);
    return () => window.clearTimeout(t);
  }, [active, kind, reduced]);
}
