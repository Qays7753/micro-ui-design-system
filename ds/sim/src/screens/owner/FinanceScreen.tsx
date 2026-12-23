/**
 * FinanceScreen — «المالية» (م1 §2.7): the header (no operation button —
 * ملاحظات المالك 0.3.14: the quick actions are the only entry here), the hero
 * with the live total / diff / source (real HeroSurface, live §5.2 numbers),
 * the REAL PeriodSwitcher (the visible week drives the chart), the real 8.1
 * weekly bars, the needs-you rows (المتأخرة BalanceRow الحقيقية والمسودة
 * MovementRow بشارة «لم يُحفظ»)، و«فلوسك» (القرار 79أ): شبكة 2×2 — درج
 * الكاش والحساب فوق و«لك» و«عليك» تحت (الرقم number-lg والمجاميع هنا
 * وحدها)، و«حوّل» فعل نصي في سطر العنوان، والمحفظة صف واحد تحتها حين
 * رصيدها غير صفر، وقسما القائمتين «مين عليه لك» و«لمين عليك» (قسم «لك
 * وعليك» المستقل حُذف — ف13)، والحركات MovementRow/TransferRow بالتاريخ
 * وحده (78د) — وكل مبلغ في الشاشة بثلاث خانات عشرية وفاصل آلاف (79ز —
 * الشكل الواحد). القرار 85 (جولة 0.20.0): كل مبلغ بمعناه من direction —
 * «لك» أخضر و«عليك» بترولي في البلاطة والصف (ف5)، والمحفظة تحت الصفر
 * حمراء بـ«−» وشارة «تحت الصفر» (§2.2)، والمسودة دائرة اتجاهها وشارة
 * «لم يُحفظ» (§2.1)، وشارة «صارت تحت الصفر» على حركة عبور الصفر (§2.1).
 */
