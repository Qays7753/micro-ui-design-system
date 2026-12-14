/**
 * motion/toastMotion.ts — ح27 `Toast` (الملحق §5-ج): الدخول opacity 0→1
 * و`translateY(16px) → 0` في `toast.in` 200 بـmicro، والخروج opacity 1→0
 * في `toast.out` 120 بـexit — والبقاء 3000 (مع «تراجع» 5000 كما في 23.12،
 * وحدّه يملكه المستدعي).
 *
 * تعارض 13 (مسجَّل): `Toast.css` للمكتبة بلا حركة دخول أو خروج أصلًا —
 * الشيم في motion.css تضيف دخولًا على `.mds-toast` داخل نطاق الحركة،
 * والخروج هنا: `useToastExit` يعيد `[visible, closing, dismiss]` —
 * `dismiss` يبدأ طور الإغلاق (الصنف `sim-toast--closing`) ثم يزيل بعد
 * `toast.out` 120؛ في jsdom الحدث لا يوجد فالمؤقت هو المسار نفسه.
 *
 * الاستعمال بعد الحفظ **محذوف** (§6.2-4: بلا Toast بعد الحفظ — ح40
 * يكفي)؛ يبقى لاستعمالات أخرى: تلميح المحتوى المقفول، وإتمام مهمة
 * الجولة (ت15 صارت «بلا Toast بعد الحفظ»).
 *
 * الاستبدال (23.12): الجديد يخرج القديم — المستدعي يستبدل النص ويُبقي
 * المركّب (إعادة تركيب المفتاح تعيد الدخول؛ المفتاح هنا للنص نفسه).
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MOTION } from './tokens';

export interface ToastExit {
  /** يُركَّب المحتوى ما دام true. */
  visible: boolean;
  /** طور الإغلاق: الصنف يضيف حركة الخروج قبل الإزالة. */
  closing: boolean;
  /** يبدأ الخروج (120) ثم يزيل من DOM. */
  dismiss: () => void;
}

export function useToastExit(ms: number = MOTION.toast.ms): ToastExit {
  const [closing, setClosing] = useState(false);
  const [visible, setVisible] = useState(true);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    // بلا مؤقت بقاء (ms=Infinity/0): يبقى حتى يُلمس — dismissal يدوي.
    if (!Number.isFinite(ms) || ms <= 0) return undefined;
    const t = window.setTimeout(() => setClosing(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);

  useEffect(() => {
    if (!closing) return undefined;
    const t = window.setTimeout(() => setVisible(false), MOTION.toast.out);
    return () => window.clearTimeout(t);
  }, [closing]);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const dismiss = useCallback(() => setClosing(true), []);
  return { visible, closing, dismiss };
}
