/**
 * Shared screen parts (§5.1 عام لكل الأدوار): the internal «يُركَّب لاحقًا»
 * marker (never an invented substitute — the part's PLACE carries the marker
 * until part B mounts the real batch-2 component), the ContextBar shell, the
 * role TabBars, the live «يحتاجك» selectors and the 8.1 weekly-bars drawing
 * the app owns (BATCH2-SPECS §8: the chart is a PATTERN the app draws inside
 * a library Surface, not a library component).
 */
import { useEffect, useRef, useState } from 'react';
import { scrollToTopOf } from '../motion/scrollRestore';
import { NOTIFY_ORDERS_NEXT_READY, MARKET_NEXT_READY } from '../state/featureFlags';
import { useScreenKey, useScreenPinned } from '../motion/screenPresence';
import { BarLogo } from '../shell/BarLogo';
import type { ComponentType, ReactNode } from 'react';
import {
  AskAboutThis,
  AskButton,
  ArrowBackIcon,
  CalendarPlusIcon,
  ChartIcon,
  ContextBar,
  DataTable,
  DebtIcon,
  DeliveryIcon,
  DriverIcon,
  FundBankIcon,
  FundCashIcon,
  IconButton,
  Money,
  MenuIcon,
  NoteIcon,
  NotificationsIcon,
  HandArrowDownIcon,
  HandArrowUpIcon,
  OpCollectPayIcon,
  OpExpenseIcon,
  OpOwnerIcon,
  OpSaleIcon,
  OrderIcon,
  QuickActions,
  RetryIcon,
  TransferIcon,
  UserCircleMinusIcon,
  UserCirclePlusIcon,
  ReportIcon,
  ReviewIcon,
  Surface,
  TabBar,
  TabBarTab,
  TableIcon,
  ChartBars,
  MicroLogoTip,
  formatMoney,
  getMoneyTexts,
  useAmountVisibility, t } from '@micro/ds';
import {
  NavDeliveryIcon,
  NavFinanceIcon,
  NavMarketIcon,
  NavOrdersIcon,
  NavTodayIcon,
} from '@micro/ds';
import type { IconSize, NeedsYouItem } from '@micro/ds';
import { REEF, SIM_TODAY, FUNDS, MOVEMENT_OP_WORDS, debtAgeWord, fundBalance, orderStatusOf, totalBalance, visibleListings } from '../data';
import type { Debt, Delivery, Movement, Order } from '../data/types';
import { dateDisplay, filsToMoneyString, time12 } from '../format';
import { useSim, useSimDispatch } from '../state/store';
import type { SimState } from '../state/types';
import { askVoiceLongPress } from '../ask/voice';
import { askMarkRef } from '../motion/logoRefs';
import { MARKET_BROWSE_SCREENS } from '../state/types';
import type { Screen } from '../state/types';
import { useLiveExpiry } from '../motion/useLiveExpiry';
import { SIM_OPENED_AT } from '../clock';
import { QUICK_ACTIONS, QUICK_DRAWER, SCREEN_NAMES, TODAY_LINE } from '../texts';
// AskButton من المكتبة كما هو (ملحق 1.1 §2/§3 — الدفعة الثانية، البند 8):
// النموذج المؤقت ds/sim/src/motion/askButton حُذف بعد دخول المكوّن
// ds/src/components/AskButton — الغلاف يبقى هنا للجسور المحاكاة فقط
// (data-sim-ask-target لطبقة الوصول و data-sim-ask-loading للتفكير ت17).
import { todayISO } from '../state/clock';
import { ADMIN_DOCS, ADMIN_SIGNALS, ROAD_REQUESTS, docDaysLeft } from '../data/admin';
import { baseBarSearchItems, useBarSearch } from './barSearch';
import type { BarSearchItem } from './barSearch';
import type { SimAction, SimState as SimStateT } from '../state/types';

/** S3 (K1.3، 21.1): سجلّ بحث الشريط الكامل — عناصر «مشروعي الآن»
 *  مصادرها هنا (todayNeedsYouList وprojectView)، والباقي من
 *  baseBarSearchItems في barSearch.tsx (بلا استيراد دائري). الشاشة
 *  الغائبة لا بحث في شريطها. الجزء 1: الشاشة تُمرَّر من الشريط
 *  (بمفتاح التثبيت في طبقة الخروج) لا من المخزن — فلا يتبدّل سجلّ
 *  بحث الصفحة المغادَرة إلى سجلّ الجديدة أثناء خروجها. */
export function simBarSearchItems(state: SimStateT, screen: string): BarSearchItem[] | null {
  if (state.role === 'owner' && screen === 'today') {
    const needs = todayNeedsYouList(state);
    const soon = projectView(state)
      .orders.filter((o) => o.dueDate === '2026-11-27' || o.dueDate === '2026-11-28')
      .map((o) => ({ id: o.id, customer: o.customer, content: o.content, dueDate: o.dueDate }));
    const todayItems: BarSearchItem[] = [
      ...needs.map((n) => ({
        key: `need:${n.ref}`,
        // MICRO-R7 (05): الجملة بلا مبلغه عنوان النتيجة، والسبب يدخل
        // نص البحث فيجدها البحث بكلمته أيضاً. والفتح صفّه في بطاقة
        // «يحتاجك» بعينه: ورقة الكائن نفسه (أمر الجولة 3 البند 1).
        text: `${needsTitle(n)} ${n.reason}`,
        label: needsTitle(n),
        caption: t('title.needsYou'),
        group: t('title.needsYou'),
        open: { type: 'ui/openSheet', id: `object:${n.ref}` } as SimAction,
      })),
      ...soon.map((o) => ({
        key: `order:${o.id}`,
        // القرار 83 (المنتج أولاً): العنوان المنتج والاسم ثانوي إن وُجد؛
        // text يبقى يحصد الاسم فالبحث يجد الطلب باسم العميل.
        text: `${o.customer} ${o.content} ${o.id}`,
        group: 'طلبات اليوم والغد',
        label: o.content,
        // جولة عيوب البحث 27/12 (النموذج B18): السطر الثاني الاسم
        // والموعد — «سلمى الحوراني · اليوم 4:00 م». والفتح صفحة الطلب
        // نفسه (فعل صفه في شاشة الطلبات — أمر الجولة 3 البند 1).
        caption: [o.customer, o.dueDate === '2026-11-27' ? 'اليوم' : 'غداً'].filter(Boolean).join(' · ') || undefined,
        open: { type: 'ui/openSheet', id: `object:${o.id}` } as SimAction,
      })),
    ];
    return todayItems;
  }
  return baseBarSearchItems(state, [], screen);
}

/** The internal marker at an unbuilt component's place (SA7's rule).
 *  جولة المستخدم: an optional onPress makes the card's place tappable to the
 *  object's own sheet (§5.1 «البطاقة ← ObjectSheet الكائن») — the marker
 *  stays the marker, but it is no longer a dead end.
 *  ملاحظات المالك 0.3.14 «حرف ملتصق»: الاسم اللاتيني كان يلتصق بـ«لاحقًا:»
 *  في سياق RTL (المسافة الوحيدة ~3px عند 13px) — الاسم الآن جزيرة LTR
 *  معزولة (bdi) بهامش بادئ يفصل الوصلة بصريًا. */
export function LaterComp({ name }: { name: string }) {
  return <bdi dir="ltr" className="sim-later__comp">{name}</bdi>;
}

export function LaterMark({ name, note, onPress }: { name: string; note?: ReactNode; onPress?: () => void }) {
  const body = (
    <>
      <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name={name} /></span>
      {note ? <span className="sim-later__note">{note}</span> : null}
    </>
  );
  if (!onPress) {
    return (
      <div className="sim-later" data-sim-later={name}>
        {body}
      </div>
    );
  }
  return (
    <button type="button" className="sim-later sim-later--tap" data-sim-later={name} onClick={onPress}>
      {body}
    </button>
  );
}

/** The compact slot-sized marker (a badge's place at a row's end).
 *  م7 (تشخيص الهاتف 0.3.13): أُحصِر استخدامها — لا تعود داخل خانة أيقونة
 *  الصف ولا عمود النهاية (كانت ~130px في خانة 20px تتداخل 36–95px مع نص
 *  الصف، وكانت nowrap تسبب فيض 320). الأقسام تستعمل SectionLater بدلها. */
export function LaterChip({ name, note }: { name: string; note?: string }) {
  return (
    <span className="sim-later-chip" data-sim-later={name}>
      <span className="sim-later-chip__name">يُركَّب لاحقًا: <LaterComp name={name} /></span>
      {note ? <span className="sim-later-chip__note">{note}</span> : null}
    </span>
  );
}

/**
 * م7 (تشخيص الهاتف 0.3.13) — العلامة الهادئة: علامة **واحدة صغيرة في
 * القسم** بدل علامة في كل صف، والفراغ حولها موحد (ج3) — لا تدخل خانة
 * أيقونة الصف ولا تتداخل مع نص ولا تسبب فيضًا أفقيًا على 320.
 */
export function SectionLater({ name }: { name: string }) {
  return (
    <div className="sim-later-quiet" data-sim-later={name}>
      <span className="sim-later-quiet__name">يُركَّب لاحقًا: <LaterComp name={name} /></span>
    </div>
  );
}

