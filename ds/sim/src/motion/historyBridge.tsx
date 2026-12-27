/**
 * motion/historyBridge.tsx — ت6 «الرجوع» (الملحق قسم 9، دليل التطبيق
 * المضيف): كل ورقة وكل شاشة فرعية (وقصّة عرض السوق) تضيف مدخلاً في
 * history، وpopstate يغلق الورقة العليا أولًا ثم قصة العرض ثم يرجع من
 * الشاشة. الإغلاق من الواجهة نفسها يعود بالتاريخ (back) مع تجاهل صدى
 * popstate — والطريق من زر المتصفح/النظام يُعالَج هنا فقط.
 *
 * التوازن: دفعة واحدة لكل تسلسل فتح (الاستبدال داخل نفس المدخل لا يدفّع
 * ثانية — المفتاح هو الانتقال null→قيمة)، وعودة واحدة لكل تسلسل إغلاق،
 * والإغلاق عبر popstate نفسه لا يعود (الصمت علم closedByPop — عدّاد
 * الآن: رجوعٌ واحد قد يغلق شيئين معاً كتفاصيل الإعلان وشاشتها).
 *
 * جولة رجوع الهاتف (أمر المنسق 27/12، الجزء 1 — عيبان مقيسان على
 * Chromium 360):
 * - تفاصيل الإعلان شاشة حقيقية (market/openListing يعمل forwardTo
 *   'marketListing' ويضبط openListing معاً): كان الجسر يدفع مدخلين
 *   (الشاشة + الإعلان) فأول رجوع يفرّغ الإعلان وحده وتظهر «لم يعد
 *   متاحاً» والثاني وحده يعود إلى القسم. الآن مدخل واحد للفتح، ورجوع
 *   واحد يغلق الإعلان وشاشته معاً فيعود إلى القسم بموضعه.
 * - سلسلة السوق 2.0 (market.nextFlow — الرئيسية فأقسام/نتائج/فلاتر)
 *   في المخزن لا في شاشات ui: لم يكن للجسر علم بها فخرج الرجوع من
 *   قسم داخل السوق من التطبيق كله. الآن كل دخول أمامي في السلسلة
 *   يدفع مدخلاً، ورجوع النظام يرقّيها خطوة (زر الرجوع في رأس الشاشة
 *   نفسه)، وضغط تبويب «السوق» يصفّرها فتنظّف مدخلاتها دفعة واحدة.
 *
 * جولة رجوع الهاتف (أمر المنسق 27/12 — رجوع «المحفوظة»، رصده الخامس
 * على المحركين): مغادرة السوق بالتبويب من داخل السلسلة (قسم ← تبويب
 * آخر، أو تبويب «المحفوظة» عند المورد) كانت تترك مدخلات simFlow
 * عالقة فوق الجذر — المخزن يحفظ عمق السلسلة (ت9) فلا يرى الأثر تغيرًا،
 * والمستخدم على شاشة أخرى بلا سلسلة: أول رجوع يستهلك المدخل العالق
 * بلا أثر (popstate يسقط من كل الفروع — «الضغطة الأولى تُبتلع»)
 * والثاني يخرج من التطبيق. السبب ليس حساب الدفعات المؤجلة (سجل الجسر
 * المُقاس: لا defer ولا echo في المشهد كله) بل أن مغادرة التبويب لا
 * تصالح مدخلات السلسلة. الآن: المغادرة بالتبويب تنظف مدخلاتها (go
 * واحد)، والعودة إلى السوق تدفعها من جديد (تس ت9 يستعيد الموضع
 * ويعمل الرجوع) — وبند 1 (تقويم الطلبات) له نفس العقد تماماً.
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
  // عدّاد لا علم: الرجوع الواحد قد يغلق أثرين معاً (الإعلان وشاشته —
  // دفعة واحدة لكل أثر يستهلكها).
  const closedByPopRef = useRef(0);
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
  const prevPanelPageRef = useRef<string | null>(null);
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
  // سلسلة السوق 2.0: عمقها في المخزن — الرئيسية (1) فكل دخول فوقها.
  const prevFlowDepthRef = useRef(state.market.nextFlow.views.length);
  const prevFwdRef = useRef<string | null>(state.ui.prevScreen);
  // أول تشغيل لأثر الشاشات: التركيب المتأخر (مدخل قياس ‎?extra طبّق
  // الدخول والانتقال في التزام واحد قبل تركيب الجسر، أو إعادة تحميل على
  // شاشة فرعية والسلسلة في المخزن) لا يرى انتقالاً فيدفع مدخله هنا.
  const screensMountedRef = useRef(false);
  // بند 1 — طريقة عرض الطلبات تدخل التاريخ أيضًا (ت6): التقويم مدخل،
  // والقائمة تعود به. رجوع أندرويد من التقويم يعود إلى القائمة لا يخرج.
  // المجموعة 2: الافتراضي صار التقويم — فلا يُرجع إلا عن مدخل دُفع فعلا
  // (وإلا خرجت رجعة وهمية المستخدم من التطبيق على التقويم الأول).
  const prevOrdersViewRef = useRef<'list' | 'calendar'>(state.ui.ordersView);
  const pushedOrdersViewRef = useRef(false);
  // أمر المالك 28/12 (الجزء 2 — §3/§6): شاشة البحث المفتوح مدخل أيضاً
  // (نمط الأوراق): الفتح يدفع، والإغلاق من الواجهة يعود، ورجوع النظام
  // يطوي البحث «إلغاء ما كُتب» بدل الخروج من التطبيق. وفتح نتيجة شاشةً
  // فوقه يبقيه تحته فرجوع النتيجة يهبط على مدخله مباشرة: شاشة البحث
  // كما كانت (كلمتها ونتائجها — الجلسة في ui.searchReturn).
  const prevSearchOpenRef = useRef(state.ui.searchOpen);
  const pushedSearchRef = useRef(false);
  // مغادرة التبويب والمدخلات العالقة (رجوع «المحفوظة»): هل مدخلات
  // السلسلة/التقويم خارج التاريخ الآن والسلسلة ما تزال عميقة في
  // المخزن؟ عند العودة بالتبويب تُدفع من جديد كلها.
  const flowStrandedRef = useRef(false);
  const calStrandedRef = useRef(false);
  // عدد مدخلات السلسلة فوق الجذر الآن (التنظيف لا يطلق إلا إن وُجدت —
  // فلا go على جذر بلا مدخلات لو تعمّقت السلسلة وهي غير مرئية).
  const flowPushedRef = useRef(0);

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
        else if (queued === '__flow__') window.history.pushState({ simFlow: 1 }, '');
        else if (queued === '__search__') window.history.pushState({ simSearchOpen: 1 }, '');
        else if (queued === '__calrestore__') window.history.pushState({ simOrdersView: 1 }, '');
        else if (queued !== null && queued.startsWith('__flowclean__:')) {
          // مغادرة التبويب حطّ: مدخلات السلسلة العالقة تُنظف الآن (go
          // واحد يطلق صدًى واحدًا يُتجاهل) — التنظيف المؤجل حتى لا يسابق
          // رجعة أثر الشاشات/الورقة في الطريق نفسه.
          ignorePopRef.current += 1;
          window.history.go(-Number(queued.slice('__flowclean__:'.length)));
        } else if (queued !== null && queued.startsWith('__flowrestore__:')) {
          const d = Number(queued.slice('__flowrestore__:'.length));
          for (let i = 2; i <= d; i += 1) window.history.pushState({ simFlow: i }, '');
        } else if (queued === '__calclean__') {
          ignorePopRef.current += 1;
          window.history.back();
        } else if (queued !== null && queued.startsWith('__screen__:')) {
          window.history.pushState({ simScreen: queued.slice('__screen__:'.length) }, '');
        } else if (queued === '__panelPage__') window.history.pushState({ simPanelPage: 1 }, '');
        else if (queued !== null && queued.startsWith('__listing__:')) {
          window.history.pushState({ simListing: queued.slice('__listing__:'.length) }, '');
        } else if (queued !== null) window.history.pushState({ simSheet: queued }, '');
        return;
      }
      const s = stateRef.current;
      if (s.ui.sheet !== null) {
        closedByPopRef.current = 1;
        dispatch({ type: 'ui/openSheet', id: null });
        return;
      }
      if (s.ui.openListing !== null) {
        if (s.ui.screen === 'marketListing' && s.ui.prevScreen !== null) {
          // تفاصيل الإعلان شاشة حقيقية: مدخل واحد للفتح فرجوع واحد
          // يغلق الإعلان وشاشته معاً (أثران يستهلكان العدّاد معاً).
          closedByPopRef.current = 2;
          dispatch({ type: 'ui/openListing', id: null });
          dispatch({ type: 'ui/back' });
        } else {
          // ورقة الإعلان القديمة (من الإشعارات) أو تفصيل بلا سلسلة
          // (دخول قياس ‎?detail): الإغلاق وحده.
          closedByPopRef.current = 1;
          dispatch({ type: 'ui/openListing', id: null });
        }
        return;
      }
      // القائمة الجديدة (سطر الربط المتفق مع صاحب الجسر): الطبقة
      // الداخلية تُغلق بالرجوع أولاً واللوحة تبقى في موضعها — والرجوع
      // التالي يغلقها. وشاشة فتحت من القائمة تعيد اللوحة بالعلم.
      if (s.ui.panelPage) {
        closedByPopRef.current = 1;
        dispatch({ type: 'ui/panelPage', id: null });
        return;
      }
      /* لوحة مفتوحة: الإغلاق فقط إذا نزلنا فوق مدخل اللوحة (state
         ليس simPanel) — popstate الذي يعوّض دفعة طبقة أُغلقت برمجياً
         (رجوع تاريخي إضافي بعد إغلاقها) ينتهي على مدخل اللوحة نفسه
         فلا يغلقها. */
      if (s.ui.accountPanel) {
        const hs = window.history.state as { simPanel?: number } | null;
        if (hs?.simPanel) return;
        closedByPopRef.current = 1;
        dispatch({ type: 'ui/accountPanel', open: false });
        return;
      }
      /* أمر المالك 28/12 (الجزء 2 — §3): البحث المفتوح يُطوى برجوع
         النظام «إلغاء ما كُتب» (ui/searchClose يمسح الجلسة والمعتمد
         يبقى) — بدل الخروج من التطبيق على جذر التبويب. فوقه ورقة أو
         إعلان مفتوح فتلك تُغلق أولاً (فروعها أعلاه). */
      if (s.ui.searchOpen) {
        closedByPopRef.current = 1;
        dispatch({ type: 'ui/searchClose' });
        return;
      }
      if (s.ui.prevScreen !== null) {
        closedByPopRef.current = 1;
        dispatch({ type: 'ui/back' });
        return;
      }
      // سلسلة السوق 2.0: وهي على شاشة السوق وحدها (في تبويب آخر تبقى
      // مدخلاتها بانتظار العودة إليها — لا تُرقّى من بعيد).
      if (s.ui.screen === 'market' && s.market.nextFlow.views.length > 1) {
        closedByPopRef.current = 1;
        dispatch({
          type: 'market/nextFlow',
          views: s.market.nextFlow.views.slice(0, -1),
          forward: false,
        });
        return;
      }
      if (s.ui.ordersView === 'calendar') {
        closedByPopRef.current = 1;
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
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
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
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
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

  // القائمة الجديدة (سطر الربط المتفق مع صاحب الجسر): الطبقة الداخلية
  // تدفع مدخلًا وتعود به كالأوراق — الرجوع يغلق الطبقة واللوحة تبقى في
  // موضعها، والرجوع التالي يغلق اللوحة.
  useEffect(() => {
    const pp = state.ui.panelPage;
    const prev = prevPanelPageRef.current;
    prevPanelPageRef.current = pp;
    if (prev === pp) return;
    if (pp !== null) {
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = '__panelPage__';
      } else {
        window.history.pushState({ simPanelPage: 1 }, '');
      }
      return;
    }
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.panelPage]);

  // قصة عرض السوق: نفس التوازن.
  useEffect(() => {
    const listing = state.ui.openListing;
    const prev = prevListingRef.current;
    prevListingRef.current = listing;
    if (prev === listing) return;
    if (listing !== null) {
      if (prev === null) {
        // إعلان السوق شاشة حقيقية (market/openListing — forwardTo
        // 'marketListing'): مدخله مدخل الشاشة نفسه الذي دفعه أثر
        // prevScreen أعلاه في الالتزام نفسه — لا ثاني فوقه (كان الرجوع
        // الأول يفرّغ الإعلان وحده فتظهر «لم يعد متاحاً»). ورقة الإعلان
        // القديمة (ui/openListing من الإشعارات — الشاشة غير marketListing)
        // تدفع مدخلها وحدها كما كانت.
        if (state.ui.screen !== 'marketListing' && ignorePopRef.current === 0) {
          window.history.pushState({ simListing: listing }, '');
        } else if (state.ui.screen !== 'marketListing' && ignorePopRef.current > 0) {
          pendingPushRef.current = `__listing__:${listing}`;
        }
      }
      return;
    }
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
    /* state.ui.screen في القائمة: الأثر يعيد تشغيله عند تغير الشاشة وحده
       فيرجع مبكراً (prev === listing) — لا سلوك جديد، والقراءة أعلاه
       صحيحة للالتزام نفسه. */
  }, [state.ui.openListing, state.ui.screen]);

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
    if (!screensMountedRef.current) {
      screensMountedRef.current = true;
      // تركيب متأخر والسلسلة موجودة والتاريخ بلا مدخل فوق الجذر:
      // يُدفع مدخل الشاشة الآن فيعمل رجوع النظام كزر الرجوع خطوة —
      // لا يترك رجوعُ الهاتف المستند كله.
      if (fwd !== null && window.history.state === null) {
        window.history.pushState({ simScreen: fwd }, '');
      }
      return;
    }
    if (prev === fwd) return;
    if (fwd !== null && state.ui.navKind === 'forward') {
      /* أمر المالك 28/12 (الجزء 2 — §6): انتقال أمامي من داخل البحث
       * المفتوح (فتح نتيجة، أو «الأقسام» من شاشة البحث): فتح النتيجة
       * يبقي مدخل البحث تحت مدخل الشاشة عمداً — رجوعها يهبط عليه فتعود
       * شاشة البحث بجلستها. وكل انتقال آخر يغلق البحث (صفحة الأقسام لا
       * جلسة لها) يستبدل مدخله بمدخل الشاشة فلا يبقى مدخل ميت تحته
       * تبتلع رجعة المستخدم (نمط استبدال اللوحة نفسه). */
      const hs = window.history.state as { simSearchOpen?: number } | null;
      const fromOpenSearch = prevSearchOpenRef.current && !state.ui.searchOpen && hs?.simSearchOpen === 1;
      const resultSession =
        state.ui.searchReturn !== null && state.ui.navStack.length > 0
          ? state.ui.searchReturn.screen === state.ui.navStack[state.ui.navStack.length - 1]
          : false;
      if (fromOpenSearch && !resultSession) {
        window.history.replaceState({ simScreen: fwd }, '');
        pushedSearchRef.current = false;
      } else if (prevPanelRef.current) {
        // اللوحة تُغلق بهذه اللحظة (ح06): مدخلها يصير مدخل الشاشة، فلا
        // دفعة فوقه ولا رجوعًا يبقى معلقًا في التاريخ.
        window.history.replaceState({ simScreen: fwd }, '');
        replacedPanelRef.current = true;
      } else if (prevSheetRef.current !== null) {
        // البند 166: ورقة كانت مفتوحة عند الدخول الأمامي — مدخلها (قمة
        // التاريخ) يصير مدخل الشاشة: لا دفعة فوقه ولا رجعة فانتوم تحته.
        window.history.replaceState({ simScreen: fwd }, '');
      } else {
        // ح39 للأوراق واللوحة والسلسلة نفسها هنا: دفع مدخل الشاشة فوق
        // عبور مؤجل (رجعة إغلاق ما زالت في الطريق) يفسد التوازن — يؤجَّل
        // حتى يحط الرجوع فيُدفع عندها.
        if (ignorePopRef.current > 0) {
          pendingPushRef.current = `__screen__:${fwd}`;
        } else {
          window.history.pushState({ simScreen: fwd }, '');
        }
      }
      if (prevSheetRef.current !== null) replacedSheetRef.current = true;
      return;
    }
    // كل ما عداه رجوع خطوة واحدة: back متعدد المستويات (قيمة→قيمة)،
    // أو آخر مستوى (قيمة→null)، أو مغادرة سلسلة إلى تبويب (مثال:
    // الإرسال يفتح O-10 من التبويب). الرجوع جاء من popstate نفسه (صمت
    // علم closedByPop) أو من زر الواجهة فيعاد بالتاريخ واحدًا لواحد.
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
      return;
    }
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.prevScreen, state.ui.navKind]);

  // سلسلة السوق 2.0 (market.nextFlow — عيب رصد المنسق: الجسر لم يكن
  // يعرفها فخرج الرجوع من قسم داخل السوق من التطبيق). الدخول الأمامي
  // (onNavigate) يدفع مدخلاً لكل مستوى، وزر الرجوع في رأس الشاشة
  // (forward:false) يعود خطوة، وضغط تبويب «السوق» يصفر السلسلة
  // (forward:true مع انكماش) فتنظّف مدخلاتها دفعة واحدة — وترجيع
  // ui/back إلى داخل السوق يطأئ forward وحده بلا تغيير عمق فلا أثر.
  //
  // المدخلات العالقة (رجوع «المحفوظة»): مغادرة السوق بالتبويب من داخل
  // السلسلة تنظف مدخلاتها (المخزن يحفظ العمق — ت9)، والعودة بالتبويب
  // تدفعها من جديد كلها قبل أي تعميق (لا يمكن تعميق السلسلة وهي غير
  // مرئية). التنظيف يؤجل إن كانت رجعة أثر آخر في الطريق (شاشة فوق
  // السلسلة أو ورقة تُغلق بالتبويب نفسه) حتى يحط صداه — نفس درس ح39.
  useEffect(() => {
    const depth = state.market.nextFlow.views.length;
    const prev = prevFlowDepthRef.current;
    prevFlowDepthRef.current = depth;
    // مغادرة/عودة بالتبويب: تصالح المدخلات مع ظهور السوق (العمق نفسه).
    // المغادرة تُرصد من أي شاشة غير السوق (شاشة فوق السلسلة — تفاصيل
    // إعلان — لا تغيّر «مرئية» فتفوت الانتقال): كل تنقل بنوع tab إلى
    // غير السوق هو مغادرة تبويب، والعودة إليه بنوع tab هي الاستعادة.
    const visible = state.ui.screen === 'market';
    if (state.ui.navKind === 'tab' && !visible && depth > 1 && !flowStrandedRef.current && flowPushedRef.current > 0) {
      // المغادرة: مدخلات المستويات (depth-1) فوق الجذر تُنظف معاً —
      // فوراً إن لم يكن رجوع في الطريق، وإلا بعد صداه (درس ح39).
      flowStrandedRef.current = true;
      flowPushedRef.current = 0;
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = `__flowclean__:${depth - 1}`;
      } else {
        ignorePopRef.current += 1;
        window.history.go(-(depth - 1));
      }
      return;
    }
    if (state.ui.navKind === 'tab' && visible && depth > 1 && flowStrandedRef.current) {
      // العودة: السلسلة كما تُركت (ت9) ومدخلاتها تعمل من جديد.
      flowStrandedRef.current = false;
      flowPushedRef.current = depth - 1;
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = `__flowrestore__:${depth}`;
      } else {
        for (let i = 2; i <= depth; i += 1) window.history.pushState({ simFlow: i }, '');
      }
      return;
    }
    // والسلسلة معلقة (مغادرة بلا مدخلات): لا عمليات عمق — الاستعادة
    // عند العودة تدفع الكل، فلا دفعة يتيمة فوق جذر بلا أختها تحته.
    if (flowStrandedRef.current) return;
    if (prev === depth) return;
    if (depth > prev) {
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = '__flow__';
      } else {
        window.history.pushState({ simFlow: depth }, '');
        flowPushedRef.current += 1;
      }
      return;
    }
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
      return;
    }
    const steps = prev - depth;
    if (state.market.nextFlow.forward) {
      // تصفير التبويب: مدخلات المستويات المداسية تُنظّف معاً (go واحد
      // يطلق popstate واحداً يُتجاهل).
      if (steps > 0) {
        ignorePopRef.current += 1;
        window.history.go(-steps);
        flowPushedRef.current = depth - 1;
      }
      return;
    }
    ignorePopRef.current += 1;
    flowPushedRef.current = depth - 1;
    window.history.back();
  }, [state.market.nextFlow.views.length, state.market.nextFlow.forward, state.ui.screen, state.ui.navKind]);

  // بند 1 — طريقة عرض الطلبات: التقويم يدفع، والقائمة تعود (نفس التوازن —
  // إلا التقويم الأول الذي لم يُدفع له مدخل: لا رجعة فوق مكانه). ومغادرة
  // التبويب والتقويم مفتوح تنظف مدخله (نمط المدخلات العالقة نفسه)،
  // والعودة إلى الطلبات تدفعه من جديد — والعرض نفسه يبقى كما تُرك.
  useEffect(() => {
    const view = state.ui.ordersView;
    const prev = prevOrdersViewRef.current;
    prevOrdersViewRef.current = view;
    // مغادرة/عودة بالتبويب: تصالح مدخل التقويم مع ظهور الطلبات — نفس
    // نمط السلسلة (المغادرة من أي شاشة غير الطلبات بنوع tab).
    const visible = state.ui.screen === 'orders';
    if (state.ui.navKind === 'tab' && !visible && view === 'calendar' && pushedOrdersViewRef.current && !calStrandedRef.current) {
      calStrandedRef.current = true;
      pushedOrdersViewRef.current = false;
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = '__calclean__';
      } else {
        ignorePopRef.current += 1;
        window.history.back();
      }
      return;
    }
    if (state.ui.navKind === 'tab' && visible && view === 'calendar' && calStrandedRef.current) {
      calStrandedRef.current = false;
      pushedOrdersViewRef.current = true;
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = '__calrestore__';
      } else {
        window.history.pushState({ simOrdersView: 1 }, '');
      }
      return;
    }
    if (prev === view) return;
    if (view === 'calendar') {
      window.history.pushState({ simOrdersView: 1 }, '');
      pushedOrdersViewRef.current = true;
      return;
    }
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
      pushedOrdersViewRef.current = false;
      return;
    }
    if (!pushedOrdersViewRef.current) return;
    pushedOrdersViewRef.current = false;
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.ordersView, state.ui.screen, state.ui.navKind]);

  // أمر المالك 28/12 (الجزء 2 — §3/§6): شاشة البحث المفتوح — نمط الأوراق
  // نفسه. الفتح (false→true) يدفع مدخلاً واحداً ما لم يكن الرجوع هبط على
  // مدخله أصلاً (استعادة الجلسة بعد نتيجة: التاريخ على مدخل البحث نفسه
  // فلا ثاني فوقه). والإغلاق من الواجهة («إلغاء» أو «بحث» — بلا شيء فوقه:
  // لا ورقة ولا إعلان ولا شاشة) يعود به. الإغلاق بفتح نتيجة (الانتقال
  // الأمامي فوقه) يبقي المدخل في مكانه تحت مدخل النتيجة — فرجوع النتيجة
  // يهبط عليه وتستعيده ui/back مفتوحاً بجلسته (لا دفعة ثانية هنا).
  useEffect(() => {
    const open = state.ui.searchOpen;
    const prev = prevSearchOpenRef.current;
    prevSearchOpenRef.current = open;
    if (prev === open) return;
    if (open) {
      const hs = window.history.state as { simSearchOpen?: number } | null;
      if (hs?.simSearchOpen) {
        // استعادة الجلسة (ui/back): المدخل موجود تحت أقدامنا.
        pushedSearchRef.current = true;
        return;
      }
      if (ignorePopRef.current > 0) {
        pendingPushRef.current = '__search__';
      } else {
        window.history.pushState({ simSearchOpen: 1 }, '');
        pushedSearchRef.current = true;
      }
      return;
    }
    if (closedByPopRef.current > 0) {
      closedByPopRef.current -= 1;
      return;
    }
    if (!pushedSearchRef.current) return;
    /* الإغلاق بفتح نتيجة: مدخل الشاشة/الإعلان صار قمة التاريخ (أثر
       الشاشات useLayoutEffect يسبق هذا الأثر) فالمدخل تحته يبقى
       عمداً — رجوع النتيجة يهبط عليه. غير ذلك (إلغاء/بحث من الواجهة
       أو مغادرة التبويب) القمة مدخله فيعود به. */
    const hs = window.history.state as
      | { simSearchOpen?: number; simScreen?: string; simListing?: string }
      | null;
    if (hs && (hs.simScreen !== undefined || hs.simListing !== undefined)) return;
    pushedSearchRef.current = false;
    ignorePopRef.current += 1;
    window.history.back();
  }, [state.ui.searchOpen, state.ui.screen, state.ui.prevScreen, state.ui.openListing]);

  return null;
}
