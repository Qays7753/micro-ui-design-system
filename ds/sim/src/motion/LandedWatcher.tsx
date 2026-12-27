/**
 * motion/LandedWatcher.tsx — ح26 «وصل هنا» (الترتيب الجديد §6.2-5 ت11):
 * الحفظ يسجّل `ui.landPending` في الموزّع، والتفعيل صار من أوراق الحفظ
 * نفسها عبر خاصية `onClosed` الجديدة في مكتبة Sheet (bfb3b71a — إشارة
 * «اكتمل خروج الورقة» من المكوّن، بعدما كان الجسر يعيد اختراع
 * transitionend) — تفعّل `ui/land/activate` لحظة اكتمال الخروج، لا مع
 * الحفظ ولا مع بدء الإغلاق.
 *
 * هذا المراقب (جزء تطبيق — يبقى مثالًا عند النقل) يحتفظ بالمؤقت
 * الاحتياطي وحده: مسارات تفكّ الورقة بلا خروج المكتبة (popstate يزيحها
 * من التاريخ فورًا، وjsdom يغلق لحظيًا بلا تحويلات) — على مسارات
 * المكتبة نفسها يسبقها onClosed فيلغي أثره (التنشيط مرة واحدة لأن
 * landPending يصير null).
 *
 * وصف `data-sim-landed` على الجذر يبقى معلوماتيًا للتطبيق (تحليلات
 * واختبارات) — الإضاءة نفسها من قواعد المكتبة (data-ds-landed على
 * الصف) منذ إغلاق الجزء 2ج2: القرار 20 (brand-signal-tint) هو المعتمد.
 */

import { useEffect } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { useLandedTimer } from './landed';
import { MOTION } from './tokens';

export function LandedWatcher() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const pending = state.ui.landPending;
  const active = state.ui.land;

  // احتياط المسارات بلا خروج مكتبة (popstate/jsdom): مؤقت بحركة الإغلاق
  // exit.lg نفسها؛ على مسارات المكتبة يسبقه onClosed من الورقة الحاملة
  // للحفظ (حركة، دفعة، مسودة) فيكون التنشيط الأول، والثاني أثره لا شيء.
  useEffect(() => {
    if (pending === null) return undefined;
    const t = window.setTimeout(() => dispatch({ type: 'ui/land/activate' }), MOTION.exit.lg);
    return () => window.clearTimeout(t);
  }, [pending, dispatch]);

  // onLandedEnd: الثبات والتلاشي اكتملا — الخاصية تعود false (ت11).
  useLandedTimer(active !== null, active?.kind ?? 'frequent', () => {
    dispatch({ type: 'ui/land/end' });
  });

  // نوع الإضاءة الحالي على الجذر (لشيم rare في motion.css والمختبر).
  useEffect(() => {
    if (active === null) {
      document.documentElement.removeAttribute('data-sim-landed');
      return undefined;
    }
    document.documentElement.setAttribute('data-sim-landed', active.kind);
    return () => document.documentElement.removeAttribute('data-sim-landed');
  }, [active]);

  return null;
}
