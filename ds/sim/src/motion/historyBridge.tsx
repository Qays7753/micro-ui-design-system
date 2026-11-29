/**
 * motion/historyBridge.tsx — ت6 «الرجوع» (الملحق قسم 9، دليل التطبيق
 * المضيف): كل ورقة وكل شاشة فرعية (وقصّة عرض السوق) تضيف مدخلاً في
 * history، وpopstate يغلق الورقة العليا أولًا ثم قصة العرض ثم يرجع من
 * الشاشة. الإغلاق من الواجهة نفسها يعود بالتاريخ (back) مع تجاهل صدى
 * popstate — والطريق من زر المتصفح/النظام يُعالَج هنا فقط.
 *
 * التوازن: دفعة واحدة لكل تسلسل فتح (الاستبدال داخل نفس المدخل لا يدفّع
 * ثانية — المفتاح هو الانتقال null→قيمة)، وعودة واحدة لكل تسلسل إغلاق،
 * والإغلاق عبر popstate نفسه لا يعود (الصمت علم closedByPop).
 */

import { useEffect, useRef } from 'react';
import { useSim, useSimDispatch } from '../state/store';

export function HistoryBridge() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  });

  const ignorePopRef = useRef(0);
  const closedByPopRef = useRef(false);
  const prevSheetRef = useRef<string | null>(state.ui.sheet);
  const prevListingRef = useRef<string | null>(state.ui.openListing);
  const prevFwdRef = useRef<string | null>(state.ui.prevScreen);

  // ت6 — popstate: الورقة العليا أولًا، ثم قصة العرض، ثم الشاشة.
  useEffect(() => {
    const onPop = () => {
      if (ignorePopRef.current > 0) {
        ignorePopRef.current -= 1;
        return;
      }
      const s = stateRef.current;
      if (s.ui.sheet !== null) {
        closedByPopRef.current = true;
        dispatch({ type: 'ui/openSheet', id: null });
        return;
      }
      if (s.ui.openListing !== null) {
        closedByPopRef.current = true;
        dispatch({ type: 'ui/openListing', id: null });
        return;
      }
      if (s.ui.prevScreen !== null) {
        closedByPopRef.current = true;
        dispatch({ type: 'ui/back' });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [dispatch]);

  // الأوراق: null→قيمة يدفع، قيمة→null يعود (إلا إن كان pop أنزلها).
  useEffect(() => {
    const sheet = state.ui.sheet;
    const prev = prevSheetRef.current;
    prevSheetRef.current = sheet;
    if (prev === sheet) return;
    if (sheet !== null) {
      // دفعة واحدة لكل تسلسل فتح: null→قيمة يدفع؛ قيمة→قيمة (استبدال
      // ورقة بأخرى) يبقى في المدخل نفسه — فالعودة تنزل التسلسل كله.
      if (prev === null) window.history.pushState({ simSheet: sheet }, '');
      return;
    }
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.sheet]);

  // قصة عرض السوق: نفس التوازن.
  useEffect(() => {
    const listing = state.ui.openListing;
    const prev = prevListingRef.current;
    prevListingRef.current = listing;
    if (prev === listing) return;
    if (listing !== null) {
      if (prev === null) window.history.pushState({ simListing: listing }, '');
      return;
    }
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.openListing]);

  // الشاشات الفرعية: دخول forward يدفع، خروج (ui/back) يعود.
  useEffect(() => {
    const fwd = state.ui.prevScreen;
    const prev = prevFwdRef.current;
    prevFwdRef.current = fwd;
    if (prev === fwd) return;
    if (fwd !== null) {
      window.history.pushState({ simScreen: fwd }, '');
      return;
    }
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.prevScreen]);

  return null;
}
