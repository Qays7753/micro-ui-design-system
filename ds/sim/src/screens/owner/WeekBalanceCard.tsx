/**
 * WeekBalanceCard — بطاقة «هذا الأسبوع» داخل «المالية» (MICRO-FINANCE-
 * WEEK-1.0 — القرار 89، والنسخ الحرفي للرسم من micro-r5 §2.7 بالقرار 91):
 * الميزان ChartBalance بأسبوع حي من حركات المحاكاة، والتنقل بالسهمين
 * يخص البطاقة وحدها (P-30: «الحركات» في الشاشة تعرض آخر خمس دائماً).
 *
 * - الأرقام من الحركات المحفوظة وحدها (ف13: لا تحويل — لا يغيّر صافي
 *   مالك الصناديق — ولا مسودة).
 * - العناوين كما في النموذج W01-W04 (وMICRO-R7 2/09 §أ): «هذا الأسبوع»
 *   ثم «الأسبوع الماضي»، ومن أسبوعين فأبعد كلمة البعد عنواناً («قبل
 *   أسبوعين») والتاريخ تحته.
 * - «التالي» معطّل في الأسبوع الحالي، و«السابق» يقف عند أسبوع أقدم
 *   حركة (ما قبله فارغ دائماً فلا معنى للنزول تحته).
 * - الإخفاء العام يسري: الميزان رمادي كله والكلمة «زاد أو نقص» (W06).
 */
import { ChartBalance, pluralAr } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim } from '../../state/store';
import { SIM_TODAY } from '../../data';

const DAY_MS = 86_400_000;

function isoOf(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** «22 إلى 28/11» — يوم البداية بلا شهر إن كان الشهر نفسه، وبلا صفر
 *  قائد كما في النموذج («8 إلى 14/11»). */
function weekRangeText(from: string, to: string): string {
  const sameMonth = from.slice(0, 7) === to.slice(0, 7);
  const fromPart = sameMonth ? String(Number(from.slice(8))) : `${Number(from.slice(8))}/${Number(from.slice(5, 7))}`;
  return `${fromPart} إلى ${Number(to.slice(8))}/${Number(to.slice(5, 7))}`;
}

/** الميزان لا ينسّف (عقد §2.7: المكوّن لا ينسّف): المضيف يعطي النص
 *  جاهزاً — ثلاث خانات عشرية وفاصل آلاف en-US والسالب «−». */
function balanceText(fils: number | null): string {
  if (fils === null) return '';
  return (fils / 1000)
    .toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
    .replace('-', '−');
}

/** كلمة السطر التحتاني لأسبوع N خلف الحالي: النطاق في الأسبوعين
 *  الأولين، و«قبل أسبوعين» فما فوق (W04). */
function weekCaption(back: number, range: string): string {
  if (back <= 1) return range;
  return `قبل ${pluralAr(back, { zero: 'أسابيع', one: 'أسبوع', two: 'أسبوعين', few: 'أسابيع', many: 'أسبوعاً' })}`;
}

export function WeekBalanceCard() {
  const state = useSim();
  const { amountsHidden } = state;
  const [back, setBack] = useState(0);

  /** نوافذ الأسابيع: الفهرس 0 هو أسبوع SIM_TODAY (يبدأ الأحد)، وكل
   *  خطوة أسبوعٌ أقدم. السقف أسبوع أقدم حركة (محفوظة أو مسودة) — ما
   *  قبله فارغ دائماً. */
  const { from, to, oldestBack } = useMemo(() => {
    const today = new Date(`${SIM_TODAY}T00:00:00Z`);
    const week0 = new Date(today.getTime() - today.getUTCDay() * DAY_MS);
    let earliest = SIM_TODAY;
    for (const m of state.movements) {
      if (m.date < earliest) earliest = m.date;
    }
    const earliestWeek = new Date(`${earliest}T00:00:00Z`);
    const oldestBack = Math.max(0, Math.round((week0.getTime() - earliestWeek.getTime()) / (7 * DAY_MS)));
    const start = new Date(week0.getTime() - back * 7 * DAY_MS);
    const end = new Date(start.getTime() + 6 * DAY_MS);
    return { from: isoOf(start), to: isoOf(end), oldestBack };
  }, [state.movements, back]);

  /** دخل الأسبوع وخرجه من الحركات المحفوظة وحدها (ف13). */
  const sums = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const m of state.movements) {
      if (!m.saved || m.type === 'transfer') continue;
      if (m.date < from || m.date > to) continue;
      if (m.type === 'in') income += m.amount;
      else expense += m.amount;
    }
    return { income, expense };
  }, [state.movements, from, to]);

  const diff = incomeMinusExpense(sums);
  const range = weekRangeText(from, to);
  /* MICRO-R7 (2/09 §أ): من أسبوعين فأبعد العنوان كلمة البعد («قبل
     أسبوعين») والتاريخ تحته — الأسبوعان الأولان كما كانا. */
  const title = back === 0 ? 'هذا الأسبوع' : back === 1 ? 'الأسبوع الماضي' : weekCaption(back, range);

  return (
    <ChartBalance
      title={title}
      caption={range}
      hidden={amountsHidden}
      income={{ name: 'دخل', value: sums.income, text: balanceText(sums.income), unit: 'د' }}
      expense={{ name: 'خرج', value: sums.expense, text: balanceText(sums.expense), unit: 'د' }}
      center={{
        label: amountsHidden
          ? 'زاد أو نقص'
          : diff > 0
            ? 'زاد معك'
            : diff < 0
              ? 'نقص معك'
              : 'لا زاد ولا نقص',
        text: amountsHidden ? null : balanceText(Math.abs(diff)),
        unit: 'د',
        color:
          diff > 0 ? 'var(--mds-role-money-in)' : diff < 0 ? 'var(--mds-role-money-out)' : undefined,
      }}
      emptyText="لا شيء مسجّل في هذا الأسبوع"
      hiddenCenterLabel="زاد أو نقص"
      previous={{
        label: 'الأسبوع السابق',
        onPress: () => setBack((b) => Math.min(oldestBack, b + 1)),
        disabled: back >= oldestBack,
      }}
      next={{
        label: 'الأسبوع التالي',
        onPress: () => setBack((b) => Math.max(0, b - 1)),
        disabled: back <= 0,
      }}
      /* MICRO-R7 (2/09 §أ): الوسط كله زر يرجع لهذا الأسبوع — يُمرَّر
         حين back > 0 وحده (في الأسبوع الحالي لا رجوع). */
      onReturn={
        back > 0
          ? { label: 'ارجع', srLabel: 'ارجع لهذا الأسبوع', onPress: () => setBack(0) }
          : undefined
      }
    />
  );
}

/** الفرق جاهزاً من المضيف بلا إشارة (§5: الكلمة تقول، والرقم بلا «−»). */
function incomeMinusExpense(sums: { income: number; expense: number }): number {
  return Math.round(sums.income - sums.expense);
}
