/**
 * FinanceWeekScreen — «هذا الأسبوع» (design-kit/7-finance-week — القرار
 * 91: النسخ أولاً) خلف MONEY_NEXT_READY = false: بطاقة الميزان
 * (ChartBalance من micro-r5 — على main) بأسبوع حي من حركات المحاكاة،
 * وأسفلها «فلوسك» ببطاقات المال الأربع كما في W01 (مكانها في
 * «المالية»)، والتنقل بين الأسابيع بالسهمين (W02-W04: زاد ونقص
 * وتساوٍ، وW05 أسبوع فارغ، وW06 المبالغ مخفية — كلها حالات
 * ChartBalance نفسها من النموذج). لا مدخل إليها ما دام المفتاح
 * مطفأًا — شاشة 0.21.0 تُعرض حين يُقلب.
 */
import {
  ChartBalance,
  FundBankIcon,
  FundCashIcon,
  Money,
  Section,
  StatusBadge,
  Tile,
} from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim } from '../../state/store';
import { SimEdgeBack } from '../../motion/edgeBack';
import { ContextBarShell } from '../parts';
import { FUNDS as FUNDS_LIST, SIM_TODAY, debtsSummary, fundBalance } from '../../data';
import { filsToMoneyString, moneyBandOf } from '../../format';
import { pluralAr } from '@micro/ds';

/** نوافذ الأسابيع الأربعة (بداية الأحد — WEEK_START) حول SIM_TODAY:
 * الفهرس 0 هو الأسبوع الحالي، وكل خطوة «السابق» أسبوعاً أقدم. العناوين
 * كما في النموذج حرفياً: «هذا الأسبوع» ثم «الأسبوع الماضي» ثم نطاق
 * التاريخ مع «قبل أسبوعين» و«قبل 3 أسابيع». */
const DAY_MS = 86_400_000;

