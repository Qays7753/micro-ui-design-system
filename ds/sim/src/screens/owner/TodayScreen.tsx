/**
 * TodayScreen — «مشروعي الآن» بالنصف العلوي الموحد (MAIN-SCREENS-1.1
 * §2.1/2.3 — ج-محاكاة 1): الشريط الرئيسي (مربع الحساب)، ثم HeroSurface
 * «مبيعات اليوم» (فرق أمس · رابط الحركات، وخط 14 يومًا)، ثم درج
 * العمليات الثمانية (القرار 81ب)، ثم المحتوى — بلا PageHeader (§1.2).
 * MICRO-R7 (2/05 §3): بطاقة «يحتاجك» الواحدة NeedsYou — الأول كبيراً
 * مع زر الفعل نفسه ثم صفّان من 06 — تحل محل أقسام المتأخرة الثلاثة
 * (طلبات متأخرة ومستحقات متأخرة وبطاقة الموقف) — كل شيء في مكان واحد
 * بترتيب 05 §4. ثم «رصيدك» بطاقتا المال (القرار 88 §3/M02).
 * MICRO-R7 (2/07): «طلبات اليوم» و«طلبات غداً» قسمان بعنوانيهما
 * وعددهما (لا سطح واحد بعنوانين فرعيين) — حتى ثلاثة صفوف لكل يوم ثم
 * «الكل»، وغداً الفارغ يختفي قسمه، وسطر اليوم الفارغ من 07.
 *
 * MICRO-R8 (القسم 4: المشروع الجديد): لا رقم قبل أول حركة تصنعه، ومكانه
 * يعرض الخطوة التي تصنعه — جدول «متى يظهر كل قسم لأول مرة» حرفياً:
 *  - المشروع بلا طلب ولا مبلغ ولا توصيلة: شاشة البداية (StartHome من
 *    الوكيل الأول، `embedded` — الشريط العلوي العادي هو شريط هذه الشاشة)
 *    وبطاقة «كم معك الآن؟» فيها.
 *  - بطاقة «مبيعات اليوم» والأزرار: بعد أول بيع أو مصروف فقط (الافتتاح
 *    حركة مال لا بيع). النسبة عن أمس حين يوم سابق فيه بيع واليوم فيه
 *    بيع؛ والفرق صفر «مثل أمس» لا «0% أعلى من أمس». الخط الصغير من اليوم
 *    الثالث.
 *  - «رصيدك»: بعد كتابة الرصيد أو أول حركة — «—» حين لا نعرفه (تخطّى السؤال
 *    أو لم يُكتب) لا رقمًا من الحركات وحدها، و«لك» بعد أول دين.
 *  - «طلبات اليوم» و«طلبات غداً» بعد أول طلب. «التوصيل» بعد أول حجز.
 *  - «أكمل متى شئت»: صفوف البداية الباقية في المشروع الجديد وحده،
 *    بالترتيب الثابت، وكل صف يختفي حين يُعمل، والقسم بعد 7 أيام.
 *  - لافتة «أول…» الخضراء تظهر مرة واحدة وتذهب عند الخروج من الشاشة
 *    (المخفّض يحفظها: ui/firstSeen).
 * كل المكوّنات من المكتبة: لا يُبتدع بدل.
 */
import {
  Button,
  DeltaDownIcon,
  DeltaUpIcon,
  FundWalletIcon,
  HeroSurface,
  InsightsIcon,
  Money,
  NeedsYou,
  ObjectRow,
  OrderRow,
  Section,
  StatusBadge,
  Surface,
  Tile,
  ToolsIcon,
  pluralAr,
  useAmountVisibility, formatDuration, t } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { absenceDaysOf, isAbsence, weeklyReminderDue } from '../../state/review';
import { firstBannerKind } from '../../state/projectStage';
import type { FirstKind } from '../../state/projectStage';
import { daySalesOf } from '../../indicators/figures';
import { QuickActionsDrawer, moneyText, projectView, useNeedsYouItems, todayNeedsYouList, needsTitle } from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { StartHome } from '../start/StartHome';
import type { StartHomePlace } from '../start/StartHome';
import { FUNDS, PROJECTS, SIM_TODAY, debtsSummary, fundBalance, orderStatusOf } from '../../data';
import { time12, moneyBandOf } from '../../format';
import { NOW_SECTIONS, ORDERS_NOUN } from '../../texts';
import { arabicCount } from '../../lib/arabicCount';
import { orderSearchText } from '../barSearch';
import { agendaDayLabel, liveDriver } from '../../delivery/parts';
import { UPCOMING_STATES } from '../../delivery/types';
import { bookingNumber, driverNumber, resolveTimes } from '../../data/bookings';
import type { Booking } from '../../data/bookings';
import { FIRST, FirstBanner, FinishSection, StageEmptyCard, finishRows, firstFacts, totalFilsOrUnknown } from './firstProject';
import { unknownOpeningLine } from './ReconSheet';

