/**
 * FinanceScreen — «المالية» (م1 §2.7): the header (no operation button —
 * ملاحظات المالك 0.3.14: the quick actions are the only entry here), the hero
 * with the live total / diff / source (real HeroSurface, live §5.2 numbers),
 * the REAL PeriodSwitcher (the visible week drives the chart), the real 8.1
 * weekly bars, the needs-you rows (drafts real ObjectRow، المتأخرة DebtCard
 * الحقيقية)، والصناديق شبكة 2× من Tile بخيارَي الوكيل الأول (القرار 75ج —
 * valueVariant=amount-row وvalueTone=problem، والرابعة «تحويل») والحركات
 * MovementRow/TransferRow والمستحقات DebtSummary + DebtCard — كلها مكوّنات
 * المكتبة الحقيقية (المرحلة 3).
 */
import {
  BalanceRow,
  DeltaDownIcon,
  DeltaUpIcon,
  FundBankIcon,
  FundCashIcon,
  FundWalletIcon,
  HeroSurface,
  MetricSmall,
  Money,
  MovementRow,
  ObjectRow,
  PeriodSwitcher,
  Section,
  Surface,
  Tile,
  TransferIcon,
  TransferRow,
  pluralAr,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import {
  ContextBarShell,
  QuickActionsGrid,
  WeekBars,
  moneyText,
  whenLine,
  projectView,
} from '../parts';
import { FINANCE_HERO } from '../../texts';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, SIM_TODAY, WEEK_START, debtAgeWord, endOfDayBalances, fundBalance, totalBalance, debtsSummary } from '../../data';
import type { Debt } from '../../data/types';
import { useOpenedMark } from '../../motion/useOpenedMark';
import { movementSearchText } from '../barSearch';
import { dateDisplay } from '../../format';

