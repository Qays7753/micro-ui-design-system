/**
 * motion/skeletonGate.ts — ح28 «التحميل» (الملحق §5-ج): بوابة الهيكل
 * بأرقام الملحق حرفيًا —
 *  1. لا شيء قبل `skeleton.show-after` 300 (لا هيكل في DOM لطلب أسرع).
 *  2. بعده الهيكل يظهر (نبض المكتبة 1400 موجود أصلًا في Skeleton).
 *  3. يبقى الهيكل على الأقل `skeleton.min-visible` 500 من ظهوره.
 *  4. المحتوى يحل محله بتلاشٍ `skeleton.to-content` 200 بـmicro —
 *     الصنف في motion.css على الحاوي (`sim-skeleton-to-content`).
 *
 * الحالات الثلاث: 'hidden' (لا شيء)، 'skeleton' (الهيكل)، 'content'
 * (البيانات). البيانات قبل 300 تصل 'content' مباشرةً بلا هيكل أبدًا (ق1:
 * تصل بعد 200 → لا هيكل في DOM)؛ بعدها يظهر الهيكل من 300 ويبقى حتى
 * يكتمل حدّه الأدنى ثم يتنازل (ق2: تصل بعد 400 → الهيكل من 300 إلى 800
 * على الأقل).
 *
 * الآلة بمؤقتات نقية: كل setState داخل رد مؤقت لا في متن التأثير
 * (react-hooks)، والاشتقاق في الرسم يقرأ الحالة لا المراجع. عند النقل
 * ينتقل الخطاف كما هو إلى ds/src/motion.
 */

import { useEffect, useState } from 'react';
import { MOTION } from './tokens';

export type SkeletonPhase = 'hidden' | 'skeleton' | 'content';

export function useSkeletonGate(ready: boolean): SkeletonPhase {
  const [startAt] = useState(() => Date.now());
  const [phase, setPhase] = useState<SkeletonPhase>('hidden');
  const [shownAt, setShownAt] = useState<number | null>(null);

  // مرحلة الظهور: مؤقت إلى 300 من بداية الجولة — لا يُجدول إن اكتملت
  // البيانات قبلها (فلا يظهر هيكل أبدًا في DOM).
  useEffect(() => {
    if (phase !== 'hidden' || ready) return undefined;
    const wait = MOTION.skeleton['show-after'] - (Date.now() - startAt);
    const t = window.setTimeout(
      () => {
        setShownAt(Date.now());
        setPhase('skeleton');
      },
      Math.max(wait, 0),
    );
    return () => window.clearTimeout(t);
  }, [phase, ready, startAt]);

  // مرحلة التنازل: البيانات اكتملت وهياكل ظاهرة — يبقى حتى حدّه الأدنى
  // 500 من لحظة ظهوره ثم يتنازل (المؤقت يغطي الحالين: انتظار أو فوري).
  useEffect(() => {
    if (!ready || shownAt === null || phase !== 'skeleton') return undefined;
    const wait = MOTION.skeleton['min-visible'] - (Date.now() - shownAt);
    const t = window.setTimeout(() => setPhase('content'), Math.max(wait, 0));
    return () => window.clearTimeout(t);
  }, [ready, shownAt, phase]);

  // الاشتقاق: بيانات مكتملة وهياكل لم يظهر أصلًا → المحتوى فورًا.
  if (ready && shownAt === null) return 'content';
  return phase;
}
