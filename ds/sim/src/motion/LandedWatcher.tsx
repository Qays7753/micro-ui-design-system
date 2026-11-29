/**
 * motion/LandedWatcher.tsx — ح26 «وصل هنا» (الترتيب الجديد §6.2-5 ت11):
 * الحفظ يسجّل `ui.landPending` في الموزّع، وهذا المراقب (جزء تطبيق —
 * يبقى مثالًا عند النقل) يفعّله **لحظة onClosed** (حدث الجسر M6 بعد
 * حركة إغلاق الورقة — لا مع الحفظ ولا مع بدء الإغلاق)، ثم يطفئه عند
 * `onLandedEnd` (ثبات + تلاشٍ من الرموز عبر useLandedTimer).
 *
 * وصف `data-sim-landed` على الجذر يجعل المختبر والصفوف يقرآن النوع
 * (فريكونت افتراضيًا ورير للمختبر) — الشيم في motion.css تستعمله.
 */

import { useEffect } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { SHEET_CLOSED_EVENT } from './sheetMotionBridge';
import { useLandedTimer } from './landed';

export function LandedWatcher() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const pending = state.ui.landPending;
  const active = state.ui.land;

  // onClosed: الورقة أُغلقت فعلًا (transitionend للتحويل) — يبدأ الوصل هنا.
  useEffect(() => {
    if (pending === null) return undefined;
    const onClosed = () => dispatch({ type: 'ui/land/activate' });
    document.addEventListener(SHEET_CLOSED_EVENT, onClosed);
    // احتياط بيئة بلا CSS (jsdom): لا تحويلات فلا حدث — مؤقت بحركة
    // الإغلاق exit.lg نفسه (على المحركات الحقيقية الحدث يسبقه فيُلغى أثره
    // بالتنشيط الأول، والتنشيط مرة واحدة لأن landPending يصير null).
    const t = window.setTimeout(onClosed, 250);
    return () => {
      document.removeEventListener(SHEET_CLOSED_EVENT, onClosed);
      window.clearTimeout(t);
    };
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
