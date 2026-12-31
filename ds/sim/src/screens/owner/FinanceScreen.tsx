/**
 * FinanceScreen — «المالية» (م1 §2.7): the header (no operation button —
 * ملاحظات المالك 0.3.14: the quick actions are the only entry here), the hero
 * with the live total / diff / source (real HeroSurface, live §5.2 numbers),
 * the REAL PeriodSwitcher (the visible week drives the chart), the real 8.1
 * weekly bars, the needs-you rows (المتأخرة BalanceRow الحقيقية والمسودة
 * MovementRow بشارة «لم يُحفظ»)، و«فلوسك» (القرار 88 — بطاقات المال
 * M01): أربع بطاقات مال — الكاش والحساب فوق و«لك» و«عليك» تحت
 * (align="center"، والمبلغ Money بمقاس inherit وفلس صغير، والشريط
 * من أطول مبلغ في الأربع)، والمحفظة حُذفت بقرار المالك (صندوقان)،
 * وقسما القائمتين «مين عليه لك» و«لمين عليك» (قسم «لك
 * وعليك» المستقل حُذف — ف13)، والحركات MovementRow/TransferRow بالتاريخ
 * وحده (78د) — وكل مبلغ في الشاشة بثلاث خانات عشرية وفاصل آلاف (79ز —
 * الشكل الواحد). القرار 85 (جولة 0.20.0): كل مبلغ بمعناه من direction —
 * «لك» أخضر و«عليك» بترولي في البطاقة والصف (ف5 — الدائرة من direction:
 * ممتلئة لـ«لك» ومفرّغة لـ«عليك»)، والصندوق تحت الصفر أحمر بـ«−» وشارة
 * «تحت الصفر» (§2.2)، والمسودة كلمة «حركة لم تُحفظ» مكان الكلمة (§1)،
 * وشارة «صارت تحت الصفر» على حركة عبور الصفر (§2.1).
 */
import {
  BalanceRow,
  DeltaDownIcon,
  DeltaUpIcon,
  FundBankIcon,
  FundCashIcon,
  HandArrowDownIcon,
  HandArrowUpIcon,
  HeroSurface,
  MoneyReviewIcon,
  PaymentDatesIcon,
  Money,
  MoneyQuad,
  MovementRow,
  NeedsYou,
  ObjectRow,
  PeriodSwitcher,
  Button,
  Section,
  Sheet,
  Surface,
  TransferRow, t } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { PAYMENTS_REVIEW_READY, MONEY_NEXT_READY } from '../../state/featureFlags';