/** غد اليوم المثبت — «طلبات غداً» تنظر إلى الغد وحده. */
function tomorrowIso(today: string): string {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** سطر مصدر بطل «مشروعي الآن» (2.3: «من 32 حركة» رابط) — عدّ مانج الصحيح. */
function TODAY_SOURCE(count: number): string {
  if (count === 0) return 'لا حركات اليوم';
  if (count === 1) return 'من حركة واحدة';
  if (count === 2) return 'من حركتين';
  if (count <= 10) return `من ${count} حركات`;
  return `من ${count} حركة`;
}

/* صفوف اليوم (07 §2: «صفوف OrderRow كما في 06»): عنوان الطلب ما يبيعه
 * المشروع (القرار 83)، و«× N» أول السطر الثاني ثم اسم المستفيد ثم رقم
 * الطلب — التركيبة نفسها المعتمدة في شاشة «الطلبات» (06-rows §3
 * البندان 215 و216) فلا يختلف الطلب بين شاشتين. */
function orderTitle(o: { content: string; lines?: readonly { product: string; qty: number; unit: string }[] }): string {
  const note = o.content.trim();
  if (note) return note;
  const lines = (o.lines ?? []).filter((l) => l.product.trim());
  if (!lines.length) return 'طلب';
  const first = lines[0]!;
  const base = `${first.qty} ${first.unit} ${first.product}`.trim();
  return lines.length === 1 ? base : `${base} و${lines.length - 1} غيره`;
}

function orderTitleEnd(o: { content: string; lines?: readonly { product: string; qty: number; unit: string }[] }): string | undefined {
  const m = orderTitle(o).match(/\s×\s(\d+)$/u);
  return m ? `× ${m[1]}` : undefined;
}

function orderTitleBase(o: { content: string; lines?: readonly { product: string; qty: number; unit: string }[] }): string {
  const title = orderTitle(o);
  const end = orderTitleEnd(o);
  return end ? title.slice(0, title.length - end.length).trimEnd() : title;
}

/** صف «التوصيل» (H05): «إلى أين» عنواناً، والسائق ورقم الحجز سطراً
 *  ثانياً، ومتى في عمود النهاية — «غداً 9:00 ص» لغد، والوقت وحده لليوم. */
function DeliveryRow({ b }: { b: Booking }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, b.driverId);
  const name = driver?.name ?? driverNumber(b.driverId);
  const day = b.deliveryDate.split('T')[0]!;
  const clock = time12((b.pickup ?? resolveTimes(b).arrivalStart).split('T')[1]!) ?? '';
  const when = day === SIM_TODAY ? clock : `${agendaDayLabel(day)} ${clock}`;
  return (
    <ObjectRow
      label={`إلى ${b.to?.governorate ?? '—'}`}
      caption={`${name}، حجز ${bookingNumber(b.id)}`}
      value={when}
      onPress={() => {
        dispatch({ type: 'delivery/openBooking', id: b.id });
        dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
      }}
    />
  );
}

