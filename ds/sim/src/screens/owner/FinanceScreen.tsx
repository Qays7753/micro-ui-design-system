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
  HeroSurface,
  MoneyReviewIcon,
  PaymentDatesIcon,
  Money,
  MovementRow,
  PeriodSwitcher,
  Section,
  StatusBadge,
  Surface,
  Tile,
  TransferRow,
  pluralAr,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { PAYMENTS_REVIEW_READY, MONEY_NEXT_READY } from '../../state/featureFlags';
import { WeekBalanceCard } from './WeekBalanceCard';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import {
  QuickActionsDrawer,
  WeekBars,
  moneyText, dinarText,
  whenLine,
  projectView,
} from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { FINANCE_HERO } from '../../texts';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, SIM_TODAY, WEEK_START, debtAgeWord, endOfDayBalances, fundBalance, totalBalance, debtsSummary } from '../../data';
import type { DebtKind } from '../../data';
import type { Debt } from '../../data/types';
import { useOpenedMark } from '../../motion/useOpenedMark';
import { movementSearchText } from '../barSearch';
import { dateDisplay, filsToMoneyString, moneyBandOf } from '../../format';
import { crossedZeroIds } from './MovementsScreen';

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

/** أيقونة الصندوق في رأس البطاقة (Tile المال — القرار 88 §1: العلامة
 *  22 من متغير size.money-tile-icon في صنف البطاقة نفسه، والحجم هنا
 *  قيمة السمة الافتراضية لا غير). قرار المالك 24/12/2026: صندوقان فقط
 *  — الكاش والحساب. */
function fundIcon(kind: string) {
  const Icon = kind === 'fund-cash' ? FundCashIcon : FundBankIcon;
  return <Icon size={20} />;
}

/** أسماء بطاقتي الصندوقين في «فلوسك» (القرار 88 §3/M01): «الكاش»
 *  و«الحساب» — الاسم الرسمي الكامل «الكاش» يبقى للوصف في صفوف
 *  الحركات وورقة الصندوق ونموذج التحويل (من البيانات نفسها). */