import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  BalanceRow,
  DeltaDownIcon,
  DeltaUpIcon,
  FundBankIcon,
  FundCashIcon,
  FundWalletIcon,
  HeroSurface,
  MoneyReviewIcon,
  PaymentDatesIcon,
  Money,
  MovementRow,
  ObjectRow,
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
import { PAYMENTS_REVIEW_READY } from '../../state/featureFlags';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import {
  ContextBarShell,
  QuickActionsDrawer,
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
import { dateDisplay, filsToMoneyString } from '../../format';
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

/** أيقونة الصندوق في رأس البلطة (Tile الحقيقي — 20 بلون text-secondary). */
function fundIcon(kind: string) {
  const Icon = kind === 'fund-cash' ? FundCashIcon : kind === 'fund-wallet' ? FundWalletIcon : FundBankIcon;
  return <Icon size={20} />;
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
  // القرار 85 §2.1: شارة «صارت تحت الصفر» على الحركة التي عبرت الصفر
  // وحدها — المحدّد المشترك نفسه الذي ترسم به «الحركات» (ح9 المحفظة).
  const crossed = crossedZeroIds(view.movements);
  const overdue = view.debts.filter(
    (d) => d.side === 'forYou' && d.overdue && !d.settled && (!searchQuery || d.party.includes(searchQuery)),
  );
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
  const openDebts = view.debts.filter((d) => !d.settled && (!searchQuery || d.party.includes(searchQuery)));
  // القرار 79أ: صناديق الشبكة الكاش والحساب (المحفظة صف تحتها)،
  // والشبكة وحدة قراءة واحدة — تظهر كاملة أو تختفي تحت البحث (S3).
  const gridFunds = FUNDS.filter((f) => f.kind !== 'fund-wallet');
  const walletFund = FUNDS.find((f) => f.kind === 'fund-wallet');
  const walletBalance = walletFund ? fundBalance(view.movements, walletFund.id) : 0;
  // المحفظة تظهر فقط إن كانت مفعّلة للمشروع أو رصيدها غير صفر — بيانات
  // المحاكاة بلا علم «مفعّلة» فيُحكم بالرصيد وحده (لا علم يُختلق).
  const walletVisible = walletFund !== undefined && walletBalance !== 0;
  const fundsSectionMatches =
    !searchQuery ||
    gridFunds.some((f) => f.name.includes(searchQuery)) ||
    (walletVisible && (walletFund?.name.includes(searchQuery) ?? false)) ||
    openDebts.some((d) => d.party.includes(searchQuery));
  // القرار 75 (أ.2): مجموعتان — «لك» ثم «عليك»، كلٌّ بسطحه وصفوفه.
  const forYouDebts = openDebts.filter((d) => d.side === 'forYou');
  const againstYouDebts = openDebts.filter((d) => d.side === 'againstYou');
  // سطر العدّ الثالث في الخليتين — صدق المبالغ (مراجعة الهاتف): صياغة
  // سليمة بالعدد المعزول في الخليتين معاً على النمط نفسه: «عند 3 عملاء»
  // و«عند 4 موردين» (كانت «لـ4 موردين» بلامٍ ملتصقة بالرقم تكسر عزله
  // وتقرأ ملحوقة لا وصفاً مستقلاً — صياغة المرجع أ.2 القديمة نفسها).
  // القرار 79أ (الحالات): المشروع الجديد بلا ديون — الرقم 0.000 د وسطر
  // الوصف «لا أحد» في المربعين معاً.
  const forYouCounted = summary.forYouParties === 0
    ? 'لا أحد'
    : `عند ${pluralAr(summary.forYouParties, { zero: 'عملاء', one: 'عميل واحد', two: 'عميلين', few: 'عملاء', many: 'عميل' })}`;
  const againstYouCounted = summary.againstYouParties === 0
    ? 'لا أحد'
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
          // 2.3 (P-30): «في 3 صناديق» رابط إلى الصناديق — القسم نفسه في
          // الشاشة (P-37 ليس شاشة مستقلة في المحاكاة) فالرابط ينزل إليه.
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
                label="المستحقات المتأخرة"
                caption={pluralAr(overdue.length, { zero: 'لا عملاء', one: 'من عميل واحد', two: 'من عميلين', few: `من ${overdue.length} عملاء`, many: `من ${overdue.length} عميل` })}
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
        {/* القرار 79أ: الشبكة 2×2 — درج الكاش والحساب فوق و«لك»
            (ArrowDownLeft) و«عليك» (ArrowUpRight) تحت: أربعة أرقام في
            مربع واحد تجيب بنظرة عن «كم معي، وكم لي، وكم علي؟». بلا أحمر
            ولا أخضر (الفرق في الأيقونة والاسم — الدين ليس حالة خطأ)،
            والرقم number-lg بخاناته العشرية بلون text-secondary (المرجع
            §1: الرقم type.number-lg في المربعات الأربعة كلها)، والوصف
            بلا خط تحته (ف21) والمربع كله يُضغط: «لك» ينزل إلى «مين
            عليه لك» و«عليك» إلى «لمين عليك» — المجاميع هنا وحدها فلا
            تكرار في رؤوس المجموعتين (ف3). فحص 13.1 (ق1): الشبكة من جهة
            المضيف (sim-funds-grid) لأن صنف المكتبة mds-tile-grid ثابت
            العمودين — بند 152 للوكيل الأول. زوايا 78ب بموضع الصف:
            درج الكاش أعلى اليمين والحساب أعلى اليسار و«لك» أسفل
            اليمين و«عليك» أسفل اليسار — الشبكة كلها مربع واحد كالشعار.
            S3: الشبكة وحدة قراءة واحدة — تظهر كاملة أو تختفي.
            البند 160 (تنسيق الأول): corner="auto" يقرأ الموضع من
            .mds-tile-grid نفسها (شبكة المكتبة بعد إصلاح 152 للتكديد
            بلا فيض) ويطبق حرف العمود الواحد عند 200% — الأول
            زاويتاه العلويتان والأخير السفليتان وما بينهما 8. */}
        <div className="mds-tile-grid">
          {gridFunds.map((fund) => {
            const balance = fundBalance(view.movements, fund.id);
            const hasDraft = view.movements.some(
              (m) => !m.saved && (m.fund === fund.id || m.from === fund.id),
            );
            return (
              <Tile
                key={fund.id}
                corner="auto"
                contentHeight
                label={fund.name}
                leading={fundIcon(fund.kind)}
                value={<Money size="lg" value={filsToMoneyString(balance)} />}
                /* النقطة على «درج الكاش» (والحساب): لها معنى مكتوب
                   يُقرأ لقارئ الشاشة («على هذا الصندوق مسودة غير محفوظة»)
                   فتبقى (79أ: تبقى فقط إن كان لها معنى مكتوب). */
                state={hasDraft || undefined}
                caption={hasDraft ? 'على هذا الصندوق مسودة غير محفوظة' : undefined}
                {...openedMark(`object:${fund.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${fund.id}` })}
              />
            );
          })}
          <Tile
            corner="auto"
            contentHeight
            label="لك"
            leading={<ArrowDownLeftIcon size={20} />}
            /* القرار 85 §2.3: بلاطة «لك» أخضر — المعنى من Money/direction
               (دائرة البلاطة 24 تنتظر شكل البلاطات من Claude Design —
               البلاطة لا تقبل معنى بعد)، والقارئ يسمع «لك 82 ديناراً…»
               من srDebt لا كلمة الدخل. */
            value={<Money size="lg" value={filsToMoneyString(summary.forYou)} direction="in" srDebt="forYou" />}
            trailing={forYouCounted}
            onPress={() => document.getElementById('finance-for-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          />
          <Tile
            corner="auto"
            contentHeight
            label="عليك"
            leading={<ArrowUpRightIcon size={20} />}
            value={<Money size="lg" value={filsToMoneyString(summary.againstYou)} direction="out" srDebt="againstYou" />}
            trailing={againstYouCounted}
            onPress={() => document.getElementById('finance-against-you')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          />
        </div>
        {/* القرار 79أ: المحفظة صف واحد تحت الشبكة مباشرة في القسم نفسه —
            أيقونة Wallet 20 و«المحفظة» والرصيد في النهاية (صف عادي
            row-plain بأيقونة، ليس بلطة). القرار 85 §2.2: أي رصيد تحت
            الصفر أحمر بإشارته «−» (من Money نفسها) ومعه شارة «تحت الصفر»
            (problem — §5)، وتختفي الشارة مع الإخفاء (§6/ف17: لا يُعرف
            صندوق تحت الصفر). المسافة عن الشبكة layout.surface-to-surface
            من Section نفسه (gap العنوان-إلى-السطح لا يسري بين أبناء —
            السطح بعد الشبكة بفجوة السطح من الشبكة عبر sim-funds-row-gap). */}
        {walletVisible ? (
          <Surface density="list" className="sim-funds-wallet">
            <ObjectRow
              leading={<FundWalletIcon size={20} />}
              label="المحفظة"
              value={<Money value={filsToMoneyString(walletBalance)} />}
              trailing={
                walletBalance < 0 && !amountsHidden ? (
                  <StatusBadge tone="problem" label="تحت الصفر" />
                ) : undefined
              }
              {...openedMark('object:wallet')}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'object:wallet' })}
            />
          </Surface>
        ) : null}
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
                caption={m.party ? `${MOVEMENT_OP_WORDS[m.op]} · ${FUNDS.find((f) => f.id === m.fund)?.name}` : FUNDS.find((f) => f.id === m.fund)?.name}
                value={filsToMoneyString(m.amount)}
                direction={m.type === 'in' ? 'in' : 'out'}
                /* 78د: التاريخ وحده في الصف — الوقت تفصيل في ورقة
                    الحركة عند الضغط (كان whenLine يلحمهما معاً). */
                time={dateDisplay(m.date) ?? undefined}
                landed={landedIds.includes(m.id) ? 'frequent' : undefined}
                /* القرار 85 §2.1: شارة «صارت تحت الصفر» على الحركة التي
                    عبرت الصفر وحدها — المحدّد المشترك نفسه (ح9 المحفظة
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
    </div>
  );
}