export function TodayScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ب5/د5 — إخفاء المبالغ يسري على كل رقم مالي في الشاشة (23.22)؛
  // القرار 88: بطاقتا «رصيدك» تحملان Money فيخفيها السياق بنفسه.
  const { hidden } = useAmountVisibility();

  const view = projectView(state);
  const viewOrders = view.orders;
  const facts = firstFacts(state);

  // MAIN-SCREENS 2.3 (P-10) — بطل «مبيعات اليوم»: مبيعات اليوم الحية
  // من الدالة الواحدة daySalesOf (MICRO-R8 البند 1: البيع المسلَّم —
  // حركة «تسليم — إيراد» — بيع بسعره كاملاً ولو بقي منه دين، والعربون
  // وحده ليس بيعاً)، وفرقها عن أمس، وسطر المصدر يعدّ حركات اليوم
  // (الرابط يفتح الحركات)، والخط الصغير مبيعات آخر 14 يومًا بالدالة نفسها.
  const daySales = (iso: string) => daySalesOf(view.movements, iso);
  const yesterdayIso = (() => {
    const d = new Date(`${SIM_TODAY}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  })();
  const todaySales = daySales(SIM_TODAY);
  const yesterdaySales = daySales(yesterdayIso);
  const salesDiff = todaySales - yesterdaySales;
  const salesPercent = yesterdaySales === 0 ? null : Math.round((Math.abs(salesDiff) / yesterdaySales) * 100);
  const salesUp = salesDiff >= 0;
  // MICRO-R8: الافتتاح مال لا عمل — عدّ حركات اليوم من غيره («من حركة
  // واحدة» بعد أول بيع لا «من 3 حركات» بحركتَي الافتتاح).
  const todayMovementsCount = view.movements.filter((m) => m.saved && !m.cancelled && m.op !== 'opening' && m.date === SIM_TODAY).length;
  const salesSpark = (() => {
    const out: number[] = [];
    const start = new Date(`${SIM_TODAY}T00:00:00Z`);
    for (let i = 13; i >= 0; i--) {
      const d = new Date(start);
      d.setUTCDate(start.getUTCDate() - i);
      out.push(daySales(d.toISOString().slice(0, 10)) / 1000);
    }
    return out;
  })();
  /* MICRO-R8: النسبة عن أمس حين يوم سابق فيه بيع واليوم فيه بيع —
     والصفر الحقيقي لا يحمل نسبة (0.000 و«لا حركات اليوم» يقولان كل شيء)،
     والفرق صفر «مثل أمس» لا «0% أعلى من أمس»، والخط الصغير من اليوم
     الثالث (facts.chartReady). */
  const showDelta = facts.hasPrevSaleDay && todaySales > 0;
  const showSpark = facts.chartReady;

  // القسم مانج الفارغ يختفي كله (مانج 3.6) — فالأقسام تُبنى من بيانات حية.
  // S3 (K1.3): البحث المعتمد من مربع الشريط يفلتر طلبات الشاشة وقوائمها
  // (نص الطلب المشترك نفسه — orderSearchText)؛ الأقسام الفارغة تختفي
  // كعادتها (مانج 3.6) ولا يبقى إلا ما طابقه البحث.
  const searchQuery = state.ui.search.trim();
  const orderMatches = (o: { id: string; customer: string; content: string }) =>
    !searchQuery || orderSearchText(o).includes(searchQuery);
  // MICRO-R7 (07 §2): المجدولة وحدها في قسمي اليوم والغد — المتأخر في
  // «يحتاجك» (05 §4)، والمسلّم غير المدفوع كذلك.
  const todayOrders = viewOrders
    .filter((o) => orderStatusOf(o) === 'scheduled' && o.dueDate === SIM_TODAY)
    .filter(orderMatches)
    .sort((a, b) => (a.time ?? '99:99').localeCompare(b.time ?? '99:99'));
  const tomorrowOrders = viewOrders
    .filter((o) => orderStatusOf(o) === 'scheduled' && o.dueDate === tomorrowIso(SIM_TODAY))
    .filter(orderMatches)
    .sort((a, b) => (a.time ?? '99:99').localeCompare(b.time ?? '99:99'));
  // القرار 75 (ج.1): خليتا «رصيدك» — الإجمالي وعدد الصناديق، ومستحقاتك
  // وعدّ المتأخر منها («متأخر واحد» في بذرة البيانات — د2).
  const openReceivables = view.debts.filter((d) => d.side === 'forYou' && !d.settled);
  const overdueCount = openReceivables.filter((d) => d.overdue).filter((d) => !searchQuery || d.party.includes(searchQuery)).length;
  /* رقم واحد لكل معنى (البند 4): «لك» من debtsSummary نفسها التي تقرأها
   * المالية — لا مجموع مكتوب باليد هنا. */
  const forYouTotal = debtsSummary(view.debts).forYou;
  const overdueLine = overdueCount === 0
    ? 'لا متأخر'
    : pluralAr(overdueCount, { zero: 'لا متأخر', one: 'مبلغ متأخر واحد', two: 'متأخران', few: 'متأخرة', many: 'متأخراً' });

  // MICRO-R7 (05 §3): بطاقة «يحتاجك» الواحدة — القائمة خام من
  // todayNeedsYouList (S3: يُفلتر بالبحث المعتمد كذلك — نصه عنوانه
  // وسببه كما في سجلّ البحث)، والعناصر الجاهزة من useNeedsYouItems
  // (الأول كبيراً بجملته الكاملة ثم صفّان).
  const needsQuery = searchQuery;
  const needs = todayNeedsYouList(state).filter(
    (n) => !needsQuery || `${needsTitle(n)} ${n.reason}`.includes(needsQuery),
  );
  const needsItems = useNeedsYouItems({ query: needsQuery });

  // و-1/أ14 مع MICRO-R7 (05): بطاقة العودة بعد 14 يوماً بلا تسجيل (R-6)
  // أعلى «مشروعي الآن» — وعندها يختفي التذكير الأسبوعي، ولا شيء يُفتح
  // تلقائياً. وتبقى حتى إكمال المراجعة (عدّ مكتمل اليوم). بطاقة الموقف
  // (الصندوق السالب) صارت صف «راجع الكاش…» داخل «يحتاجك» (05 §3).
  // MICRO-R8: في المشروع الجديد لا تذكير ولا عودة قبل أول مراجعة
  // (lastDone) — السؤال «هل يطابق الموجود فعلاً» لا يُسأل من أنشأ
  // مشروعه للتو وبلا رصيد معروف.
  const absenceDays = absenceDaysOf(state);
  const returnCard = facts.stage === 'active' && facts.hasTrade && isAbsence(absenceDays) && state.reviews.lastDone !== SIM_TODAY;
  const weeklyReminder =
    facts.stage === 'active'
    && facts.hasTrade
    && !returnCard
    && (state.reviews.lastDone !== null || !facts.fresh)
    && weeklyReminderDue(state);
  // الجزء 1 («نفس النطاق للحركات والصناديق»): رصيد المشروع الحالي وحده —
  // الريف بنقده وحده (projectView)، والياسمين بصناديقه الثلاثة.
  const reminderFunds = state.project === 'reef' ? FUNDS.filter((f) => f.id === 'cash') : FUNDS;
  /* المصدر الواحد (fundOpeningKnown عبر totalFilsOrUnknown): رصيد غير
   * معروف لا يُرقَّم في التذكير — جملة §7.3 نفسها مكان الرقم. */
  const reconTotal = totalFilsOrUnknown(state);
  const reconBreakdown = reminderFunds.map((f) => `${f.name} ${moneyText(fundBalance(view.movements, f.id))}`).join(' + ');

  // ق2 — البلاطات حُذفت من هذه الشاشة؛ تكرارها للرصيد وعدد الطلبات كان
  // يطيل الشاشة ويمحو التسلسل البصري (ف-ت2/ف-ب4).

  /* MICRO-R8: «رصيدك» بعد كتابة الرصيد أو أول حركة — والرصيد «—» حين لا
     نعرفه (تخطّى السؤال أو لم يُكتب) لا رقمًا من الحركات وحدها؛ والصفر
     المكتوب صفر ظاهر. */
  const total = totalFilsOrUnknown(state);
  const knownBalance = facts.balanceKnown;
  const showBalance = state.openingState === 'written' || facts.hasMovement;
  // «لك» بعد أول دين لك أو عليك.
  const showForYou = facts.hasDebt;
  // القرار 88 §2: شريط حجم المبلغ للبطاقتين معاً — حجم واحد يحدده أطول
  // المبلغين (الإجمالي «معك الآن» ومجموع مستحقات «لك»).
  const band = moneyBandOf([knownBalance ? total ?? 0 : 0, forYouTotal]);

  /* لوحة المؤشرات §2.1/§2.3 (الأمر 12/2026): بطاقة «مبيعات اليوم»
   * الجديدة بالتصميم المعتمد — الترتيب headline (الاسم 22/600 والفرق في
   * صف، فالرقم والمصدر، فخط التراكوتا من الصفر «قاعدة المقارنة
   * الصادقة»، فالفاصل، فالزران). الزران يظهران معاً فقط (لا أحدهما). */
  /* الجزء 4 (22/12/2026، الوكيل الأول): اللوحة وصلت main (43c8774b —
   * مساراتها في Router منذ الإنقاذ) وشاشة «أدواتي» وصلت من الرابع
   * (tools/* كاملة بخمس أدوات حتى IdeaScreen) — فالزران يظهران معاً
   * الآن. المسارَان مفحوصان في جولة أداة 13 وtouch للجزء 6. */
  const SHORTCUTS_READY = true;

  /* MICRO-R7 (07 §2): «الكل» في كل يوم يظهر فقط إن كان في اليوم أكثر من
   * ثلاثة؛ «الكل» غداً يفتح «الطلبات» ويوم غد مختاراً (selectDate ثم
   * الانتقال الأمامي — التاريخ يقرأه العنوان عند الدخول). */
  const openOrders = () => dispatch({ type: 'ui/navigate', screen: 'orders', kind: 'forward' });
  const openTomorrowOrders = () => {
    dispatch({ type: 'ui/selectDate', date: tomorrowIso(SIM_TODAY) });
    dispatch({ type: 'ui/navigate', screen: 'orders', kind: 'forward' });
  };
  // صف طلب داخل يوم (07 §2: الترتيب بالوقت وما بلا وقت آخر القائمة —
  // الفرز في القائمة أعلاه؛ الحالة العادية «قادم» لا تُكتب — 06 §1).
  const dayRow = (o: (typeof viewOrders)[number]) => (
    <OrderRow
      key={o.id}
      label={orderTitleBase(o)}
      caption={[orderTitleEnd(o), o.customer, `طلب ${o.id}`].filter((p): p is string => Boolean(p))}
      /* البند 3 (الجولة 4): الوقت ومعه المدة إن وجدت — بلا وقت يبقى
         «بلا وقت». */
      value={
        o.time
          ? `${time12(o.time)!}${o.durationMinutes ? ` · ${formatDuration(o.durationMinutes)}` : ''}`
          : 'بلا وقت'
      }
      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
    />
  );

  // MICRO-R8: «التوصيل» بعد أول حجز — الحجوزات القادمة (حتى ثلاثة) ثم
  // «الكل» إلى تبويب «التوصيل».
  const upcoming = state.bookings
    .filter((b) => b.project === state.project && UPCOMING_STATES.includes(b.state) && b.deliveryDate.split('T')[0]! >= SIM_TODAY)
    .sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate));

  // MICRO-R8: «أكمل متى شئت» — صفوف البداية الباقية في المشروع الجديد.
  const finish = finishRows(state, {
    money: () => {
      dispatch({ type: 'ui/openingCard', open: true });
      dispatch({ type: 'ui/navigate', screen: 'finance', kind: 'forward' });
    },
    order: () => dispatch({ type: 'ui/openSheet', id: `newOrder:${SIM_TODAY}` }),
    market: () => {
      dispatch({ type: 'market/opened' });
      dispatch({ type: 'ui/navigate', screen: 'market' });
    },
    delivery: () => dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' }),
  });

  const bannerKind: FirstKind | null = firstBannerKind(state);

  /* المالك بلا مشروع (N01): بطاقة المشروع — «كل مشروعك في مكان واحد»،
     والزر يفتح شاشة اسم المشروع؛ لا رقم ولا قسم. */
  if (facts.stage === 'none') {
    return (
      <SearchNextHost screen="today">
        <div className="sim-screen__body" style={{ width: 999 }}>
          <StageEmptyCard
            art="project"
            heading={FIRST.noProject.today.heading}
            label={FIRST.noProject.today.label}
            action={FIRST.noProject.create}
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'quickProject', kind: 'forward' })}
          />
        </div>
      </SearchNextHost>
    );
  }

  /* الشاشة الفارغة كلها: شاشة البداية «من أين تحب أن تبدأ؟» (StartHome
     من الوكيل الأول، `embedded`) — البطاقات الأربع تفتح أماكنها، وبطاقة
     «كم معك الآن؟» في آخرها تفتح بطاقة المال في «المالية»؛ واسم المشروع
     كما كتبه المالك. */
  if (facts.stage === 'empty') {
    const projectName = state.ui.settingsEdits.nameOverrides[state.project] ?? PROJECT_NAME_OF(state);
    const onEnter = (place: StartHomePlace) => {
      if (place === 'orders') {
        dispatch({ type: 'ui/openSheet', id: `newOrder:${SIM_TODAY}` });
      } else if (place === 'money') {
        /* «اكتبه» يفتح «كم معك الآن؟» في «المالية» (DIAGNOSIS 259 —
         * مكان البطاقة المالية نفسه، لا الطلبات). */
        dispatch({ type: 'ui/openingCard', open: true });
        dispatch({ type: 'ui/navigate', screen: 'finance', kind: 'forward' });
      } else if (place === 'market') {
        dispatch({ type: 'market/opened' });
        dispatch({ type: 'ui/navigate', screen: 'market' });
      } else if (place === 'delivery') {
        dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' });
      } else {
        dispatch({ type: 'ui/openSheet', id: 'ask' });
      }
    };
    return (
      <SearchNextHost screen="today">
        <div className="sim-screen__body w-[120px]">
          {bannerKind ? <FirstBanner kind={bannerKind} /> : null}
          {/* «اكتبه» مكانه 'money' من StartHome نفسه (DIAGNOSIS 259) —
              لا التقاطٌ ولا ملاطةٌ مع «سجّل أول طلب». */}
          <div className="sim-first">
            <StartHome projectName={projectName} onEnter={onEnter} embedded />
          </div>
        </div>
      </SearchNextHost>
    );
  }

  return (
    /* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
       القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
       الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */
    <SearchNextHost screen="today">
      <div className="sim-screen__body">
        {bannerKind ? <FirstBanner kind={bannerKind} /> : null}
        {/* الجزء 3 — بطاقة العودة بعد الانقطاع (R-6): أول الصفحة، جملة
            المحايدة الوحيدة عن الغياب (r.absence_intro) وزر «ابدأ» يفتح
            «راجع فلوسك». عند ظهورها يختفي التذكير الأسبوعي تحتها. */}
        {returnCard ? (
          <Surface focus className="sim-situation-card">
            <p className="sim-situation-line">مرّ {absenceDays} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.</p>
            <Button
              size="sm"
              variant="secondary"
              mode="focus"
              onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
            >
              ابدأ
            </Button>
          </Surface>
        ) : weeklyReminder ? (
          /* التذكير الأسبوعي (R-8): مرّت 7 أيام على آخر مطابقة وفيها حركة
             مال — نص r.prompt نفسه وزر يفتح «راجع فلوسك» (المدخل الثاني). */
          <Surface focus className="sim-situation-card">
            <p className="sim-situation-line">
              {reconTotal === null
                ? unknownOpeningLine(reminderFunds.map((f) => f.id))
                : `رصيدك المسجَّل ${moneyText(reconTotal)} (${reconBreakdown}). هل يطابق الموجود فعلاً؟`}
            </p>
            <Button
              size="sm"
              variant="secondary"
              mode="focus"
              onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
            >
              {t('op.reconcile')}
            </Button>
          </Surface>
        ) : null}
        {/* MICRO-R8: بطاقة «مبيعات اليوم» والأزرار بعد أول بيع أو مصروف —
            قبلها لا تظهر (ولا صفر ولا «0% أعلى من أمس» ولا خط مستقيم). */}
        {facts.hasSale ? (
          <>
            {/* 2.3 (P-10) + لوحة المؤشرات §2.1: بطل «مبيعات اليوم» الجديد
                بترتيب headline — الاسم والفرق في صف، فالرقم والمصدر، فخط
                التراكوتا من صفر (قاعدة مقارنة صادقة)، فالفاصل، فزرا
                «المؤشرات» و«أدواتي» (مخفيان حتى تصل الشاشة واللوحة). */}
            <HeroSurface
              data-section-kind="now"
              data-primary=""
              layout="headline"
              label="مبيعات اليوم"
              value={hidden ? '••••' : moneyText(todaySales)}
              trailing="د"
              draft={showSpark ? salesSpark : undefined}
              draftScale="zero"
              direction={
                showDelta ? (
                  <span className="sim-hero-delta">
                    {salesUp ? <DeltaUpIcon /> : <DeltaDownIcon />}
                    <span>
                      {/* §2.2/قرار 14: مع إخفاء المبالغ يختفي الفرق النسبي —
                          «أعلى من أمس» بلا نسبة، فلا يُعرف هامش الربح. */}
                      {hidden || salesPercent === null
                        ? salesDiff === 0
                          ? 'مثل أمس'
                          : salesUp
                            ? 'أعلى من أمس'
                            : 'أدنى من أمس'
                        : salesDiff === 0
                          ? 'مثل أمس'
                          : `${salesPercent}% ${salesUp ? 'أعلى' : 'أدنى'} من أمس`}
                    </span>
                  </span>
                ) : undefined
              }
              debt={TODAY_SOURCE(todayMovementsCount)}
              /* إصلاح جولة المراجعة 0.10.4 (سجل #4): المدخل من «اليوم» forward —
                 كان يفتح «الحركات» بلا prevScreen فيصمت زر الرجوع ورجوع المتصفح
                 يخرج من التطبيق (ui/navigate: sub يتطلب kind:'forward'). */
              onDismiss={() => dispatch({ type: 'ui/navigate', screen: 'movements', kind: 'forward' })}
              onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
              actions={SHORTCUTS_READY ? [
                {
                  /* §2.1: الزر الأول — يُقرأ «لوحة المؤشرات» ويفتحها. */
                  label: 'المؤشرات',
                  srLabel: t('s.dashboard'),
                  icon: <InsightsIcon size={20} />,
                  onPress: () => dispatch({ type: 'ui/navigate', screen: 'indicators', kind: 'forward' }),
                },
                {
                  /* §2.1 + قرارات أدواتي: الزر الثاني — «أدواتي» (الاسم المعتمد
                   * في كل مكان) ويفتح شاشة أدواتي. */
                  label: 'أدواتي',
                  icon: <ToolsIcon size={20} />,
                  onPress: () => dispatch({ type: 'ui/navigate', screen: 'tools', kind: 'forward' }),
                },
              ] : undefined}
            />
            {/* §6.3 بند 10 + §3.3: الإجراءات جزء من الصفحة تحت البطل —
                القرار 81ب: الأفعال السريعة درج أفقي بثمانية أزرار («إيداع
                وسحب» و«تحصيل أو سداد» زرين بعد اليوم). */}
            <QuickActionsDrawer />
          </>
        ) : null}
        {/* MICRO-R7 (05 §3): بطاقة «يحتاجك» الواحدة — NeedsYou: الأول
            كبيراً (جملته تحمل مبلغه ومعه زر الفعل نفسه) ثم صفّان من 06،
            والباقي في «الكل» (ورقة كل ما يحتاجك). العدد في العنوان عدد
            القائمة كلها (N01). لا شيء يحتاجك: القسم يختفي (N07). */}
        {needs.length ? (
          <Section
            label={t('title.needsYou')}
            caption={needs.length}
            data-section-kind="needs-you"
            onPress={needs.length > 3 ? () => dispatch({ type: 'ui/openSheet', id: 'needsYouAll' }) : undefined}
          >
            <NeedsYou items={needsItems} />
          </Section>
        ) : null}
        {/* القرار 75 (الترتيب): «ما ينتظر قراراً قبل ما يُقرأ» — يحتاجك
            ثم «رصيدك» ثم طلبات اليوم وغداً (07 §4). القرار 88
            (بطاقات المال §3/M02 — ضمن 0.20.0، إذن خاص بهذا الموضع):
            «رصيدك» بطاقتان مكان الخليتين — على خلفية الصفحة مباشرة بلا
            Surface حولهما (ليس في M02 إطار): «معك الآن» (الإجمالي وسطر
            عدد الصناديق من البيانات نفسها) تفتح «المالية»، و«لك»
            (المستحقات وشارة «متأخر واحد» إن وُجدت — الشارة ليست مبلغاً
            فتبقى مع الإخفاء) تفتح قسم «مين عليه لك» في «المالية».
            الشريط a محسوب من المبلغين (§2 — أطولهما)، والمبلغ Money
            بمقاس inherit وفلس صغير — الدائرة من direction والمخفي من
            السياق، و«الكل» في رأس القسم كما هو. MICRO-R8: تظهر بعد كتابة
            الرصيد أو أول حركة، و«لك» بعد أول دين. */}
        {showBalance ? (
          <Section
            label={NOW_SECTIONS.balance}
            data-section-kind="data"
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
          >
            <div className="mds-tile-grid">
              <Tile
                align="center"
                amountBand={band}
                label={t('balance.withYouNow')}
                leading={<FundWalletIcon />}
                /* «—» حين لا نعرفه: Money نفسه يرسم المفقود — لا رقمًا من
                   الحركات وحدها؛ والمخفي يخفي رقمه وحده. */
                value={<Money size="inherit" fils="small" value={knownBalance ? moneyText(total ?? 0) : null} />}
                trailing={`في ${pluralAr(FUNDS.length, { zero: 'لا صناديق', one: 'صندوق واحد', two: 'صندوقين', few: 'صناديق', many: 'صندوقاً' })}`}
                onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
              />
              {showForYou ? (
                <Tile
                  align="center"
                  amountBand={band}
                  direction="in"
                  label="لك"
                  value={<Money size="inherit" fils="small" value={moneyText(forYouTotal)} direction="in" srDebt="forYou" />}
                  status={overdueCount > 0 ? (
                    <StatusBadge tone="waiting" label={overdueLine} />
                  ) : undefined}
                  onPress={() => {
                    dispatch({ type: 'ui/navigate', screen: 'finance' });
                    /* M02: «لك» تفتح «مين عليه لك» — القسم داخل «المالية»،
                       فالنزول إليه بعد اكتمال انتقال الشاشة (حراسة jsdom:
                       scrollIntoView قد تغيب في بيئة الاختبار). */
                    window.setTimeout(() => {
                      const target = document.getElementById('finance-for-you');
                      if (target && typeof target.scrollIntoView === 'function') {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 500);
                  }}
                />
              ) : null}
            </div>
          </Section>
        ) : null}
        {/* MICRO-R7 (07): «طلبات اليوم» — العدد عدد اليوم كله (لا
            الظاهر)، و«الكل» فوق ثلاثة فقط يفتح «الطلبات». اليوم الفارغ
            سطره الهادئ، واليومان الفارغان سطر واحد يذكرهما (D05).
            MICRO-R8: بعد أول طلب. */}
        {/* MICRO-R8 (H02): بعد أول طلب؛ واليوم بلا طلب وغداً له طلب —
            قسمه لا يظهر (يبقى قسم غد وحده)، واليومان فارغان سطر واحد. */}
        {facts.hasOrder && (todayOrders.length > 0 || tomorrowOrders.length === 0) ? (
          <Section
            label="طلبات اليوم"
            caption={arabicCount(todayOrders.length, ORDERS_NOUN)}
            data-section-kind="data"
            onPress={todayOrders.length > 3 ? openOrders : undefined}
          >
            {todayOrders.length ? (
              <Surface density="list">
                {todayOrders.slice(0, 3).map(dayRow)}
              </Surface>
            ) : tomorrowOrders.length ? (
              <p className="mds-day-quiet">لا طلبات اليوم.</p>
            ) : (
              <p className="mds-day-quiet">لا طلبات اليوم ولا غداً.</p>
            )}
          </Section>
        ) : null}
        {/* MICRO-R7 (07): «طلبات غداً» — قسمه يختفي حين يخلو يومه (D04)،
            و«الكل» فيه يفتح «الطلبات» ويوم غد مختاراً. */}
        {facts.hasOrder && tomorrowOrders.length ? (
          <Section
            label="طلبات غداً"
            caption={arabicCount(tomorrowOrders.length, ORDERS_NOUN)}
            data-section-kind="data"
            onPress={tomorrowOrders.length > 3 ? openTomorrowOrders : undefined}
          >
            <Surface density="list">
              {tomorrowOrders.slice(0, 3).map(dayRow)}
            </Surface>
          </Section>
        ) : null}
        {/* MICRO-R8 (H05): «التوصيل» بعد أول حجز — حتى ثلاثة صفوف ثم
            «الكل» إلى «التوصيل». */}
        {facts.hasBooking && upcoming.length ? (
          <Section
            label={FIRST.delivery}
            data-section-kind="data"
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'delivery' })}
          >
            <Surface density="list">
              {upcoming.slice(0, 3).map((b) => (
                <DeliveryRow key={b.id} b={b} />
              ))}
            </Surface>
          </Section>
        ) : null}
        {/* MICRO-R8: «أكمل متى شئت» — صفوف البداية الباقية في المشروع
            الجديد (كم معك الآن؟ / سجّل أول طلب / ابحث عن مورّد / احجز
            توصيلاً) وكل صف يختفي حين يُعمل. */}
        <FinishSection rows={finish} />
      </div>
    </SearchNextHost>
  );
}

/** اسم المشروع الحالي كما يعرضه الشريط (اسمه المزروع أو ما كتبه
 *  المالك من القائمة). */
function PROJECT_NAME_OF(state: ReturnType<typeof useSim>): string {
  const current = PROJECTS.find((p) => p.id === state.project);
  return current?.name ?? '';
}
