/**
 * IndicatorPages.tsx — الصفحات الثلاث التابعة للوحة المؤشرات
 * (MICRO-DASHBOARD-1.0 §4.2/§4.3/§4.4): «قائمة الدخل»، و«المركز
 * المالي»، و«مصادر صافي القيمة». أرقام فقط بلا رسم ولا زر — Statement
 * من المكتبة، وكل رقم من معادلة §8/§8.2 (الحساب النقي في indicators/).
 * فترة «قائمة الدخل» تتبع المختارة في اللوحة (تغييرها من اللوحة وحدها).
 * التحميل والخطأ (§4.1) حالتا تطبيق حقيقي بلا جلب في المحاكي — بيانات
 * المحاكي متزامنة فلا تدخلهما الشاشة (موثق، لا شاشتا هياكل بلا سبب).
 */
import {
  ClockIcon,
  ForwardIcon,
  ObjectRow,
  Statement,
  Surface,
  type StatementRow,
  type StatementSection, t } from '@micro/ds';
import { useMemo } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { FUNDS, SIM_TODAY } from '../../data';
import {
  expensesByCategory,
  holdings,
  netWorthFigures,
  periodFigures,
  periodRange,
  type FiguresInput,
} from '../../indicators';
import { EXPENSE_CATEGORIES, SCREEN_NAMES } from '../../texts';
import { ContextBarShell, moneyText } from '../parts';
import { gapsResolvedUntil, unresolvedAbsenceGap } from '../../state/review';

/** كلمة التصنيف كما في «المالية» (§4.2: أسماء التصنيفات نفسها). */
const CATEGORY_WORDS: Record<string, string> = Object.fromEntries([
  ...EXPENSE_CATEGORIES.map((c) => [c.value, c.label]),
  ['sale_delivery', 'توصيل طلب'],
]);

/** مدخلات الحساب من الحالة — مشتركة بين الصفحات الثلاث. */
function useFiguresInput(): FiguresInput {
  const state = useSim();
  return useMemo(
    () => ({
      movements: state.movements,
      debts: state.debts,
      orders: state.orders,
      funds: FUNDS,
      today: SIM_TODAY,
    }),
    [state.movements, state.debts, state.orders],
  );
}

/** فحص المنسق (البند 1): اسم الشاشة التي فُتحت منها الصفحة
 *  (اللوحة عادةًً، و«المركز المالي» من اللوحة و«مصادر صافي القيمة»
 *  من المركز) — وui/back يرجع إليها بموضع تمريرها (ت9). */
function backNameOf(state: ReturnType<typeof useSim>): string {
  return (
    SCREEN_NAMES[(state.ui.prevScreen ?? 'indicators') as keyof typeof SCREEN_NAMES]
    ?? 'لوحة المؤشرات'
  );
}

/** عنوان فترة قائمة الدخل (§4.2: عنوان القسم هو الفترة). */
export function periodTitleOf(period: 'week' | 'month' | 'year' | 'sinceStart', today: string): string {
  if (period === 'sinceStart') return 'منذ البداية';
  if (period === 'year') return `سنة ${today.slice(0, 4)}`;
  if (period === 'month') return `شهر ${today.slice(5, 7)}/${today.slice(0, 4)}`;
  const start = periodRange('week', today, today).start;
  const dm = (s: string) => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;
  return `الأسبوع ${dm(start)} – ${dm(today)}`;
}