import { WeekBalanceCard } from './WeekBalanceCard';
import { AddAccountSheet } from './FundsScreen';
import { financeNeedsYou, needsTitle, useNeedsYouItems } from '../parts';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import {
  QuickActionsDrawer,
  WeekBars,
  moneyText, dinarText,
  projectView,
} from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { FINANCE_HERO } from '../../texts';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, SIM_TODAY, WEEK_START, debtAgeWord, endOfDayBalances, fundBalance, totalBalance, debtsSummary } from '../../data';
import type { Debt } from '../../data/types';
import { useOpenedMark } from '../../motion/useOpenedMark';
import { movementSearchText } from '../barSearch';
import { dateDisplay, filsToMoneyString } from '../../format';
import { crossedZeroIds } from './MovementsScreen';
import {
  FIRST,
  FirstMoneyCard,
  FirstQuickChips,
  PriorDebtRow,
  StageEmptyCard,
  firstFacts,
  tradeMovements,
  fundFilsOrUnknown,
} from './firstProject';
import { fundOpeningKnown, openingUnasked } from '../../state/projectStage';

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
    partial ? `المدفوع ${moneyText(d.paid)} من ${dinarText(moneyText(d.total))}` : null,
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
  /* MICRO-R8 (القسم 4): ما يظهر أول مرة يُقرأ من البيانات — «كم معك
     الآن؟» مكان بطاقة الرصيد قبل أن يُكتب أو يُتخطّى، والرصيد «—» حين لا
     نعرفه، والدرج بعد أول بيع أو مصروف (قبله زرا «بيع» و«مصروف»)،
     و«دين قديم» دائماً في المشروع الذي فيه حركات. */
  const facts = firstFacts(state);
  const cardOpen = openingUnasked(state) || state.ui.openingCardOpen === true;
  const known = facts.balanceKnown;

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
  /* MICRO-R8: الفرق عن أمس والخط الصغير من اليوم الثالث في المشروع
     الجديد (قبلها لا «أعلى من أمس» عن رقم لا سابق له). */
  const showChart = !facts.fresh || facts.chartReady;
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
  /* MICRO-R7 (2/05): قائمة «يحتاجك» المالية — الأنواع المالية وحدها من
   *  القائمة الخام نفسها، والعناصر الجاهزة من الخُطّاف المشترك. */
  const financeNeeds = financeNeedsYou(state).filter(
    (n) => !searchQuery || `${needsTitle(n)} ${n.reason}`.includes(searchQuery),
  );
  const financeNeedsItems = useNeedsYouItems({ finance: true, query: searchQuery });
  /* القرار 85 §2.1: شارة «صارت تحت الصفر» على الحركة التي عبرت الصفر
     وحدها (ح9 — محدد «الحركات» المشترك). */
  const crossed = crossedZeroIds(view.movements);
  // مانج s.receivables / s.payables — الأرقام حية من المحددات لا ثابتة.
  const summary = debtsSummary(view.debts);

  /* MICRO-R7 (2/08-your-money §3): وسط «فلوسك» — بالفلس بلا كسور ولا
   *  تقريب: الكاش + الحساب + لك − عليك. غير المعروف ليس صفراً:
   *  fundsAccountUnknown (قال «لا أعرف الآن») يمرر null فتظهر «—» ولا
   *  تُجمع صفراً؛ والحساب لم يُضف أو دُمج يُحسب بلا الحساب والنتيجة
   *  صحيحة (Q10) ومكانه خانة متقطعة. المخفي من Money نفسه: «••••»
   *  والكلمة «يبقى أو ينقص». */
  const merged = state.fundsMerged === true;
  const accountMissing = state.fundsAccountMissing === true;
  const accountUnknown = state.fundsAccountUnknown === true && !merged && !accountMissing;
  const cashFils = fundBalance(view.movements, 'cash');
  const accountFils = merged || accountMissing ? 0 : fundBalance(view.movements, 'account');
  const resultFils = cashFils + accountFils + summary.forYou - summary.againstYou;
  const centerUnknown = accountUnknown;
  const centerWord = amountsHidden
    ? 'يبقى أو ينقص'
    : centerUnknown
      ? 'يبقى لك'
      : resultFils < 0
        ? 'ينقصك'
        : 'يبقى لك';
  const [explainOpen, setExplainOpen] = useState(false);
  const [addAsk, setAddAsk] = useState(false);
  /* لوح الوسط (§4 Q12–Q15): صفوف للقراءة بعملياتها المعزولة عن القارئ. */
  const explainRow = (op: '' | '+' | '−' | '=', label: string, value: React.ReactNode, sum = false) => (
    <div className={sum ? 'sim-money-explain-row sim-money-explain-row--sum' : 'sim-money-explain-row'} key={label}>
      <span>
        <span className="sim-money-explain-op" aria-hidden="true">{op}</span>
        {label}
      </span>
      <b>{value}</b>
    </div>
  );
  const explainMoney = (fils: number | null, tone?: 'in' | 'out') => (
    <Money size="inherit" fils="small" value={fils === null ? null : filsToMoneyString(fils)} direction={tone} />
  );

  // The period's movements (this week), up to 5 rows — خلف المفتاح القديم
  // فقط: مع بطاقة الميزان (MONEY_NEXT_READY) تعرض الشاشة آخر خمس
  // دائماً (P-30 — أسهم الأسبوع تخص البطاقة وحدها). أمر المالك 28/12
  // (العيب 3): الأحدث أولاً في العرضين — كانت المعاينة القديمة تصعد
  // من الأقدم (25/11 فوق 26/11)، وجولة بطاقة الميزان كانت تقلب آخر
  // الخمس فيصير حركةَ 26/11 فوق حركات 27/11.
  // MICRO-R8: الافتتاح مال لا عمل — «الحركات» قسم حركات المالك وحدها
  // (F04 بعد «ابدأ» بلا قسم «الحركات»).
  const trade = tradeMovements(view.movements);
  const periodMovements = trade
    .filter((m) => m.date >= weekDays[0]! && m.date <= weekDays[6]!)
    .filter(movementMatches)
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const recentMovements = trade
    .filter(movementMatches)
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const visibleMovements = MONEY_NEXT_READY
    ? recentMovements.slice(0, 5)
    : periodMovements.slice(0, 5);
  // S3: الصناديق والمستحقات المفتوحة تُفلتر بالبحث المعتمد (قسم فارغ
  // يختفي كعادته — الأقسام تُبنى من بيانات حية).
  const openDebts = view.debts.filter((d) => !d.settled && (!searchQuery || d.party.includes(searchQuery)));
  // قرار المالك 24/12/2026: صندوقان فقط — شبكة القرار 79أ الكاش
  // والحساب بلا صف المحفظة، والشبكة وحدة قراءة واحدة — تظهر كاملة أو
  // تختفي تحت البحث (S3).
  const gridFunds = FUNDS;
  const fundsSectionMatches =
    !searchQuery ||
    gridFunds.some((f) => f.name.includes(searchQuery)) ||
    openDebts.some((d) => d.party.includes(searchQuery));
  // القرار 75 (أ.2): مجموعتان — «لك» ثم «عليك»، كلٌّ بسطحه وصفوفه.
  const forYouDebts = openDebts.filter((d) => d.side === 'forYou');
  const againstYouDebts = openDebts.filter((d) => d.side === 'againstYou');


  /* MICRO-R8: قسم الصناديق — «فلوسك» MoneyQuad كما كان، وفي المشروع الجديد
     بلا ديون «رصيدك في» صفّا الصندوقين (F04/F07)، ولا قسم قبل كتابة
     الرصيد (F05/F06). */
  const fundsNode = !fundsSectionMatches
    ? null
    : !(facts.fresh && !facts.hasDebt)
      ? (
      <Section
        label="فلوسك"
        id="finance-funds"
        data-section-kind="data"
      >
        <MoneyQuad
          items={[
            {
              label: 'نقد',
              icon: <FundCashIcon size={20} />,
              value: known || fundOpeningKnown(state, 'cash') ? filsToMoneyString(cashFils) : null,
              tone: 'plain',
              /* §4: صفحة صندوق الكاش — رصيده وحركاته (ورقة الصندوق). */
              onPress: () => dispatch({ type: 'ui/openSheet', id: 'object:cash' }),
            },
            accountMissing
              ? {
                  /* §4/Q10: لم يُضف — الخانة المتقطعة تفتح «أضف الحساب». */
                  label: 'أضف الحساب',
                  icon: <FundBankIcon size={20} />,
                  value: null,
                  tone: 'add' as const,
                  onPress: () => setAddAsk(true),
                }
              : merged
                ? {
                    /* §4: دُمج — صفحة «الصناديق» (الافتراق منها). */
                    label: 'افصل الحساب',
                    icon: <FundBankIcon size={20} />,
                    value: null,
                    tone: 'add' as const,
                    onPress: () => {
                      if (MONEY_NEXT_READY) dispatch({ type: 'ui/navigate', screen: 'funds', kind: 'forward' });
                      else document.getElementById('finance-funds')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    },
                  }
                : {
                    label: 'حساب',
                    icon: <FundBankIcon size={20} />,
                    value: accountUnknown || !fundOpeningKnown(state, 'account') ? null : filsToMoneyString(accountFils),
                    tone: 'plain' as const,
                    /* §4: وهو «—» تفتح «اكتب رصيد الحساب» مباشرة (Q07). */
                    onPress: () => {
                      if (accountUnknown) setAddAsk(true);
                      else dispatch({ type: 'ui/openSheet', id: 'object:account' });
                    },
                  },
            {
              label: 'لك',
              // D2: money still owed or due carries the hand, not the arrow
              icon: <HandArrowDownIcon size={20} />,
              value: filsToMoneyString(summary.forYou),
              tone: 'in',
              /* §4: تنزل الصفحة إلى «مين عليه لك»؛ وصفراً ليست زراً —
                 قائمتها غير موجودة. */
              onPress:
                summary.forYou > 0
                  ? () => document.getElementById('finance-for-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  : undefined,
            },
            {
              label: 'عليك',
              icon: <HandArrowUpIcon size={20} />,
              value: filsToMoneyString(summary.againstYou),
              tone: 'out',
              onPress:
                summary.againstYou > 0
                  ? () => document.getElementById('finance-against-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  : undefined,
            },
          ]}
          /* §3: الكلمة والرقم من الحساب أعلاه؛ تحت الصفر «ينقصك» بلا
             إشارة — ولا below مع الإخفاء. */
          center={{
            label: centerWord,
            value: centerUnknown ? null : filsToMoneyString(resultFils),
            /* §4: الوسط يفتح لوحاً قصيراً يشرح الحساب (Q12–Q15). */
            onPress: () => setExplainOpen(true),
          }}
          below={resultFils < 0 && !amountsHidden && !centerUnknown}
        />
      </Section>
        )
      : state.openingState === 'written'
        ? (
          <Section label={FIRST.balanceIn} id="finance-funds" data-section-kind="data">
            <Surface density="list">
              {FUNDS.map((f) => (
                <ObjectRow
                  key={f.id}
                  label={f.name}
                  leading={f.id === 'cash' ? <FundCashIcon size={20} /> : <FundBankIcon size={20} />}
                  value={(() => {
                    const v = fundFilsOrUnknown(state, view.movements, f.id);
                    return v === null ? '—' : <Money size="inherit" fils="small" value={filsToMoneyString(v)} />;
                  })()}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${f.id}` })}
                />
              ))}
            </Surface>
          </Section>
          )
        : null;
  return (
    /* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
       القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
       الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */
    <SearchNextHost screen="finance">
      <div className="sim-screen__body" {...staggerRootAttrs(stagger)}>
      {/* المالك بلا مشروع (N02): بطاقة المال — «هنا فلوس مشروعك»، والزر
          يفتح شاشة اسم المشروع؛ لا بطاقة رصيد ولا أقسام ولا أزرار. */}
      {facts.stage === 'none' ? (
        <StageEmptyCard
          art="money"
          heading={FIRST.noProject.finance.heading}
          label={FIRST.noProject.finance.label}
          action={FIRST.noProject.create}
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'quickProject', kind: 'forward' })}
        />
      ) : (
      <>
      {/* MICRO-R8 (F01–F03): بطاقة «كم معك الآن؟» مكان بطاقة الرصيد قبل
          أن يُكتب الرصيد، وبضغط «اكتب كم معك» فوق «رصيدك —» (رجوع إلى
          البطاقة نفسها). «ابدأ» أو «لاحقاً» يغلقانها. */}
      {cardOpen ? (
        <FirstMoneyCard onDone={() => dispatch({ type: 'ui/openingCard', open: false })} />
      ) : (
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        layout="headline"
        draftScale="period"
        label={FINANCE_HERO.balanceLabel}
        /* MICRO-R8 (F05): «رصيدك —» بلا وحدة حين لا نعرفه، ومصدره
           «اكتب كم معك» يرجع إلى البطاقة نفسها. */
        value={known ? moneyText(total) : '—'}
        trailing={known ? 'د' : undefined}
        draft={showChart ? spark : undefined}
        direction={showChart ? (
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
        ) : undefined}
        debt={known ? FINANCE_HERO.fundsCount(FUNDS.length) : FIRST.money.write}
        /* «اكتب كم معك» (المصدر) يفتح البطاقة نفسها؛ والرصيد المعروف:
           «في صندوقين» رابط إلى الصناديق كما كان. */
        onDismiss={() => {
          if (!known) {
            dispatch({ type: 'ui/openingCard', open: true });
            return;
          }
          if (MONEY_NEXT_READY) {
            dispatch({ type: 'ui/navigate', screen: 'funds', kind: 'forward' });
            return;
          }
          document.getElementById('finance-funds')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
        actions={PAYMENTS_REVIEW_READY ? [
          {
            label: 'مواعيد الدفع',
            srLabel: 'مواعيد الدفع',
            icon: <PaymentDatesIcon size={20} />,
            onPress: () => dispatch({ type: 'ui/navigate', screen: 'paymentSchedules', kind: 'forward' }),
          },
          {
            label: t('op.reconcile'),
            srLabel: t('op.reconcile'),
            icon: <MoneyReviewIcon size={20} />,
            onPress: () => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' }),
          },
        ] : undefined}
      />
      )}
      {/* MAIN-SCREENS 2.1/§3.3: البطل ثم الإجراءات (الشبكة بالأربع و«بيع»
          مميزة) ثم المحتوى — جزء من الصفحة وتصعد معها. */}
      {/* القرار 81ب: درج أفقي بثمانية أزرار بدل
          الشبكة (و«تحويل» فيه فانحذف
          «حوّل» من عنوان «فلوسك» —
          81ب-4: فعل واحد في مكان
          واحد). */}
      {/* MICRO-R8: الدرج بعد أول بيع أو مصروف — وقبله زرا «بيع» و«مصروف»
          (F01/F04/F05)، ولا شيء في «بلا مشروع». */}
      {facts.hasSale ? <QuickActionsDrawer /> : <FirstQuickChips />}
      {/* MICRO-R8: في المشروع الجديد بلا ديون «رصيدك في» صفّا الصندوقين
          (F04/F07) بعد كتابة الرصيد، ولا قسم قبل ذلك (F05/F06)؛ و«فلوسك»
          MoneyQuad حين يوجد دين («لك» و«عليك» بعد أول دين لك أو عليك)، وفي
          السيناريو العادي كما هو. */}
      {fundsNode}
      {/* MICRO-R8: بطاقة الأسبوع (أو الرسم القديم) من اليوم الثالث
          للبيع في المشروع الجديد — قبلها لا خط مستقيم ولا «0%». */}
      {showChart ? (MONEY_NEXT_READY ? (
        /* بطاقة «هذا الأسبوع» (MICRO-FINANCE-WEEK-1.0 — القرار 89/91):
           تحل محل بطاقة «دخل هذا الأسبوع» ورسمها وجدولها وصف الفترة
           الذي فوقها وزر «هذا الأسبوع» — الميزان ChartBalance بأسبوع
           حي، وأسهمه تخص البطاقة وحدها (P-30). */
        <WeekBalanceCard />
      ) : (
        <>
          <PeriodSwitcher
            value={{ size: 'week', start: isoToDmy(weekStartIso) }}
            items={['week']}
            weekStart={0}
            max="31/12/2027"
            onChange={(v) => setWeekStartIso(dmyToIso(v.start))}
            /* MICRO-R7 (2/09 §ب): وسط الشريط يرجع لأسبوع اليوم —
               بذرة المحاكاة أسبوع SIM_TODAY نفسه (WEEK_START). */
            onToday={() => setWeekStartIso(WEEK_START)}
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
        </>
      )) : null}
      {/* لوحة المؤشرات: صف «المالية» حُذف بطلب المالك (24/12/2026،
          وسُجّل في MICRO-DASHBOARD-DECISIONS.md) — مدخلها الباقي زر
          «المؤشرات» في بطاقة «مبيعات اليوم» على «مشروعي الآن»؛ «المالية»
          نفسها تفتح اللوحة بلا مدخل بعد اليوم. */}
      {financeNeeds.length ? (
        /* MICRO-R7 (2/05 §4 «في المالية؟ نعم»): بطاقة «يحتاجك» الواحدة
           NeedsYou بأشياء المال وحدها — الدين المتأخر والطلب غير المدفوع
           والصندوق السالب والمسودة (financeNeedsYou في parts.tsx)،
           والترتيب بقائمة المرجع نفسها. الصفوف القديمة (مسودة + سطر
           المتأخرة) حُذفت — المكوّن يعرض الأول كبيراً وصفّين و«الكل».
           أمر المالك 29/12/2026 (البند 6): البطاقة البيضاء وحدها بلا
           إطار Surface focus حولها، و«الكل» يفتح أشياء المال وحدها
           (needsYouAll:finance) لا كل ما يحتاجك. */
        <Section
          label={t('title.needsYou')}
          caption={financeNeeds.length || undefined}
          data-section-kind="needs-you"
          onPress={financeNeeds.length > 3 ? () => dispatch({ type: 'ui/openSheet', id: 'needsYouAll:finance' }) : undefined}
        >
          <NeedsYou items={financeNeedsItems} />
        </Section>
      ) : null}
      {/* S3: القائمتان تختفيان مع البحث المعتمد إن لم يطابق شيء.
          القرار 79أ: قسم «لك وعليك» المستقل حُذف — المجموعتان تفتحان
          من مربعيهما في الشبكة (ف13: لا عنوانان بالكلمة نفسها في شاشة
          واحدة): «مين عليه لك» و«لمين عليك»، والمجاميع في الشبكة وحدها
          فلا تكرار في رؤوس المجموعتين (ف3). */}
      {/* MICRO-R8 (item 5): «مين عليه لك» و«لمين عليك» بصفّيهما «دين
          قديم لك» و«دين قديم عليك» يظهران دائماً في المشروع الذي فيه
          حركات — مع الديون وبلاها وبالبحث المعتمد كذلك (كانا يختفيان
          حين يطابق البحث ديناً أو لا يطابق شيئاً، أو حين لا ديون).
          البحث يفلتر صفوف الديون وحدها. */}
      {facts.hasTrade ? (
        <>
          {/* أ.2: الأطراف صفوف BalanceRow في سطح واحد لكل مجموعة
              (مقرر: «لا بطاقة لكل طرف»)، والفاصل الرفيع بين الصفوف من
              المكتبة (75أ — density="list"). بلا علامة كيان حرفية (فحص
              13.10/C5/القرار 33)، وأ.3: خط الدفع يظهر في الدفع الجزئي
              وحده بنصه «دُفع X من Y د» و«متأخر» في الوصف للمتأخر.
              القرار 85 §2.3: الصف نفسه بالمعنى — لك دائرة خضراء ومبلغ
              أخضر، وعليك دائرة بترولية ومبلغ بترولي (direction — الدين
              نفسه بلونه الواحد في البلاطة والصف والورقة، ف5). */}
          <Section label="مين عليه لك" id="finance-for-you" data-section-kind="data">
            <Surface density="list">
              {forYouDebts.map((d) => (
                <BalanceRow
                  key={d.id}
                  /* البند 4 (القرار 83): دين بلا اسم يظهر بسببه. */
                  label={d.party || DEBT_KIND_WORDS[d.kind]}
                  caption={debtCaption(d, amountsHidden)}
                  amount={filsToMoneyString(d.remaining)}
                  direction="in"
                  {...openedMark(`object:${d.id}`)}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
              {/* البند 9 (دين سابق مفتوح): دين نشأ قبل استعمال مايكرو
                  لم يُدفع — آخر القائمة دائماً. */}
              <PriorDebtRow side="forYou" />
            </Surface>
          </Section>
          <Section label="لمين عليك" id="finance-against-you" data-section-kind="data">
            <Surface density="list">
              {againstYouDebts.map((d) => (
                <BalanceRow
                  key={d.id}
                  label={d.party || DEBT_KIND_WORDS[d.kind]}
                  caption={debtCaption(d, amountsHidden)}
                  amount={filsToMoneyString(d.remaining)}
                  direction="out"
                  {...openedMark(`object:${d.id}`)}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
              <PriorDebtRow side="againstYou" />
            </Surface>
          </Section>
        </>
      ) : null}
      {recentMovements.length || periodMovements.length ? (
      <Section
        label="الحركات"
        data-section-kind="history"
        caption={MONEY_NEXT_READY ? recentMovements.length : periodMovements.length}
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
                value={filsToMoneyString(m.amount)}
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
                caption={[
                  m.party ? MOVEMENT_OP_WORDS[m.op] : null,
                  FUNDS.find((f) => f.id === m.fund)?.name,
                  m.edits?.length ? 'معدَّلة' : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
                value={filsToMoneyString(m.amount)}
                direction={m.type === 'in' ? 'in' : 'out'}
                /* 78د: التاريخ وحده في الصف — الوقت تفصيل في ورقة
                    الحركة عند الضغط (كان whenLine يلحمهما معاً). */
                time={dateDisplay(m.date) ?? undefined}
                draft={!m.saved && !m.cancelled}
                cancelled={m.cancelled}
                landed={landedIds.includes(m.id) ? 'frequent' : undefined}
                /* القرار 85 §2.1: شارة «صارت تحت الصفر» على الحركة التي
                    عبرت الصفر وحدها — المحدّد المشترك نفسه (ح9 — كانت
                    20.000 ← −3.000)، وتختفي مع الإخفاء (§6). */
                badge={
                  crossed.has(m.id) && !amountsHidden
                    ? { label: 'رصيد سالب', tone: 'problem' }
                    : undefined
                }
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ),
          )}
        </Surface>
      </Section>
      ) : null}

      {/* MICRO-R7 (2/08 §4 Q12–Q15): لوح الوسط — يشرح الحساب. الصفوف
          للقراءة لا تُضغط، والعمليات (+ − =) معزولة عن القارئ، والمبالغ
          المخفية «••••» من Money نفسه، ومع الحساب غير المعروف يقول ما
          الناقص ومعه زر «اكتب رصيد الحساب». */}
      {explainOpen ? (
        <Sheet variant="choice" label={centerWord} onDismiss={() => setExplainOpen(false)}>
          <p className="mds-sheet-message">
            {centerUnknown
              ? 'لا نعرف كم في الحساب، فلا يمكن حسابها.'
              : 'لو قبضت كل ما لك، ودفعت كل ما عليك. هذا ليس ربحك.'}
          </p>
          {/* §4: «الصفوف داخله للقراءة لا تُضغط» — صف بسيط لكل سطر
              الحساب بعمليته المعزولة عن القارئ (Q12). */}
          <div className="sim-money-explain">
            {explainRow('', 'نقد', explainMoney(cashFils))}
            {merged || accountMissing
              ? explainRow('+', 'حساب', explainMoney(null))
              : explainRow('+', 'حساب', explainMoney(accountUnknown ? null : accountFils))}
            {explainRow('+', 'لك', explainMoney(summary.forYou, 'in'))}
            {explainRow('−', 'عليك', explainMoney(summary.againstYou, 'out'))}
            {explainRow('=', centerWord, explainMoney(centerUnknown ? null : resultFils), true)}
          </div>
          {centerUnknown ? (
            <div className="sim-install-act--white">
              <Button variant="primary" onPress={() => { setExplainOpen(false); setAddAsk(true); }}>
                اكتب رصيد الحساب
              </Button>
            </div>
          ) : null}
        </Sheet>
      ) : null}
      {/* F02/F07: ورقة إضافة الحساب / كتابة رصيده — نفس ورقة الصناديق. */}
      {addAsk ? <AddAccountSheet writeOnly={accountUnknown} onDismiss={() => setAddAsk(false)} /> : null}
      </>
      )}
      </div>
    </SearchNextHost>
  );
}
