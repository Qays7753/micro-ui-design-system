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

import { useEffect, useLayoutEffect, useRef } from 'react';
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
  // ح39 (النقرة الشبحية، DIAGNOSIS #34): فتحُ ورقة أثناء رجوعٍ ما زال في
  // الطريق (popstate لم يصل بعد) كان يدفع pushState فوق عبور مؤجل فيترك
  // مدخلًا فانتومًا — وكل إغلاق لاحق يرجع خطوة زائدة حتى يخرج المستخدم
  // من التطبيق كله (about:blank، القياس على ويب‌كِت). الدفع يؤجَّل في هذا
  // المرجع حتى يحط الرجوع (استهلاك الصدى) فيُدفع عندها — فتبقى الأوراق
  // متوازنة مهما تزامن الفتح مع الإغلاق.
  const pendingPushRef = useRef<string | null>(null);
  const prevSheetRef = useRef<string | null>(state.ui.sheet);
  // المجموعة 3 (§5): لوحة الحساب مدخلها الخاص — مثل الأوراق تمامًا.
  const prevPanelRef = useRef(false);
  // لوحة الحساب تغلق بتركيب شاشة فرعية (ح06: اللوحة تُغلق والصفحة تدخل
  // معًا): مدخل اللوحة يُستبدل بمدخل الشاشة بدل دفعة فوقه، فلا يبقى في
  // التاريخ مدخل لوحة ميّت يستدعي رجوعًا ثانيًا عند الخروج من الصفحة
  // (كان الرجوع من إعدادات المشروع يخرج المستخدم إلى about:blank).
  const replacedPanelRef = useRef(false);
  // البند 166 (الوكيل الثالث): نفس عقد اللوحة للأوراق — الانتقال الأمامي
  // من ورقة إلى شاشة (اختيار السائق يفتح نموذج الحجز) يفرّغ السلسلة في
  // المخزّن، ومدخل الورقة في التاريخ يُستبدل بمدخل الشاشة بدل دفعة فوقه
  // ثم رجعة فانتوم تحته — فبقي مدخل ميت فوق الرحلة كلها (كان الرجوع من
  // النموذج يستهلك خطوة إضافية).
  const replacedSheetRef = useRef(false);
  const prevListingRef = useRef<string | null>(state.ui.openListing);
  const prevFwdRef = useRef<string | null>(state.ui.prevScreen);
  // بند 1 — طريقة عرض الطلبات تدخل التاريخ أيضًا (ت6): التقويم مدخل،
  // والقائمة تعود به. رجوع أندرويد من التقويم يعود إلى القائمة لا يخرج.
  // المجموعة 2: الافتراضي صار التقويم — فلا يُرجع إلا عن مدخل دُفع فعلا
  // (وإلا خرجت رجعة وهمية المستخدم من التطبيق على التقويم الأول).
  const prevOrdersViewRef = useRef<'list' | 'calendar'>(state.ui.ordersView);
  const pushedOrdersViewRef = useRef(false);

  // ت6 — popstate: الورقة العليا أولًا، ثم قصة العرض، ثم الشاشة، ثم التقويم.
  useEffect(() => {
    const onPop = () => {
      if (ignorePopRef.current > 0) {
        ignorePopRef.current -= 1;
        // ح39: الرجوع حطّ — مدخل الورقة المؤجَّلة (نقرة شبحية أو فتح
        // سريع خلف إغلاق) يُدفع الآن لا قبله، فلا مدخل فوق عبور مؤجل.
        const queued = pendingPushRef.current;
        pendingPushRef.current = null;
        if (queued === '__panel__') window.history.pushState({ simPanel: 1 }, '');
        else if (queued !== null) window.history.pushState({ simSheet: queued }, '');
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
      if (s.ui.accountPanel) {
        closedByPopRef.current = true;
        dispatch({ type: 'ui/accountPanel', open: false });
        return;
      }
      if (s.ui.prevScreen !== null) {
        closedByPopRef.current = true;
        dispatch({ type: 'ui/back' });
        return;
      }
      if (s.ui.ordersView === 'calendar') {
        closedByPopRef.current = true;
        pushedOrdersViewRef.current = false;
        dispatch({ type: 'ui/ordersView', view: 'list' });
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
      if (prev === null) {
        if (ignorePopRef.current > 0) {
          // ح39: رجوعٌ ما زال في الطريق — الدفع الآن يفسد التوازن
          // (pushState فوق عبور مؤجل)؛ يؤجَّل حتى يحط الرجوع.
          pendingPushRef.current = sheet;
        } else {
          window.history.pushState({ simSheet: sheet }, '');
        }
      }
      return;
    }
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      return;
    }
    // البند 166: الورقة أُغلقت بدخول شاشة أمامية — مدخلها صار مدخل
    // الشاشة (replaceState في أثر الشاشة) فلا رجعة هنا.
    if (replacedSheetRef.current) {
      replacedSheetRef.current = false;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.sheet]);

  // لوحة الحساب (المجموعة 3، §5): الفتح يدفع، والإغلاق يعود — نفس توازن
  // الأوراق (الفتح المتزامن مع رجوع في الطريق يؤجَّل كذلك — درس ح39).
  useEffect(() => {
    const panel = state.ui.accountPanel;
    const prev = prevPanelRef.current;
    prevPanelRef.current = panel;
    if (prev === panel) return;
    if (panel) {
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = '__panel__';
      } else {
        window.history.pushState({ simPanel: 1 }, '');
      }
      return;
    }
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      return;
    }
    if (replacedPanelRef.current) {
      // اللوحة أُغلقت بتركيب شاشة فرعية: مدخلها صار مدخل الشاشة
      // (replaceState في أثر الشاشة) — لا رجوع هنا وإلا خرج المستخدم خطوة.
      replacedPanelRef.current = false;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.accountPanel]);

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

  // الشاشات الفرعية: دخول forward يدفع، خروج (ui/back) يعود — وبعد #56
  // السلسلة متعددة المستويات، فانتقال prevScreen قيمة→قيمة صار يحدث في
  // الاتجاهين: forward (تعمّق: من 'delivery' إلى 'driverFile' عند دخول
  // النموذج من ملف السائق) فيدفع مدخلًا جديدًا لكل مستوى، وback (خروج
  // خطوة: من 'driverFile' إلى 'delivery') فيعود خطوة واحدة — navKind هو
  // الفيصل، فزر الرجوع ورجوع المتصفح يعيدان الشاشة نفسها واحدًا لواحد.
  // useLayoutEffect: يسبق أثر إغلاق اللوحة السلبي في الالتزام نفسه، فيرى
  // prevPanelRef صحيحًا ويستبدل مدخل اللوحة بمدخل الشاشة قبل أي رجوع.
  useLayoutEffect(() => {
    const fwd = state.ui.prevScreen;
    const prev = prevFwdRef.current;
    prevFwdRef.current = fwd;
    if (prev === fwd) return;
    if (fwd !== null && state.ui.navKind === 'forward') {
      if (prevPanelRef.current) {
        // اللوحة تُغلق بهذه اللحظة (ح06): مدخلها يصير مدخل الشاشة، فلا
        // دفعة فوقه ولا رجوعًا يبقى معلقًا في التاريخ.
        window.history.replaceState({ simScreen: fwd }, '');
        replacedPanelRef.current = true;
      } else if (prevSheetRef.current !== null) {
        // البند 166: ورقة كانت مفتوحة عند الدخول الأمامي — مدخلها (قمة
        // التاريخ) يصير مدخل الشاشة: لا دفعة فوقه ولا رجعة فانتوم تحته.
        window.history.replaceState({ simScreen: fwd }, '');
      } else {
        window.history.pushState({ simScreen: fwd }, '');
      }
      if (prevSheetRef.current !== null) replacedSheetRef.current = true;
      return;
    }
    // كل ما عداه رجوع خطوة واحدة: back متعدد المستويات (قيمة→قيمة)،
    // أو آخر مستوى (قيمة→null)، أو مغادرة سلسلة إلى تبويب (مثال:
    // الإرسال يفتح O-10 من التبويب). الرجوع جاء من popstate نفسه (صمت
    // علم closedByPop) أو من زر الواجهة فيعاد بالتاريخ واحدًا لواحد.
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.prevScreen, state.ui.navKind]);

  // بند 1 — طريقة عرض الطلبات: التقويم يدفع، والقائمة تعود (نفس التوازن —
  // إلا التقويم الأول الذي لم يُدفع له مدخل: لا رجعة فوق مكانه).
  useEffect(() => {
    const view = state.ui.ordersView;
    const prev = prevOrdersViewRef.current;
    prevOrdersViewRef.current = view;
    if (prev === view) return;
    if (view === 'calendar') {
      window.history.pushState({ simOrdersView: 1 }, '');
      pushedOrdersViewRef.current = true;
      return;
    }
    if (closedByPopRef.current) {
      closedByPopRef.current = false;
      pushedOrdersViewRef.current = false;
      return;
    }
    if (!pushedOrdersViewRef.current) return;
    pushedOrdersViewRef.current = false;
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.ordersView]);

  return null;
}