const MONEY_CARD_NAME: Record<string, string> = {
  'fund-cash': 'الكاش',
  'fund-account': 'الحساب',
};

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
    partial ? `دُفع ${moneyText(d.paid)} من ${dinarText(moneyText(d.total))}` : null,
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
  // القرار 85 §2.1: شارة «صارت تحت الصفر» على الحركة التي عبرت الصفر
  // وحدها — المحدّد المشترك نفسه الذي ترسم به «الحركات» (ح9 — كانت المحفظة قبل حذفها، واليوم أي صندوق).
  const crossed = crossedZeroIds(view.movements);
  const overdue = view.debts.filter(
    (d) => d.side === 'forYou' && d.overdue && !d.settled && (!searchQuery || d.party.includes(searchQuery)),
  );
  // مانج s.receivables / s.payables — الأرقام حية من المحددات لا ثابتة.
  const summary = debtsSummary(view.debts);

  // The period's movements (this week), up to 5 rows — خلف المفتاح القديم
  // فقط: مع بطاقة الميزان (MONEY_NEXT_READY) تعرض الشاشة آخر خمس
  // دائماً (P-30 — أسهم الأسبوع تخص البطاقة وحدها). أمر المالك 28/12
  // (العيب 3): الأحدث أولاً في العرضين — كانت المعاينة القديمة تصعد
  // من الأقدم (25/11 فوق 26/11)، وجولة بطاقة الميزان كانت تقلب آخر
  // الخمس فيصير حركةَ 26/11 فوق حركات 27/11.
  const periodMovements = view.movements
    .filter((m) => m.saved && m.date >= weekDays[0]! && m.date <= weekDays[6]!)
    .filter(movementMatches)
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const recentMovements = view.movements
    .filter((m) => m.saved)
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
  // سطر العدّ في بطاقتي «لك» و«عليك» (القرار 88 §3/M01): الكلمة تتبع
  // البيانات (أمر المالك 28/12 — العيب 1: الأربعة تحت «عليك» مورد ودين
  // قديم ومبلغ مستدان من شخص ورد لزبون، فلا تكذب عليها «مورّدين») —
  // كل ديون الصف زبائن → «زبائن»، وكلها موردين → «مورّدين»، وما خلط
  // أصنافاً → «أشخاص». والعدد معزول بسطر الكلمة في المكتبة
  // (IsolatedText). القرار 79أ (الحالات): المشروع الجديد بلا ديون —
  // الرقم 0.000 د وسطر الوصف «لا أحد» في البطاقتين معاً.
  const CUSTOMER_DEBT_KINDS = new Set<DebtKind>(['saleRemainder', 'priorReceivable', 'customerRefund']);
  const SUPPLIER_DEBT_KINDS = new Set<DebtKind>(['supplier']);
  const countedNoun = (debts: readonly { kind: DebtKind }[]) =>
    debts.every((d) => CUSTOMER_DEBT_KINDS.has(d.kind))
      ? { zero: 'زبائن', one: 'زبون واحد', two: 'زبونين', few: 'زبائن', many: 'زبوناً' }
      : debts.every((d) => SUPPLIER_DEBT_KINDS.has(d.kind))
        ? { zero: 'مورّدين', one: 'مورّد واحد', two: 'مورّدين', few: 'مورّدين', many: 'مورّداً' }
        : { zero: 'أشخاص', one: 'شخص واحد', two: 'شخصين', few: 'أشخاص', many: 'شخصاً' };
  const forYouCounted = summary.forYouParties === 0
    ? 'لا أحد'
    : `عند ${pluralAr(summary.forYouParties, countedNoun(forYouDebts))}`;
  const againstYouCounted = summary.againstYouParties === 0
    ? 'لا أحد'
    : `لـ${pluralAr(summary.againstYouParties, countedNoun(againstYouDebts))}`;
  // القرار 88 §2: شريط حجم المبلغ للصف كله — الأربعة بحجم واحد يحدده
  // أطولها (رصيدا الصندوقين ومجموعا «لك» و«عليك»). 
  const band = moneyBandOf([
    ...gridFunds.map((f) => fundBalance(view.movements, f.id)),
    summary.forYou,
    summary.againstYou,
  ]);

  return (
    /* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
       القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
       الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */
    <SearchNextHost screen="finance">
      <div className="sim-screen__body" {...staggerRootAttrs(stagger)}>
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        layout="headline"
        draftScale="period"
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
        /* §5 من MICRO-FINANCE-UI-1.1 + §2.4 من MICRO-DASHBOARD-1.0:
           زرّا «مواعيد الدفع» و«راجع فلوسك» بتشريح زرّي «مبيعات اليوم»
           نفسه (ارتفاع 40 ولمس 48 والعرضان متساويان) — يأخذ مكانهما
           خط التراكوتا (65) فحين يظهران يعود الخط إلى 25 وتبقى
           البطاقة 328×192. خلف مفتاح واحد مطفأ (featureFlags —
           يُقلب في 0.20.0 مع خطوة الدفعات في المراجعة): يظهران معاً
           أو لا يظهران (§6 من منطق المراجعة: لا زر يفتح صفحة فارغة). */
        actions={PAYMENTS_REVIEW_READY ? [
          {
            label: 'مواعيد الدفع',
            srLabel: 'مواعيد الدفع',
            icon: <PaymentDatesIcon size={20} />,
            onPress: () => dispatch({ type: 'ui/navigate', screen: 'paymentSchedules', kind: 'forward' }),
          },
          {
            label: 'راجع فلوسك',
            srLabel: 'راجع فلوسك',
            icon: <MoneyReviewIcon size={20} />,
            onPress: () => dispatch({ type: 'ui/navigate', screen: 'moneyReview', kind: 'forward' }),
          },
        ] : undefined}
        onDismiss={() => {
          /* 2.3 (P-30): «في صندوقين» رابط إلى الصناديق — خلف المفتاح
           *  صفحة الصناديق نفسها (MICRO-FUNDS: تُفتح من هنا)، وقبلها
           *  القسم داخل الشاشة (P-37 لم يكن شاشة مستقلة) فالرابط ينزل
           *  إليه. */
          if (MONEY_NEXT_READY) {
            dispatch({ type: 'ui/navigate', screen: 'funds', kind: 'forward' });
            return;
          }
          document.getElementById('finance-funds')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
      />
      {/* MAIN-SCREENS 2.1/§3.3: البطل ثم الإجراءات (الشبكة بالأربع و«بيع»
          مميزة) ثم المحتوى — جزء من الصفحة وتصعد معها. */}
      {/* القرار 81ب: درج أفقي بثمانية أزرار بدل
          الشبكة (و«تحويل» فيه فانحذف
          «حوّل» من عنوان «فلوسك» —
          81ب-4: فعل واحد في مكان
          واحد). */}
      <QuickActionsDrawer />
      {MONEY_NEXT_READY ? (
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
      )}
      {/* لوحة المؤشرات: صف «المالية» حُذف بطلب المالك (24/12/2026،
          وسُجّل في MICRO-DASHBOARD-DECISIONS.md) — مدخلها الباقي زر
          «المؤشرات» في بطاقة «مبيعات اليوم» على «مشروعي الآن»؛ «المالية»
          نفسها تفتح اللوحة بلا مدخل بعد اليوم. */}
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
                فتوحّد الصفان. القرار 85 §2.1: المسودة MovementRow — دائرة
                اتجاهها ولون اتجاهها وشارة «لم يُحفظ» (الكلمة من الشارة
                الآن فصار label الوصف نفسه بلا لحام «مسودة ·»). */}
            {drafts.map((m) => (
              <MovementRow
                key={m.id}
                label={m.note || MOVEMENT_OP_WORDS[m.op]}
                caption={`${m.type === 'in' ? 'داخل' : 'خارج'}\u00A0·\u00A0${FUNDS.find((f) => f.id === m.fund)?.name} ${whenLine(m.date, m.time)}`}
                value={filsToMoneyString(m.amount)}
                direction={m.type === 'in' ? 'in' : 'out'}
                draft
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ))}
            {overdue.length ? (
              <BalanceRow
                label="فلوس لك تأخرت"
                caption={pluralAr(overdue.length, { zero: 'لا زبائن', one: 'من زبون واحد', two: 'من زبونين', few: `من ${overdue.length} زبائن`, many: `من ${overdue.length} زبون` })}
                amount={filsToMoneyString(overdue.reduce((sum, d) => sum + d.remaining, 0))}
                direction="in"
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${overdue[0]!.id}` })}
              />
            ) : null}
          </Surface>
        </Section>
      ) : null}
      {fundsSectionMatches ? (
        <Section
          label="فلوسك"
          id="finance-funds"
          data-section-kind="data"
          /* القرار 81ب-4 (22/12/2026): «حوّل» حُذف من
             عنوان «فلوسك» مع ظهور الدرج — «تحويل»
             زرًا في الدرج أصبح، وفعل واحد في
             مكان واحد (79أ يُحال إلى 81ب). */
        >
        {/* القرار 88 (بطاقات المال §3/M01 — MICRO-MONEY-TILES-1.0، ضمن
            0.20.0): أربع بطاقات مال — «الكاش» و«الحساب» فوق و«لك» و«عليك»
            تحت. الرقم هو البطاقة (align="center"): المبلغ Money بمقاس
            inherit وفلس صغير وسطها، والشريط واحد للأربعة من أطول مبلغ
            (§2)، والاستدارة 20 للكل (§6 — corner="none": زوايا الشبكة
            القديمة تُلغى)، ودائرة المعنى من direction لـ«لك» (ممتلئة
            أخضر) و«عليك» (مفرّغة بترولية) وبلا أيقونة سهم بعدها اليوم،
            وأيقونة الصندوق بلا دائرة. «حركة لم تُحفظ» مكان نقطة المسودة
            (§1)، وشارة «تحت الصفر» تحت الرقم الأحمر وتختفي مع الإخفاء
            (§5). صندوق واحد (M06): الكاش بعرض الصف فوق «لك» و«عليك».
            المضيف يفتح ما يفتحه اليوم: البطاقة ورقتها، و«لك» تنزل إلى
            «مين عليه لك» و«عليك» إلى «لمين عليك». */}
        <div className="mds-tile-grid">
          {gridFunds.map((fund) => {
            const balance = fundBalance(view.movements, fund.id);
            const hasDraft = view.movements.some(
              (m) => !m.saved && (m.fund === fund.id || m.from === fund.id),
            );
            const belowZero = balance < 0 && !amountsHidden;
            return (
              <Tile
                key={fund.id}
                align="center"
                corner="none"
                amountBand={band}
                className={gridFunds.length === 1 ? 'sim-money-tile-span-row' : undefined}
                label={MONEY_CARD_NAME[fund.kind] ?? fund.name}
                leading={fundIcon(fund.kind)}
                value={<Money size="inherit" fils="small" value={filsToMoneyString(balance)} />}
                /* §1: «نقطة المسودة تُحذف. مكانها «حركة لم تُحفظ»» — والشارة
                   (تحت الصفر) تغلب الكلمة إن اجتمعتا (status يغلب trailing
                   في المكتبة). */
                trailing={hasDraft ? 'حركة لم تُحفظ' : undefined}
                status={belowZero ? <StatusBadge tone="problem" label="تحت الصفر" /> : undefined}
                {...openedMark(`object:${fund.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${fund.id}` })}
              />
            );
          })}
          <Tile
            align="center"
            corner="none"
            amountBand={band}
            direction="in"
            label="لك"
            /* القرار 85 §2.3 + القرار 88 §6: المعنى من direction — الدائرة
               الممتلئة الخضراء علامة الاسم، والمبلغ أخضر، والقارئ يسمع
               «لك 82 ديناراً…» من srDebt لا كلمة الدخل. */
            value={<Money size="inherit" fils="small" value={filsToMoneyString(summary.forYou)} direction="in" srDebt="forYou" />}
            trailing={forYouCounted}
            onPress={() => document.getElementById('finance-for-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          />
          <Tile
            align="center"
            corner="none"
            amountBand={band}
            direction="out"
            label="عليك"
            value={<Money size="inherit" fils="small" value={filsToMoneyString(summary.againstYou)} direction="out" srDebt="againstYou" />}
            trailing={againstYouCounted}
            onPress={() => document.getElementById('finance-against-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          />
        </div>
      </Section>
      ) : null}
      {/* S3: القائمتان تختفيان مع البحث المعتمد إن لم يطابق شيء.
          القرار 79أ: قسم «لك وعليك» المستقل حُذف — المجموعتان تفتحان
          من مربعيهما في الشبكة (ف13: لا عنوانان بالكلمة نفسها في شاشة
          واحدة): «مين عليه لك» و«لمين عليك»، والمجاميع في الشبكة وحدها
          فلا تكرار في رؤوس المجموعتين (ف3). */}
      {openDebts.length || !searchQuery ? (
        <>
          {/* أ.2: الأطراف صفوف BalanceRow في سطح واحد لكل مجموعة
              (مقرر: «لا بطاقة لكل طرف»)، والفاصل الرفيع بين الصفوف من
              المكتبة (75أ — density="list"). بلا علامة كيان حرفية (فحص
              13.10/C5/القرار 33)، وأ.3: خط الدفع يظهر في الدفع الجزئي
              وحده بنصه «دُفع X من Y د» و«متأخر» في الوصف للمتأخر.
              القرار 85 §2.3: الصف نفسه بالمعنى — لك دائرة خضراء ومبلغ
              أخضر، وعليك دائرة بترولية ومبلغ بترولي (direction — الدين
              نفسه بلونه الواحد في البلاطة والصف والورقة، ف5). */}
          {forYouDebts.length ? (
            <Section label="مين عليه لك" id="finance-for-you" data-section-kind="data">
              <Surface density="list">
                {forYouDebts.map((d) => (
                  <BalanceRow
                    key={d.id}
                    label={d.party}
                    caption={debtCaption(d, amountsHidden)}
                    amount={filsToMoneyString(d.remaining)}
                    direction="in"
                    {...openedMark(`object:${d.id}`)}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                  />
                ))}
              </Surface>
            </Section>
          ) : null}
          {againstYouDebts.length ? (
            <Section label="لمين عليك" id="finance-against-you" data-section-kind="data">
              <Surface density="list">
                {againstYouDebts.map((d) => (
                  <BalanceRow
                    key={d.id}
                    label={d.party}
                    caption={debtCaption(d, amountsHidden)}
                    amount={filsToMoneyString(d.remaining)}
                    direction="out"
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
                    ? { label: 'صارت تحت الصفر', tone: 'problem' }
                    : undefined
                }
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ),
          )}
        </Surface>
      </Section>

      </div>
    </SearchNextHost>
  );
}
