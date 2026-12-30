/**
 * App — the simulation shell (SA6): the opening logo (MICRO-R6) rides
 * ABOVE the first screen as it renders at once (the page answers touch
 * from the first moment); the role picker (§5.8) while no role is
 * chosen, then the app shell — the sim bar (§5.4) above the screen area,
 * with the identity
 * overrides applied live through CSS variables (§5.6) and the amount
 * visibility bound to the store (ر2.4). SA7: the screen area carries the
 * §5.1 screens and the shared sheets. PLAN-MOTION: the whole shell lives
 * inside MotionProvider (ت1) — paused from visibilitychange (ت2), profile
 * from وضع السائق (ت3), tier light from the compare switch or the saved
 * measurement (§4.2), scale from مختبر الحركة, and the motion lab page.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AmountVisibilityProvider, InlineBanner, Toast } from '@micro/ds';
import { SimBar } from './shell/SimBar';
import { SimPanel } from './shell/SimPanel';
import { SimTabBar } from './shell/SimTabBar';
import { RoleScreen } from './shell/RoleScreen';
import { saveMenuSettings } from './state/menuPersist';
import { StartFlow } from './screens/start/StartFlow';
import { StartShow, SHOW_SELECTION } from './screens/start/StartShow';
import type { StartScreenId } from './screens/start/startTexts';
import { START_FLOW_READY, PANEL_NEXT_READY, DASHBOARD_NEXT_READY } from './state/featureFlags';
import { PanelScreen } from './screens/panel/PanelScreens';
/* شاشات المساعدة والقص والتنزيل (MICRO-HELP-PHOTO-INSTALL) — الثالث */
import { HelpScreen } from './screens/help/HelpScreen';
import { PhotoCropScreen } from './screens/help/PhotoCropScreen';
import { InstallSheet } from './screens/help/InstallSheet';
/* «أرقام مشروعك» القادمة (4-dashboard — الوكيل الأول): مدخل قياس
   ‎?dash=... خلف DASHBOARD_NEXT_READY وحده. */
import { DashNextEntry } from './screens/indicators/DashboardNext';

/** مدخل قياس شاشات المساعدة والقص: دخول المالك ثم انتقال forward
 *  حقيقي كي يعقد الشريط زر رجوعه (prevScreen مضبوط) كما في الاستعمال.
 *  وت6 (أمر المنسق 27/12 الجزء 1): الدخول والانتقال في التزام واحد
 *  يسبق تركيب جسر الشجرة الرئيسية — الجسر يدفع مدخل الشاشة عند
 *  تركيبه المتأخر (historyBridge: التركيب المتأخر) فرجوع النظام
 *  يعود خطوة إلى «اليوم» ولا يغادر المستند. */