/** §4.2 «قائمة الدخل» — تتبع فترة اللوحة (المعياران 23 و24 حرفياً). */
export function IncomeListScreen() {
  const state = useSim();
  const input = useFiguresInput();
  const range = periodRange(state.dashboardPeriod, SIM_TODAY, input.movements[0]?.date ?? SIM_TODAY);
  const f = periodFigures(input, range, {
    unknownOpening: state.toggles.unknownOpening,
    // الجزء 3 (§8): فجوة انقطاع غير محسومة داخل الفترة.
    absenceGap: unresolvedAbsenceGap(input.movements, range, gapsResolvedUntil(state)),
  });
  const byCat = expensesByCategory(input, range);
  const empty = f.sales === 0 && f.keptPrepayments === 0 && f.returnsAndDiscounts === 0 && f.expenses === 0;

  /* القرار 85 §2.4: ألوان قائمة الدخل — المبيعات وصافيها أخضر،
     والمردودات والمصاريف وبنودها بترولية بلا «−» (ف1)، وصافي الربح
     أخضر، والخسارة «خسارتك» حمراء بلا إشارة (ف12)، والصفر «لا ربح ولا
     خسارة» عادي. الشاشة تمرر المعنى وحده.
     MICRO-R8 البند 1: المبيعات من الدالة الواحدة — والدفعات المحتفَظ
     بها من إلغاء بيع سطرٌ مستقل بينها وبين المرجّع (إيراد ليس مبيعات)
     فيبقى حساب القائمة صادقاً: مبيعات + محتفَظ − مرجّع = صافي المبيعات. */
  const rows: StatementRow[] = [
    { mode: 'item', label: 'المبيعات', amount: { value: moneyText(f.sales), direction: 'in' } },
    ...(f.keptPrepayments > 0
      ? [{ mode: 'item', label: 'دفعات محتفَظ بها', amount: { value: moneyText(f.keptPrepayments), direction: 'in' } } as StatementRow]
      : []),
    { mode: 'item', label: 'المرتجعات والخصومات', amount: { value: moneyText(Math.abs(f.returnsAndDiscounts)), direction: 'out' } },
    { mode: 'subtotal', label: 'صافي المبيعات', amount: { value: moneyText(f.netSales), direction: 'in' } },
    { mode: 'item', label: 'المصاريف', amount: { value: moneyText(f.expenses), direction: 'out' } },
    ...byCat.map(
      (c): StatementRow => ({
        mode: 'item',
        indent: 1,
        label: CATEGORY_WORDS[c.category] ?? c.category,
        amount: { value: moneyText(c.amount), direction: 'out' },
      }),
    ),
    // معيار 23: 1,200 − 50 = 1,150 ثم −450 = 700 — وصافي الربح = بطل اللوحة.
    f.netProfit > 0
      ? { mode: 'total', label: 'صافي الربح', amount: { value: moneyText(f.netProfit), direction: 'in' } }
      : f.netProfit < 0
        ? { mode: 'total', label: 'خسارتك', amount: { value: moneyText(-f.netProfit), direction: 'loss' } }
        : { mode: 'total', label: 'لا ربح ولا خسارة', amount: { value: moneyText(0) } },
  ];
  if (f.equipment !== null) {
    rows.push({ mode: 'item', indent: 1, label: 'منها معدات', amount: { value: moneyText(f.equipment), direction: 'out' } });
  }
  // نقص في المواصفة (قرارات اللوحة): سطر الفرق غير المفسَّر يظهر هنا
  // أيضاً، تحت «صافي الربح» وليس جزءاً منه، إن لم يكن صفراً (P-31 بند 8).
  // القرار 85 §2.4: عادي، ومعه «نقص» أو «زيادة» — الكلمة تحل محل الإشارة.
  if (f.unexplained !== 0) {
    rows.push({
      mode: 'item',
      label: `الفرق غير المفسَّر — ${f.unexplained < 0 ? 'نقص' : 'زيادة'}`,
      amount: { value: moneyText(Math.abs(f.unexplained)) },
    });
  }

  const sections: StatementSection[] = empty
    ? [{ rows: [{ mode: 'note', label: 'لا توجد بيانات لهذه الفترة' }] }]
    : [{ title: periodTitleOf(state.dashboardPeriod, SIM_TODAY), rows }];

  return (
    <div className="sim-screen" data-sim-screen-body="incomeList">
      <ContextBarShell variant="sub" title="قائمة الدخل" backTo={backNameOf(state)} />
      <div className="sim-screen__body">
        {/* البند 17: «بيانات غير مكتملة» تظهر هنا أيضاً — السطر نفسه من
            §3.4 في سطح فوق القائمة (أولاً، لأنه يغيّر الثقة بالرقم). */}
        {f.incomplete ? (
          <Surface className="sim-indicator-note">
            <ClockIcon size={14} />
            <span>{t('l.incomplete')}</span>
          </Surface>
        ) : null}
        <Statement items={sections} state={empty ? 'empty' : 'idle'} />
      </div>
    </div>
  );
}

