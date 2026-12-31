/**
 * DashboardScreen.tsx — «لوحة المؤشرات» (MICRO-DASHBOARD-1.0 §3 كاملاً
 * بتصحيحات MICRO-DASHBOARD-DECISIONS.md): الفترة فوق البطل (استثناء
 * معيار 45 المكتوب لهذه الصفحة وحدها)، فالبطل بجملة النسبة، فالأسطر
 * الشرطية، ف«من أين تأتي مبيعاتك» (ChartRanked)، ف«أين يذهب مالك»
 * (ChartStacked — قرار المالك: شريط واحد مقسوم بالألوان مع مفتاح)، فصف
 * السحوبات خارج سطح المصاريف، ف«الأعلى ربحاً»، فأعمدة الربح مع
 * «قائمة الدخل»، ف«وضعك الآن». كل الأرقام من indicators/ (§8) بالفلس.
 * شاشة قراءة: لا ActionBar ولا TabBar ولا زر تسجيل — الضغط يفتح
 * تفصيلاً (الورقات الثلاث و«قائمة الدخل» و«المركز المالي») لا نفس
 * الشيء. التحميل والخطأ حالتا تطبيق حقيقي بلا جلب في المحاكي — بيانات
 * المحاكي متزامنة فلا تدخلان الشاشة (موثق في §3.7).
 */
import {
  Button,
  ChartBars,
  ChartRanked,
  ChartStacked,
  ClockIcon,
  EmptyState,
  HeroSurface,
  InsightCard,
  InsightsIcon,
  Money,
  ObjectRow,
  Section,
  SegmentedControl,
  Sheet,
  Surface,
  useAmountVisibility,
  type InsightSentencePart, t } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { FUNDS, SIM_TODAY } from '../../data';
import {
  expensesByCategory,
  largestRemainderPercents,
  netWorthFigures,
  periodFigures,
  prepayments,
  periodRange,
  profitBars,
  topSellersAndProfit,
  type FiguresInput,
} from '../../indicators';
import { SCREEN_NAMES } from '../../texts';
import { ContextBarShell, moneyText } from '../parts';
import { unresolvedAbsenceGap } from '../../state/review';
import { periodTitleOf } from './IndicatorPages';

const PERIODS = [
  { value: 'week', label: 'أسبوع' },
  { value: 'month', label: 'شهر' },
  { value: 'year', label: 'سنة' },
  { value: 'sinceStart', label: 'منذ البداية' },
] as const;

/** كلمة الكمية للجملة «40 صحناً» — وحدات البذرة بصيغها، والباقي بالوحدة
 *  نفسها (تسجيل حد البيانات: لا صيغ جماع مخترعة لوحدات غير مستعملة).
 *  الإفراد بجنس الوحدة (فحص المنسق 23/12: «طقم واحدة» خطأ — الطقم مذكر):
 *  «قطعة واحدة» و«جلسة واحدة» و«صينية واحدة» مؤنثة، و«طقم واحد»
 *  و«متر واحد» مذكر. */
const ONE_WORDS: Record<string, string> = {
  قطعة: 'قطعة واحدة',
  طقم: 'طقم واحد',
  جلسة: 'جلسة واحدة',
  متر: 'متر واحد',
  صينية: 'صينية واحدة',
};
export function qtyWord(qty: number, unit: string): string {
  const dual: Record<string, string> = { قطعة: 'قطعتان', طقم: 'طقمان', جلسة: 'جلستان', متر: 'متران', صينية: 'صينيتان' };
  const plural: Record<string, string> = { قطعة: 'قطع', طقم: 'أطقم', جلسة: 'جلسات', متر: 'أمتار', صينية: 'صوانٍ' };
  if (!Number.isInteger(qty)) return `${qty} ${unit}`;
  if (qty === 1) return ONE_WORDS[unit] ?? `${unit} واحدة`;
  if (qty === 2) return dual[unit] ?? `2 ${unit}`;
  return `${qty} ${plural[unit] ?? unit}`;
}