function isoOf(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function dmyShort(iso: string): string {
  const [, m, d] = iso.split('-');
  /* بلا صفر قائد كما في النموذج («7/11» لا «07/11»). */
  return `${Number(d)}/${Number(m)}`;
}

/** نطاق الأسبوع كما في النموذج حرفياً: «22 إلى 28/11» — يوم البداية
 * بلا شهر حين يكون الشهر نفسه، وبالشهر إن انتقل (النموذج كله شهر
 * واحد). */
function weekRange(from: string, to: string): string {
  const sameMonth = from.slice(0, 7) === to.slice(0, 7);
  /* يوم البداية بلا صفر قائد كما في النموذج («8 إلى 14/11»). */
  const fromDay = sameMonth ? String(Number(from.slice(8))) : dmyShort(from);
  return `${fromDay} إلى ${dmyShort(to)}`;
}

type WeekWindow = { title: string; caption: string; from: string; to: string };

const WEEK_TITLES: ReadonlyArray<Pick<WeekWindow, 'title' | 'caption'>> = [
  { title: 'هذا الأسبوع', caption: '' },
  { title: 'الأسبوع الماضي', caption: '' },
  { title: '', caption: 'قبل أسبوعين' },
  { title: '', caption: 'قبل 3 أسابيع' },
];

function weekWindows(): WeekWindow[] {
  // بداية أسبوع SIM_TODAY (الأحد): نطرح رقم يومه من تاريخه.
  const today = new Date(`${SIM_TODAY}T00:00:00Z`);
  const startOfCurrent = new Date(today.getTime() - today.getUTCDay() * DAY_MS);
  return WEEK_TITLES.map((meta, i) => {
    const from = new Date(startOfCurrent.getTime() - i * 7 * DAY_MS);
    const to = new Date(from.getTime() + 6 * DAY_MS);
    const range = weekRange(isoOf(from), isoOf(to));
    return {
      title: meta.title || range,
      caption: meta.caption || range,
      from: isoOf(from),
      to: isoOf(to),
    };
  });
}

/** الميزان لا ينسّق (عقد §2.7): المضيف يعطي النص جاهزاً — ثلاث خانات
 * عشرية وفاصل آلاف en-US والسالب «−» (نمط عينة المختبر نفسها). */
function balanceText(fils: number | null): string {
  if (fils === null) return '';
  return (fils / 1000)
    .toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
    .replace('-', '−');
}

/** فلسٌ جاهز للفرق (الكسر لا يضيع). */
const roundFils = (f: number): number => Math.round(f);

export function FinanceWeekScreen() {
  const state = useSim();
  const { amountsHidden } = state;
  const [weekIdx, setWeekIdx] = useState(0);
  const weeks = useMemo(() => weekWindows(), []);

  /** دخل الأسبوع وخرجه من الحركات المحفوظة وحدها (ف13: لا تحويل — لا
   *  يغيّر صافي مالك الصناديق، ولا مسودة ولا ملغاة). */
  const sums = useMemo(() => {
    const w = weeks[weekIdx]!;
    let income = 0;
    let expense = 0;
    for (const m of state.movements) {
      if (!m.saved || m.type === 'transfer') continue;
      if (m.date < w.from || m.date > w.to) continue;
      if (m.type === 'in') income += m.amount;
      else expense += m.amount;
    }
    return { income, expense };
  }, [state.movements, weeks, weekIdx]);

  const diff = roundFils(sums.income - sums.expense);
  const w = weeks[weekIdx]!;

  /** «فلوسك» كما في W01: الأربع بطاقات — الصندوقان من أرصدتهما الحية،
   *  و«لك» و«عليك» من الديون المفتوحة (نفس حسابات المالية فالمطابقة
   *  قائمة). */
  const summary = useMemo(() => debtsSummary(state.debts), [state.debts]);
  const balances = useMemo(
    () => FUNDS_LIST.map((f) => fundBalance(state.movements, f.id)),
    [state.movements],
  );
  const band = moneyBandOf([...balances, summary.forYou, summary.againstYou]);
  const forYouTrailing = `عند ${pluralAr(summary.forYouParties, { zero: 'لا أحد', one: 'زبون واحد', two: 'زبونين', few: 'زبائن', many: 'زبوناً' })}`;
  const againstYouTrailing = `لـ${pluralAr(summary.againstYouParties, { zero: 'لا أحد', one: 'مورد واحد', two: 'مورّدين', few: 'مورّدين', many: 'مورّداً' })}`;

  return (
    <SimEdgeBack>
      <div className="sim-screen" data-sim-screen-body="financeWeek">
        {/* ل7/ي3: اسم الشاشة في مربع الشريط — h1 الوحيد، ورجوع واحد. */}
        <ContextBarShell backTo="المالية" title="هذا الأسبوع" />
        <div className="sim-screen__body">
          {/* W01: البطاقة على الصفحة مباشرة — عنوانها داخلها (h2)، فلا
              عنوان قسم يكرر القراءة (ف3). */}
          <div data-section-kind="data">
            <ChartBalance
              title={w.title}
              caption={w.caption}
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
                color: diff > 0 ? 'var(--mds-role-money-in)' : diff < 0 ? 'var(--mds-role-money-out)' : undefined,
              }}
              emptyText="لا شيء مسجّل في هذا الأسبوع"
              hiddenCenterLabel="زاد أو نقص"
              previous={{
                label: 'الأسبوع السابق',
                onPress: () => setWeekIdx((i) => Math.min(weeks.length - 1, i + 1)),
                disabled: weekIdx >= weeks.length - 1,
              }}
              next={{
                label: 'الأسبوع التالي',
                onPress: () => setWeekIdx((i) => Math.max(0, i - 1)),
                disabled: weekIdx <= 0,
              }}
            />
          </div>
          <Section label="فلوسك" data-section-kind="data">
            <div className="mds-tile-grid">
              {FUNDS_LIST.map((fund, i) => {
                const balance = balances[i] ?? 0;
                const belowZero = balance < 0 && !amountsHidden;
                return (
                  <Tile
                    key={fund.id}
                    align="center"
                    corner="none"
                    amountBand={band}
                    label={fund.kind === 'fund-cash' ? 'الكاش' : 'الحساب'}
                    leading={fund.kind === 'fund-cash' ? <FundCashIcon /> : <FundBankIcon />}
                    value={<Money size="inherit" fils="small" value={filsToMoneyString(balance)} />}
                    status={belowZero ? <StatusBadge tone="problem" label="تحت الصفر" /> : undefined}
                  />
                );
              })}
              <Tile
                align="center"
                corner="none"
                amountBand={band}
                direction="in"
                label="لك"
                value={<Money size="inherit" fils="small" value={filsToMoneyString(summary.forYou)} direction="in" />}
                trailing={forYouTrailing}
              />
              <Tile
                align="center"
                corner="none"
                amountBand={band}
                direction="out"
                label="عليك"
                value={<Money size="inherit" fils="small" value={filsToMoneyString(summary.againstYou)} direction="out" />}
                trailing={againstYouTrailing}
              />
            </div>
          </Section>
        </div>
      </div>
    </SimEdgeBack>
  );
}
