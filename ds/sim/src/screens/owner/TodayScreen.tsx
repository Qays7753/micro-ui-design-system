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
  OrderRow,
  Section,
  StatusBadge,
  Surface,
  Tile,
  ToolsIcon,
  pluralAr,
  useAmountVisibility, formatDuration,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { absenceDaysOf, isAbsence, weeklyReminderDue } from '../../state/review';
import { QuickActionsDrawer, moneyText, projectView, useNeedsYouItems, todayNeedsYouList, needsTitle } from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { FUNDS, SIM_TODAY, fundBalance, orderStatusOf, totalBalance } from '../../data';
import { time12, moneyBandOf } from '../../format';
import { NOW_SECTIONS, ORDERS_NOUN } from '../../texts';
import { arabicCount } from '../../lib/arabicCount';
import { orderSearchText } from '../barSearch';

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

export function TodayScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ب5/د5 — إخفاء المبالغ يسري على كل رقم مالي في الشاشة (23.22)؛
  // القرار 88: بطاقتا «رصيدك» تحملان Money فيخفيها السياق بنفسه.
  const { hidden } = useAmountVisibility();

  const view = projectView(state);
  const viewOrders = view.orders;

  // MAIN-SCREENS 2.3 (P-10) — بطل «مبيعات اليوم»: مبيعات اليوم الحية
  // (حركات البيع المسجّلة اليوم)، وفرقها عن أمس، وسطر المصدر يعدّ حركات
  // اليوم (الرابط يفتح الحركات)، والخط الصغير مبيعات آخر 14 يومًا.
  const daySales = (iso: string) =>
    view.movements
      .filter((m) => m.saved && m.date === iso && m.type === 'in' && m.op === 'sale')
      .reduce((s, m) => s + m.amount, 0);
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
  const todayMovementsCount = view.movements.filter((m) => m.saved && m.date === SIM_TODAY).length;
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
  const forYouTotal = openReceivables.reduce((s, d) => s + d.remaining, 0);
  const overdueLine = overdueCount === 0
    ? 'لا متأخر'
    : pluralAr(overdueCount, { zero: 'لا متأخر', one: 'متأخر واحد', two: 'متأخران', few: 'متأخرة', many: 'متأخراً' });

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
  const absenceDays = absenceDaysOf(state);
  const returnCard = isAbsence(absenceDays) && state.reviews.lastDone !== SIM_TODAY;
  const weeklyReminder = !returnCard && weeklyReminderDue(state);
  // الجزء 1 («نفس النطاق للحركات والصناديق»): رصيد المشروع الحالي وحده —
  // الريف بنقده وحده (projectView)، والياسمين بصناديقه الثلاثة.
  const reminderFunds = state.project === 'reef' ? FUNDS.filter((f) => f.id === 'cash') : FUNDS;
  const reconTotal = totalBalance(view.movements);
  const reconBreakdown = reminderFunds.map((f) => `${f.name} ${moneyText(fundBalance(view.movements, f.id))}`).join(' + ');

  // ق2 — البلاطات حُذفت من هذه الشاشة؛ تكرارها للرصيد وعدد الطلبات كان
  // يطيل الشاشة ويمحو التسلسل البصري (ف-ت2/ف-ب4).

  const total = totalBalance(view.movements);
  // القرار 88 §2: شريط حجم المبلغ للبطاقتين معاً — حجم واحد يحدده أطول
  // المبلغين (الإجمالي «معك الآن» ومجموع مستحقات «لك»).
  const band = moneyBandOf([total, forYouTotal]);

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

  return (
    /* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
       القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
       الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */
    <SearchNextHost screen="today">
      <div className="sim-screen__body">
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
              رصيدك المسجَّل {moneyText(reconTotal)} ({reconBreakdown}). هل يطابق الموجود فعلاً؟
            </p>
            <Button
              size="sm"
              variant="secondary"
              mode="focus"
              onPress={() => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' })}
            >
              راجع فلوسك
            </Button>
          </Surface>
        ) : null}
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
          draft={salesSpark}
          draftScale="zero"
          direction={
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
                  : `${salesPercent}% ${salesUp ? 'أعلى' : 'أدنى'} من أمس`}
              </span>
            </span>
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
              srLabel: 'أرقام مشروعك',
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
        {/* MICRO-R7 (05 §3): بطاقة «يحتاجك» الواحدة — NeedsYou: الأول
            كبيراً (جملته تحمل مبلغه ومعه زر الفعل نفسه) ثم صفّان من 06،
            والباقي في «الكل» (ورقة كل ما يحتاجك). العدد في العنوان عدد
            القائمة كلها (N01). لا شيء يحتاجك: القسم يختفي (N07). */}
        {needs.length ? (
          <Section
            label="يحتاجك"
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
            السياق، و«الكل» في رأس القسم كما هو. */}
        <Section
          label={NOW_SECTIONS.balance}
          data-section-kind="data"
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
        >
          <div className="mds-tile-grid">
            <Tile
              align="center"
              amountBand={band}
              label="معك الآن"
              leading={<FundWalletIcon />}
              value={<Money size="inherit" fils="small" value={moneyText(total)} />}
              trailing={`في ${pluralAr(FUNDS.length, { zero: 'لا صناديق', one: 'صندوق واحد', two: 'صندوقين', few: 'صناديق', many: 'صندوقاً' })}`}
              onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
            />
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
          </div>
        </Section>
        {/* MICRO-R7 (07): «طلبات اليوم» — العدد عدد اليوم كله (لا
            الظاهر)، و«الكل» فوق ثلاثة فقط يفتح «الطلبات». اليوم الفارغ
            سطره الهادئ، واليومان الفارغان سطر واحد يذكرهما (D05). */}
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
        {/* MICRO-R7 (07): «طلبات غداً» — قسمه يختفي حين يخلو يومه (D04)،
            و«الكل» فيه يفتح «الطلبات» ويوم غد مختاراً. */}
        {tomorrowOrders.length ? (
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
      </div>
    </SearchNextHost>
  );
}