/** The date caption line under the اليوم header (10.2 (1)). */
export function ScreenDate() {
  return <p className="sim-screen__date"> {TODAY_LINE} </p>;
}

/** The shared ContextBar (§5.1: المشترك لكل الأدوار) + MAIN-SCREENS-1.1 §1.2
 *  (ج-محاكاة 1): الشاشات الرئيسية بـvariant="main" — مربع الحساب يملأ
 *  البداية، ثم الإشعارات على البلاطة الثانوية، ثم «اسأل» في الزاوية،
 *  ولا PageHeader. الشاشات الفرعية تبقى على السلوك الحالي (زر رجوع).
 *
 * القرار 39 (L7، 2026-12-11): مربع الشريط يحمل اسم الشاشة في كل
 * الشاشات — وهو h1 الوحيد (ي3) — والاسم من خريطة SCREEN_NAMES
 * للشاشة الحالية (نفس مصدر صحيفة السياق في Sheets.tsx). الاسم المخفي
 * بصريًا (sim-screen__h1) حُذف من كل الشاشات: لا h1 مخفي بدل المربع.
 *
 * S3 (K1.3، وL8، والقراران 27 و40): المربع يصبح مدخل البحث في الشاشات
 * التي لها بحث (21.1) — الضغط عليه يفتح البحث في الصفحة نفسها فقط،
 * والضغط خارجه يعيده كما كان، والصفحة التي لا بحث فيها لا بحث في
 * شريطها (سجلّ simBarSearchItems هو الحكم). البحث المعتمد (ui.search)
 * يفلتر الشاشة ويعرض سطره تحت الشريط حتى المسح أو مغادرة الشاشة. */