/** ISO 'YYYY-MM-DD' → 'D/M/YYYY' (PeriodSwitcher's date words). */
function isoToDmy(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`; // DD/MM/YYYY بأرقام غربية (ف-ح4)
}

/** 'D/M/YYYY' → ISO 'YYYY-MM-DD'. */
function dmyToIso(dmy: string): string {
  const [d, m, y] = dmy.split('/');
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

/** أيقونة الصندوق في رأس البلطة (Tile الحقيقي — 20 بلون text-secondary). */
function fundIcon(kind: string) {
  const Icon = kind === 'fund-cash' ? FundCashIcon : kind === 'fund-wallet' ? FundWalletIcon : FundBankIcon;
  return <Icon size={20} />;
}

/** القرار 78ب — زوايا شبكة الصناديق بموضع البلاطة: أعلى اليمين ثم
 *  أعلى اليسار ثم أسفل اليمين (وفعل التحويل رابعها أسفل اليسار في
 *  JSX نفسها أدناه) — الشبكة كلها مربع واحد كالشعار. */
const FUND_TILE_CORNERS = ['start', 'start-end', 'end-start'] as const;

/** وصف صف الطرف في «لك»/«عليك» (أ.2/أ.3): ورد النوع ثم عمر الرصيد،
 *  وخط الدفع الجزئي وحده بنصه «دُفع X من Y د» (الصفر يقول شيئاً فارغاً
 *  فيُشال — أ.3 — والمبالغ المخفية تُخفيه كما أخفت DebtCard تقدمها)،
 *  و«متأخر» للفائت. الفاصل مُلحم بلا فراغ مكسور (\u00A0·\u00A0 — سابقة
 *  BalanceRow في المكتبة): «·» لا يبدأ سطراً مرسوماً بخط 200% (فحص
 *  13.9/C2.4 — قيس: «· متأخر» كان يبدأ السطر الثاني في الوصف الطويل).
 *  تاريخ الاستحقاق «يستحق 30/11» محجوز حتى يعرّف
 *  BalanceRow عزل السلاسل داخلياً كسائر عائلة الصفوف (بند DIAGNOSIS
 *  153 للوكيل الأول — الفحص 21 يوجب bdi للتواريخ في نص الصف). */
function debtCaption(d: Debt, amountsHidden: boolean): string {
  const partial = d.paid > 0 && d.remaining > 0 && !amountsHidden;
  return [
    DEBT_KIND_WORDS[d.kind],
    debtAgeWord(d.since),
    partial ? `دُفع ${moneyText(d.paid)} من ${moneyText(d.total)} د` : null,
    d.overdue ? 'متأخر' : null,
  ]
    .filter(Boolean)
    .join('\u00A0·\u00A0');
}

export function FinanceScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const view = projectView(state);
  const { amountsHidden } = state;

  // ح04 — الصف المفتوح يبقى معلّمًا حتى onClosed ثم يتلاشى 600 ميكرو.
  const openedMark = useOpenedMark(state.ui.sheet);

  // ح26 — صفوف «وصل هنا»: الإضاءة النشطة بعد onClosed (يراقبها LandedWatcher).
  const landedIds = state.ui.land?.ids ?? [];

  // M8/ح13 — تتابع الأقسام أول زيارة للمالية في الجلسة فقط.
  const stagger = useStaggerOnce('finance');

  // الأسبوع الظاهر (PeriodSwitcher الحقيقي يطوّيه) — الأرقام كلها منه.
  const [weekStartIso, setWeekStartIso] = useState(WEEK_START);
  const weekDays = (() => {
    const days: string[] = [];
    const start = new Date(`${weekStartIso}T00:00:00`);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      days.push(d.toISOString().slice(0, 10));
    }
    return days;
  })();

  // The hero's live numbers (§5.1 HeroSurface المالية) — the project's own.
  const total = totalBalance(view.movements);
  const balances = endOfDayBalances(view.movements);
  const yesterday = balances.length >= 2 ? balances[balances.length - 2]!.balance : total;
  const diff = total - yesterday;
  const percent = yesterday === 0 ? 0 : Math.round((Math.abs(diff) / yesterday) * 100);
  const up = diff >= 0;
  // MAIN-SCREENS 2.3 (P-30): الخط الصغير «الرصيد آخر 30 يومًا» (كان 7).
  const spark = balances.slice(-30).map((d) => d.balance / 1000);

  // The 8.1 chart's per-day income من الأسبوع الظاهر نفسه (حية لا مثبتة).
  const daily = weekDays.map((date) =>
    view.movements
      .filter((m) => m.saved && m.date === date && m.type === 'in')
      .reduce((s, m) => s + m.amount, 0),
  );

  // «يحتاجك» (2.7 item 5): drafts (real ObjectRow) + overdue receivables (DebtCard).
  // S3 (K1.3): البحث المعتمد من مربع الشريط يفلتر مسودات «يحتاجك»
  //  والمستحقات المفتوحة وصناديق الشاشة وحركات الأسبوع — بالنصوص
  //  المشتركة نفسها (movementSearchText واسم الصندوق واسم الطرف).
  const searchQuery = state.ui.search.trim();
  const movementMatches = (m: { id: string; party: string | null; note: string }) =>
    !searchQuery || movementSearchText(m).includes(searchQuery);
  const drafts = view.movements.filter((m) => !m.saved).filter(movementMatches);
  const overdue = view.debts.filter(
    (d) => d.side === 'forYou' && d.overdue && !d.settled && (!searchQuery || d.party.includes(searchQuery)),
  );
  // الأزرار السريعة تفتح ورقة الحركة بمفتاح العملية (C-07 بأ7).
  const quick = (value: string) => dispatch({ type: 'ui/openSheet', id: `movement:${value}` });
  // مانج s.receivables / s.payables — الأرقام حية من المحددات لا ثابتة.
  const summary = debtsSummary(view.debts);

  // The period's movements (this week), up to 5 rows.
  const periodMovements = view.movements
    .filter((m) => m.saved && m.date >= weekDays[0]! && m.date <= weekDays[6]!)
    .filter(movementMatches)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const visibleMovements = periodMovements.slice(0, 5);
  // S3: الصناديق والمستحقات المفتوحة تُفلتر بالبحث المعتمد (قسم فارغ
  // يختفي كعادته — الأقسام تُبنى من بيانات حية).
  const visibleFunds = FUNDS.filter((f) => !searchQuery || f.name.includes(searchQuery));
  const openDebts = view.debts.filter((d) => !d.settled && (!searchQuery || d.party.includes(searchQuery)));
  // القرار 75 (أ.2): مجموعتان — «لك» ثم «عليك»، كلٌّ بسطحه وصفوفه.
  const forYouDebts = openDebts.filter((d) => d.side === 'forYou');
  const againstYouDebts = openDebts.filter((d) => d.side === 'againstYou');
  // سطر العدّ الثالث في الخليتين — صدق المبالغ (مراجعة الهاتف): صياغة
  // سليمة بالعدد المعزول في الخليتين معاً على النمط نفسه: «عند 3 عملاء»
  // و«عند 4 موردين» (كانت «لـ4 موردين» بلامٍ ملتصقة بالرقم تكسر عزله
  // وتقرأ ملحوقة لا وصفاً مستقلاً — صياغة المرجع أ.2 القديمة نفسها).
  const forYouCounted = summary.forYouParties === 0
    ? 'لا عملاء'
    : `عند ${pluralAr(summary.forYouParties, { zero: 'عملاء', one: 'عميل واحد', two: 'عميلين', few: 'عملاء', many: 'عميل' })}`;
  const againstYouCounted = summary.againstYouParties === 0
    ? 'لا موردين'
    : `عند ${pluralAr(summary.againstYouParties, { zero: 'موردين', one: 'مورد واحد', two: 'موردين', few: 'موردين', many: 'مورد' })}`;

  return (
    <div className="sim-screen" data-sim-screen-body="finance">
      {/* MAIN-SCREENS 1.2/2.1 (ج-محاكاة 1): الشريط الرئيسي ولا PageHeader —
          اسم الشاشة في مربع الشريط (القرار 39) وهو h1 الوحيد. م5: البطل
          داخل جسم الشاشة بهوامشه كما في المختبر. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body" {...staggerRootAttrs(stagger)}>
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label={FINANCE_HERO.balanceLabel}
        value={moneyText(total)}
        trailing="د"
        draft={spark}
        direction={
          <span className="sim-hero-delta">
            {up ? <DeltaUpIcon /> : <DeltaDownIcon />}
            <span>
              {amountsHidden
                ? up
                  ? FINANCE_HERO.higherHidden
                  : FINANCE_HERO.lowerHidden
                : up
                  ? FINANCE_HERO.higher(`${percent}%`)
                  : FINANCE_HERO.lower(`${percent}%`)}
            </span>
          </span>
        }
        debt={FINANCE_HERO.fundsCount(FUNDS.length)}
        onDismiss={() => {
          // 2.3 (P-30): «في 3 صناديق» رابط إلى الصناديق — القسم نفسه في
          // الشاشة (P-37 ليس شاشة مستقلة في المحاكاة) فالرابط ينزل إليه.
          document.getElementById('finance-funds')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
      />
      {/* MAIN-SCREENS 2.1/§3.3: البطل ثم الإجراءات (الشبكة بالأربع و«بيع»
          مميزة) ثم المحتوى — جزء من الصفحة وتصعد معها. */}
      <QuickActionsGrid onPress={quick} />
      <PeriodSwitcher
        value={{ size: 'week', start: isoToDmy(weekStartIso) }}
        items={['week']}
        weekStart={0}
        max="31/12/2027"
        onChange={(v) => setWeekStartIso(dmyToIso(v.start))}
      />
      <WeekBars
        values={daily}
        /* الجزء 3 (مراجعة الهاتف 18/12): التراكوتا فوق اسم اليوم نفسه —
           فتحة SIM_TODAY في الأسبوع الظاهر (الجمعة في البذرة)، لا آخر
           فتحة عمياء، فيرى المالك عموده المضيء فوق يومه. */
        todayIndex={weekDays.indexOf(SIM_TODAY)}
        label="دخل هذا الأسبوع"
        ariaLabel="رسم دخل هذا الأسبوع اليومي من الأحد إلى الجمعة"
        onAskAbout={(metric) => {
          // AskAboutThis: اللوحة تفتح بالسؤال المعدّ في حقلها (ق1 بلا إرسال).
          dispatch({ type: 'ui/askPrefill', question: `ما مصدر ${metric}؟` });
          dispatch({ type: 'ui/openSheet', id: 'ask' });
        }}
      />
      {drafts.length || overdue.length ? (
        <Section label="يحتاجك" caption={drafts.length + overdue.length || undefined} data-section-kind="needs-you">
          {/* أ14/ق1: سطح التركيز الواحد للشاشة — قسم needs-you بعد البطل
              (البطل سطح brand-anchor وحده، ف-ل1). ر-02: ديون المتأخرة
              تُرى في مكان واحد — سطر ملخص هنا يفتح أولها، وصفوفها في
              «المستحقات والالتزامات» أدناه (نمط سطر الرصيد في و-1). */}
          <Surface focus>
            {/* الفحص 37 (خلط أيقونة/بلا أيقونة في سطح واحد): أيقونة المسودة
                حُذفت — التسمية تحمل «مسودة» أصلاً (C1/C5: لا معلومة مرتين
                وما لا يحمل معلومة لا يأخذ مساحة)، وصف المتأخرة بلا علامة
                فتوحّد الصفان. */}
            {drafts.map((m) => (
              <ObjectRow
                key={m.id}
                label={`مسودة\u00A0·\u00A0${m.note}`}
                caption={`${m.type === 'in' ? 'داخل' : 'خارج'}\u00A0·\u00A0${FUNDS.find((f) => f.id === m.fund)?.name} ${whenLine(m.date, m.time)}`}
                value={<Money value={moneyText(m.amount)} flow={m.type} />}
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ))}
            {overdue.length ? (
              <BalanceRow
                label="المستحقات المتأخرة"
                caption={pluralAr(overdue.length, { zero: 'لا عملاء', one: 'من عميل واحد', two: 'من عميلين', few: `من ${overdue.length} عملاء`, many: `من ${overdue.length} عميل` })}
                amount={moneyText(overdue.reduce((sum, d) => sum + d.remaining, 0))}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${overdue[0]!.id}` })}
              />
            ) : null}
          </Surface>
        </Section>
      ) : null}
      {visibleFunds.length ? (
        <Section label="الصناديق" id="finance-funds" data-section-kind="data">
        {/* القرار 75(ج): بطاقات FundCard المكدسة صارت شبكة 2× من Tile
            (المرجع أ.1): ثلاثة أرقام متساوية تُقارن بنظرة جنباً إلى جنب
            لا بالتمرير، والرصيد بـ valueVariant="amount-row" (أرباعية
            type.amount-row كما في أ.1)، والسالب (المحفظة) بنص لون
            status-problem-fg بلا خلفية (valueTone="problem" — خيارا
            الوكيل الأول). الخلية الرابعة «تحويل» فعلٌ حين الصناديق ثلاثة
            (المرجع: «الخلية الرابعة فعل حين الصناديق 3») — بلا قيمة
            فترسم «—» علامة المكتبة للمفقود (بند DIAGNOSIS مفتوح لصورة
            بلطة الفعل). زوايا 28: أول بلطة وآخرها (tone) — مواضع
            الشبكة الأربع تحتاج خياراً في المكتبة (بند DIAGNOSIS).
            فحص 13.1: الشبكة من جهة المضيف (sim-funds-grid بضمان ق1 —
            تلتف عند الخط الكبير) لأن صنف المكتبة mds-tile-grid ثابت
            العمودين فأفاض الشاشة (385 من 360) بخط 200% — بند 152
            للوكيل الأول: الإصلاح الأصلي مكانه المكتبة. S3: تُفلتر
            بالبحث، وفعل «تحويل» ليس نتيجة بحث فيختفي معه. */}
        <div className="sim-funds-grid">
          {visibleFunds.map((fund, i) => {
            const balance = fundBalance(view.movements, fund.id);
            const hasDraft = view.movements.some(
              (m) => !m.saved && (m.fund === fund.id || m.from === fund.id),
            );
            return (
              <Tile
                key={fund.id}
                /* القرار 78ب (خيار الوكيل الأول e22c7065): زاوية Tile
                   بالموضع — الشبكة كلها تُقرأ مربعاً واحداً بأربع زوايا
                   خارجية مدوّرة مثل الشعار: أول صندوق زاويته أعلى اليمين
                   (start)، والثاني أعلى اليسار (start-end)، والثالث أسفل
                   اليمين (end-start)، وفعل «تحويل» رابعها أسفل اليسار
                   (end) — وبموضع الصف لا باسم الصندوق فلا يكسرها أي
                   إعادة ترتيب لاحقة لمربعات المالية بعد رأي Claude
                   Design (لا تغيير ترتيب الآن — الزوايا وحدها). قيم
                   صريحة لأن شبكة المضيف sim-funds-grid (ق1/الخط الكبير)
                   ليست mds-tile-grid فلا يقرأها 'auto'. في عمود واحد
                   بخط 200% يقرأ التكديس كله مربعاً طويلاً بزواياه
                   الأربع الخارجية. */
                corner={FUND_TILE_CORNERS[i] ?? 'none'}
                label={fund.name}
                leading={fundIcon(fund.kind)}
                value={<Money value={moneyText(balance)} />}
                valueVariant="amount-row"
                valueTone={balance < 0 ? 'problem' : 'neutral'}
                state={hasDraft || undefined}
                caption={hasDraft ? 'على هذا الصندوق مسودة غير محفوظة' : undefined}
                {...openedMark(`object:${fund.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${fund.id}` })}
              />
            );
          })}
          {/* الخلية الرابعة: فعل «تحويل» بين الصناديق (المرجع أ.1) — يفتح
              ورقة الحركة بنوع التحويل جاهزاً (نمط مفاتيح الأفعال نفسها).
              78ب: رابع الزوايا الأربع — أسفل اليسار (end). */}
          {!searchQuery && visibleFunds.length === 3 ? (
            <Tile
              label="تحويل"
              corner="end"
              leading={<TransferIcon size={20} />}
              trailing="بين الصناديق"
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'movement:transfer' })}
            />
          ) : null}
        </div>
      </Section>
      ) : null}
      {/* S3: الملخص يختفي مع البحث المعتمد إن لم يطابق شيء — لا نظرة
          عامة بلا صفوفها تحت بحث نشط. */}
      {openDebts.length || !searchQuery ? (
        <>
          {/* القرار 75 (أ.2): «لك وعليك» خليتا P3 في سطح واحد — لا سطح
              كبير ثم برج بطاقات. القراءتان قصيرتان متجاورتان تُقارنان
              بنظرة، وسطر العدّ الثالث (سطر debt في MetricSmall) يفتح
              مجموعته بالتمرير إليها (نمط «في 3 صناديق» في البطل نفسه)،
              والمجاميع تظهر هنا وحدها فلا تكرار في رؤوس المجموعتين (C1). */}
          <Section label="لك وعليك" data-section-kind="data">
            <Surface>
              <div className="sim-p3-cells">
                <MetricSmall
                  size="sm"
                  label="لك"
                  value={moneyText(summary.forYou)}
                  trailing="د"
                  debt={forYouCounted}
                  onDismiss={() => document.getElementById('finance-for-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                />
                <MetricSmall
                  size="sm"
                  label="عليك"
                  value={moneyText(summary.againstYou)}
                  trailing="د"
                  debt={againstYouCounted}
                  onDismiss={() => document.getElementById('finance-against-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                />
              </div>
            </Surface>
          </Section>
          {/* أ.2: مجموعتان بعنوانين وسطحين — الأطراف صفوف BalanceRow في
              سطح واحد لكل مجموعة (مقرر: «لا بطاقة لكل طرف»)، والفاصل
              الرفيع بين الصفوف من المكتبة (75أ — density="list"). بلا
              علامة كيان حرفية (فحص 13.10/C5/القرار 33: لا EntityMark في
              الصفوف التشغيلية — الاسم في التسمية نفسها والعلامة تكرره)،
              وأ.3: خط الدفع يظهر في الدفع الجزئي وحده بنصه «دُفع X من Y د»
              (في الصفر يقول شيئاً فارغاً فيُشال، والمخفي يُخفيه كما
              أخفت DebtCard تقدمها) و«متأخر» في الوصف للمتأخر (الصف بلا
              خانة شارة — بند DIAGNOSIS للوكيل الأول إن لزم أكثر). */}
          {forYouDebts.length ? (
            <Section label="لك" id="finance-for-you" data-section-kind="data">
              <Surface density="list">
                {forYouDebts.map((d) => (
                  <BalanceRow
                    key={d.id}
                    label={d.party}
                    caption={debtCaption(d, amountsHidden)}
                    amount={moneyText(d.remaining)}
                    {...openedMark(`object:${d.id}`)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                  />
                ))}
              </Surface>
            </Section>
          ) : null}
          {againstYouDebts.length ? (
            <Section label="عليك" id="finance-against-you" data-section-kind="data">
              <Surface density="list">
                {againstYouDebts.map((d) => (
                  <BalanceRow
                    key={d.id}
                    label={d.party}
                    caption={debtCaption(d, amountsHidden)}
                    amount={moneyText(d.remaining)}
                    {...openedMark(`object:${d.id}`)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                  />
                ))}
              </Surface>
            </Section>
          ) : null}
        </>
      ) : null}
      <Section
        label="الحركات"
        data-section-kind="history"
        caption={periodMovements.length}
        onPress={() => dispatch({ type: 'ui/navigate', screen: 'movements', kind: 'forward' })}
      >
        {/* أ.4 (75أ): الصفوف داخل سطح قائمة — الخط الرفيع بين الصفوف
            من المكتبة، يبدأ بعد أيقونة الاتجاه ولا يمتد تحتها. */}
        <Surface density="list">
          {visibleMovements.map((m) =>
            m.type === 'transfer' ? (
              <TransferRow
                key={m.id}
                from={FUNDS.find((f) => f.id === m.from)?.name ?? '—'}
                to={FUNDS.find((f) => f.id === m.to)?.name ?? '—'}
                caption={m.note || MOVEMENT_OP_WORDS[m.op]}
                value={moneyText(m.amount)}
                /* 78د: التاريخ وحده في الصف — الوقت تفصيل في ورقة
                    الحركة عند الضغط (كان whenLine يلحمهما معاً). */
                time={dateDisplay(m.date) ?? undefined}
                landed={landedIds.includes(m.id) ? 'frequent' : undefined}
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ) : (
              <MovementRow
                key={m.id}
                label={m.party ?? m.note ?? MOVEMENT_OP_WORDS[m.op]}
                caption={m.party ? `${MOVEMENT_OP_WORDS[m.op]} · ${FUNDS.find((f) => f.id === m.fund)?.name}` : FUNDS.find((f) => f.id === m.fund)?.name}
                value={moneyText(m.amount)}
                direction={m.type === 'in' ? 'in' : 'out'}
                /* 78د: التاريخ وحده في الصف — الوقت تفصيل في ورقة
                    الحركة عند الضغط (كان whenLine يلحمهما معاً). */
                time={dateDisplay(m.date) ?? undefined}
                landed={landedIds.includes(m.id) ? 'frequent' : undefined}
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ),
          )}
        </Surface>
      </Section>

      </div>
    </div>
  );
}