/** §4.3 «المركز المالي» — «حتى اليوم.» ثم ثلاثة أسطح، لا يتغير مع الفترة. */
export function FinancialPositionScreen() {
  const state = useSim();
  const input = useFiguresInput();
  const unknown = state.toggles.unknownOpening;
  const h = holdings(input);
  const nw = netWorthFigures(input, { unknownOpening: unknown });
  const dispatch = useSimDispatch();

  const haveRows: StatementRow[] = [
    ...h.boxes.map(
      (b): StatementRow => ({
        mode: 'item',
        // البند 16: صف لكل صندوق مفعّل باسمه في «المالية».
        label: b.name,
        amount: { value: moneyText(b.balance), unknown: unknown || undefined },
      }),
    ),
    { mode: 'item', label: 'المستحقات لك', amount: { value: moneyText(h.receivables), unknown: unknown || undefined, direction: 'in' } },
    // البند 15: المجموعان يظهران — لا يُعرف الرقم الأخير بدونهما.
    { mode: 'subtotal', label: 'المجموع', amount: { value: moneyText(h.whatYouHave), unknown: unknown || undefined } },
  ];
  // «ما عليك» بلا إشارة سالب (عنوان السطح يقولها) — والصفوف الصفرية تختفي.
  const owe: [string, number][] = [
    ['الموردون', h.owed.suppliers],
    ['مبالغ مستدانة', h.owed.borrowed],
    ['ردود للزبائن', h.owed.customerRefunds],
    ['التزامات سابقة', h.owed.priorPayables],
    ['دفعات مقدمة لطلبات قادمة', h.owed.prepayments],
  ];
  /* القرار 85 §2.4: «ما عليك» كله بترولي — الموردون والمستدان وردود
     العملاء والدفعات المقدمة والمجموع؛ القيم بلا إشارة أصلاً. */
  const oweParts: StatementRow[] = owe
    .filter(([, v]) => v !== 0)
    .map(([label, v]): StatementRow => ({ mode: 'item', label, amount: { value: moneyText(v), direction: 'out' } }));
  const oweRows: StatementRow[] =
    oweParts.length === 0
      ? // كل «ما عليك» صفر: صف واحد «لا شيء عليك.» بلا مجموع.
        [{ mode: 'note', label: 'لا شيء عليك.' }]
      : [
          ...oweParts,
          { mode: 'subtotal', label: 'المجموع', amount: { value: moneyText(h.owed.total + h.owed.prepayments), direction: 'out' } },
        ];

  return (
    <div className="sim-screen" data-sim-screen-body="financialPosition">
      <ContextBarShell variant="sub" title="المركز المالي" backTo={backNameOf(state)} />
      <div className="sim-screen__body">
        <p className="mds-type-caption sim-position-caption">حتى اليوم.</p>
        <Statement
          items={[
            { title: 'ما لديك', rows: haveRows },
            { title: 'ما عليك', rows: oweRows },
            {
              // صافي القيمة وحده في سطح: بلا خط فوقه (سلوك المكوّن).
              rows: [
                {
                  mode: 'total',
                  label: t('rep.networth'),
                  /* القرار 85 §2.4: موجب أخضر؛ وتحت الصفر يرسمه Money
                     نفسه «−» أحمر (بلا اتجاه)، وف6 يكفيه بالعلامة هنا؛
                     كلمة «ينقصك» في جملة اللوحة. */
                  amount: {
                    value: moneyText(nw.netWorth ?? 0),
                    unknown: unknown || undefined,
                    direction: (nw.netWorth ?? 0) > 0 ? 'in' : undefined,
                  },
                },
              ],
            },
          ]}
        />
        {/* بعد السطح الثالث: صف «مصادر صافي القيمة» وفي نهايته forward 16. */}
        <Surface density="list">
          <ObjectRow
            leading={false}
            label={t('rep.sources')}
            trailing={<ForwardIcon size={16} />}
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'netWorthSources', kind: 'forward' })}
          />
        </Surface>
      </div>
    </div>
  );
}

/** §4.4 «مصادر صافي القيمة» — سطح واحد، والرقم الأخير يساوي المركز دائماً. */
export function NetWorthSourcesScreen() {
  const state = useSim();
  const input = useFiguresInput();
  const unknown = state.toggles.unknownOpening;
  const nw = netWorthFigures(input, { unknownOpening: unknown });
  const s = nw.sources;
  const rows: StatementRow[] = [];
  if (!s) {
    // رصيد افتتاحي غير معروف: هو وصافي القيمة «غير معروف حتى المطابقة».
    rows.push(
      { mode: 'item', label: 'الرصيد الافتتاحي', amount: { value: 0, unknown: true } },
      { mode: 'total', label: 'صافي قيمة المشروع', amount: { value: 0, unknown: true } },
    );
  } else {
    /* القرار 85 §2.4: الرصيد الافتتاحي عادي، والإيداعات أخضر، والسحوبات
       بترولي بلا «−»، وصافي الربح أخضر — والخسارة «خسارتك منذ البداية»
       حمراء بلا إشارة (ف12)، والفرق عادي مع «نقص» أو «زيادة». */
    rows.push(
      { mode: 'item', label: 'الرصيد الافتتاحي', amount: { value: moneyText(s.opening) } },
      { mode: 'item', label: 'الإيداعات الشخصية', amount: { value: moneyText(s.personalDeposits), direction: 'in' } },
      { mode: 'item', label: 'السحوبات الشخصية', amount: { value: moneyText(s.personalWithdrawals), direction: 'out' } },
      s.netProfitSinceStart < 0
        ? { mode: 'item', label: 'خسارتك منذ البداية', amount: { value: moneyText(-s.netProfitSinceStart), direction: 'loss' } }
        : { mode: 'item', label: 'صافي الربح منذ البداية', amount: { value: moneyText(s.netProfitSinceStart), direction: 'in' } },
    );
    if (s.unexplained !== 0) {
      rows.push({
        mode: 'item',
        label: `الفرق غير المفسَّر — ${s.unexplained < 0 ? 'نقص' : 'زيادة'}`,
        amount: { value: moneyText(Math.abs(s.unexplained)) },
      });
    }
    // المعيار 25: الرقم الأخير = رقم «المركز المالي» ورقم اللوحة دائماً.
    rows.push({
      mode: 'total',
      label: t('rep.networth'),
      amount: {
        value: moneyText(nw.netWorth ?? 0),
        direction: (nw.netWorth ?? 0) > 0 ? 'in' : undefined,
      },
    });
  }
  return (
    <div className="sim-screen" data-sim-screen-body="netWorthSources">
      <ContextBarShell variant="sub" title="مصادر صافي القيمة" backTo={backNameOf(state)} />
      <div className="sim-screen__body">
        <Statement items={[{ rows }]} />
      </div>
    </div>
  );
}