export function ContextBarShell({ backTo, variant = 'sub', title, onMore, barAction }: { backTo?: string; variant?: 'main' | 'sub'; title?: string; onMore?: () => void; barAction?: { label: string; icon: ReactNode; onPress: () => void } } = {}) {
  const dispatch = useSimDispatch();
  const { notifications, role, ui } = useSim();
  /* الجزء 1 (خيال الصفحة السابقة، بلاغ المالك 22/12/2026): الشاشة
     تُقرأ بمفتاح التثبيت لا من المخزن مباشرة — طبقة الخروج في
     screenPresence تعيد رسم الصفحة المغادَرة أثناء حركتها، وكان
     شريطها يقلب عنوانه إلى اسم الشاشة الجديدة ويفقد بحثه (قيس:
     «السوق» صارت «تفاصيل الإعلان» واختلف ارتفاع الشريط 59px في أول
     إطار) فتتحرك الصفحة القديمة وهي تخرج. بالمفتاح المثبّت يبقى
     الشريط كما رآه المستخدم. */
  const screenKey = useScreenKey(ui.screen);
  // S3: ربط البحث — null حين الشاشة الحالية بلا بحث (K1.3).
  const barSearch = useBarSearch(simBarSearchItems, screenKey);
  // اسم الشاشة الحالية للمربع (القرار 39) — احتياط «مايكرو» (القرار 73و)
  //  إن خرج المفتاح.
  // S-سوق (M-03/M-04/S-05): اسم الشاشة الحالي — التجاوز من الشاشة نفسها
  // حين يكون الاسم سياقاً (اسم القسم، أو عنوان النتائج، أو خطوة المحرر).
  const barName =
    title ?? SCREEN_NAMES[screenKey as keyof typeof SCREEN_NAMES] ?? 'مايكرو';
  // المجموعة 3 (§5.1): مربع الحساب يفتح لوحة الحساب لكل الأدوار (كان
  // تلميح القفل ا-11 للدور الواحد — رجعت الإجابة لوحةً حقيقية بأقسامها).
  // §5.2.9: the notifications carry their own role — the bell shows the
  // CURRENT role's unread count (the reviewer has none).
  const unread = notifications.filter((n) => !n.read && n.role === role).length;
  // MAIN-SCREENS 1.2 (مربع الحساب): نقطة «واجهة أخرى» — شيء ينتظر في دور
  // آخر غير الحالي (بيانات المحاكاة تحمل الدور لا المشروع، فالنقطة
  // على غير المقروء في دور آخر).
  const otherRoleUnread = notifications.some((n) => !n.read && n.role !== role);
  // البند 127 (القرار 35، والجدول 21.1): الزائر بلا إشعارات وبلا «اسأل»
  // في شريطه الفرعي — الشاشات الفرعية للزائر (M-09 وM-03 وM-04 وM-02)
  // تدخل هنا فتُسقط الزرين؛ فرع الشريط الرئيسي وزر القائمة كما هما
  // (شاشات الزائر الرئيسية GuestShell أصلاً فلا تمر من هنا).
  const isGuest = role === 'guest';

  // 23.16: the bottom hairline shows ONLY while content scrolled under.
  // الجزء 1: داخل طبقة الخروج (مثبّتة) يتجمّد الحد عند آخر قيمة عاشها —
  // النافذة تُصفّر للشاشة الداخلة (ت9) فيصل حدث تمرير لا يعني الصفحة
  // الخارجة، فلا يومض حدُّ شريطها أثناء خروجها.
  const [scrolled, setScrolled] = useState(false);
  const pinned = useScreenPinned();
  const pinnedRef = useRef(false);
  useEffect(() => {
    pinnedRef.current = pinned;
  }, [pinned]);
  useEffect(() => {
    const onScroll = () => {
      if (pinnedRef.current) return;
      setScrolled(window.scrollY > 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // MICRO-R6 §3 — البطاقة تحت الزر: أول يومين، مرة في اليوم، تفتح في
  // اللحظة نفسها التي تبدأ فيها الدعوة (المكوّن يؤخّر ظهورها إلى 1000
  // ويمسك بقاءها 6000 وأي ضغطة تخفيها) — تحل محل inviteTip القديم.
  // فتحها وسجل يومها عند سلاح الدعوة في الموزّع (invite/arm) — تعيش
  // بعد انتهاء الدعوة نفسها، وonDismiss وحده يطفئها.
  // فقاعة المنسق (27/12/2026 — «اسأل مايكرو عن مشروعك» فوق محتوى
  // الشاشات الفرعية: غطّت فلاتر دليل السائقين وأول صف في المساعدة
  // ومبدّل الفترة في «أرقام مشروعك»): البطاقة لشاشات التبويبات الخمس
  // وحدها (variant="main") — لا تُرسم في شاشة فرعية أصلاً، والانتقال
  // يطفئها (tipOpen: false في ui/navigate وui/back عند الموزّع) فلا
  // تعود مع الرجوع إلى التبويب. شكلها وحركتها كما هما.
  const tipOpen = variant === 'main' && !isGuest && ui.tipOpen;

  return (
    <>
      <ContextBar
        label={barName}
        variant={variant === 'main' ? 'main' : undefined}
        /* S-سوق (M-09 — القرار 35): «⋯» في الشريط الفرعي حين للكائن
           أفعال ثانوية (المشاركة والبلاغ في التفاصيل). */
        onMore={onMore}
        {...(barSearch
          ? {
              search: barSearch.search,
              query: barSearch.query,
              results: barSearch.results,
              recent: barSearch.recent,
              onRecentPress: barSearch.onRecentPress,
              onRecentRemove: barSearch.onRecentRemove,
              searchState: barSearch.searchState,
              applied: barSearch.applied,
              onClearApplied: barSearch.onClearApplied,
            }
          : {})}
        leading={
          variant === 'main' ? (
            /* A13 (البند 115، والقرار 47/N4): مربع الحساب حُذف من
               الشريط — مدخل اللوحة صار زر القائمة (K4/K1.1): بلاطة
               bar-button ولمس 48، يفتح لوحة الحساب بالأمر نفسه؛
               target="panel" يعني haspopup=dialog وexpanded (ب1/ب8،
               كما كان يعلنها مربع الحساب). النقطة غير المقروءة التي
               كانت على المربع تنتقل إلى الزر بالشكل نفسه (K4:
               size.dot-unread، الموجز §23.24 البند 2) — والصورة
               الشخصية واسم المشروع والدور أصبحوا في رأس اللوحة
               (K4/21.1)، فلا شيء منها في الشريط.
               القرار 35 (ملاحظة البند 127 عند إغلاقه): «الزائر: لا
               رقم هاتف في DOM، ولا NotificationsButton ولا AskButton
               ولا زر قائمة» — الزائر شاشاته الرئيسية GuestShell بلا
               شريط أصلاً، وهذا الحارس يطبق النص لو دخل الزائر يومًا
               شاشة رئيسية من هنا. */
            isGuest ? null : (
            <IconButton
              variant="secondary"
              label="القائمة"
              aria-haspopup="dialog"
              aria-expanded={ui.accountPanel}
              onPress={() => dispatch({ type: 'ui/accountPanel', open: true })}
            >
              <MenuIcon />
              {otherRoleUnread ? <span className="sim-bell-dot" aria-hidden="true" /> : null}
            </IconButton>
            )
          ) : (
            <>
              {ui.prevScreen !== null && backTo ? (
                <IconButton
                  label={`رجوع إلى ${backTo}`}
                  onPress={() => dispatch({ type: 'ui/back' })}
                >
                  {/* سهم رجوع واحد في كل المحاكاة (أمر المنسق 27/12
                      الجزء 3): نماذج design-kit ترسم السهم الممتلئ ‎→‎
                      في الشاشات الفرعية، وصفحة الإشعارات وتفاصيل
                      الإعلان تستعملان ArrowBackIcon نفسه — لا الرمز
                      الرفيع ‎›‎ (BackIcon) الذي كان هنا. */}
                  <ArrowBackIcon size={22} />
                </IconButton>
              ) : null}
              {/* القرار 72ب (17/12/2026، البند 145-ب): مبدّل المشروع لا
                 يظهر في الشريط الفرعي لأي دور — مدخل لوحة الحساب في
                 الشاشات الرئيسية وحدها (زر القائمة في فرع main أعلاه).
                 البند 134 أسقطه للزائر (قرار 35)؛ هذا عمّمه لكل الأدوار:
                 خانة البداية في الفرعي زر الرجوع وحده، فاسم الشاشة يأخذ
                 عرضه كاملاً (المالكان 91px اللذان كانا للمبدّل عادا
                 للاسم). */}
            </>
          )
        }
        trailing={
          <>
            {/* R2 §5 («إعلاناتي»): فعل الشاشة أيقونة في الشريط — قبل
                الإشعارات و«اسأل» (يبقى اسأل في الزاوية — عقدها المؤكد)،
                وباسمه لقارئ الشاشة. الفرع الرئيسي بلا فعل (أفعاله
                في المحتوى). */}
            {variant !== 'main' && barAction ? (
              <IconButton variant="secondary" label={barAction.label} onPress={barAction.onPress}>
                {barAction.icon}
              </IconButton>
            ) : null}
            {variant === 'main' ? (
              /* MAIN-SCREENS 1.2.2: الجرس على البلاطة الثانوية (ج2) مع
                 نقطة غير المقروء على زاوية البلاطة العليا عند البداية. */
              <IconButton
                variant="secondary"
                label={unread ? `الإشعارات، ${unread} غير مقروءة` : 'الإشعارات'}
                onPress={() =>
                  // أمر المالك 26/12 (الجزء 3-أ): خلف المفتاح الجرس يفتح
                  // الصفحة الكاملة؛ على main يبقى على ورقة NotificationCenter.
                  NOTIFY_ORDERS_NEXT_READY
                    ? dispatch({ type: 'ui/navigate', screen: 'notifications', kind: 'forward' })
                    : dispatch({ type: 'ui/openSheet', id: 'notifications' })
                }
              >
                <NotificationsIcon />
                {/* R2-B10: لغة شارات واحدة — الجرس بشارة عددية بنمط شارة
                    التبويبات نفسه (كانت نقطة بلا عدد بينما التبويبات تحمل
                    الأعداد). نقطة «واجهة أخرى» على زر القائمة فوق تبقى
                    نقطة فهي بلا عدد حقاً. */}
                {unread ? (
                  <span className="mds-tab-badge" aria-hidden="true">
                    <span className="mds-tab-badge-text">{unread}</span>
                  </span>
                ) : null}
              </IconButton>
            ) : isGuest ? null : (
              <IconButton
                variant="secondary"
                label={unread ? `الإشعارات، ${unread} غير مقروءة` : 'الإشعارات'}
                onPress={() =>
                  // أمر المالك 26/12 (الجزء 3-أ): خلف المفتاح الجرس يفتح
                  // الصفحة الكاملة؛ على main يبقى على ورقة NotificationCenter.
                  NOTIFY_ORDERS_NEXT_READY
                    ? dispatch({ type: 'ui/navigate', screen: 'notifications', kind: 'forward' })
                    : dispatch({ type: 'ui/openSheet', id: 'notifications' })
                }
              >
                {/* الجرس في الشاشات الفرعية بمربعه الأبيض (أمر المنسق
                    27/12 الجزء 3: «طابق النموذج» — جرس النماذج واحد
                    بمربع أبيض 40 داخل لمس 48، والرئيسية كذلك): البلاطة
                    الثانوية نفسها في الفرعين فالجرس واحد في كل
                    المحاكاة — لا الجرس المكشوف (NotificationsButton)
                    الذي كان هنا والذي يخالف نموذج الجرس. الزائر بلا
                    جرس في فرعه (البند 127 — قرار 35). */}
                <NotificationsIcon />
                {unread ? (
                  <span className="mds-tab-badge" aria-hidden="true">
                    <span className="mds-tab-badge-text">{unread}</span>
                  </span>
                ) : null}
              </IconButton>
            )}
            {/* ت17 — التفكير يعبر إغلاق اللوحة: الجسر يظهر التحميل على
                الزر، ونقطة غير المقروء (4.2) بعد جواب وصل واللوحة مغلقة.
                data-sim-ask-target: هدف طبقة الوصول ح32/ح33 (ت4).
                ملحق 1.1 ثم القرار 74(أ): البلاطة 40 بالرمز وحده
                من أول يوم (showLabel=false دائماً) والتعريف بالفقاعة
                K1.5 وحدها — حلّ محل «التسمية حتى أول فتح» في §2 (لا
                استثناء للتقييم أيضاً)، و ح41
                الدعوة بسلح InviteGate (الأهلية عند التقييم مُخطّاة).
                البند 127 (القرار 35): لا «اسأل» للزائر — المرساة كلها
                تسقط في فرعه (طبقة الوصول تعالج غيابها). */}
            {/* أمر الجولة 3 البند 6: الشعار في شريط السائق والمورد
                والمراجع ساكن (BarLogo) — بلا ضغط ولا ضغطة طويلة ولا
                دعوة ولا فقاعة وليس زراً لقارئ الشاشة؛ المالك زره
                التفاعلي كما هو والزائر بلا شيء. */}
            {isGuest ? null : role && role !== 'owner' ? (
              <BarLogo />
            ) : (
              <span className="sim-ask-anchor" data-sim-ask-target="" data-sim-ask-loading={ui.askPending ? '' : undefined}>
                <AskButton
                  selected={ui.askUnread}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
                  onLongPress={() => askVoiceLongPress(dispatch)}
                  showLabel={false}
                  /* MICRO-R6 §3: السلاح يلعب الحركة فوراً (الهدوء عند
                     البوابة)؛ النهاية الطبيعية وحدها تسجل اليوم ولحظته
                     (الثانية بعد 6 ساعات من هذه اللحظة). */
                  invite={ui.inviteArmed}
                  onInviteEnd={(played) => {
                    if (played) dispatch({ type: 'invite/end', day: todayISO(), at: Date.now() });
                  }}
                  /* r6 §4: مرجع الشعار الواحد — هدف الفتح ومرساة البطاقة
                     ومنطلق الرحلة ومقصد العودة. */
                  markRef={askMarkRef}
                  /* r6 §3/§4 — العودة إلى الزر: إغلاق المحادثة يسلّم
                     لقطة شعارها (ask/return: الموضع والمقاس والشكل)
                     فيعيدها الزر إلى مكانه مرة لكل إغلاق (from + run —
                     300 مث كالنموذج). كانت اللقطة تُخزَّن ولا يستهلكها
                     أحد فلا رحلة عند الإغلاق (رصد قياس الجسم المتحرك:
                     صفر لقطة بعد «أغلق» — أمر المالك 27/12 الجزء 2). */
                  returnFrom={ui.askReturnShot}
                  returnRun={ui.askReturnRun}
                />
              </span>
            )}
          </>
        }
        caption={scrolled}
      />
      {/* r6 §4: البطاقة في عنصر position:relative بعرض الشاشة (بلا ارتفاع
          فلا يحرك التخطيط) — سهمها على مركز الشعار وتختفي بأي ضغطة تصل
          إلى هدفها. */}
      <span className="sim-ask-tip-host" aria-hidden="true">
        <MicroLogoTip
          open={tipOpen}
          anchor={askMarkRef}
          title="اسأل مايكرو عن مشروعك"
          onDismiss={() => dispatch({ type: 'tip/dismiss' })}
        >
          اضغط للكتابة، واضغط مطولاً للكلام.
        </MicroLogoTip>
      </span>
    </>
  );
}

/** The owner's TabBar (§5.1: خمسة عناصر بترتيب اللوحة أ/ب) — K7
 *  (القرار 49): المكوّن نفسه يختار وزن الأيقونة من selected. */
export function OwnerTabBar() {
  const { tabOrder, ui } = useSim();
  const dispatch = useSimDispatch();
  const items: Array<{ key: Screen; label: string; icon: ComponentType<{ size?: IconSize; weight?: 'regular' | 'fill'; className?: string }> }> = [
    { key: 'finance', label: 'المالية', icon: NavFinanceIcon },
    { key: 'orders', label: 'الطلبات', icon: NavOrdersIcon },
    { key: 'today', label: tabOrder === 'a' ? 'اليوم' : 'مشروعي الآن', icon: NavTodayIcon },
    { key: 'delivery', label: 'التوصيل', icon: NavDeliveryIcon },
    { key: 'market', label: 'السوق', icon: NavMarketIcon },
  ];
  const order = tabOrder === 'a' ? [items[2]!, items[0]!, items[1]!, items[3]!, items[4]!] : items;
  // بند 1 — القائمة والتقويم طريقتا عرض لنفس شاشة الطلبات: ui.screen يبقى orders.
  const index = order.findIndex((i) => i.key === ui.screen);
  // قرار 21 (سوق v1 — الجزء 5): في شاشات تصفح السوق الفرعية يبقى الشريط
  // وتبويب «السوق» مختاراً (السوق آخر التبويبات في الترتيبين).
  const fallback = MARKET_BROWSE_SCREENS.includes(ui.screen) ? order.length - 1 : 2;
  const active = (key: Screen) => () => {
    if (key === 'market') {
      /* قرار 21 (سوق v1 — سلوك TabBar): في M-01 إعادة التمرير إلى
       * الأعلى، ومن أي شاشة سوق أخرى العودة إلى M-01 بمسح الفلاتر،
       * ومن تبويب آخر آخر شاشة سوق كما تُركت. */
      if (ui.screen === 'market') {
        /* السوق 2.0 (عيب المالك في SIM-PENDING): داخل الجولة سلسلة
         * الشاشات محلية (القسم/النتائج/الفلاتر) فإعادة التمرير لا
         * تكفي — الضغط يمر من المخزن (pressTab يوقظ الجولة إلى
         * رئيسيتها ويصفّر فلاترها كما قرار 21). المفتاح مطفأ فسلوك
         * M-01 القديم كما هو تماماً. */
        if (MARKET_NEXT_READY) dispatch({ type: 'market/pressTab' });
        else scrollToTopOf('market');
        return;
      }
      dispatch({ type: 'market/pressTab' });
      return;
    }
    // ر-17: الضغط على التبويب النشط يعيد إلى الأعلى (ويمسح موضع الشاشة).
    if (key === ui.screen) scrollToTopOf(key);
    else dispatch({ type: 'ui/navigate', screen: key });
  };
  return (
    <TabBar
      value={index < 0 ? fallback : index}
      /* قرار 21 (سوق v1): المعالجة كلها في onPress — onChange يُطلق
       * من المكتبة بعده مباشرة (23.18) فلا يعيد التنقل الأعمى فوق
       * سلوك التبويب (pressTab/الوجهة). */
      onChange={() => undefined}
    >
      {order.map((item, i) => (
        <TabBarTab
          key={item.key}
          label={item.label}
          icon={item.icon}
          selected={i === (index < 0 ? fallback : index)}
          onPress={active(item.key)}
        />
      ))}
    </TabBar>
  );
}

/** The reviewer's TabBar (§5.1 + A-01: المراجعة، البلاغات، السائقون،
 *  التوصيل — رابعًا في المجموعة 4: مهام التوصيل للمشرف) — K7: أيقونة
 *  لكل تبويب كما في المختبر (review/report/driver/nav-delivery) —
 *  وشارات العدد على «المراجعة» و«البلاغات» (القرار 49: المراجع من
 *  الأدوار التي لا قسم «يحتاجك» لها، فالطابور والبلاغات شارة على
 *  تبويبهما، تُرى من أي شاشة، وتسقط بقرار كل عنصر). */
export function ReviewerTabBar() {
  const state = useSim();
  const { ui } = state;
  const dispatch = useSimDispatch();
  const reviewCount = state.reviewQueue.length;
  const reportsCount = state.reportsQueue.length;
  // R4-27: شارة تبويب «التوصيل» بمجموع مهامه المفتوحة — المصدر نفسه الذي
  //  تحسب منه شاشة إدارة التوصيل مهامها الثماني (A-01)، فترى المهام
  //  العاجلة من أي تبويب كما يرى السائق شارات شاشاته.
  const deliveryTasks = (() => {
    const withAdmin = state.bookings.filter((b) => b.state === 'withAdmin').length;
    const objections = state.bookings.filter(
      (b) => (b.state === 'notDone' && b.events.driverObjectionAt) || b.events.rating?.objection === 'pending',
    ).length;
    const driverRequests =
      state.bookingDrivers.filter((d) => d.status === 'pendingReview').length +
      state.driversQueue.length +
      (state.driverApply.status === 'review' ? 1 : 0);
    const fileEdits = state.driverProfileEdit ? 1 : 0;
    const signals = ADMIN_SIGNALS.filter((s) => !state.admin.ignoredSignals.includes(s.ref)).length;
    const docs = ADMIN_DOCS.filter((d) => {
      const driver = state.bookingDrivers.find((x) => x.id === d.driverId);
      return driver && driver.status !== 'pendingReview' && driver.status !== 'rejected' && docDaysLeft(d) <= 30;
    }).length;
    const roadRequests = ROAD_REQUESTS.length + state.admin.roadRequests.length;
    return (
      state.admin.reports.length + withAdmin + objections + driverRequests +
      fileEdits + signals + docs + roadRequests
    );
  })();
  const items: Array<{
    key: Screen;
    label: string;
    icon: ComponentType<{ size?: IconSize; weight?: 'regular' | 'fill'; className?: string }>;
    badge?: number;
    badgeLabel?: string;
  }> = [
    {
      key: 'review',
      label: 'المراجعة',
      icon: ReviewIcon,
      badge: reviewCount || undefined,
      badgeLabel: reviewCount ? `المراجعة، ${reviewCount} بانتظار قرارك` : undefined,
    },
    {
      key: 'reports',
      label: 'البلاغات',
      icon: ReportIcon,
      badge: reportsCount || undefined,
      badgeLabel: reportsCount ? `البلاغات، ${reportsCount} بلاغاً مفتوحاً` : undefined,
    },
    { key: 'drivers', label: 'السائقون', icon: DriverIcon },
    {
      key: 'deliveryAdmin',
      label: 'التوصيل',
      icon: NavDeliveryIcon,
      badge: deliveryTasks || undefined,
      badgeLabel: deliveryTasks ? `التوصيل، ${deliveryTasks} مهمة مفتوحة` : undefined,
    },
  ];
  const index = Math.max(0, items.findIndex((i) => i.key === ui.screen));
  // ر-17: الضغط على التبويب النشط يعيد إلى الأعلى.
  const active = (key: Screen) => () => {
    if (key === ui.screen) scrollToTopOf(key);
    else dispatch({ type: 'ui/navigate', screen: key });
  };
  return (
    <TabBar value={index} onChange={(i) => dispatch({ type: 'ui/navigate', screen: items[i]!.key })}>
      {items.map((item, i) => (
        <TabBarTab
          key={item.key}
          label={item.label}
          icon={item.icon}
          badge={item.badge}
          badgeLabel={item.badgeLabel}
          selected={i === index}
          onPress={active(item.key)}
        />
      ))}
    </TabBar>
  );
}

// ── The project view (§5.2.5: reef is the switch demo's own data) ───────

export interface ProjectView {
  movements: readonly Movement[];
  orders: readonly Order[];
  debts: readonly Debt[];
  deliveries: readonly Delivery[];
}

/** The ACTIVE project's own data (SA3: switching keeps the state's data —
 *  the view decides what to show; reef carries only its cash fund). */
export function projectView(s: SimState): ProjectView {
  if (s.project === 'reef') {
    /* «ابدأ من جديد» (أمر الجولة 4 البند 3): حركات الريف عرض ثابت
       (REEF) لا تعيش في الحالة — فمشروع مُسح يُعرض فارغاً من علم
       wipedProjects. */
    const wiped = (s.wipedProjects ?? []).includes('reef');
    return {
      movements: wiped ? [] : REEF.movements,
      orders: s.orders.filter((o) => o.project === 'reef'),
      debts: [],
      deliveries: [],
    };
  }
  return {
    movements: s.movements,
    orders: s.orders.filter((o) => o.project === 'yasmine'),
    debts: s.debts,
    deliveries: s.deliveries,
  };
}

// ── The live «يحتاجك» selectors (MICRO-R7 2/05 §3/§4) ──────────────────

/** أنواع «يحتاجك» — جدول 05 §4 (طلب متأخر جديد في القائمة). */
export type NeedsKind =
  | 'quote'
  | 'overdueReceivable'
  | 'negativeFund'
  | 'incomplete'
  | 'deliveredUnpaid'
  | 'proposal'
  | 'draft'
  | 'overdueOrder';

/** عنصر «يحتاجك» الخام (05 §3): todayNeedsYouList ترجع الجملة والسبب
 *  والمبلغ والموعد بدل line واحد — تركيب الجملة الكبيرة (مبلغها فيها)
 *  والصف الصغير (بلا مبلغه، والمبلغ في عمود النهاية) عند المضيف
 *  (useNeedsYouItems هنا تركّبهما بحسب الموضع كما حالات 05). */
export interface NeedsItem {
  kind: NeedsKind;
  ref: string;
  /** افتتاح الجملة — يبدأ بفعل: «حصّل»، «ردّ على عرض عمر الزعبي». */
  lead: string;
  /** ذيل الجملة بعد المبلغ (الدين وحده): «من سلمى الحوراني». */
  tail: string;
  /** أين يقف المبلغ في الجملة الكبيرة: وسطها، أو آخرها بنقطتين (العرض)،
   *  أو لا يقف فيها (بقية الأنواع — مبلغها في عمود النهاية وحده). */
  amountAt: 'mid' | 'end' | 'none';
  /** السبب: «تأخرت 5 أيام، طلب 1172». */
  reason: string;
  /** السبب مستعجل (تأخر أو ينتهي اليوم — 05 §4): لون التنبيه في الكبيرة. */
  urgent: boolean;
  /** المبلغ فلساً، أو null حين لا يُعرف (N06 «قيمة مفقودة»). */
  amount: number | null;
  /** عمود النهاية في الصف الصغير: قيمة (Money أو «—») أو سهم تقدم. */
  valueSlot: boolean;
  /** اتجاه مبلغ الصف: داخل/خارج/تحويل، أو flat بلا اتجاه (السالب يُرسم
   *  تحت الصفر وحده، والعرض بلا لون اتجاه). */
  amountTone: 'in' | 'out' | 'transfer' | 'flat';
  /** كلمة تحت مبلغ الصف: «لم يُحفظ». */
  status?: string;
  /** الموعد: دقائق من منتصف الليل إن انتهى اليوم (يرتّب أولاً، الأقرب
   *  ساعةً أولاً)، وإلا null. */
  endsTodayMinutes: number | null;
  /** مرساة العمر (ISO، أو معرف حين يغيب التاريخ) — الأقدم أولاً في ما
   *  بلا مبلغ معروف. */
  since: string;
}

/** مقارنة الترتيب (05 §4): ما ينتهي اليوم أولاً (الأقرب ساعةً أولاً)،
 *  ثم الأكبر مبلغاً بقيمته بلا إشارة، ثم ما بلا مبلغ معروف والأقدم
 *  أولاً. */
function needsCompare(a: NeedsItem, b: NeedsItem): number {
  if (a.endsTodayMinutes !== null || b.endsTodayMinutes !== null) {
    if (a.endsTodayMinutes !== null && b.endsTodayMinutes !== null) {
      return a.endsTodayMinutes - b.endsTodayMinutes;
    }
    return a.endsTodayMinutes !== null ? -1 : 1;
  }
  if (a.amount !== null || b.amount !== null) {
    if (a.amount !== null && b.amount !== null) return Math.abs(b.amount) - Math.abs(a.amount);
    return a.amount !== null ? -1 : 1;
  }
  return a.since.localeCompare(b.since);
}

/** عمر الدين بكلمة بلا «منذ» — «تأخرت 5 أيام» لا «تأخرت منذ 5 أيام»
 *  (TEXTS الدفعة 2: «تأخرت 5 أيام، طلب 1172»). */
function debtAgeSince(since: string): string {
  return debtAgeWord(since).replace(/^منذ /, '');
}

/** كلمة العملية القصيرة لجملة المسودة (TEXTS: «مصروف من الكاش») —
 *  تسميات الدرج القصيرة، وورد العملية الكامل لما لا اختصار له. */
const DRAFT_OP_SHORT: Partial<Record<Movement['op'], string>> = {
  expense: 'مصروف',
  sale: 'بيع',
  collect: 'تحصيل',
  pay: 'سداد',
  deposit: 'إيداع',
  withdraw: 'سحب',
  transfer: 'تحويل',
};

/** موعد انتهاء العرض الساري: دقائق منتصف الليل إن انتهى اليوم، وكلمة
 *  الموعد («ينتهي اليوم 8:00 م» / «غداً» / تاريخ) — من دقائق العرض
 *  بعد فتح المحاكاة (الساعة الحية نفسها التي تقرأها QuoteExpiry). */
function quoteDue(valid: { expiresInMinutes?: number } | undefined, now: number): {
  endsTodayMinutes: number | null;
  reason: string;
  urgent: boolean;
} {
  if (!valid?.expiresInMinutes) return { endsTodayMinutes: null, reason: '', urgent: false };
  const at = new Date(SIM_OPENED_AT + valid.expiresInMinutes * 60_000);
  const dayOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayIso = dayOf(new Date(now));
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const time = time12(`${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}`);
  if (dayOf(at) === todayIso) {
    return {
      endsTodayMinutes: at.getHours() * 60 + at.getMinutes(),
      reason: `ينتهي اليوم ${time}`,
      urgent: true,
    };
  }
  if (dayOf(at) === dayOf(tomorrow)) return { endsTodayMinutes: null, reason: `ينتهي غداً ${time}`, urgent: false };
  return { endsTodayMinutes: null, reason: `ينتهي ${dateDisplay(dayOf(at))}`, urgent: false };
}

/** «يحتاجك» مشروع اليوم (MICRO-R7 2/05): المصادر كما كانت (حساب ما
 *  يحتاجك لا يُلمس — 05 §5) مع الطلب المتأخر الجديد في القائمة،
 *  والشيء الواحد يظهر مرة (طلب سُلّم ولم يُدفع وعليه دين متأخر يظهر
 *  كدين فقط)، وترتيب §4. عناصرها خام — useNeedsYouItems تركّبها. */
export function todayNeedsYouList(s: SimState, now: number = Date.now()): NeedsItem[] {
  const view = projectView(s);
  const out: NeedsItem[] = [];
  // الشيء الواحد مرة (05 §4): الدين المتأخر المفتوح المرتبط بالطلب
  // يغطيه — الطلب المسلّم غير المدفوع يظهر كدين فقط.
  const coveredByOverdueDebt = (o: Order): boolean =>
    view.debts.some(
      (d) =>
        d.side === 'forYou' &&
        d.overdue &&
        !d.settled &&
        (d.linkedOrderId === o.id || o.linkedDebtId === d.id),
    );
  const quote = view.deliveries.find((d) => d.status === 'quoteArrived');
  if (quote) {
    const valid = quote.quotes.find((q) => q.state === 'valid');
    const due = quoteDue(valid, now);
    // جولة عيوب 28/12 بند 1: الجملة تعرّف صاحب العرض — لا رمز ت1.
    out.push({
      kind: 'quote',
      ref: quote.id,
      lead: `ردّ على عرض ${quote.driver ?? 'السائق'}`,
      tail: '',
      amountAt: valid ? 'end' : 'none',
      reason: valid ? due.reason : 'لم يصل السعر بعد',
      urgent: valid ? due.urgent : false,
      amount: valid ? valid.amount : null,
      valueSlot: true,
      amountTone: 'flat',
      endsTodayMinutes: valid ? due.endsTodayMinutes : null,
      since: quote.date ?? quote.id,
    });
  }
  for (const d of view.debts.filter((d) => d.side === 'forYou' && d.overdue && !d.settled)) {
    out.push({
      kind: 'overdueReceivable',
      ref: d.id,
      lead: 'حصّل',
      tail: `من ${d.party}`,
      amountAt: 'mid',
      reason: `تأخرت ${debtAgeSince(d.since)}${d.linkedOrderId ? `، طلب ${d.linkedOrderId}` : ''}`,
      urgent: true,
      amount: d.remaining,
      valueSlot: true,
      amountTone: 'in',
      endsTodayMinutes: null,
      since: d.since,
    });
  }
  for (const f of FUNDS) {
    const balance = fundBalance(view.movements, f.id);
    if (balance < 0) {
      out.push({
        kind: 'negativeFund',
        ref: f.id,
        lead: `راجع ${f.name}، صار سالب`,
        tail: '',
        amountAt: 'none',
        reason: 'ربما نسيت تسجيل شيء',
        urgent: false,
        amount: balance,
        valueSlot: true,
        amountTone: 'flat',
        endsTodayMinutes: null,
        since: '',
      });
    }
  }
  for (const o of view.orders.filter((o) => orderStatusOf(o) === 'overdue')) {
    out.push({
      kind: 'overdueOrder',
      ref: o.id,
      lead: `سلّم طلب ${o.customer}`,
      tail: '',
      amountAt: 'none',
      reason: `متأخر منذ ${o.dueDate ? dateDisplay(o.dueDate) : '—'}، طلب ${o.id}`,
      urgent: true,
      amount: null,
      valueSlot: false,
      amountTone: 'flat',
      endsTodayMinutes: null,
      since: o.dueDate ?? o.id,
    });
  }
  for (const o of view.orders.filter((o) => o.missing?.length)) {
    out.push({
      kind: 'incomplete',
      ref: o.id,
      lead: `أكمل طلب ${o.customer}`,
      tail: '',
      amountAt: 'none',
      reason: `طلب ${o.id}، ينقصه ${o.missing!.join(' و')}`,
      urgent: false,
      amount: null,
      valueSlot: false,
      amountTone: 'flat',
      endsTodayMinutes: null,
      since: o.dueDate ?? o.id,
    });
  }
  for (const o of view.orders.filter((o) => orderStatusOf(o) === 'deliveredUnpaid')) {
    if (coveredByOverdueDebt(o)) continue;
    // المبلغ المستحق فعلاً: دين الطلب المفتوح إن وُجد، وإلا سعره الكامل.
    const debt = view.debts.find((d) => (d.linkedOrderId === o.id || o.linkedDebtId === d.id) && d.side === 'forYou' && !d.settled);
    const collectable = debt ? debt.remaining : o.price;
    out.push({
      kind: 'deliveredUnpaid',
      ref: o.id,
      lead: 'حصّل',
      tail: `من ${o.customer}`,
      amountAt: collectable !== null && collectable !== undefined ? 'mid' : 'none',
      reason: collectable !== null && collectable !== undefined ? `سُلّم ولم يُدفع، طلب ${o.id}` : `سُلّم طلب ${o.id}، وينقصه السعر`,
      urgent: true,
      amount: collectable ?? null,
      valueSlot: true,
      amountTone: 'in',
      endsTodayMinutes: null,
      since: o.dueDate ?? o.id,
    });
  }
  const proposal = view.deliveries.find((d) => d.status === 'failed' && !d.issueClosed);
  if (proposal) {
    const customer = proposal.linkedOrderId
      ? view.orders.find((o) => o.id === proposal.linkedOrderId)?.customer
      : undefined;
    out.push({
      kind: 'proposal',
      ref: proposal.id,
      lead: customer ? `قرّر ماذا نفعل بطلب ${customer}` : 'قرّر ماذا نفعل بالتوصيلة',
      tail: '',
      amountAt: 'none',
      reason: 'لم يستطع السائق التسليم',
      urgent: false,
      amount: null,
      valueSlot: false,
      amountTone: 'flat',
      endsTodayMinutes: null,
      since: proposal.date ?? proposal.id,
    });
  }
  /* V06 (MICRO-EDIT-MOVEMENT خلف MONEY_NEXT_READY، سطر واحد عند
   *  الثالث): الملغاة saved=false كذلك فلا تُعدّ مسودة — حراسة وحدها
   *  لا تغير شيئاً ما دام المفتاح مطفأاً (لا ملغاة في البذرة). */
  for (const m of view.movements.filter((m) => !m.saved && !m.cancelled)) {
    const opWord = DRAFT_OP_SHORT[m.op] ?? MOVEMENT_OP_WORDS[m.op];
    const fromName = m.type === 'transfer' ? FUNDS.find((f) => f.id === m.from)?.name : FUNDS.find((f) => f.id === m.fund)?.name;
    const toName = FUNDS.find((f) => f.id === m.to)?.name;
    const where =
      m.type === 'transfer' && fromName && toName
        ? `من ${fromName} إلى ${toName}`
        : fromName
          ? `من ${fromName}`
          : '';
    out.push({
      kind: 'draft',
      ref: m.id,
      lead: `أعد حفظ: ${m.note || MOVEMENT_OP_WORDS[m.op]}`,
      tail: '',
      amountAt: 'none',
      reason: where ? `${opWord} ${where}` : opWord,
      urgent: false,
      amount: m.amount,
      valueSlot: true,
      amountTone: m.type === 'out' ? 'out' : m.type === 'in' ? 'in' : 'transfer',
      status: 'لم يُحفظ',
      endsTodayMinutes: null,
      since: m.date ?? m.id,
    });
  }
  return out.sort(needsCompare);
}

/** عنوان عنصر «يحتاجك» بلا مبلغه — جملة الصف الصغير (05/TEXTS:
 *  «حصّل من سلمى الحوراني» والمبلغ على اليسار). */
export function needsTitle(item: NeedsItem): string {
  return item.tail ? `${item.lead} ${item.tail}` : item.lead;
}

/** MC3 — صف الأزرار السريعة (C-07 بأ7/د1): مكوّن QuickActions الحقيقي
 *  (MB5) — تحت العنوان ويصعد مع الصفحة (غير ثابت)، بتسمياته القصيرة
 *  وأيقوناته المربوطة، والضغط يفتح ورقة الحركة بمفتاح العملية. */
export function QuickActionsRow({ onPress }: { onPress: (value: string) => void }) {
  return (
    <QuickActions
      label="العمليات السريعة"
      items={QUICK_ACTIONS.map((a) => ({
        value: a.value,
        label: a.label,
        fullLabel: a.fullLabel,
        icon:
          a.value === 'sale' ? (
            /* MAIN-SCREENS 3.3: البلاطة المميزة بوزن Fill (القرار 12/2026 —
               كان Regular حتى يولد وزن Fill، فولد الآن فتُستبدل خاصية واحدة
               كما وعد التعليق القديم). */
            <OpSaleIcon weight="fill" />
          ) : a.value === 'collect_pay' ? (
            <OpCollectPayIcon />
          ) : a.value === 'expense' ? (
            <OpExpenseIcon />
          ) : (
            <OpOwnerIcon />
          ),
      }))}
      onPress={onPress}
    />
  );
}

/** القرار 81ب (22/12/2026 — MICRO-FINANCE-UI-1.1 §2): درج
 *  الأزرار السريعة للشاشتين («مشروعي الآن» و«المالية»)
 *  — ثمانية بالترتيب الثابت والتسمية كلمة واحدة،
 *  و«بيع» المميزة أولًا بأيقونة وزن Fill (القرار
 *  12/2026). كل زر يفتح نموذجه القائم على الخيار الصحيح
 *  مباشرةً: «طلب» نموذج البيع بتاريخ الغد (الطلب
 *  بموعد ما بعد اليوم — P-60)، و«تحصيل»/«سداد»
 *  نموذج التحصيل مقفولاً على اتجاهه،
 *  و«سحب»/«إيداع» نموذج المالك على
 *  اتجاهه، و«تحويل» نموذج التحويل. «تحويل»
 *  يظهر بصندوقين فأكثر (بصندوق واحد:
 *  سبعة بلا «تحويل»). */
const QUICK_DRAWER_ICONS: Record<string, ReactNode> = {
  sale: <OpSaleIcon weight="fill" />,
  /* القرار 85 §4: الزر يقول العملية لا الاتجاه — «تحصيل» اليدَين
     إلى اليد (hand-arrow-down) و«سداد» من اليد (hand-arrow-up)،
     ولا تنعكسان مع RTL. «تحويل» كما هي (سهمان متقابلان). */
  collect: <HandArrowDownIcon />,
  expense: <OpExpenseIcon />,
  order: <CalendarPlusIcon />,
  pay: <HandArrowUpIcon />,
  withdraw: <UserCircleMinusIcon />,
  deposit: <UserCirclePlusIcon />,
  transfer: <TransferIcon />,
};

/** أيام المحاكاة بالعد المحلي لا UTC — toISOString
 *  يزحف يومًا عند إزاحة المنطقة الزمنية. */
function localIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** مفتاح ورقة كل زر من الدرج — دالة نقية
 *  للاختبار: «طلب» يفتح نموذج البيع بتاريخ
 *  الغد (الطلب = ما بعد اليوم — P-60) و«بيع» على
 *  اليوم النفسه، والباقي على مفتاح الحركة
 *  المطلق. */
export function quickDrawerSheetOf(value: string, today = SIM_TODAY): string {
  if (value === 'sale') return 'saleOrder';
  if (value === 'order') {
    const d = new Date(`${today}T00:00:00`);
    d.setDate(d.getDate() + 1);
    return `newOrder:${localIso(d)}`;
  }
  return `movement:${value}`;
}

/** عناصر الدرج لعدد صناديق معطى: «تحويل»
 *  بصندقين فأكثر، وبصندق واحد سبعة
 *  بلا تحويل (ق2). دالة نقية للاختبار مع
 *  مجموعات صناديق مختلفة. */
export function drawerItemsFor(fundsCount: number): (typeof QUICK_DRAWER)[number][] {
  return QUICK_DRAWER.filter((a) => a.value !== 'transfer' || fundsCount >= 2);
}

/** الدرج المركّب: الدرج من المكتبة ثمانية
 *  أزرار، والضغط يفتح نموذجه على خياره
 *  مباشرةً. ثمانية مجاميعات في§2.2 بدون
 *  فرق بين الشاشتين. */
export function QuickActionsDrawer() {
  const dispatch = useSimDispatch();
  return (
    <QuickActions
      layout="drawer"
      label="العمليات السريعة"
      items={drawerItemsFor(FUNDS.length).map((a) => ({
        value: a.value,
        label: a.label,
        fullLabel: a.fullLabel,
        featured: a.value === 'sale',
        icon: QUICK_DRAWER_ICONS[a.value],
      }))}
      onPress={(value) => dispatch({ type: 'ui/openSheet', id: quickDrawerSheetOf(value) })}
    />
  );
}

/* القرار 81ب (22/12/2026): شبكة العمليات الأربع (QuickActionsGrid
 *  وGRID_ACTION_LABELS) حُذفت من هنا — الشاشتان الرئيسيتان صارتا
 *  بالدرج (QuickActionsDrawer أعلاه)، فلم يبقَ مستهلك لها في
 *  المحاكاة. شبكة المكتبة نفسها (layout="grid" وmaxVisible و«المزيد»)
 *  باقية في ds/src كما أمر §2.3 — لا تُحذف. */

/* MICRO-R7 (2/05 §3): todayNeedsAfterManag حُذفت — أقسام مانج الخاصة
 *  (المتأخرة والموقف) دخلت كلها بطاقة «يحتاجك» الواحدة، فلم يبقَ مستهلك
 *  لفلترتها. needsCard (خريطة أسماء البطاقات القديمة) حُذفت معها —
 *  NeedsYou صفوفه من 06 لا بطاقات لكل نوع. */

/** «يحتاجك» المالية (05 §4 «في المالية؟ نعم»): أشياء المال وحدها
 *  بترتيب القائمة نفسه — الدين المتأخر والطلب غير المدفوع والمسودة
 *  والصندوق السالب. بلا قطع: القسم يعرض الأول وصفّين و«الكل» فوق
 *  الثلاثة (المكوّن والشاشة يقطعان للعرض). */
export function financeNeedsYou(s: SimState, now: number = Date.now()): NeedsItem[] {
  const MONEY_KINDS: NeedsKind[] = ['overdueReceivable', 'deliveredUnpaid', 'negativeFund', 'draft'];
  return todayNeedsYouList(s, now).filter((i) => MONEY_KINDS.includes(i.kind));
}

/** عناصر NeedsYou الجاهزة للرسم (05 §2/§3) — تركّبها الشاشتان
 *  («مشروعي الآن» و«المالية») من القائمة الخام نفسها: الأول كبيراً
 *  بجملته الكاملة (مبلغها فيها — N01)، والصفوف الصغيرة بجملة بلا
 *  مبلغه والمبلغ في عمود النهاية (N02) — فالجملة تُركّب بحسب الموضع.
 *  الإخفاء (N09): «المبلغ» مكان المبلغ في الكبيرة، وMoney في العمود
 *  يخفي نفسه من السياق. الأزرار والصفوف تفتح ما في جدول 05 §4. */
export function useNeedsYouItems(opts: { finance?: boolean; query?: string } = {}): NeedsYouItem[] {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { hidden } = useAmountVisibility();
  const q = opts.query?.trim() ?? '';
  let raw = opts.finance ? financeNeedsYou(state) : todayNeedsYouList(state);
  // S3: يُفلتر بالبحث المعتمد — نص العنصر عنوانه وسببه (كما في سجلّ
  // البحث)، والفارغ يخفي القسم كله (N07).
  if (q) raw = raw.filter((n) => `${needsTitle(n)} ${n.reason}`.includes(q));
  return raw.map((item, index): NeedsYouItem => {
    const icon: ReactNode =
      item.kind === 'overdueReceivable' || item.kind === 'deliveredUnpaid' ? (
        <DebtIcon size={20} />
      ) : item.kind === 'draft' ? (
        <RetryIcon size={20} />
      ) : item.kind === 'negativeFund' ? (
        item.ref === 'account' ? (
          <FundBankIcon size={20} />
        ) : (
          <FundCashIcon size={20} />
        )
      ) : item.kind === 'quote' || item.kind === 'proposal' ? (
        <DeliveryIcon size={20} />
      ) : item.kind === 'incomplete' ? (
        <NoteIcon size={20} />
      ) : (
        <OrderIcon size={20} />
      );
    const tone: NeedsYouItem['tone'] =
      item.kind === 'overdueReceivable' || item.kind === 'deliveredUnpaid'
        ? 'in'
        : item.kind === 'draft'
          ? 'waiting'
          : undefined;
    // جملة الأول تحمل مبلغها (N01)؛ ومع الإخفاء تحمل كلمة «المبلغ»
    // (N09) — والعرض (amountAt end) يسقط مبلغه مع الإخفاء لا يكتبه.
    const amount = item.amount;
    const hasAmount = amount !== null && item.amountAt !== 'none';
    const sentence: ReactNode =
      index === 0 && hasAmount && !hidden && item.amountAt === 'mid' && amount !== null ? (
        <>
          {item.lead} <Money size="md" value={moneyText(amount)} /> {item.tail}
        </>
      ) : index === 0 && hasAmount && !hidden && item.amountAt === 'end' && amount !== null ? (
        <>
          {item.lead}: <Money size="md" value={moneyText(amount)} />
        </>
      ) : index === 0 && hasAmount && hidden && item.amountAt === 'mid' ? (
        <>
          {item.lead} المبلغ {item.tail}
        </>
      ) : (
        needsTitle(item)
      );
    // عمود النهاية في الصف الصغير: المبلغ باتجاهه، أو «—» للقيمة
    // المفقودة (N06)، أو لا عمود فيصير سهم تقدم (المكوّن).
    const value: ReactNode | undefined = item.valueSlot ? (
      amount === null ? (
        <Money size="md" fils="small" value={null} />
      ) : (
        <Money
          size="md"
          fils="small"
          value={moneyText(amount)}
          direction={item.amountTone === 'flat' ? undefined : item.amountTone}
        />
      )
    ) : undefined;
    // زر الأول: الفعل نفسه لا «افتح» (جدول 05 §4).
    const action: NeedsYouItem['action'] =
      item.kind === 'overdueReceivable' || item.kind === 'deliveredUnpaid'
        ? { label: 'سجّل التحصيل', onPress: () => dispatch({ type: 'ui/openSheet', id: `collect:${item.ref}` }) }
        : item.kind === 'draft'
          ? { label: 'أعد الحفظ', onPress: () => dispatch({ type: 'draft/save' }) }
          : item.kind === 'negativeFund'
            ? {
                label: `راجع ${FUNDS.find((f) => f.id === item.ref)?.name ?? 'فلوسك'}`,
                onPress: () => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' }),
              }
            : item.kind === 'quote'
              ? { label: 'اعرض السعر', onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` }) }
              : item.kind === 'proposal'
                ? { label: 'اعرض الاقتراح', onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` }) }
                : item.kind === 'incomplete'
                  ? { label: 'أكمل الطلب', onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` }) }
                  : { label: 'افتح الطلب', onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` }) };
    return {
      id: `${item.kind}:${item.ref}`,
      icon,
      tone,
      sentence,
      reason: item.reason || undefined,
      urgent: item.urgent,
      value,
      status: item.status,
      action,
      onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` }),
    };
  });
}

/** A money string for Money's input (fils → the western-decimal string).
 * صدق المبالغ (79ز / ف2): القاعدة مصدرها الوحيد منسّق المكتبة formatMoney
 * — الشكل واحد لا وضع له: كل مبلغ بثلاث خانات عشرية وفاصل آلاف دائماً
 * («82.500 د» و«1,472.000 د» و«9.000 د») — والقيمة الحقيقية لعليك من
 * البيانات (1,472,000 فلساً = 1,472 ديناراً لا 1.472). كانت المحاكاة
 * تكرر القاعدة بيدٍ موازية فمكن أن تنفصل عن المكتبة فقُطعت اليد —
 * الوحدة «د» عند من يستدعيها، والناتج رقم مجرد بكسوره كما خرج من
 * المنسّق. */
/** ب1-4 (بند 213) ثم النقل (أمر المكتبة، خيار 4): القاعدة نفسها — المبلغ
 * مع وحدته «د» في مسافة غير قابلة للكسر (U+00A0) — انتقلت إلى المكتبة:
 * display في formatMoney يفصل «د» عن الرقم بـU+00A0، فلم تعد هنا يدٌ
 * موازية تكررها. المدخل رقم المكتبة المجرد (كما تخرجه moneyText —
 * «1,250.000») والمنسّق يعيد تركيبه بوحدته في مسافة واحدة. */
export function dinarText(amountText: string): string {
  return formatMoney(amountText, { texts: getMoneyTexts() }).display;
}

export function moneyText(fils: number): string {
  const r = formatMoney(filsToMoneyString(fils), { texts: getMoneyTexts() });
  // الإشارة حقل مستقل في نتيجة المنسّق (سالب الإدخال بلا تدفق: إشارة
  // الطرح الحقيقية U+2212) — تركب قبل الأرقام كما يرسمها Money نفسه.
  return `${r.sign}${r.int}${r.frac}`;
}

/** MICRO-R7 (14-delivery §5): «في المربع: الفلس يظهر فقط إن لم يكن
 *  صفراً» — المربع وسطره «متأخر 6 د» وجملة «استلمت 6 د من عمر؟» كلها
 *  بالشكل الصحيح whole (المسافة غير القابلة للكسر من display نفسه)،
 *  وبخلافه تبقى الصفحة «ثلاث خانات دائماً» على moneyText العادي. */
export function dinarWholeText(fils: number): string {
  return formatMoney(filsToMoneyString(fils), { whole: true, texts: getMoneyTexts() }).display;
}

/** جولة عيوب 28/12 (أمر المالك، «مشروعي الآن» بند 1): جملة بطاقة العرض
 *  في «يحتاجك» تعرّف صاحب العرض وطلبه — لا رمز التوصيلة الداخلي (ت1):
 *  «عرض عمر الزعبي لتوصيل طلب 1175»، وبلا ربط بطلب: «عرض عمر الزعبي»،
 *  وبلا سائق: «عرض توصيلة». الرمز بقي يُرى لأن الجملة كانت تلاحق معرف
 *  السجل (ref) وهو رمز الداخل لا ما يقرؤه المستخدم. */
export function quoteSentence(d: Delivery | null | undefined): string {
  if (!d) return 'عرض توصيلة';
  const who = d.driver ?? 'السائق';
  return d.linkedOrderId ? `عرض ${who} لتوصيل طلب ${d.linkedOrderId}` : `عرض ${who}`;
}


/** صورة المحاكاة (SVG بيانات 4:3) — تملأ عناصر الإثبات والصور الحقيقية
 *  (EvidenceSlot وPhotoUploader وGallery) بلا ملفات: المحاكاة بلا كاميرا
 *  وبلا صور حقيقية، فالصورة نفسها بيانات محاكاة كبقية الأسماء والأرقام؛
 *  البذرة تلوّن الصور المتعددة فلا تتطابق كلها. */
export function simPhotoDataUrl(seed = 0): string {
  const bg = ['#2E3A46', '#3D3446', '#2E463A'][Math.abs(seed) % 3];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img">' +
    `<rect width="400" height="300" fill="${bg}"/>` +
    '<circle cx="200" cy="132" r="44" fill="#F4F6F8"/>' +
    '<rect x="140" y="200" width="120" height="26" rx="13" fill="#F4F6F8"/>' +
    '</svg>';
  // ترميز المحتوى كاملًا: «#» خام داخل عنوان data: يفسَّر بداية مقطع
  // فيُقص العنوان عنده وتنكسر الصورة — encodeURIComponent يجعلها %23 ويرمّم
  // المسافات وعلامات < > أيضًا (عيب جولة التصليح 1).
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** ت18/ح23 — العرض الحي على بطاقة العرض الحقيقية: الغلاف يحمل الطور
 *  (data-sim-expiry) والشارة/الحالة داخله بحركة xs/exit.sm من motion.css
 *  — بلا عدّاد وبلا حساب دقائق في الرسم (القاعدة المقاسة في M9). الفحص
 *  كل دقيقة محاذى وعند الظهور. */
export function QuoteExpiry({ expiresInMinutes }: { expiresInMinutes?: number }) {
  const expiresAt = expiresInMinutes ? SIM_OPENED_AT + expiresInMinutes * 60000 : null;
  const live = useLiveExpiry(expiresAt ?? Number.MAX_SAFE_INTEGER - 10 ** 12);
  if (!expiresAt) return null;
  if (live.phase === 'plenty') return null;
  if (live.phase === 'soon') {
    return (
      <span className="sim-expiry" data-sim-expiry="soon-in">
        <span className="sim-expiry__badge">ينتهي قريباً</span>
      </span>
    );
  }
  return (
    <span className="sim-expiry" data-sim-expiry="expired-in">
      <span className="sim-expiry__state">انتهى</span>
    </span>
  );
}

/** A Money node (kept as the only way amounts are written). */
export function moneyNode(fils: number): ReactNode {
  return <Money value={moneyText(fils)} />;
}

// ── The 8.1 weekly-bars drawing (BATCH2-SPECS §8 — the app owns the chart) ─

/** أسماء أيام الأسبوع الأردني (أحد–سبت) — R2-A1: السبعة كاملة حتى
 *  لا يقف العمود المضيء (اليوم) بلا اسم في رسم الأسبوع. */
const DAY_LABELS = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

export interface WeekBarsProps {
  /** The week's per-day values, fils (the latest bar = today, highlighted). */
  values: readonly number[];
  /** The summary sentence parts (the line before the chart, 8.0). */
  label: string;
  /** The chart's accessible name (8.0: the summary sentence). */
  ariaLabel: string;
  /** يفتح لوحة Ask بالسؤال المعدّ من AskAboutThis. */
  onAskAbout: (metric: string) => void;
  /** الجزء 3 (مراجعة هاتف المالك 18/12): فتحة «اليوم» في الأسبوع الظاهر —
   *  التراكوتا توقُف فوق اسم اليوم نفسه، لا فوق آخر فتحة عمياءً؛ واليوم
   *  يُرسم دائماً ولو كان دخلُه صفراً (قاعدة ٦٪ له وحده). لا اليوم في
   *  هذا الأسبوع (أسبوع ماضٍ): الإضاءة لأحدث يوم فيه دخل فعلاً (§8.0
   *  «الأحدث»)، ولا إضاءة إن خلا الرسم من دخل. */
  todayIndex?: number;
}

/**
 * The 8.1 vertical-bars core: the summary line (title-card + AskAboutThis
 * marker + the table IconButton), then the bars — the latest highlighted,
 * day labels beneath, the value badge under the finger (23.13), and the
 * table toggle swaps to the DataTable marker (unbuilt). Hidden amounts: the
 * bars stay, no value is written anywhere (8.0).
 */
export function WeekBars({ values, label, ariaLabel, onAskAbout, todayIndex }: WeekBarsProps) {
  const [table, setTable] = useState(false);
  const { hidden } = useAmountVisibility();
  // الجزء 3: الإضاءة الجذرية — اليوم إن كان في الأسبوع الظاهر؛ وإلا
  // فأحدث يوم فيه دخل فعلاً (لا آخر فتحة بلا دخل فتختفي التراكوتا).
  const todayIdx = typeof todayIndex === 'number' ? todayIndex : -1;
  const lastDataIdx = (() => {
    for (let i = values.length - 1; i >= 0; i -= 1) {
      if ((values[i] ?? 0) > 0) return i;
    }
    return -1;
  })();
  const highlightIdx = todayIdx >= 0 ? todayIdx : lastDataIdx;
  return (
    <Surface>
      <div className="sim-chart">
        <div className="sim-chart__head">
          <h3 className="sim-chart__title">{label}</h3>
          <span className="sim-chart__tools">
            {/* AskAboutThis الحقيقي: السؤال المعدّ يصل حقل Ask بلا إرسال (ق1). */}
            <AskAboutThis
              label={label}
              value={`ما مصدر ${label}؟`}
              onPress={() => onAskAbout(label)}
            />
            <IconButton label={table ? 'رسم بياني' : 'جدول'} onPress={() => setTable((v) => !v)}>
              {table ? <ChartIcon size={20} /> : <TableIcon size={20} />}
            </IconButton>
          </span>
        </div>
        {table ? (
          <div className="sim-chart__table">
            {/* DataTable الحقيقية: الجدول البديل بنفس بيانات الرسم. */}
            <DataTable
              label={`جدول ${label}`}
              items={[
                ['اليوم', 'الدخل'] as const,
                ...values.map((v, i) => [DAY_LABELS[i] ?? String(i + 1), `${dinarText(moneyText(v))}`] as const),
              ]}
            />
          </div>
        ) : (
          /* تحسينات 12/2026 (الوكيل الأول): الرسم كله من ChartBars
             المكتبة — الشارة اللمسية والمحور والسالب وخط الصفر عندها
             (§8.0/§8.2)، وأرضيات الـ٦٪ المحلية رحلت مع رسم sim-bars:
             صفرُ الدخل صادق بلا عمود عند المكتبة، والإضاءة توقُف فوق
             اسم اليوم بlatest. القيم بالدينار (عقد Money رقماً). */
          <ChartBars
            className="sim-week-bars"
            aria-label={ariaLabel}
            items={values.map((v, i) => ({
              label: DAY_LABELS[i] ?? String(i + 1),
              value: (v ?? 0) / 1000,
            }))}
            latest={highlightIdx}
            hidden={hidden}
          />
        )}
      </div>
    </Surface>
  );
}

/** The delivery tile's live line: the project's running deliveries. */
export function deliveryRunningCount(s: SimState): number {
  return projectView(s).deliveries.filter((d) => d.status === 'inProgress').length;
}

/** The orders tile's live line: the project's today orders + the next time. */
export function ordersTodayTile(s: SimState): { count: number; next: string | null } {
  const today = projectView(s).orders
    .filter((o) => o.dueDate === SIM_TODAY && o.time)
    .sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''));
  const next = today.find((o) => {
    const now = new Date();
    const [h, m] = (o.time ?? '').split(':').map((x) => Number.parseInt(x, 10));
    return Number.isFinite(h) && h * 60 + (m || 0) >= now.getHours() * 60 + now.getMinutes();
  });
  return { count: today.length, next: next?.time ?? today[0]?.time ?? null };
}

/** The date+time display used by the rows. */
export function whenLine(date: string | null | undefined, time: string | null | undefined): string {
  const d = dateDisplay(date);
  const t = time12(time);
  // البند 104/الفحص 9: بلا فاصل «·» بين التاريخ والوقت — العمود الزمني في
  // الصفوف ضيق (100-148px على f200) وأي زوج ملحم nbsp يكسره
  // overflow-wrap:anywhere عند حدود العناصر أو يفيض (قياس الجولة)؛ والمسافة
  // العادية تلتف نظيفة: التاريخ سطراً والوقت تحته. كلاهما معزول LTR عند
  // المضيف (صفوف المكتبة تعزل time داخلياً، وFundCard من جهتي).
  if (d && t) return `${d} ${t}`;
  if (d) return d;
  if (t) return t;
  return '—';
}

/** The market's visible listings count (the السوق tile's number). */
export function marketCount(s: SimState): number {
  return visibleListings(s.listings).length;
}

/** The finance hero's live numbers. */
export function financeHero(s: SimState) {
  const movements = projectView(s).movements;
  const total = totalBalance(movements);
  const count = movements.filter((m) => m.saved).length;
  return { total, count };
}
