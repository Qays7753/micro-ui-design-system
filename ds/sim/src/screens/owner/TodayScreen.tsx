/**
 * TodayScreen — «مشروعي الآن» بالنصف العلوي الموحد (MAIN-SCREENS-1.1
 * §2.1/2.3 — ج-محاكاة 1): الشريط الرئيسي (مربع الحساب)، ثم HeroSurface
 * «مبيعات اليوم» (فرق أمس · رابط الحركات، وخط 14 يومًا)، ثم شبكة العمليات
 * الأربع و«بيع» مميزة (§3.3)، ثم المحتوى — بلا PageHeader (§1.2).
 * القرار 75 (الترتيب): ما ينتظر قراراً قبل ما يُقرأ — بطاقة الموقف إن
 * وُجدت ثم «يحتاجك» والمتأخرة، ثم «رصيدك» بطاقتا المال (القرار 88
 * §3/M02 — كانت خليتا P3)، ثم «طلبات اليوم والغد» سطح واحد بعنواني
 * «اليوم» و«غداً» (ج.2)، بلا بلاطات (ق2).
 * كل المكوّنات من المكتبة: لا يُبتدع بدل.
 */
import {
  BalanceRow,
  Button,
  DeltaDownIcon,
  DeltaUpIcon,
  FundWalletIcon,
  HeroSurface,
  InsightsIcon,
  Money,
  NextActionCard,
  ObjectRow,
  OrderRow,
  Section,
  StatusBadge,
  Surface,
  Tile,
  ToolsIcon,
  pluralAr,
  useAmountVisibility,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { absenceDaysOf, isAbsence, weeklyReminderDue } from '../../state/review';
import {
  QuoteExpiry,
  QuickActionsDrawer,
  moneyText, dinarText,
  todayNeedsAfterManag,
  projectView,
  quoteSentence,
} from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { DEBT_KIND_WORDS, FUNDS, SIM_TODAY, debtAgeWord, fundBalance, orderStatusOf, totalBalance } from '../../data';
import { dateDisplay, time12, moneyBandOf } from '../../format';
import { NOW_SECTIONS, ORDERS_NOUN } from '../../texts';
import { arabicCount } from '../../lib/arabicCount';
import { orderSearchText } from '../barSearch';

/** كلمات الحالات الخمس ونغماتها (ج6: كل حالة شارة بأيقونة نغمتها —
 *  النغمات نفسها في شاشة الطلبات §4.1: «مجدول» info بأيقونتها لا نص
 *  رمادي محايد). */
const STATUS_WORDS: Record<string, { label: string; tone: 'info' | 'problem' | 'waiting' | 'done' | 'neutral' }> = {
  scheduled: { label: 'قادم', tone: 'info' },
  overdue: { label: 'متأخر', tone: 'problem' },
  deliveredUnpaid: { label: 'مُسلّم – بانتظار الدفع', tone: 'waiting' },
  completed: { label: 'مكتمل', tone: 'done' },
  cancelled: { label: 'ملغى', tone: 'neutral' },
};

/** سطر الموعد لبطاقة يحتاجك (نفس صياغة شاشة الطلبات) — أرقام غربية DD/MM/YYYY (ف-ح4). */
function appointmentLine(o: { dueDate: string | null; time: string | null }): string {
  const t = o.time ? time12(o.time) : null;
  if (o.dueDate === SIM_TODAY) return t ? `التسليم اليوم ${t}` : 'التسليم اليوم';
  const tomorrow = new Date(`${SIM_TODAY}T00:00:00Z`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  if (o.dueDate === tomorrow.toISOString().slice(0, 10)) return t ? `التسليم غداً ${t}` : 'التسليم غداً';
  const d = o.dueDate ? dateDisplay(o.dueDate) : null;
  if (d && t) return `التسليم ${d} · ${t}`;
  if (d) return `التسليم ${d}`;
  return t ? `التسليم ${t}` : '';
}

/** غد اليوم المثبت — «طلبات اليوم والغد» تنظر إلى اليوم وغده فقط. */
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

/** ف-ب1: صف واحد بلا سطح واحد له — يُرسم مباشرة (بطاقة موقف لها سببها). */
function RowsOrBare({ count, surface, bare }: { count: number; surface: React.ReactNode; bare: React.ReactNode }) {
  return count >= 2 ? <>{surface}</> : <>{bare}</>;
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
  const todayAndTomorrow = viewOrders
    .filter((o) => orderStatusOf(o) === 'scheduled' && (o.dueDate === SIM_TODAY || o.dueDate === tomorrowIso(SIM_TODAY)))
    .filter(orderMatches)
    .sort((a, b) => (a.dueDate + (a.time ?? '')).localeCompare(b.dueDate + (b.time ?? '')));
  const overdueOrders = viewOrders.filter((o) => orderStatusOf(o) === 'overdue').filter(orderMatches);
  const openReceivables = view.debts.filter((d) => d.side === 'forYou' && !d.settled);
  const overdueReceivables = openReceivables.filter((d) => d.overdue)
    .filter((d) => !searchQuery || d.party.includes(searchQuery));
  // القرار 75 (ج.2): مجموعتا اليوم وغد داخل السطح الواحد — حتى 3 صفوف
  // لكل يوم ثم «الكل» ← «الطلبات».
  const todayOrders = todayAndTomorrow.filter((o) => o.dueDate === SIM_TODAY);
  const tomorrowOrders = todayAndTomorrow.filter((o) => o.dueDate !== SIM_TODAY);
  // القرار 75 (ج.1): خليتا «رصيدك» — الإجمالي وعدد الصناديق، ومستحقاتك
  // وعدّ المتأخر منها («متأخر واحد» في بذرة البيانات — د2).
  const forYouTotal = openReceivables.reduce((s, d) => s + d.remaining, 0);
  const overdueLine = overdueReceivables.length === 0
    ? 'لا متأخر'
    : pluralAr(overdueReceivables.length, { zero: 'لا متأخر', one: 'متأخر واحد', two: 'متأخران', few: 'متأخرة', many: 'متأخراً' });

  // «يحتاجك» لجانب التوصيل وحده (العرض الساري ومقترح التعذّر والناقص).
  // S3: يُفلتر بالبحث المعتمد كذلك (نص سطره هو نصه في سجلّ البحث).
  const needs = todayNeedsAfterManag(state)
    .filter((n) => !searchQuery || n.line.includes(searchQuery));
  const visibleNeeds = needs.slice(0, 3);

  // و-1/أ14: بطاقة الموقف (الرصيد السالب) هي سطح التركيز حين تُرى —
  // وإلا فأول قسمَي المتأخرة يأخذه (سطح تركيز واحد في الشاشة، ف-ل2).
  /* الجزء 3 (راجع فلوسك): بطاقة العودة بعد 14 يوماً بلا تسجيل (R-6)
     أعلى «مشروعي الآن» — وعندها يختفي التذكير الأسبوعي، ولا شيء يُفتح
     تلقائياً. وتبقى حتى إكمال المراجعة (عدّ مكتمل اليوم). */
  const absenceDays = absenceDaysOf(state);
  const returnCard = isAbsence(absenceDays) && state.reviews.lastDone !== SIM_TODAY;
  const weeklyReminder = !returnCard && weeklyReminderDue(state);
  // الجزء 1 («نفس النطاق للحركات والصناديق»): رصيد المشروع الحالي وحده —
  // الريف بنقده وحده (projectView)، والياسمين بصناديقه الثلاثة.
  const reminderFunds = state.project === 'reef' ? FUNDS.filter((f) => f.id === 'cash') : FUNDS;
  const reconTotal = totalBalance(view.movements);
  const reconBreakdown = reminderFunds.map((f) => `${f.name} ${moneyText(fundBalance(view.movements, f.id))}`).join(' + ');
  const situation = view.movements.some((m) => m.saved)
    && FUNDS.some((f) => fundBalance(view.movements, f.id) < 0);
  const focusFirstOverdue = !situation;
  // ف-ل3 (مع و-1): إن لم تُرَ بطاقة موقف ولا سطح متأخرة (الصف المتأخر الوحيد
  // يُرسم بلا سطح — استثناء ف-ب1/ر-09) والشاشة فيها قسم needs-you بعناصر،
  // فرصيدك كان يأخذ سطح التركيز. القرار 88 §3/M02 (إذن خاص بهذا الموضع):
  // البطاقتان على خلفية الصفحة مباشرة بلا سطح حولهما — الشبكة تتسع
  // (نحو 158 للبطاقة على 360 بعد 141) فيدخل المبلغ الشريط العريض
  // (26 بعد 22)، فزال موضع تركيز الرصيد مع السطح نفسه.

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
            شبكة العمليات الأربع و«بيع» مميزة (تفتح ورقة الحركة). */}
        {/* القرار 81ب: الأفعال السريعة درج أفقي بثمانية
          أزرار بدل الشبكة («إيداع وسحب»
          و«تحصيل أو سداد» زرين بعد
          اليوم). */}
      <QuickActionsDrawer />
        {/* و-1: بطاقة الموقف الوحيدة إن وُجدت — Surface focus: جملة body +
            زر ثانوي (mode=focus داخل سطح التركيز، أ14) — هي سطح تركيز
            الشاشة حين تُرى، فلا يأخذه قسم المتأخرة تحتها. */}
        {situation ? (
          <Surface focus className="sim-situation-card">
            <p className="sim-situation-line">{NOW_SECTIONS.negativeBanner}</p>
            <Button
              size="sm"
              variant="secondary"
              mode="focus"
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'recon' })}
            >
              {NOW_SECTIONS.startRecon}
            </Button>
          </Surface>
        ) : null}
        {needs.length ? (
          <Section
            label="يحتاجك"
            data-section-kind="needs-you"
            onPress={() => dispatch({ type: 'ui/openSheet', id: 'needsYouAll' })}
          >
            {/* 3د/ر-09: بطاقتا الفعل (العرض بمقبله والمقترح بأزراره) بطاقتان
                مبررتان (ف-ب2) — والبقية صفوف داخل سطح واحد: بين الطلبين 24
                (حشوتا الصف) مقابل 4 داخل الطلب (ف-م5 ≤ 0.5) — والسعر
                والموعد في ورقة الكائن عند الضغط. */}
            <div className="sim-cards">
              {visibleNeeds.filter((item) => item.kind === 'quote' || item.kind === 'proposal').map((item) => {
                // ت18/ح23 — شارة العرض الحية تحت بطاقة العرض (الطور لا عدّاد).
                const quoteDelivery = item.kind === 'quote'
                  ? view.deliveries.find((d) => d.id === item.ref)
                  : null;
                const validQuote = quoteDelivery?.quotes.find((q) => q.state === 'valid');
                const open = () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` });
                // بطاقات يحتاجك الحقيقية حسب نوع العنصر (خريطة needsCard):
                // العرض والمقترح NextActionCard (S-نقل: QuoteCard
                // وIssueProposalCard هُجرا — القرار 42)، وطلبات مانج
                // OrderCard، والمسودة ObjectRow الحقيقي.
                let card: React.ReactNode;
                if (item.kind === 'quote') {
                  // S-نقل (القرار 42، الجزء 20): QuoteCard هُجر — «الخطوة
                  // التالية» NextActionCard: الفعل الأساسي يفتح ورقة
                  // الكائن حيث المال والقبول (§4.2 — لا رفض قائمة فلا
                  // دلالة رفض للعرض في المحاكاة، انتهاؤه بالزمن §5.2).
                  card = (
                    <NextActionCard
                      status={{ label: 'عرض سعر ساري', tone: 'info' }}
                      label="الخطوة التالية"
                      /* جولة عيوب 28/12 بند 1: لا رمز داخلي — الجملة
                          تعرّف صاحب العرض وطلبه (quoteSentence). */
                      sentence={quoteSentence(quoteDelivery)}
                      explanation={validQuote ? `عرضه ${dinarText(moneyText(validQuote.amount))}` : 'بلا عرض ساري بعد'}
                      primary={{ label: 'افتح التوصيلة', variant: 'primary', onPress: open }}
                    />
                  );
                } else if (item.kind === 'proposal') {
                  // S-نقل (القرار 42): IssueProposalCard هُجر — قرار
                  // «بانتظار قرارك» في NextActionCard (2.2.6).
                  card = (
                    <NextActionCard
                      status={{ label: 'بانتظار قرارك', tone: 'waiting' }}
                      label="الخطوة التالية"
                      sentence="مقترح تعذّر ينتظر موافقتك"
                      primary={{ label: 'وافق', variant: 'primary', onPress: () => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: true }) }}
                      secondary={{ label: 'ارفض', variant: 'text', onPress: () => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: false }) }}
                    />
                  );
                }
                return (
                  <div key={item.ref} className="sim-card-expiry">
                    {card}
                    {item.kind === 'quote' ? <QuoteExpiry expiresInMinutes={validQuote?.expiresInMinutes} /> : null}
                  </div>
                );
              })}
            </div>
            {/* الصفوف: المسودات والعناصر الناقصة — سطح واحد (ف-م5). */}
            {visibleNeeds.some((item) => item.kind !== 'quote' && item.kind !== 'proposal') ? (
              <Surface>
                {visibleNeeds.filter((item) => item.kind !== 'quote' && item.kind !== 'proposal').map((item) => {
                  const open = () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` });
                  if (item.kind === 'draft' || item.kind === 'negativeFund') {
                    return <ObjectRow key={item.ref} label={item.line} onPress={open} />;
                  }
                  const o = viewOrders.find((x) => x.id === item.ref);
                  /* MICRO-R7 (TEXTS): الحالة العادية («قادم») لا تُكتب —
                     بلا كلمة للطلب المجدول؛ البقية كلمات ملوّنة
                     (06-rows §1). */
                  const badge = item.kind === 'incomplete'
                      ? { label: 'تسجيلك ناقص', tone: 'waiting' as const }
                      : item.kind === 'deliveredUnpaid'
                        ? { label: 'مُسلّم – بانتظار الدفع', tone: 'waiting' as const }
                        : o && orderStatusOf(o) !== 'scheduled' ? STATUS_WORDS[orderStatusOf(o)] : undefined;
                  return (
                    <OrderRow
                      key={item.ref}

                      label={o?.customer ?? item.line}
                      caption={[o?.content ?? item.line.split(' · ')[0] ?? '', `طلب ${item.ref}`, o ? appointmentLine(o) : ''].filter(Boolean)}
                      status={badge}
                      onPress={open}
                    />
                  );
                })}
              </Surface>
            ) : null}
          </Section>
        ) : null}
        {overdueOrders.length ? (
          <Section label={NOW_SECTIONS.overdueOrders} data-section-kind="needs-you">
            {/* و-1/أ14: أول قسمَي المتأخرة يأخذ سطح التركيز إن لم تكن
                بطاقة موقف فوقه (سطح واحد في الشاشة، ف-ل2). */}
            <RowsOrBare
              count={Math.min(overdueOrders.length, 3)}
              surface={
                <Surface focus={focusFirstOverdue}>
                  {/* القرار 83 (المنتج أولاً): العنوان ما يبيعه المشروع،
                      واسم المستفيد سطر ثانوي إن وُجد — لا «بدون اسم». */}
                  {overdueOrders.slice(0, 3).map((o) => (
                    <OrderRow
                      key={o.id}

                      label={o.content}
                      caption={[o.customer, `طلب ${o.id}`, o.dueDate ? dateDisplay(o.dueDate)! : ''].filter(Boolean)}
                      status={{ label: 'متأخر', tone: 'waiting' }}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                    />
                  ))}
                </Surface>
              }
              bare={
                /* القرار 83: المنتج أولاً — الاسم سطر ثانوي إن وُجد. */
                <Surface><OrderRow

                  label={overdueOrders[0]!.content}
                  caption={[overdueOrders[0]!.customer, `طلب ${overdueOrders[0]!.id}`, overdueOrders[0]!.dueDate ? dateDisplay(overdueOrders[0]!.dueDate)! : ''].filter(Boolean)}
                  status={{ label: 'متأخر', tone: 'waiting' }}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${overdueOrders[0]!.id}` })}
                />
              </Surface>
              }
            />
          </Section>
        ) : null}
        {overdueReceivables.length ? (
          <Section label={NOW_SECTIONS.overdueReceivables} data-section-kind="needs-you">
            <RowsOrBare
              count={Math.min(overdueReceivables.length, 3)}
              surface={
                <Surface focus={focusFirstOverdue && !overdueOrders.length}>
                  {overdueReceivables.slice(0, 3).map((d) => (
                    <BalanceRow
                      key={d.id}
                      label={d.party}
                      caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                      amount={moneyText(d.remaining)}
                      /* القرار 85 §2.3: «لك» — الدائرة الخضراء الممتلئة
                         والمبلغ أخضر من direction وحدها؛ «متأخر» كلمة
                         القسم تقولها والورقة تعرض شارتها الكهرمانية. */
                      direction="in"
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                    />
                  ))}
                </Surface>
              }
              bare={
                <Surface><BalanceRow
                  label={overdueReceivables[0]!.party}
                  caption={`${DEBT_KIND_WORDS[overdueReceivables[0]!.kind]} · ${debtAgeWord(overdueReceivables[0]!.since)}`}
                  amount={moneyText(overdueReceivables[0]!.remaining)}
                  /* القرار 85 §2.3: «لك» — الدائرة الخضراء والمبلغ أخضر. */
                  direction="in"
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${overdueReceivables[0]!.id}` })}
                />
              </Surface>
              }
            />
          </Section>
        ) : null}
        {/* القرار 75 (الترتيب): «ما ينتظر قراراً قبل ما يُقرأ» — يحتاجك
            والمتأخرة أولاً ثم «رصيدك» ثم «طلبات اليوم والغد». القرار 88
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
              status={overdueReceivables.length > 0 ? (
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
        {/* القرار 75 (ج.2): «طلبات اليوم والغد» سطح واحد بعنوانين فرعيين
            داخل السطح — «اليوم» بالتراكوتا (القرار 21) و«غداً» بلون
            النص الثانوي — حتى 3 صفوف لكل يوم ثم «الكل» ← «الطلبات»
            (الانتقال باقٍ كما طلب المالك)، والفاصل الرفيع بين صفوف
            اليوم الواحد من المكتبة (75أ) وبلا فاصل حول العنوان الفرعي
            (العنصر ليس صفاً فينكسر المبدّل تلقائياً)، والقسم الفارغ
            بسطر واحد لا EmptyState كبير (اقتراح المرجع #2). */}
        <Section
          label={NOW_SECTIONS.todayOrders}
          data-section-kind="data"
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'orders' })}
        >
          {todayAndTomorrow.length ? (
            <Surface density="list">
              {todayOrders.length ? (
                /* جولة عيوب 28/12 بند 3: العدد الكلي بجانب العنوان كما
                    في عنوان يوم «الطلبات» (O02) — المصدر واحد فلا
                    يبدو اليوم أقصر مما هو، والمتبقي واضح من فرق
                    المعروض عن العدد. */
                <div className="mds-type-label sim-day-group sim-day-group--today" role="heading" aria-level={3}>
                  اليوم
                  <span className="sim-day-group-count mds-type-caption">{arabicCount(todayOrders.length, ORDERS_NOUN)}</span>
                </div>
              ) : null}
              {/* MICRO-R7 (06-rows §3): الوقت في عمود النهاية (value) لا
                  في السطر الثاني، والحالة العادية («قادم») لا تُكتب —
                  الحالة كلمة ملوّنة تحت الوقت وحدها. */}
              {todayOrders.slice(0, 3).map((o) => (
                <OrderRow
                  key={o.id}

                  label={o.content}
                  caption={[o.customer, `طلب ${o.id}`].filter(Boolean)}
                  value={o.time ? time12(o.time)! : 'بلا وقت'}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
              {tomorrowOrders.length ? (
                <div className="mds-type-label sim-day-group" role="heading" aria-level={3}>
                  غداً
                  <span className="sim-day-group-count mds-type-caption">{arabicCount(tomorrowOrders.length, ORDERS_NOUN)}</span>
                </div>
              ) : null}
              {/* MICRO-R7 (06-rows §3): الوقت في عمود النهاية (value) لا
                  في السطر الثاني، والحالة العادية («قادم») لا تُكتب. */}
              {tomorrowOrders.slice(0, 3).map((o) => (
                <OrderRow
                  key={o.id}

                  label={o.content}
                  caption={[o.customer, `طلب ${o.id}`].filter(Boolean)}
                  value={o.time ? time12(o.time)! : 'بلا وقت'}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          ) : (
            <p className="mds-type-caption sim-quiet-line">لا طلبات اليوم ولا غداً.</p>
          )}
        </Section>
      </div>
    </SearchNextHost>
  );
}