/** كلمة الوحدة بجنس المنتج نفسه — «5.000 د للصحن» و«للقطعة» و«للصينية»
 * (مثال 3.6/3.8: تسمية جملة الوحدة بوحدة المنتج لا بلفظ عام).
 * مُصدَّرة كذلك للوحة القادمة (مصدر واحد). */
export function perUnitWord(unit: string): string {
  return `لل${unit}`;
}

/** كلمة التصنيف — نفس أسماء «المالية» (البند 16 من القرارات).
 * مُصدَّرة للوحة «أرقام مشروعك» القادمة (DashboardNext.tsx) — مصدر
 * واحد لخريطة التصنيفات بين الشاشتين. */
export const CATEGORY_WORDS: Record<string, string> = {
  materials_packaging: 'المواد والتغليف',
  utilities: 'كهرباء ومياه',
  gas: 'غاز',
  rent: 'إيجار',
  transport: 'تنقّل',
  ads: 'إعلانات',
  tools: 'أدوات',
  equipment: 'معدات',
  other: 'أخرى',
  sale_delivery: 'توصيل طلب',
};

type SheetKind = 'sales' | 'profit' | 'expenses' | null;

export function IndicatorDashboardScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { hidden } = useAmountVisibility();
  const [sheet, setSheet] = useState<SheetKind>(null);

  const input: FiguresInput = useMemo(
    () => ({
      movements: state.movements,
      debts: state.debts,
      orders: state.orders,
      funds: FUNDS,
      today: SIM_TODAY,
    }),
    [state.movements, state.debts, state.orders],
  );
  // فحص المنسق (البند 1): لا زر رجوع — المطلوب الرجوع إلى الشاشة التي
  // فُتحت منها (من «مشروعي الآن» أو من «المالية») وبموضع التمرير نفسه
  // (ت9 يستعاده على ui/back من وحدة الجلسة). اسم الوجهة من خريطة الأسماء.
  const prevName =
    SCREEN_NAMES[(state.ui.prevScreen ?? 'today') as keyof typeof SCREEN_NAMES] ?? 'مشروعي الآن';
  const first = input.movements[0]?.date ?? SIM_TODAY;
  const period = state.dashboardPeriod;
  const range = periodRange(period, SIM_TODAY, first);
  /* عقد gapsResolvedUntil نفسه حرفياً (state/review.ts): آخر مراجعة نظيفة
     تحسم كل فجوة انتهت قبلها. التضمين هنا لا تقريب فيه — التعبير الأولي
     (نص أو null) هو ما يقبله react-compiler في deps الـmemo اليدوي:
     نتيجة الاستدعاء الخارجي يعدّها قابلة للتغيير فيعطّل حفظ التذكير
     (preserve-manual-memoization). إن تغيّر عقد الدالة فسيغير هذا
     السطر معه في المراجعة. */
  const resolvedUntil = state.reviews.lastClean ? state.reviews.lastDone : null;
  const f = periodFigures(input, range, {
    unknownOpening: state.toggles.unknownOpening,
    // الجزء 3 (§8): فجوة انقطاع غير محسومة داخل الفترة.
    absenceGap: unresolvedAbsenceGap(input.movements, range, resolvedUntil),
  });
  const { topSellers, topProfit } = topSellersAndProfit(input, range);
  const byCat = expensesByCategory(input, range);
  const nw = netWorthFigures(input, { unknownOpening: state.toggles.unknownOpening });
  const bars = useMemo(() => {
    const all = profitBars(period, SIM_TODAY, first);
    return all.map((b) => ({
      label: b.fullLabel,
      shortLabel: b.shortLabel,
      // المكتبة تقبل الدينار رقماً (Money) — والمعادلات بالفلس، فالقسمة
      // على ألف هي جسر الوحدات نفسه الذي تستعمله شاشات أدواتي.
      value: periodFigures(input, b.range, { unknownOpening: false }).netProfit / 1000,
      // «غير المكتمل» في المحاكي: الفترة الجارية (المستقبل بعد اليوم فارغ
      // لا ناقص) — والافتتاحي غير المعروف يعلم كل الأعمدة (§8) — وفجوة
      // انقطاع غير محسومة (الجزء 3).
      incomplete:
        state.toggles.unknownOpening
        || b.range.end >= SIM_TODAY
        || unresolvedAbsenceGap(input.movements, b.range, resolvedUntil),
    }));
  }, [period, input, first, state.toggles.unknownOpening, resolvedUntil]);

  // §3.7 «مستخدم جديد»: لا عملية بعد الافتتاح — EmptyState ثم «وضعك الآن».
  const newUser = input.movements.every((m) => !m.saved || m.op === 'opening');
  // §3.7 «فترة فارغة»: 3–8 تختفي ويبقى 9 إن كان لغيرها بيانات و10.
  /* §2.8/ف20: الدفعات المقدمة من figures نفسها (275.750) — سطر تحت
     جملة صافي القيمة، ولا حساب جديد ولا تعديل في figures. بعد الـmemo
     حتى لا يعطّل react-compiler حفظ التذكير. */
  const prepay = prepayments(input);
  const periodEmpty = f.sales === 0 && f.keptPrepayments === 0 && f.returnsAndDiscounts === 0 && f.expenses === 0 && f.withdrawals === 0;

  /* البند 194 (§6/ف17): مع إخفاء المبالغ لا تظهر «ينقصك» ولا «يتبقى لك»
     في الجملة — مكانهما «صافي قيمة المشروع» فلا يُعرف من الشاشة ربح من
     خسارة. المبلغ يبقى في مكانه وMoney يخفيه بدوائره الرمادية (البند 192)،
     والاتجاه يسقط آلياً مع الإخفاء (§6: «يختفي كل لون»). الجملة واحدة
     للموضعين (مستخدم جديد وغيره) فلا يفترقان. */
  const netWorthSentence: ReadonlyArray<string | InsightSentencePart> = hidden
    ? nw.netWorth === null
      ? ['إذا حصّلت مستحقاتك وسددت التزاماتك، صافي قيمة المشروع غير معروف حتى المطابقة']
      : [
          'إذا حصّلت مستحقاتك وسددت التزاماتك، صافي قيمة المشروع ',
          { money: moneyText(nw.netWorth < 0 ? -nw.netWorth : nw.netWorth) },
        ]
    : nw.netWorth === null
      ? ['إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك غير معروف حتى المطابقة']
      : nw.netWorth < 0
        ? [
            'إذا حصّلت مستحقاتك وسددت التزاماتك، ينقصك ',
            /* القرار 85 §2.8/ف6: «ينقصك» حمراء بلا «−» — الكلمة
               تحل محل الإشارة، والقيمة موجبة من figures نفسها
               ولا يُحسب شيء من جديد. */
            { money: moneyText(-nw.netWorth), direction: 'loss' },
          ]
        : ['إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك ', { money: moneyText(nw.netWorth) }];

  // البطل (§3.3-3): لا سهم ولا خط صغير ولا مقارنة — جملة النسبة أو السالب.
  let direction: React.ReactNode;
  if (hidden || (f.netSales <= 0 && f.netProfit >= 0)) {
    direction = null; // البند 14: النسبة تختفي مع إخفاء المبالغ؛ ولا سطر تحت صافي مبيعات ≤ 0
  } else if (f.netProfit < 0) {
    direction = <span>مصاريفك في هذه الفترة أكبر من مبيعاتك</span>;
  } else {
    direction = (
      <span>
        من كل 10 دنانير مبيعات يتبقى لك {f.per10} ربحاً
      </span>
    );
  }

  // «أين يذهب مالك» (قرار المالك): ChartStacked — أكبر ثلاثة ثم «غير ذلك»،
  // والنسب أعداد صحيحة مجموعها 100 والباقي الأكبر.
  const stackedParts = (() => {
    const top3 = byCat.slice(0, 3);
    const rest = byCat.slice(3);
    // النسب تُحسب بالفلس (وحدة المعادلات) والقيم تعرض بالدينار (عقد
    // المكتبة: Money رقماً = دينار — القسمة على ألف هي جسر الوحدات نفسه
    // الذي تستعمله شاشات أدواتي).
    const total = f.expenses;
    if (total <= 0) return [];
    const rows = top3.map((c) => ({ label: CATEGORY_WORDS[c.category] ?? c.category, fils: c.amount }));
    if (rest.length > 0) {
      rows.push({ label: 'أخرى', fils: rest.reduce((s, c) => s + c.amount, 0) });
    }
    // الأعداد الصحيحة بطريقة الباقي الأكبر (فحص المنسق: «الأكبر يأخذ
    // الفرق» أعطى 83/9/5/3 من أصل 460.000 — الصحيح 81/10/6/3):
    // الواحدات المتساقطة للكسور الأعلى أولاً، لا للصف الأكبر قيمةً.
    const floors = largestRemainderPercents(
      rows.map((r) => r.fils),
      total,
    );
    return rows.map((r, i) => ({ label: r.label, value: r.fils / 1000, percent: floors[i] }));
  })();

  return (
    <div className="sim-screen" data-sim-screen-body="indicators">
      <ContextBarShell variant="sub" title="لوحة المؤشرات" backTo={prevName} />
      <div className="sim-screen__body">
        {/* §3.1: الفترة فوق البطل — تتمرر مع الصفحة، والاختيار محفوظ
            (معيار 8) في الحالة المخزنة. */}
        <SegmentedControl
          leading={PERIODS}
          value={period}
          onChange={(v) => dispatch({ type: 'dashboard/period', period: v as typeof period })}
          label="الفترة"
        />
        {newUser ? (
          <>
            {/* §3.7: مستخدم جديد — بلا فترة: EmptyState بأيقونة insights
                وزر «سجّل بيعاً» يفتح ورقة البيع نفسها، ثم «وضعك الآن» (10). */}
            <EmptyState
              label={t('c.empty')}
              icon={<InsightsIcon size={24} />}
              trailing={<Button onPress={() => dispatch({ type: 'ui/openSheet', id: 'saleOrder' })}>سجّل بيعاً</Button>}
            />
            <Section label="وضعك الآن">
              <InsightCard
                title={t('rep.networth')}
                note="حتى اليوم، ولا يتغير مع الفترة."
                expandable="navigate"
                onNavigate={() => dispatch({ type: 'ui/navigate', screen: 'financialPosition', kind: 'forward' })}
                sentence={netWorthSentence}
                lines={
                  /* §2.8: سطر الدفعات المقدمة من owed.prepayments نفسه —
                     «منها 275.750 د دفعها زبائن لطلبات لم تُسلَّم» (ف20)،
                     ويختفي كله مع إخفاء المبالغ (§6/ف17). */
                  !hidden && prepay !== 0
                    ? [
                        {
                          parts: [
                            'منها ',
                            { money: moneyText(prepay), direction: 'out' },
                            ' دفعها زبائن لطلبات لم تُسلَّم',
                          ],
                        },
                      ]
                    : undefined
                }
              />
            </Section>
          </>
        ) : (
          <>
            {/* §3.3-3: البطل — رقم لا مقارنة (الفحص 45 مستثناء مكتوب هنا). */}
            <HeroSurface
              data-section-kind="now"
              data-primary=""
              /* القرار 85 §5/ف12: على البطاقة الغامقة «خسارتك» مكان التسمية
                 والرقم أبيض بلا «−» دائماً (§2.6) — الشارة تتكلم. */
              label={f.netProfit < 0 ? 'خسارتك' : 'ربحك'}
              value={hidden ? '••••' : moneyText(Math.abs(f.netProfit))}
              trailing="د"
              direction={direction}
              onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
            />
            {periodEmpty ? (
              <Surface className="sim-indicators-empty-period">
                <p className="mds-type-body">{t('e.empty_period')}</p>
              </Surface>
            ) : (
              <>
                {/* §3.4: الأسطر الشرطية — لا سطر = لا سطح. */}
                {(f.incomplete || f.unexplained !== 0 || f.equipment !== null || f.materialsAlert) ? (
                  <Surface className="sim-indicator-lines">
                    {f.incomplete ? (
                      <p className="mds-type-caption sim-indicator-line sim-indicator-line--incomplete">
                        <ClockIcon size={14} />
                        <span>{t('l.incomplete')}</span>
                      </p>
                    ) : null}
                    {f.unexplained !== 0 ? (
                      <p className="mds-type-caption sim-indicator-line">
                        {f.unexplained < 0 ? (
                          <>يوجد نقص <Money value={moneyText(Math.abs(f.unexplained))} /> غير مفسَّر</>
                        ) : (
                          <>توجد زيادة <Money value={moneyText(f.unexplained)} /> غير مفسَّرة</>
                        )}
                      </p>
                    ) : null}
                    {f.equipment !== null ? (
                      <p className="mds-type-caption sim-indicator-line">
                        منها معدات بقيمة <Money value={moneyText(f.equipment)} /> {/* المبلغ والفاصلة بعده وحدة لا تنكسر */}
                      </p>
                    ) : null}
                    {f.materialsAlert ? (
                      <p className="mds-type-caption sim-indicator-line">
                        مشتريات المواد في هذه الفترة{' '}
                        {/* §3.4 + فحص المنسق (البند 4): جملة واحدة تلتف
                            طبيعياً — المبلغ والفاصلة بعده وحدة لا تنكسر
                            (C4: لا يبدأ سطر بـ«،») وحدها داخل span، وبقية
                            الجملة نص عادي يلتف عند الكلمات. */}
                        <span className="sim-amount-comma">
                          <Money value={moneyText(byCat.find((c) => c.category === 'materials_packaging')?.amount ?? 0)} />
                          {'،'}
                        </span>
                        {' وقد تكفي لفترات قادمة'}
                      </p>
                    ) : null}
                  </Surface>
                ) : null}

                {/* §3.3-5: «من أين تأتي مبيعاتك» — يختفي بلا بنود (معيار 15). */}
                {topSellers.length > 0 ? (
                  <Section
                    label="من أين تأتي مبيعاتك"
                    onPress={topSellers.length > 3 ? () => setSheet('sales') : undefined}
                  >
                    <Surface>
                      <ChartRanked
                        hidden={hidden}
                        items={topSellers.slice(0, 3).map((t) => ({
                          label: t.product,
                          value: t.value / 1000,
                          caption: qtyWord(t.qty, t.unit),
                          /* القرار 85 §2.4: «الأكثر مبيعاً» أخضر. */
                          direction: 'in' as const,
                        }))}
                      />
                    </Surface>
                  </Section>
                ) : null}

                {/* §3.3-6/7: «أين يذهب مالك» بـChartStacked (قرار المالك) —
                    والسحوبات صفّها خارج سطح المصاريف (ليست مصروفاً). */}
                {(f.expenses > 0 || f.withdrawals > 0) && !periodEmpty ? (
                  <Section
                    label="أين يذهب مالك"
                    onPress={byCat.length > 3 ? () => setSheet('expenses') : undefined}
                  >
                    {f.expenses > 0 ? (
                      <Surface className="sim-expenses-surface">
                        <p className="mds-type-caption sim-expenses-total">
                          من أصل <Money value={moneyText(f.expenses)} /> مصاريف
                        </p>
                        <ChartStacked
                          hidden={hidden}
                          items={stackedParts}
                        />
                      </Surface>
                    ) : null}
                    {f.withdrawals > 0 ? (
                      <Surface density="list">
                        <ObjectRow
                          leading={false}
                          label="سحوباتك الشخصية"
                          trailing={<Money value={moneyText(f.withdrawals)} />}
                        />
                      </Surface>
                    ) : null}
                  </Section>
                ) : null}

                {/* §3.3-8: «الأعلى ربحاً» — المعروفة التكلفة وحدها (معيار 15).
                    فحص المنسق (البند 3): label جملة InsightCard يُرسم قبل
                    المبلغ — ف«د ربح متوقع» كانت تسبق الرقم وتكرر الوحدة —
                    المبلغ أولاً ووحدته من Money نفسها، ثم « ربح متوقع» نصاً. */}
                {topProfit.length > 0 ? (
                  <InsightCard
                    title="الأكثر ربحاً"
                    note="حسب تكلفة منتجاتك"
                    expandable="navigate"
                    onNavigate={() => setSheet('profit')}
                    sentence={[
                      `${topProfit[0]!.product}: `,
                      { money: moneyText(topProfit[0]!.profit!) },
                      ' ربح متوقع',
                      hidden ? '' : ` (${moneyText(topProfit[0]!.unitCost!)} د ${perUnitWord(topProfit[0]!.unit)})`,
                    ]}
                  />
                ) : null}
              </>
            )}

            {/* §3.3-9: أعمدة الربح + «قائمة الدخل» (القرار 79: فعل النهاية
                يحل محل «الكل») — أقل من عمودين: صف في Surface بدل الرسم. */}
            {bars.filter((b) => b.value !== 0).length >= 2 ? (
              <Section
                label={
                  period === 'week'
                    ? 'ربحك أسبوعاً بأسبوع'
                    : period === 'month'
                      ? 'ربحك شهراً بشهر'
                      : 'ربحك سنة بسنة'
                }
                action={{
                  label: t('rep.income'),
                  onPress: () => dispatch({ type: 'ui/navigate', screen: 'incomeList', kind: 'forward' }),
                }}
              >
                <Surface>
                  <ChartBars hidden={hidden} items={bars} latest={bars.length - 1} />
                </Surface>
              </Section>
            ) : (
              <Surface density="list">
                <ObjectRow
                  leading={false}
                  label={t('rep.income')}
                  trailing={
                    <span className="mds-type-caption">
                      {periodTitleOf(period, SIM_TODAY)}
                    </span>
                  }
                  onPress={() => dispatch({ type: 'ui/navigate', screen: 'incomeList', kind: 'forward' })}
                />
              </Surface>
            )}

            {/* §3.3-10: «وضعك الآن» — صافي القيمة آخراً لا يتغير مع الفترة. */}
            <Section label="وضعك الآن">
              <InsightCard
                title={t('rep.networth')}
                note="حتى اليوم، ولا يتغير مع الفترة."
                expandable="navigate"
                onNavigate={() => dispatch({ type: 'ui/navigate', screen: 'financialPosition', kind: 'forward' })}
                sentence={netWorthSentence}
                lines={
                  /* §2.8: سطر الدفعات المقدمة من owed.prepayments نفسه —
                     «منها 275.750 د دفعها زبائن لطلبات لم تُسلَّم» (ف20)،
                     ويختفي كله مع إخفاء المبالغ (§6/ف17). */
                  !hidden && prepay !== 0
                    ? [
                        {
                          parts: [
                            'منها ',
                            { money: moneyText(prepay), direction: 'out' },
                            ' دفعها زبائن لطلبات لم تُسلَّم',
                          ],
                        },
                      ]
                    : undefined
                }
              />
            </Section>
          </>
        )}
      </div>

      {/* §3.6: ورقات «الكل» الثلاث — Sheet detail، العنوان المعتمد وتحته
          الفترة، أول خمسة ChartRanked والباقي ObjectRow بترتيب تنازلي. */}
      {sheet === 'sales' ? (
        <AllSheet
          title="الأكثر مبيعاً"
          period={periodTitleOf(period, SIM_TODAY)}
          onClose={() => setSheet(null)}
        >
          <ChartRanked
            hidden={hidden}
            items={topSellers.slice(0, 5).map((t) => ({
              label: t.product,
              value: t.value / 1000,
              caption: qtyWord(t.qty, t.unit),
            }))}
          />
          {topSellers.length > 5 ? (
            <RestList
              rows={topSellers.slice(5).map((t) => ({
                label: t.product,
                amount: moneyText(t.value),
                caption: qtyWord(t.qty, t.unit),
              }))}
            />
          ) : null}
        </AllSheet>
      ) : null}
      {sheet === 'expenses' ? (
        <AllSheet
          title="المصاريف حسب التصنيف"
          period={periodTitleOf(period, SIM_TODAY)}
          onClose={() => setSheet(null)}
        >
          <ChartRanked
            hidden={hidden}
            items={byCat.slice(0, 5).map((c) => ({
              label: CATEGORY_WORDS[c.category] ?? c.category,
              value: c.amount / 1000,
            }))}
          />
          {byCat.length > 5 ? (
            <RestList
              rows={byCat.slice(5).map((c) => ({
                label: CATEGORY_WORDS[c.category] ?? c.category,
                amount: moneyText(c.amount),
              }))}
            />
          ) : null}
        </AllSheet>
      ) : null}
      {sheet === 'profit' ? (
        <AllSheet
          title="الأكثر ربحاً"
          period={periodTitleOf(period, SIM_TODAY)}
          note="حسب تكلفة منتجاتك"
          onClose={() => setSheet(null)}
        >
          <ChartRanked
            hidden={hidden}
            items={topProfit.slice(0, 5).map((t) => ({
              label: t.product,
              value: t.profit! / 1000,
              // «5.000 د للصحن» لا تُمرَّر مع إخفاء المبالغ (§3.7).
              caption: hidden ? undefined : `${moneyText(t.unitCost!)} د ${perUnitWord(t.unit)}`,
            }))}
          />
          {topProfit.length > 5 ? (
            <RestList
              rows={topProfit.slice(5).map((t) => ({
                label: t.product,
                amount: moneyText(t.profit!),
                // §3.7: جملة الوحدة نص عادي لا يُخفى وحده — لا تُمرَّر والمبالغ مخفية.
                caption: hidden ? undefined : `${moneyText(t.unitCost!)} د ${perUnitWord(t.unit)}`,
              }))}
            />
          ) : null}
        </AllSheet>
      ) : null}
    </div>
  );
}

/** ورقة «الكل» (§3.6) — العنوان المعتمد وتحته الفترة بـtype.caption. */
function AllSheet({
  title,
  period,
  note,
  onClose,
  children,
}: {
  title: string;
  period: string;
  note?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Sheet
      variant="detail"
      label={title}
      onDismiss={onClose}
    >
      <p className="mds-type-caption sim-sheet-period">{period}</p>
      {note ? <p className="mds-type-caption sim-sheet-note">{note}</p> : null}
      {children}
    </Sheet>
  );
}

/** ما زاد الخمسة: ObjectRow بلا علامة في Surface density="list". */
function RestList({ rows }: { rows: { label: string; amount: string; caption?: string }[] }) {
  return (
    <Surface density="list">
      {rows.map((r) => (
        <ObjectRow
          key={r.label}
          leading={false}
          label={r.label}
          caption={r.caption}
          trailing={<Money value={r.amount} />}
        />
      ))}
    </Surface>
  );
}