function ExtraScreenEntry({ screen }: { screen: 'help' | 'cropProject' | 'cropPerson' }) {
  const dispatch = useSimDispatch();
  const role = useSim().role;
  useEffect(() => {
    if (role === null) {
      dispatch({ type: 'role/enter', role: 'owner' });
      dispatch({ type: 'ui/navigate', screen, kind: 'forward' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (role === null) return null;
  return screen === 'help' ? (
    <HelpScreen />
  ) : (
    <PhotoCropScreen target={screen === 'cropProject' ? 'project' : 'person'} />
  );
}
import { TasksSheet } from './shell/TasksSheet';
import { applyRootFontScale, identityStyle } from './shell/identityStyle';
import { SimProvider, useSim, useSimDispatch } from './state/store';
import { ScreenRouter } from './screens/ScreenRouter';
import { AccountPanel } from './screens/AccountPanel';
import { SidePanelLive } from './screens/panel/PanelScreens';
import { SharedSheets } from './screens/Sheets';
import { TASKS } from './tasks/tasks';
import { installSheetMotionBridge } from './motion/sheetMotionBridge';
import { LandedWatcher } from './motion/LandedWatcher';
import { useToastExit } from './motion/toastMotion';
import { ScreenPresence } from './motion/screenPresence';
import { MotionProvider } from './motion/MotionProvider';
import { MotionLab } from './motion/lab/MotionLab';
import { readSavedLight, saveTierLight, setMotionPrefs, useMotionPrefs } from './motion/motionPrefs';
import { installReducedSim } from './motion/reducedSim';
import { useScrollRestore } from './motion/scrollRestore';
import { AskWatcher } from './motion/askWatcher';
import { AskJourneyToast } from './ask/AskScreen';
import { SavedNotice } from './screens/SavedNotice';
import { MarketReachedWatcher } from './screens/market/MarketSheets';
import { InviteGate } from './motion/inviteGate';
import { HistoryBridge } from './motion/historyBridge';
import { LogoGate, installAppUseTracking } from './motion/logoGate';

// «تقليل الحركة» المحاكى يعاد توجيه استعلامه قبل أول رسم (main.tsx يستدعيها
// أيضًا — الاستدعاء هنا ضمانة للمسارات البديلة كالاختبارات).
installReducedSim();

/** The fixed simulation date (§5): الجمعة 27/11/2026. */
export const SIM_DATE = 'الجمعة 27/11/2026';

function Shell() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const motion = useMotionPrefs();
  const [tasksOpen, setTasksOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  /* MICRO-R6/القرار 93 — «آخر استعمال» (لا آخر فتح) يُسجّل من أول لمسة/مفتاح
   * — نوع الفتح القادم يقرؤه. التركيب هنا في الهيكل (لا في جذر التطبيق):
   * لمسة اختيار الدور نفسها كانت تكتب اليوم قبل أن تقرأ البوابة النوع،
   * فيصفر الغياب دائماً فلا يُقلع open-return أبداً (رصد القياس: بعد
   * لمسة الدور صار آخر استعمال اليوم رغم غياب ثلاثة أيام مزروعة). عقل
   * البوابة يقرأ في رسم LogoGate قبل تأثيرات الهيكل، فتركيب المتتبع
   * بعده مأمون — أول لمسة/مفتاح داخل التطبيق بعدها هي التي تُسجّل. */
  useEffect(() => installAppUseTracking(), []);

  /* الجزء 2 (الأثر المحفوظ): ما يغيّره المستخدم من القائمة — تحريرات
     الإعدادات، الصور، إخفاء المبالغ، مفاتيح الإشعارات، والمشروع
     المختار — يُحفظ على الجهاز مرة عند تغيّر أي شريحة، ويُقرأ عند
     البناء في initial. */
  const menuSavedState = useSim();
  const menuSlices = [
    menuSavedState.ui.settingsEdits,
    menuSavedState.photos,
    menuSavedState.amountsHidden,
    menuSavedState.ui.notifyPrefs,
    menuSavedState.project,
  ];
  useEffect(() => {
    saveMenuSettings(menuSavedState);
    // الشرائح فقط — الحالة كلها تتغير أكثر مما نراقب.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, menuSlices);

  // ت9 — استعادة الموضع: scrollTop في الذاكرة لكل شاشة، ويعاد في
  // useLayoutEffect قبل أول رسم بـappear=false (حالة الشاشة نفسها في
  // المخزن أصلاً). التمرير على النافذة (حاوي واحد — ت7).
  // عيب جولة التصليح 4: الدخول الأمامي (ح08) وجهة جديدة تبدأ من الأعلى —
  // لا يستعيد موضعًا محفوظًا؛ التبويب والرجوع على ت9 كما هما.
  useScrollRestore(state.ui.screen, { resetOnEnter: state.ui.navKind === 'forward' });

  // ح27 — Toast بحركته: الدخول بشيم motion.css، والبقاء 3000، والخروج
  // 120 عبر طور الإغلاق من useToastExit ثم الإزالة (وفتح ورقة المهام).

  // §5.6: the font scale rides the root font-size (every type is rem).
  useEffect(() => {
    applyRootFontScale(state.identity.fontScale);
    return () => {
      document.documentElement.style.removeProperty('font-size');
    };
  }, [state.identity.fontScale]);

  // §5.4.2: the success condition is re-checked after every data or screen
  // change; on success the toast fires, then the tasks sheet opens with the
  // next task «الحالية».
  const prevDone = useRef<Set<number>>(new Set());
  useEffect(() => {
    const current = state.tasks.current;
    if (current === null) return;
    const task = TASKS[current];
    if (!task || !task.condition(state)) return;
    if (prevDone.current.has(current)) return;
    prevDone.current.add(current);
    dispatch({ type: 'task/succeed', index: current });
    setToast('أُنجزت المهمة');
  }, [state, dispatch]);

  // «بدّل إلى المالك» moves ر4.4 forward without data changes — the owner
  // sees the issue proposal card on his screen (SA7's اليوم screen).
  // §5.4.2: after the toast ends (ح27: الدخول 200 والخروج 120 — أُنجزت
  // المهمة ليست Toast حفظ — الحفظ بلا Toast §6.2-4)، ورقة المهام تفتح
  // بالمهمة التالية.
  const tasksCurrent = state.tasks.current;
  const toastGone = useCallback(() => {
    setToast(null);
    if (tasksCurrent !== null) setTasksOpen(true);
  }, [tasksCurrent]);

  const openPanel = useCallback(() => setPanelOpen(true), []);
  const openTasks = useCallback(() => setTasksOpen(true), []);
  /* conf98 الجزء 2: فتح الرحلة من زر «جرّب الدخول من أول
     مرة» في شاشة الأدوار (المفتاح مفتوح فقط). فحص القياس
     * يفتح شاشة بعينها عبر ?start=<screen> (بلا مدخل مستخدم). */
  /* الجولة 4 البند 3: «ادخل» من شريط الزائر يفتح الرحلة من المخزن
   * (ui/startFlow) — بلا حركة الشعار (البذرة ‎?start= تبقى للقياس). */
  const startFlowRequested = useSim().ui.startFlowOpen;
  const [startOpen, setStartOpen] = useState(() => {
    if (!START_FLOW_READY) return false;
    const q = new URLSearchParams(window.location.search).get('start');
    return q !== null;
  });
  const startOpenEffective = START_FLOW_READY && (startOpen || startFlowRequested);
  /* جولة MICRO-R8 (قرار المالك 1 — عرض المشاهدة): موضع الشريحة الحالية
     في StartShow. البداية الباردة من المقدمة (0)، والخروج من سيناريو
     يرجع إلى صفحة الاختيار لا إلى أول المقدمة — يُضبط في الرسم نفسه
     لحظة الخروج (النمط الموثق compare-and-adjust) فلا إطار بالمقدمة
     قبل صفحة الاختيار؛ والرجوع بالسحب من صفحة الاختيار إلى المقدمة
     بعدها لا يُعاد (المرجع يُحدَّث في تأثير بعد الالتزام). */
  const [showIndex, setShowIndex] = useState(0);
  /* دور الرسم السابق (نمط React الموثق «معلومات من رسم سابق» بحالة لا
     بمرجع) — يُحدَّث في الرسم نفسه حين يتغير الدور. */
  const [roleBefore, setRoleBefore] = useState(state.role);
  if (roleBefore !== state.role) {
    setRoleBefore(state.role);
    if (roleBefore !== null && state.role === null && showIndex !== SHOW_SELECTION) {
      setShowIndex(SHOW_SELECTION);
    }
  }

  const [startScreen] = useState<StartScreenId | undefined>(() => {
    if (!START_FLOW_READY) return undefined;
    const q = new URLSearchParams(window.location.search).get('start');
    return (q as StartScreenId | null) ?? undefined;
  });

  /* شاشات القائمة الجانبية (3-panel) — للقياس وحده خلف
     PANEL_NEXT_READY: ‎?panel=k01 يعرضها بلا مدخل مستخدم. */
  const [panelId] = useState<string | undefined>(() => {
    if (!PANEL_NEXT_READY) return undefined;
    return new URLSearchParams(window.location.search).get('panel') ?? undefined;
  });

  /* شاشات المساعدة والقص والتنزيل (MICRO-HELP-PHOTO-INSTALL — الثالث)
     — للقياس وحده خلف PANEL_NEXT_READY كذلك: ‎?extra=<id> بلا مدخل
     مستخدم. المداخل الحية صفوف اللوحة الحية حين تُبنى. */
  const [extraId] = useState<string | undefined>(() => {
    if (!PANEL_NEXT_READY) return undefined;
    return new URLSearchParams(window.location.search).get('extra') ?? undefined;
  });

  /* «أرقام مشروعك» القادمة (4-dashboard — أمر المالك 27/12): للقياس
     وحده خلف DASHBOARD_NEXT_READY: ‎?dash=normal|hidden|loss|new يدخل
     المالك ويفتح اللوحة الجديدة بلا مدخل مستخدم (والشاشة القائمة كما
     هي ما دام المفتاح مطفأأ — نمط ‎?panel نفسه). */
  const [dashId] = useState<string | undefined>(() => {
    if (!DASHBOARD_NEXT_READY) return undefined;
    return new URLSearchParams(window.location.search).get('dash') ?? undefined;
  });

  const openLab = useCallback(() => {
    setPanelOpen(false);
    setMotionPrefs({ labOpen: true });
  }, []);
  const closeTasks = useCallback(() => setTasksOpen(false), []);
  const closePanel = useCallback(() => setPanelOpen(false), []);

  /* conf98 الجزء 2 — رحلة الدخول الجديدة خلف المفتاح وحده:
     START_FLOW_READY = false على main فلا مدخل يصل إليها
     ولا يتغير شيء يراه المستخدم؛ تُشغَّل للأمر «شاشات 0.21.0». */
  /* نهايات رحلة الدخول (قرار المالك، conf98 جولة التطابق):
   * بطاقات J07 تفتح حساب المالك في مكانها — «سجّل أول طلب»
   * الطلبات، «ابحث عن مورّد» السوق، «احجز توصيلاً» التوصيل،
   * «اسأل مايكرو» اسأل — والمورد إلى حسابه، وكل زائر
   * («أتصفح وأسأل»/«تصفّح بلا حساب»/«تصفّح السوق») إلى
   * الزائر. لا زر بلا نتيجة. */
  const enterFromStart = useCallback(
    (role: 'owner' | 'supplier' | 'visitor', at?: 'orders' | 'market' | 'delivery' | 'ask' | 'money') => {
      const r = role === 'visitor' ? 'guest' : role;
      dispatch({ type: 'role/enter', role: r });
      /* 'money': «اكتبه» في بطاقة «كم معك الآن؟» على J07 — المالية
         ببطاقة «كم معك الآن؟» مكان الرصيد (DIAGNOSIS 259). */
      const first = at === 'orders' ? 'orders' : at === 'market' ? 'market' : at === 'delivery' ? 'delivery' : at === 'money' ? 'finance' : 'today';
      dispatch({ type: 'ui/navigate', screen: first });
      setStartOpen(false);
    },
    [dispatch],
  );

  if (PANEL_NEXT_READY && state.role === null && panelId) {
    return <PanelScreen id={panelId} />;
  }

  if (PANEL_NEXT_READY && state.role === null && extraId === 'install') {
    return <InstallSheet onDismiss={() => undefined} />;
  }
  /* شاشات المساعدة والقص: تدخل بمسار حقيقي (دخول المالك ثم ui/navigate
     forward) فيُرسم زر الرجوع بعقد الشريط نفسه — لا تركيب مباشر يفقده
     prevScreen (بلاغ المنسق: زر الرجوع كان غائباً في صورة القياس). */
  if (PANEL_NEXT_READY && state.role === null && (extraId === 'help' || extraId === 'cropProject' || extraId === 'cropPerson')) {
    return (
      <ExtraScreenEntry
        screen={extraId === 'help' ? 'help' : extraId === 'cropProject' ? 'cropProject' : 'cropPerson'}
      />
    );
  }

  if (DASHBOARD_NEXT_READY && state.role === null && dashId) {
    return <DashNextEntry />;
  }

  if (START_FLOW_READY && state.role === null && startOpenEffective) {
    return (
      <StartFlow
        startScreen={startScreen}
        skipFlight={startFlowRequested}
        onExit={() => setStartOpen(false)}
        onEnter={enterFromStart}
      />
    );
  }

  if (state.role === null) {
    // م4 — اللوحة تُفتح من شارة النسخة أسفل شاشة الأدوار (ضغطة مطوّلة):
    // فتُعرض هنا أيضًا لا في الهيكل فقط.
    const rolesPage = (
      <>
        <RoleScreen
            onOpenPanel={openPanel}
            onStartFlow={START_FLOW_READY ? () => setStartOpen(true) : undefined}
          />
        {panelOpen ? (
          <SimPanel onDismiss={closePanel} onOpenTasks={openTasks} onOpenLab={openLab} />
        ) : null}
        {/* VISUAL-TRACKER #2 — ورقة المهام تُركَّب في شاشة الأدوار أيضًا:
            لوحة المحاكاة تفتح من شارة النسخة هنا، وصف «المهام» فيها كان
            يضبط الحالة بلا ورقة تُرسم فتبقى اللوحة وحدها. */}
        {tasksOpen ? <TasksSheet onDismiss={closeTasks} /> : null}
      </>
    );
    /* جولة MICRO-R8 (قرار المالك 1 — عرض المشاهدة): بداية المحاكي
       المقدمة ثم شاشات الدخول شريحة بعد شريحة وآخرها صفحة اختيار
       السيناريو (شاشة الأدوار نفسها كما هي). */
    if (START_FLOW_READY) {
      return <StartShow index={showIndex} onIndex={setShowIndex} selectionPage={rolesPage} />;
    }
    return rolesPage;
  }

  return (
    <AmountVisibilityProvider hidden={state.amountsHidden}>
      <div
        className="sim-app sim-app--shell"
        style={identityStyle(state.identity)}
        data-sim-app="ready"
        data-sim-font={state.identity.fontScale === 200 ? '200' : undefined}
        /* خط 200% لل مكوّنات المكتبة (الجزء 2ج3): قواعد OrderRow وFilterChips
           تقرأ data-text-scale — التطبيق يزرعها مع مفتاح المحاكاة نفسه. */
        data-text-scale={state.identity.fontScale === 200 ? '200' : undefined}
        /* أداء (0.3.14): صفة الجذر بدل `:has(.sim-bar)` في sim.css —
           الشريط يعرف حالته المالك (المفتاح نفسه) فتُكتب هنا بلا مسح شجرة. */
        data-sim-dev-bar={state.toggles.devBar ? '' : undefined}
      >
        {/* م4 — الشريط العلوي مخفي افتراضيًا في التجربة (قرار المالك):
            يظهر فقط بمفتاح «إظهار شريط المطوّر» من لوحة المحاكاة — واللوحة
            تُفتح من ضغطة مطوّلة على رقم النسخة أسفل شاشة الأدوار فقط. */}
        {state.toggles.devBar ? <SimBar onOpenTasks={openTasks} onOpenPanel={openPanel} /> : null}
        {/* ت4 بعد MICRO-R6 — فتح التطبيق: open-first/open-daily/
            open-return مرة واحدة لكل تحميل بارد، فوق أي شاشة تُرسم
            تحتها (شاشة الأدوار ساكنة تحتها واللمس يصل إليها من أول
            لحظة — الطبقة لا تمسك اللمس). العودة من الخلفية لا تُركّب
            شيئًا. */}
        <LogoGate />
        <main className="sim-shell-screen" data-sim-screen={state.ui.screen}>
          {/* S-مراجع (خطة 1.4 — G-07): الانقطاع حالة ظاهرة في سطر واحد —
              InlineBanner pinned في أول المحتوى ما دام المفتاح مضاء، ويختفي
              وحده عند عودة الاتصال (U4). */}
          {state.toggles.offline ? (
            <div className="sim-status-banner" role="status">
              <InlineBanner tone="waiting" label="لا يوجد إنترنت. تعرض آخر نسخة محفوظة." />
            </div>
          ) : null}
          {/* S-مراجع (G-05): لافتة السائق ما دامت إشعاراته مغلقة — لا تُغلق. */}
          {state.role === 'driver' && !state.admin.notificationsEnabled ? (
            <div className="sim-status-banner" role="status">
              <InlineBanner
                tone="waiting"
                label="الإشعارات مغلقة. قد تفوتك طلبات."
                actions={[
                  {
                    label: 'فعّلها',
                    onPress: () => dispatch({ type: 'ui/navigate', screen: 'notificationsSetup', kind: 'forward' }),
                  },
                ]}
              />
            </div>
          ) : null}
          {/* M5 — ح08/ح10/ح09: غلاف الانتقال يبقي الشاشة الخارجة أثناء
              حركتها ويضع data-ds-screen على الطبقتين. */}
          <ScreenPresence screenKey={state.ui.screen} navKind={state.ui.navKind} labScale={motion.labScale}>
            <ScreenRouter />
          </ScreenPresence>
        </main>
        {/* م6 — شريط التبويبات خارج الشاشات المتحركة (ح08): ثابت بلا انزلاق
            في أي انتقال، والحجز بارتفاعه الفعلي (م2-ب) تحت. */}
        <SimTabBar />
      </div>
      <SharedSheets onNotice={setToast} />
      {/* المجموعة 3 (MAIN-SCREENS §5): لوحة الحساب الجانبية — مدخلها زر
          القائمة، وتركيبها في AccountPanel، وتُركَّب دائمًا (حالتها
          accountPanel في المخزن) فالورقة المفتوحة منها ترتفع فوقها
          (sheet-2 عبر سجل اللوحة الحية في المكتبة). الربط (conf98 الجزء
          3): حين PANEL_NEXT_READY يفتح زر القائمة القائمة الجديدة
          (SidePanelLive) بدل القديمة — لكل الأدوار، والإغلاق بالإجراء
          نفسه فلا يتغير شيء حين تُغلق. */}
      {PANEL_NEXT_READY ? <SidePanelLive /> : <AccountPanel />}
      {/* ح26 — مراقب الوصل: يفعّل الإضاءة عند onClosed ويطفئها عند onLandedEnd. */}
      <LandedWatcher />
      {/* ت6 — جسر التاريخ: كل ورقة وشاشة فرعية مدخل، وpopstate يغلق
          الورقة العليا أولًا ثم يرجع من الشاشة. */}
      <HistoryBridge />
      {/* ت17 — مراقب Ask: يحسم الطلب بعد ASK_DELAY_MS فور أن يُقدّم —
          إغلاق اللوحة أثناء التفكير لا يلغي الطلب. */}
      <AskWatcher />
      {/* §6 خطوة 9 (رحلة اسأل): Toast الهبوط فوق الشاشات — المحادثة نزلت
          فتركبه الشاشة الأم لا ورقة اسأل: «سُجّل المصروف» وفيه «تراجع». */}
      <AskJourneyToast />
      {/* أمر المالك 29/12/2026 — قطعة «تم الحفظ» المشتركة فوق Toast:
          بعد الحفظ من النموذج 5 ثوانٍ، «تراجع» و«عرض» بوجهة. تركب فوق
          الشاشات كلها فأي نموذج يظهرها (savedNotice/show). */}
      <SavedNotice />
      {/* M-15 — مراقب «هل وصلت للمورد؟»: عودة التطبيق للواجهة بعد
          تواصل بثلاثين ثانية، مرة لكل إعلان يومياً، فوق أي شاشة. */}
      <MarketReachedWatcher />
      {/* ح41 (ملحق 1.1 §3) — سلاح الدعوة عند دخول «مشروعي الآن»:
          وضع التقييم يسلّح في كل دخول، والأهلية الحقيقية بإطفائه. */}
      <InviteGate />
      {tasksOpen ? <TasksSheet onDismiss={closeTasks} /> : null}
      {panelOpen ? (
        <SimPanel onDismiss={closePanel} onOpenTasks={openTasks} onOpenLab={openLab} />
      ) : null}
      {toast !== null ? <TaskToast label={toast} onGone={toastGone} /> : null}
    </AmountVisibilityProvider>
  );
}

/** ح27 — غلاف Toast للمهام: البقاء 3000 ثم طور الإغلاق (الخروج 120) ثم
 *  الإزالة — onGone يُطلق بعد اكتمال الخروج. */
function TaskToast({ label, onGone }: { label: string; onGone: () => void }) {
  const t = useToastExit();
  const goneRef = useRef(onGone);
  useEffect(() => {
    goneRef.current = onGone;
  }, [onGone]);
  useEffect(() => {
    if (!t.visible) goneRef.current();
  }, [t.visible]);
  if (!t.visible) return null;
  return <Toast label={label} className={t.closing ? 'mds-toast--closing' : undefined} />;
}

/**
 * المزوّد يلف التطبيق كله (ت1) — tier من وضع المقارنة وذكرى القياس المحفوظة
 * للإصدار نفسه (§4.2)، وpaused من visibilitychange وفرض المختبر، وprofile
 * من وضع السائق (ت3)، والسكيل من مختبر الحركة (و«بدون» يوقف كل الحركة
 * عبر html[data-sim-motion] في motion.css فلا يتغير السكيل).
 */
function MotionGate({ children }: { children: ReactNode }) {
  const state = useSim();
  const motion = useMotionPrefs();

  // ت2 — الإيقاف: paused حين document.visibilityState === "hidden".
  const [documentPaused, setDocumentPaused] = useState(false);
  useEffect(() => {
    const update = () => setDocumentPaused(document.visibilityState === 'hidden');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  // وضع «بدون» يوضع على <html> — مفتاح المقارنة في motion.css.
  useEffect(() => {
    if (motion.mode === 'off') {
      document.documentElement.setAttribute('data-sim-motion', 'off');
      return () => document.documentElement.removeAttribute('data-sim-motion');
    }
    return undefined;
  }, [motion.mode]);

  const tier = motion.mode === 'light' || readSavedLight() ? 'light' : 'auto';
  return (
    <MotionProvider
      tier={tier}
      paused={documentPaused || motion.forcedPaused}
      profile={state.toggles.driverMode ? 'driver' : 'standard'}
      scale={motion.mode === 'off' ? 1 : motion.labScale}
      onTierChange={saveTierLight}
    >
      {children}
      {motion.labOpen ? <MotionLab /> : null}
    </MotionProvider>
  );
}

export function App() {
  // MICRO-R6/القرار 93 — «شعار واحد في الفتح»: Splash.tsx القديم حُذف
  // (لا صورة ساكنة ثم الحركة بعدها)؛ الحركة نفسها open-* هي الفتح،
  // والصفحة تحتها تركب من أول لحظة وتعمل باللمس (الطبقة لا تمسكه).
  // و«آخر استعمال» (لا آخر فتح) يُسجّل من أول لمسة/مفتاح — نوع الفتح
  // القادم يقرؤه: التركيب في الهيكل أعلاه (بعد قراءة البوابة).

  // M4 — جسر الأوراق: تركيز العنوان بعد حركة الدخول (ح05)، ونظيف قاعدة
  // الإفلات §3.5-3 على السحب (ح07) — إشارة onClosed (ح06) انتقلت إلى
  // المكتبة (bfb3b71a) فصار لكل ورقة خاصيتها، وحارس اللمسة الشبحية
  // (ghostClickGuard) حُذف كله: الستار الآن يغلق على زوج المؤشر نفسه
  // والنقر الشبحي يتجاهله المكتبة.
  useEffect(() => installSheetMotionBridge(), []);

  return (
    <SimProvider>
      <MotionGate>
        <Shell />
      </MotionGate>
    </SimProvider>
  );
}
