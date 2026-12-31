/**
 * DashboardNext.tsx — «أرقام مشروعك» القادمة (design-kit/4-dashboard
 * حرفياً — القرار 91 «النسخ أولاً»، أمر المنسق 27/12/2026).
 *
 * D01 اللوحة كاملة، وD02 المبالغ مخفية، وD03 شهر فيه خسارة، وD04 مشروع
 * جديد بلا حركات، وD05 بعد الضغط (يوم، وبند، وإنجاز — سلوك مكوّنات
 * المكتبة وعمود اليوم المفتوح)، وD06 هاتف 320 (استعلامات الحاوية في
 * المكوّنات وفي dashboardNext.css).
 *
 * - البنية والقياسات منقولة حرفياً في ملفات جديدة (dashboardNext.css)،
 *   والرسم من مكوّنات المكتبة حيث له مكوّن معتمد (ChartQuad وChartRing
 *   وChartTanks — micro-r5/1-components): «ما له مكوّن معتمد في المكتبة
 *   يُستعمل المكوّن ولا يُنسخ مرتين». المنسوخ هنا وحده: البطل بخطه
 *   (HeroSurface trend split — خط المقالة 358×132 لا مكوّن البطل الحالي)،
 *   و«يحتاجك»، وأعمدة المبيعات بمحورها (ChartBars previous axis — ليست
 *   مكوّن المكتبة)، و«التفاصيل»، وفرغ المشروع الجديد.
 * - كل الأرقام من بيانات المحاكاة نفسها بحساب المؤشرات الموجود
 *   (indicators/figures): الفترة من periodRange، والقيم من periodFigures
 *   وholdings وtopSellersAndProfit. «معك الآن» = مجموع الصناديق
 *   (totalBalance) كما في بطل «المالية»، و«لك» و«عليك» = مجموعا خطوط
 *   «لك» و«عليك» المفتوحة كما في بطاقتي «المالية» — اختبار
 *   dashboardNext.test يقارن الشاشتين للفترة نفسها.
 * - المفقود «—» لا صفر (ChartNumber بـvalue:null)، والمعدلان
 *   («مصروف يومي» و«الطلب الواحد») أعداد صحيحة كما يعرضها النموذج
 *   (43 من 640÷15) — تُقرّب إلى الدينار الأقرب.
 * - خلف DASHBOARD_NEXT_READY=false: الشاشة القائمة تبقى (ScreenRouter
 *   يرسم القديمة)، والاختبارات تفتح المفتاح داخل ملفها وحده. مدخل
 *   القياس ‎?dash=normal|hidden|loss|new يعمل والمفتاح مفتوح فقط:
 *   normal الوضع الحي، وhidden يثبّت إخفاء المبالغ في المخزن (فتبديل
 *   العين حي)، وloss يثبّت اليوم 2026-06-30 (حزيران 2026 شهر خسارة
 *   حقيقي في البذرة: 292.500 د مبيعات و387.500 د مصاريف)، وnew يعرض
 *   المشروع لحظة افتتاحه (حركتا الافتتاح وحدهما).
 * - شاشة قراءة: لا ActionBar ولا تسجيل — الضغط يفتح التفاصيل (الورقتان
 *   و«كيف حُسب ربحك» و«ما لك وما عليك» و«مواعيد الدفع»).
 */
import {
  AmountVisibilityToggle,
  Button,
  ChartIcon,
  ChartQuad,
  ChartRanked,
  ChartRing,
  ChartTanks,
  DeltaDownIcon,
  DeltaUpIcon,
  ForwardIcon,
  Money,
  ObjectRow,
  SegmentedControl,
  Sheet,
  Surface,
  pluralAr,
  useAmountVisibility, t } from '@micro/ds';
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { FUNDS, SIM_TODAY, orderPaid, orderStatusOf, totalBalance } from '../../data';
import { occurrencesOf } from '../../state/paymentSchedule';
import {
  expensesByCategory,
  holdings,
  largestRemainderPercents,
  periodFigures,
  periodRange,
  topSellersAndProfit,
  inRange,
  type FiguresInput,
} from '../../indicators';
import { unresolvedAbsenceGap } from '../../state/review';
import type { PeriodRange } from '../../indicators/periods';
import { DASHBOARD_NEXT_READY } from '../../state/featureFlags';
import { SCREEN_NAMES } from '../../texts';
import { ContextBarShell, dinarText, moneyText, projectView } from '../parts';
import { CATEGORY_WORDS, perUnitWord, qtyWord } from './DashboardScreen';
import { periodTitleOf } from './IndicatorPages';
import './dashboardNext.css';

/* ── مدخل القياس للمنسق (نمط ‎?panel و‎?extra الموثق في App) ──────── */

export type DashMeasure = 'normal' | 'hidden' | 'loss' | 'new';

/** ‏‎?dash=normal|hidden|loss|new — يعمل والمفتاح مفتوح فقط. */
export function dashMeasure(): DashMeasure | null {
  if (!DASHBOARD_NEXT_READY) return null;
  const q = new URLSearchParams(window.location.search).get('dash');
  if (q === 'normal' || q === 'hidden' || q === 'loss' || q === 'new') return q;
  return null;
}

/** دخول القياس (نمط ExtraScreenEntry): دخول المالك ثم انتقال forward
 *  حقيقي كي يعقد الشريط زر رجوعه — وhidden يثبّت إخفاء المبالغ في
 *  المخزن فيعمل تبديل العين بعده كما في الاستعمال. الشاشة نفسها يرسمها
 *  الهيكل عبر ScreenRouter بعد دخول الدور. */
export function DashNextEntry() {
  const dispatch = useSimDispatch();
  const role = useSim().role;
  const entered = useRef(false);
  useEffect(() => {
    if (entered.current) return;
    entered.current = true;
    dispatch({ type: 'role/enter', role: 'owner' });
    /* حالة قياس حتمية: إخفاء المبالغ لhidden وحده — حامل الجهاز يحفظ
       الإخفاء في localStorage فبدون هذا الضبط تبقى حالة سابقة عالقة
       في مدخل لاحق. */
    dispatch({ type: 'amountsHidden/set', hidden: dashMeasure() === 'hidden' });
    dispatch({ type: 'ui/navigate', screen: 'indicators', kind: 'forward' });
  }, [dispatch]);
  if (role === null) return null;
  return null;
}

/* ── أدوار التواريخ المحلية (فترات النموذج ليست كلها في periods.ts) ── */

/** آخر يوم في شهر الخسارة الحقيقي في البذرة (حزيران 2026). */
const LOSS_TODAY = '2026-06-30';

function isoAddDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function isoAddMonths(iso: string, n: number): string {
  const [y, m] = iso.split('-').map(Number);
  const total = y! * 12 + (m! - 1) + n;
  const yy = Math.floor(total / 12);
  const mm = total - yy * 12 + 1;
  return `${yy}-${String(mm).padStart(2, '0')}-01`;
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** نطاق شهر ميلادي مغلق (حتى اليوم إن كان هو الشهر الجاري). */
function monthRangeOf(start: string, today: string): PeriodRange {
  const end = isoAddDays(isoAddMonths(start, 1), -1);
  return { start, end: end > today ? today : end };
}

/** الفترة السابقة المكافئة (مقارنات النموذج: «الشهر الماضي»). */
function previousRange(kind: 'week' | 'month' | 'year', range: PeriodRange): PeriodRange {
  if (kind === 'week') return { start: isoAddDays(range.start, -7), end: isoAddDays(range.end, -7) };
  if (kind === 'month') return { start: isoAddMonths(range.start, -1), end: isoAddDays(range.start, -1) };
  const y = Number(range.start.slice(0, 4)) - 1;
  return { start: `${y}-01-01`, end: `${y}-12-31` };
}

/** نطاقات نقاط خط البطل المنقضية: يوم لكل نقطة في الأسبوع والشهر،
 *  وشهر لكل نقطة في السنة — والتراكم يبدأ من صفر قبل أول نقطة. */
function elapsedRanges(kind: 'week' | 'month' | 'year', today: string, range: PeriodRange): PeriodRange[] {
  if (kind === 'week') {
    const out: PeriodRange[] = [];
    for (let d = range.start; d <= today; d = isoAddDays(d, 1)) out.push({ start: d, end: d });
    return out;
  }
  if (kind === 'month') {
    const last = Number(today.slice(8, 10));
    const prefix = today.slice(0, 8);
    return Array.from({ length: last }, (_, i) => {
      const day = `${prefix}${String(i + 1).padStart(2, '0')}`;
      return { start: day, end: day };
    });
  }
  const year = Number(today.slice(0, 4));
  const lastMonth = Number(today.slice(5, 7));
  return Array.from({ length: lastMonth }, (_, i) =>
    monthRangeOf(`${year}-${String(i + 1).padStart(2, '0')}-01`, today),
  );
}

/** النطاقات السابقة المكافئة نقطة بنقطة (نفس العدد). */
function previousRanges(kind: 'week' | 'month' | 'year', now: readonly PeriodRange[]): PeriodRange[] {
  if (kind === 'week') return now.map((r) => ({ start: isoAddDays(r.start, -7), end: isoAddDays(r.end, -7) }));
  if (kind === 'month') {
    return now.map((r) => {
      const firstOfPrev = isoAddMonths(`${r.start.slice(0, 7)}-01`, -1);
      const day = isoAddDays(firstOfPrev, Number(r.start.slice(8, 10)) - 1);
      return { start: day, end: day };
    });
  }
  return now.map((r) => ({ start: `${Number(r.start.slice(0, 4)) - 1}${r.start.slice(4)}`, end: `${Number(r.end.slice(0, 4)) - 1}${r.end.slice(4)}` }));
}

/** الربح التراكمي (نقطة صفر ثم نقطة لكل نطاق) — بحساب periodFigures نفسه. */
function cumulative(input: FiguresInput, ranges: readonly PeriodRange[]): number[] {
  let acc = 0;
  const out = [0];
  for (const r of ranges) {
    acc += periodFigures(input, r, { unknownOpening: false }).netProfit;
    out.push(acc);
  }
  return out;
}

/** مبيعات يوم واحد (REV — حساب periodFigures نفسه، لا حساب موازٍ). */
function daySales(input: FiguresInput, day: string): number {
  return periodFigures(input, { start: day, end: day }, { unknownOpening: false }).sales;
}

/** أسماء الأيام كما في النموذج (سبت..خميس) — والأخير «اليوم». */
const DAY_WORDS = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] as const;

function dayWord(iso: string): string {
  return DAY_WORDS[new Date(`${iso}T00:00:00Z`).getUTCDay()] ?? '';
}

/** اختصارات الشهور الأردنية (النموذج: «1 ك1»). */
const MONTH_WORDS = ['ك1', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'ت1', 'ت2', 'ك2'] as const;

/** كلمات الأيام القادمة (مرآة debtAgeWord للمستقبل — النموذج: «بعد يومين»). */
function futureDaysWord(days: number): string {
  if (days <= 0) return 'اليوم';
  if (days === 1) return 'غداً';
  if (days === 2) return 'بعد يومين';
  if (days <= 10) return `بعد ${days} أيام`;
  return `بعد ${days} يوماً`;
}

/** كلمة الفترة في الجمل (النموذج: «هذا الشهر»). */
const PERIOD_NOW: Record<'week' | 'month' | 'year', string> = {
  week: 'هذا الأسبوع',
  month: 'هذا الشهر',
  year: 'هذه السنة',
};
/** الفترة السابقة في الجمل (النموذج: «الشهر الماضي»). */
const PERIOD_PREV: Record<'week' | 'month' | 'year', string> = {
  week: 'الأسبوع الماضي',
  month: 'الشهر الماضي',
  year: 'السنة الماضية',
};
/** الفترة في اسم مصاريف الحلقة (النموذج: «مصاريف الشهر»). */
const PERIOD_NOUN: Record<'week' | 'month' | 'year', string> = {
  week: 'الأسبوع',
  month: 'الشهر',
  year: 'السنة',
};

/** جملة البطل (النموذج: «ربحك هذا الشهر» و«خسارتك هذا الشهر»). */
function heroLabel(kind: 'week' | 'month' | 'year', loss: boolean): string {
  return `${loss ? 'خسارتك' : 'ربحك'} ${kind === 'year' ? 'هذه' : 'هذا'} ${PERIOD_NOUN[kind]}`;
}

/** نسبة التغير المقربة (النموذج: 17%) — ولا نسبة حين لا سابق. */
function changePercent(current: number, prev: number): number | null {
  if (prev > 0) return Math.round((Math.abs(current - prev) / prev) * 100);
  if (prev === 0 && current !== 0) return 100;
  return null;
}

/** محور المبيعات: خطوة 50 فوق أكبر قيمة دائماً (النموذج: 176 → 200 —
 *  رأس للرسم فوق أعلى عمود، و50 حداً أدنى). */
function niceAxis(maxDinar: number): number {
  return Math.max(50, (Math.floor(maxDinar / 50) + 1) * 50);
}

/** ألوان حلقة «أين يذهب مالك» (q0..q4 من النموذج). */
const RING_COLORS = [
  'var(--mds-color-brand-anchor)',
  'var(--mds-color-brand-signal)',
  'var(--mds-color-brand-data)',
  'var(--mds-color-on-anchor-secondary)',
  'var(--mds-color-surface-edge)',
] as const;

/** شارة نسبة بجرأة اتجاهها (dl من النموذج: سهم 14 + bdi). */
function DeltaChip({ pct, up, tone }: { pct: number; up: boolean; tone: 'good' | 'bad' | 'neutral' }) {
  return (
    <span className={`sim-dash-delta sim-dash-delta--${tone}`}>
      {up ? <DeltaUpIcon /> : <DeltaDownIcon />}
      <bdi dir="ltr" className="mds-chart-kit-number">{pct}%</bdi>
    </span>
  );
}

/** القيمة الكبيرة بالوحدة (nm + u من النموذج). */
function BigValue({ text, hidden }: { text: string; hidden: boolean }) {
  return (
    <>
      {hidden ? '••••' : text}
      <span className="mds-chart-kit-unit">{' د'}</span>
    </>
  );
}

/** صف قيمة البطاقة العليا (دخل/خرج) مع شارة الفرق — عيب المالك
 *  (المنسق 27/12): شارة «خرج» كانت تُقصّ عند حافة البطاقة (القيمة
 *  بشارتها أعرض من عمودها، والبطاقة مقصوصة overflow:hidden فتُبتر
 *  الشارة نصاً رقماً خطأ). يُقاس الصف بعد الرسم: يقلّص خط القيمة
 *  ليسع الشارة معه إن أمكن (16px فأكثر)، وإلا تلتف الشارة سطراً
 *  ثانياً وتقلّص القيمة وحدها (أرضية 12px) — فلا قصّ ولا تداخل على
 *  320 و360 ولا مع مبلغ السبع خانات. */
function HeroValueRow({ value, chip, id }: { value: ReactNode; chip: ReactNode | null; id: string }) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef(false);
  const [wrap, setWrap] = useState(false);
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;
    const valueEl = row.querySelector<HTMLElement>('.sim-dash-hero-value');
    const chipEl = row.querySelector<HTMLElement>('.sim-dash-delta');
    if (!valueEl) return undefined;
    let alive = true;
    const measure = () => {
      if (!alive) return;
      /* القياس من الخط الطبيعي دائماً (لا من خط مقلّص سابق) ثم
       * يُطبَّق مباشرة — القياس التالي يعيد الدورة نفسها فتستقر. */
      valueEl.style.fontSize = '';
      const colW = row.clientWidth;
      const valueW = valueEl.scrollWidth;
      if (colW <= 0 || valueW <= 0) return;
      const fs = parseFloat(getComputedStyle(valueEl).fontSize) || 22;
      const chipW = chipEl ? chipEl.getBoundingClientRect().width : 0;
      const both = ((colW - 4 - chipW) / valueW) * fs;
      const alone = (colW / valueW) * fs;
      const beside = !chipEl || both >= 16;
      valueEl.style.fontSize = beside
        ? `${Math.min(fs, Math.floor(both))}px`
        : `${Math.min(fs, Math.max(12, Math.floor(alone)))}px`;
      if (!beside !== wrapRef.current) {
        wrapRef.current = !beside;
        setWrap(!beside);
      }
    };
    measure();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => measure()).catch(() => undefined);
    }
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(measure);
      ro.observe(row);
    }
    return () => {
      alive = false;
      ro?.disconnect();
      valueEl.style.fontSize = '';
    };
  }, [value, chip]);
  return (
    <div
      ref={rowRef}
      className={`sim-dash-hero-value-row${wrap ? ' sim-dash-hero-value-row--wrap' : ''}`}
      data-sim-hero-row={id}
    >
      <span className="sim-dash-hero-value mds-chart-kit-number">
        {value}
      </span>
      {chip}
    </div>
  );
}

/** الرقم الكبير في البطل (44px — D01): يتقلّص بعد الرسم ليسع بطاقته
 *  (عيب المالك 27/12 — مبلغ السبع خانات «1,471,745.250 د» كان يفيض
 *  البطاقة فتُقصّ) — أرضية 12px: يقرأ صغيراً ولا يُقصّ أبداً. */
function HeroBig({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let alive = true;
    const measure = () => {
      if (!alive) return;
      el.style.fontSize = '';
      if (el.clientWidth <= 0 || el.scrollWidth <= 0) return;
      if (el.scrollWidth > el.clientWidth + 0.5) {
        const fs = parseFloat(getComputedStyle(el).fontSize) || 44;
        const fit = Math.max(12, Math.floor((fs * el.clientWidth) / el.scrollWidth));
        el.style.fontSize = `${Math.min(fs, fit)}px`;
      }
    };
    measure();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => measure()).catch(() => undefined);
    }
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }
    return () => {
      alive = false;
      ro?.disconnect();
      el.style.fontSize = '';
    };
  }, [children]);
  return <div ref={ref} className="sim-dash-hero-big mds-chart-kit-number">{children}</div>;
}

type SheetKind = 'sales' | 'profit' | null;

/* ── الشاشة ─────────────────────────────────────────────────────────── */

export function DashboardNextScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { hidden } = useAmountVisibility();
  const [sheet, setSheet] = useState<SheetKind>(null);
  const [dayOpen, setDayOpen] = useState<number | null>(null);
  const measure = useMemo(() => dashMeasure(), []);
  const gradientId = useId();

  /* بيانات القياس من البذرة نفسها: loss يثبّت اليوم على آخر يوم في
     شهر خسارة حقيقي (حزيران 2026: 292.500 د مبيعات و387.500 د
     مصاريف)، وnew يعرض المشروع لحظة افتتاحه (حركتا الافتتاح وحدهما:
     لا ديون ولا طلبات). */
  const today = measure === 'loss' ? LOSS_TODAY : SIM_TODAY;
  /* إسقاط حالة القياس على بيانات البذرة نفسها في مذكرة واحدة: حركات
     الافتتاح وحدها للمشروع الجديد، وخطوط الدين المفتوحة قبل اليوم
     المثبّت لشهر الخسارة، وطلبات المشروع الحالي وحده (projectView —
     طلبات «حلويات بيت الريف» في الحالة نفسها ليست طلباتك). */
  const { input, movements, debts, orders } = useMemo(() => {
    const movs =
      measure === 'new'
        ? state.movements.filter((m) => m.saved && m.op === 'opening')
        : state.movements;
    const dbs =
      measure === 'new'
        ? []
        : measure === 'loss'
          ? state.debts.filter((d) => d.since <= today)
          : state.debts;
    const ors = measure === 'new' ? [] : projectView(state).orders;
    return {
      movements: movs,
      debts: dbs,
      orders: ors,
      input: { movements: movs, debts: dbs, orders: ors, funds: FUNDS, today } as FiguresInput,
    };
  }, [measure, state, today]);

  /* رجوع الشاشة التي فُتحت منها (زر «المؤشرات» في «مشروعي الآن» —
     ui/back يعيد إلى الموضع نفسه بت9). */
  const prevName =
    SCREEN_NAMES[(state.ui.prevScreen ?? 'today') as keyof typeof SCREEN_NAMES] ?? 'مشروعي الآن';

  /* المشروع الجديد (D04): لا عملية بعد الافتتاح. */
  const newUser = input.movements.every((m) => !m.saved || m.op === 'opening');

  const period = (['week', 'month', 'year'] as const).includes(
    state.dashboardPeriod as 'week' | 'month' | 'year',
  )
    ? (state.dashboardPeriod as 'week' | 'month' | 'year')
    : 'month';
  const first = input.movements[0]?.date ?? today;
  const range = periodRange(period, today, first);
  const resolvedUntil = state.reviews.lastClean ? state.reviews.lastDone : null;
  const f = periodFigures(input, range, {
    unknownOpening: state.toggles.unknownOpening,
    absenceGap: unresolvedAbsenceGap(input.movements, range, resolvedUntil),
  });
  const prevR = previousRange(period, range);
  const prevF = periodFigures(input, prevR, {
    unknownOpening: state.toggles.unknownOpening,
    absenceGap: false,
  });
  const byCat = expensesByCategory(input, range);
  const prevByCat = expensesByCategory(input, prevR);
  const { topSellers, topProfit } = topSellersAndProfit(input, range);

  /* «معك الآن» = مجموع الصناديق كما في بطل «المالية» (totalBalance) —
     وفي حالتي القياس يُحسب حتى اليوم المثبّت فقط (رصيد تلك اللحظة). */
  const cash = totalBalance(measure === null ? state.movements : movements.filter((m) => m.date <= today));

  /* «لك» و«عليك» = مجموعا الخطوط المفتوحة (holdings) كما في بطاقتي
     «المالية» (debtsSummary) — واختبار المقارنة يمسك التساوي. */
  const h = holdings(input);

  /* أيام الفترة المنقضية (لمعدل «مصروف يومي»). */
  const daysElapsed = Math.max(1, daysBetween(range.start, today) + 1);
  const dailyAvg = f.expenses > 0 ? Math.round(f.expenses / daysElapsed / 1000) : 0;

  /* الطلبات داخل الشهر/الأسبوع/السوة كاملة (لا إلى اليوم فقط — طلبات
     بقية الشهر القادمة جزء من «طلباتك هذا الشهر»)، والملغاة خارجها. */
  const orderWindow: PeriodRange =
    period === 'week'
      ? { start: range.start, end: isoAddDays(range.start, 6) }
      : period === 'month'
        ? { start: range.start, end: isoAddDays(isoAddMonths(range.start, 1), -1) }
        : { start: `${today.slice(0, 4)}-01-01`, end: `${today.slice(0, 4)}-12-31` };
  const periodOrders = orders.filter(
    (o) => o.status !== 'cancelled' && o.dueDate !== null && inRange(o.dueDate!, orderWindow),
  );
  const countStatus = (want: 'scheduled' | 'overdue' | 'deliveredUnpaid' | 'completed') =>
    periodOrders.filter((o) => orderStatusOf(o, today) === want).length;
  const incoming = countStatus('scheduled');
  const late = countStatus('overdue');
  const awaiting = countStatus('deliveredUnpaid');
  const completed = countStatus('completed');
  const totalOrders = periodOrders.length;
  const deliveredOrders = periodOrders.filter((o) => {
    const s = orderStatusOf(o, today);
    return s === 'deliveredUnpaid' || s === 'completed';
  });
  const deliveredCount = deliveredOrders.length;
  /* «الطلب الواحد» = صافي مبيعات الفترة ÷ الطلبات المسلّمة فيها — ولا
     رقم بلا مسلّم («—» لا صفر). */
  const perOrder = deliveredCount > 0 ? Math.round(f.netSales / deliveredCount / 1000) : null;

  /* «بالموعد»: التسليم في موعده أو قبله — تاريخ التسليم من حركة
     التسليم المرتبطة، أو سطر الدين المرتبط (د1: «سُلّمت يوم 20»)،
     أو الموعد نفسه حين لا مصير غيره. */
  const deliveredOnTime = deliveredOrders.filter((o) => {
    const deliver = input.movements.find((m) => m.op === 'deliver' && m.linkedOrderId === o.id && m.saved);
    const date = deliver?.date ?? debts.find((d) => d.id === o.linkedDebtId)?.since ?? o.dueDate!;
    return date <= o.dueDate!;
  }).length;

  /* «سدّدت» و«حصّلت»: المسدد من الخطوط المفتوحة إلى إجماليها — قيم
     دائماً موجبة، و«—» حين لا خطوط. */
  const openFor = debts.filter((d) => !d.settled && d.side === 'forYou');
  const openAgainst = debts.filter((d) => !d.settled && d.side === 'againstYou');
  const sumOf = (list: typeof openFor, key: 'paid' | 'total') => list.reduce((s, d) => s + d[key], 0);
  const paidFor = sumOf(openFor, 'paid');
  const totalFor = sumOf(openFor, 'total');
  const paidAgainst = sumOf(openAgainst, 'paid');
  const totalAgainst = sumOf(openAgainst, 'total');
  const pctOf = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : null);

  /* «يحتاجك» (2.7): الدفعة القادمة، والطلبات المسلّمة بلا دفع، وأكثر
     مصروف زاد — والخسارة سطرها أول (D03). */
  type NeedRow = {
    key: string;
    dot: 'signal' | 'problem';
    title: string;
    sub: string;
    onPress: () => void;
  };
  const needs: NeedRow[] = [];
  if (f.netProfit < 0) {
    needs.push({
      key: 'loss',
      dot: 'problem',
      title: `خسرت ${PERIOD_NOW[period]}`,
      sub: `${hidden ? '•••• د' : dinarText(moneyText(-f.netProfit))}، والمصاريف هي السبب`,
      onPress: () => dispatch({ type: 'ui/navigate', screen: 'incomeList', kind: 'forward' }),
    });
  }
  if (measure !== 'new') {
    const in30 = isoAddDays(today, 30);
    const scheduleOccurrences = state.paymentSchedules
      .filter((s) => !s.stoppedOn)
      .flatMap((s) =>
        occurrencesOf(s, state.paymentOccurrences, today)
          .filter((o) => o.state === 'open' && o.dueOn >= today && o.dueOn <= in30)
          .map((o) => ({ dueOn: o.dueOn, amount: o.amount, name: s.name })),
      );
    const debtOccurrences = debts
      .filter(
        (d) =>
          !d.settled &&
          d.side === 'againstYou' &&
          d.kind !== 'customerRefund' &&
          d.dueDate !== null &&
          d.dueDate >= today &&
          d.dueDate <= in30,
      )
      .map((d) => ({ dueOn: d.dueDate!, amount: d.remaining, name: d.party }));
    const upcoming = [...scheduleOccurrences, ...debtOccurrences].sort((a, b) =>
      a.dueOn.localeCompare(b.dueOn),
    );
    const next = upcoming[0];
    if (next) {
      needs.push({
        key: 'payment',
        dot: 'signal',
        title: `دفعة عليك ${futureDaysWord(daysBetween(today, next.dueOn))}`,
        sub: `${hidden ? '•••• د' : dinarText(moneyText(next.amount))} ل${next.name}`,
        onPress: () => dispatch({ type: 'ui/navigate', screen: 'paymentSchedules', kind: 'forward' }),
      });
    }
    const unpaidOrders = orders.filter(
      (o) => o.status === 'deliveredUnpaid' && o.dueDate !== null && o.dueDate <= today,
    );
    const unpaidLeft = unpaidOrders.reduce((s, o) => s + Math.max(0, (o.price ?? 0) - orderPaid(o, input.movements)), 0);
    if (unpaidOrders.length > 0) {
      needs.push({
        key: 'unpaid',
        dot: 'signal',
        title: pluralAr(unpaidOrders.length, {
          zero: 'لا طلبات سُلّمت ولم تُدفع',
          one: 'طلب واحد سُلّم ولم يُدفع',
          two: 'طلبان سُلّما ولم يُدفعا',
          few: 'طلبات سُلّمت ولم تُدفع',
          many: 'طلباً سُلّم ولم يُدفع',
        }),
        sub: `المتبقي لك ${hidden ? '•••• د' : dinarText(moneyText(unpaidLeft))}`,
        onPress: () =>
          dispatch({
            type: 'ui/openSheet',
            id: `object:${unpaidOrders[0]!.linkedDebtId ?? unpaidOrders[0]!.id}`,
          }),
      });
    }
    let grown: { name: string; cur: number; prev: number } | null = null;
    for (const c of byCat) {
      const prev = prevByCat.find((p) => p.category === c.category)?.amount ?? 0;
      if (c.amount > prev && (!grown || c.amount - prev > grown.cur - grown.prev)) {
        grown = { name: CATEGORY_WORDS[c.category] ?? c.category, cur: c.amount, prev };
      }
    }
    if (grown) {
      const pct = grown.prev > 0 ? changePercent(grown.cur, grown.prev) : null;
      needs.push({
        key: 'expense',
        dot: 'signal',
        title: `${grown.name} زاد${!hidden && pct !== null ? ` ${pct}%` : ''}`,
        sub: `أكثر مصروف زاد ${PERIOD_NOW[period]}`,
        onPress: () => dispatch({ type: 'ui/navigate', screen: 'incomeList', kind: 'forward' }),
      });
    }
  }

  /* خط البطل: التراكمي الحالي مقابل الفترة السابقة (النموذج D01/D03:
     مساحته بلون المرسي، والخط السابق بشفافية 55% وسمك 1.5، والحالي
     أبيض 2.5 منقّط الرسم، وخط الصفر حين ينزل تحته، والنقطة على آخر
     يوم). */
  const nowRanges = elapsedRanges(period, today, range);
  const prevSeriesRanges = previousRanges(period, nowRanges);
  const nowSeries = cumulative(input, nowRanges);
  const prevSeries = cumulative(input, prevSeriesRanges);
  /* جملة الرسم لقارئ الشاشة (النموذج: «الربح يوماً بيوم مقارنة بالشهر
     الماضي»). */
  const chartAria =
    period === 'week'
      ? 'الربح يوماً بيوم مقارنة بالأسبوع الماضي'
      : period === 'year'
        ? 'الربح شهراً بشهر مقارنة بالسنة الماضية'
        : 'الربح يوماً بيوم مقارنة بالشهر الماضي';
  const n = nowSeries.length;
  const xOf = (i: number) => 16 + (326 * i) / Math.max(1, n - 1);
  const allValues = [...nowSeries, ...prevSeries, 0];
  const lo = Math.min(...allValues);
  const hi = Math.max(...allValues);
  const span = hi > lo ? hi - lo : 1;
  const yOf = (v: number) => 14 + ((hi - v) / span) * 104;
  const pointPath = (series: readonly number[]) =>
    series.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ');
  const nowPath = pointPath(nowSeries);
  const areaPath = `${nowPath} L${xOf(n - 1).toFixed(1)} 132 L16 132 Z`;
  const zeroLineY = Math.min(...nowSeries) < 0 ? yOf(0) : null;

  /* جملة الفرق تحت رقم البطل (النموذج: «أعلى من الشهر الماضي بـ 60 د» —
     وتخفي مع إخفاء المبالغ لأن فيها مبلغاً؛ وخسارة الشهر جملتها بلا
     مبلغ فتبقى). */
  const heroNote =
    f.netProfit < 0
      ? 'مصاريفك أكبر من مبيعاتك'
      : hidden
        ? ''
        : (() => {
            const diff = f.netProfit - prevF.netProfit;
            if (diff === 0) return `مثل ${PERIOD_PREV[period]}`;
            return `${diff > 0 ? 'أعلى' : 'أدنى'} من ${PERIOD_PREV[period]} بـ ${dinarText(moneyText(Math.abs(diff)))}`;
          })();

  /* محور المبيعات: آخر 7 أيام حتى اليوم مقابل الأسبوع الماضي. */
  const salesDays = Array.from({ length: 7 }, (_, i) => isoAddDays(today, i - 6));
  const thisWeek = salesDays.map((d) => daySales(input, d));
  const prevWeek = salesDays.map((d) => daySales(input, isoAddDays(d, -7)));
  const totalWeek = thisWeek.reduce((s, v) => s + v, 0);
  const prevTotalWeek = prevWeek.reduce((s, v) => s + v, 0);
  const salesPct = changePercent(totalWeek, prevTotalWeek);
  const salesAvg = Math.round(totalWeek / 7 / 1000);
  const axisMax = niceAxis(Math.max(...thisWeek, ...prevWeek) / 1000);
  const salesUp = totalWeek >= prevTotalWeek;

  return (
    <div className="sim-screen" data-sim-screen-body="indicatorsNext">
      <ContextBarShell variant="sub" title="لوحة المؤشرات" backTo={prevName} />
      <div className="sim-screen__body">
        <div className="sim-dash">
          {newUser ? (
            <>
              {/* D04: فرغ المشروع الجديد ثم «مالك» — بلا فترة ولا بطل. */}
              <section className="sim-dash-card sim-dash-empty">
                <ChartIcon size={32} />
                <b>{t('c.empty')}</b>
                <Button onPress={() => dispatch({ type: 'ui/openSheet', id: 'saleOrder' })}>سجّل بيعاً</Button>
              </section>
              <ChartQuad
                title="مالك"
                center={{ label: 'الرصيد المتاح', value: cash, text: moneyText(cash), unit: 'د' }}
                items={[
                  { id: 'for-you', name: 'لك', color: 'var(--mds-role-money-in)', value: h.receivables, text: moneyText(h.receivables), unit: 'د' },
                  { id: 'against-you', name: 'عليك', color: 'var(--mds-role-money-out)', value: h.owed.total, text: moneyText(h.owed.total), unit: 'د' },
                  { id: 'daily', name: 'مصروف يومي', color: 'var(--mds-color-on-anchor-secondary)', value: dailyAvg, text: String(dailyAvg), unit: 'د' },
                  { id: 'per-order', name: 'الطلب الواحد', color: 'var(--mds-color-brand-data)', value: perOrder, text: perOrder === null ? '' : String(perOrder), unit: 'د' },
                ]}
              />
            </>
          ) : (
            <>
              <SegmentedControl
                leading={[
                  { value: 'week', label: 'الأسبوع' },
                  { value: 'month', label: 'الشهر' },
                  { value: 'year', label: 'السنة' },
                ]}
                value={period}
                onChange={(v) => dispatch({ type: 'dashboard/period', period: v as typeof period })}
                label="الفترة"
              />

              {/* البطل (D01/D02/D03): الاسم والعين، فالرقم، فجملة الفرق،
                  فخط المقالة بنقطته، فمحور الأسطر، فدخل وخرج. */}
              <section className="sim-dash-hero">
                <div className="sim-dash-hero-line">
                  <span className="sim-dash-sub">{heroLabel(period, f.netProfit < 0)}</span>
                  <span className="sim-dash-eye">
                    <AmountVisibilityToggle
                      onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
                    />
                  </span>
                </div>
                <HeroBig>
                  <BigValue text={moneyText(Math.abs(f.netProfit))} hidden={hidden} />
                </HeroBig>
                <div className="sim-dash-sub sim-dash-hero-note">{heroNote}</div>
                <div className="sim-dash-hero-chart">
                  <svg
                    viewBox="0 0 358 132"
                    width="100%"
                    height="132"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label={chartAria}
                  >
                    <defs>
                      <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="var(--mds-color-on-anchor-secondary)" stopOpacity=".34" />
                        <stop offset="1" stopColor="var(--mds-color-on-anchor-secondary)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {zeroLineY !== null ? (
                      <path
                        d={`M16 ${zeroLineY.toFixed(1)}H342`}
                        stroke="var(--mds-color-on-anchor-secondary)"
                        strokeOpacity=".35"
                        vectorEffect="non-scaling-stroke"
                      />
                    ) : null}
                    <path className="sim-dash-hero-area" d={areaPath} fill={`url(#${gradientId})`} />
                    <path
                      d={pointPath(prevSeries)}
                      fill="none"
                      stroke="var(--mds-color-on-anchor-secondary)"
                      strokeOpacity=".55"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      className="sim-dash-hero-line-draw"
                      pathLength={1}
                      d={nowPath}
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    className="sim-dash-hero-now"
                    style={{
                      left: `${((xOf(n - 1) / 358) * 100).toFixed(2)}%`,
                      top: `${yOf(nowSeries[n - 1] ?? 0).toFixed(1)}px`,
                    }}
                  />
                </div>
                <div className="sim-dash-hero-axis">
                  <span>اليوم</span>
                  <span className="sim-dash-hero-legend">
                    <i aria-hidden="true" />
                    {PERIOD_PREV[period]}
                  </span>
                  <span>
                    {period === 'month'
                      ? `1 ${MONTH_WORDS[Number(today.slice(5, 7)) - 1]}`
                      : period === 'week'
                        ? `${Number(range.start.slice(8, 10))}/${Number(range.start.slice(5, 7))}`
                        : `1/${today.slice(0, 4)}`}
                  </span>
                </div>
                <div className="sim-dash-hero-two">
                  <div>
                    <span className="sim-dash-sub">دخل</span>
                    {/* عيب المالك 27/12: الصف يُقاس فلا تُقصّ شارة النسبة
                        عند حافة البطاقة (HeroValueRow أعلاه). */}
                    <HeroValueRow
                      id="in"
                      value={<BigValue text={moneyText(f.netSales)} hidden={hidden} />}
                      chip={
                        !hidden && f.netSales !== prevF.netSales ? (
                          <DeltaChip
                            pct={changePercent(f.netSales, prevF.netSales) ?? 0}
                            up={f.netSales > prevF.netSales}
                            tone="neutral"
                          />
                        ) : null
                      }
                    />
                  </div>
                  <div>
                    <span className="sim-dash-sub">خرج</span>
                    <HeroValueRow
                      id="out"
                      value={<BigValue text={moneyText(f.expenses)} hidden={hidden} />}
                      chip={
                        !hidden && f.expenses !== prevF.expenses ? (
                          <DeltaChip
                            pct={changePercent(f.expenses, prevF.expenses) ?? 0}
                            up={f.expenses > prevF.expenses}
                            tone="neutral"
                          />
                        ) : null
                      }
                    />
                  </div>
                </div>
              </section>

              {/* يحتاجك (D01/D03): نقطة ملونة وجملتان وسهم انتقال. */}
              {needs.length > 0 ? (
                <section className="sim-dash-card">
                  <div className="sim-dash-head sim-dash-head--tight">
                    <h2 className="sim-dash-title">{t('title.needsYou')}</h2>
                  </div>
                  {needs.map((row) => (
                    <button key={row.key} type="button" className="sim-dash-needs-row" onClick={row.onPress}>
                      <span className={`sim-dash-needs-dot${row.dot === 'problem' ? ' sim-dash-needs-dot--problem' : ''}`} />
                      <span className="sim-dash-needs-text">
                        <b>{row.title}</b>
                        <span className="sim-dash-sub">{row.sub}</span>
                      </span>
                      <ForwardIcon size={16} />
                    </button>
                  ))}
                </section>
              ) : null}

              {/* مالك (ChartQuad — بطاقة «مالك» في النموذج). */}
              <ChartQuad
                title="مالك"
                hidden={hidden}
                center={{ label: 'الرصيد المتاح', value: cash, text: moneyText(cash), unit: 'د' }}
                items={[
                  { id: 'for-you', name: 'لك', color: 'var(--mds-role-money-in)', value: h.receivables, text: moneyText(h.receivables), unit: 'د' },
                  { id: 'against-you', name: 'عليك', color: 'var(--mds-role-money-out)', value: h.owed.total, text: moneyText(h.owed.total), unit: 'د' },
                  { id: 'daily', name: 'مصروف يومي', color: 'var(--mds-color-on-anchor-secondary)', value: dailyAvg, text: String(dailyAvg), unit: 'د' },
                  { id: 'per-order', name: 'الطلب الواحد', color: 'var(--mds-color-brand-data)', value: perOrder, text: perOrder === null ? '' : String(perOrder), unit: 'د' },
                ]}
              />

              {/* مبيعات آخر 7 أيام (ChartBars previous axis — منسوخ حرفياً:
                  أعمدة هذا الأسبوع 14 والأسبوع الماضي 26، ومحور 30
                  وتسمياته، وفقاعة العمود المفتوح، وأسماء الأيام
                  والمفتاح). */}
              <section className="sim-dash-card">
                <div className="sim-dash-head">
                  <div>
                    <h2 className="sim-dash-title">مبيعات آخر 7 أيام</h2>
                    <div className="mds-chart-kit-number sim-dash-sales-total">
                      <BigValue text={moneyText(totalWeek)} hidden={hidden} />
                    </div>
                  </div>
                  {!hidden ? (
                    <div className="sim-dash-sales-side">
                      {salesPct !== null && totalWeek !== prevTotalWeek ? (
                        <DeltaChip
                          pct={salesPct}
                          up={salesUp}
                          tone={salesUp ? 'good' : 'bad'}
                        />
                      ) : null}
                      <div className="sim-dash-sub">{dinarText(moneyText(salesAvg * 1000))} في اليوم</div>
                    </div>
                  ) : null}
                </div>
                <div className="sim-dash-bars sim-dash-bars--tall">
                  <div className="sim-dash-bars-plot">
                    <span className="sim-dash-gridline" style={{ insetBlockStart: '0%' }} />
                    <span className="sim-dash-gridline" style={{ insetBlockStart: '50%' }} />
                    <span className="sim-dash-gridline" style={{ insetBlockStart: '100%' }} />
                    {salesDays.map((d, i) => {
                      const now = thisWeek[i]!;
                      const was = prevWeek[i]!;
                      const isToday = i === salesDays.length - 1;
                      const open = dayOpen === i;
                      return (
                        <button
                          key={d}
                          type="button"
                          className={`sim-dash-day${isToday ? ' sim-dash-day--today' : ''}${open ? ' sim-dash-day--open' : ''}`}
                          aria-label={
                            hidden
                              ? dayWord(d)
                              : `${isToday ? 'اليوم' : dayWord(d)}، ${moneyText(now)} دينار، والأسبوع الماضي ${moneyText(was)}`
                          }
                          onClick={() => setDayOpen(open ? null : i)}
                        >
                          <span className="sim-dash-bubble">
                            <span className="mds-chart-kit-number">
                              {hidden ? '••••' : dinarText(moneyText(now))}
                            </span>
                            <small>الماضي {hidden ? '••••' : moneyText(was)}</small>
                          </span>
                          <span
                            className="sim-dash-bar-prev"
                            style={{ blockSize: `${(was / (axisMax * 1000)) * 100}%` }}
                            aria-hidden="true"
                          />
                          <span
                            className="sim-dash-bar-now"
                            style={{ blockSize: `${(now / (axisMax * 1000)) * 100}%`, animationDelay: `${i * 0.05}s` }}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                  {hidden ? (
                    <div className="sim-dash-bars-axis" />
                  ) : (
                    <div className="sim-dash-bars-axis" aria-hidden="true">
                      <span className="mds-chart-kit-number" style={{ insetBlockStart: '0%' }}>{axisMax}</span>
                      <span className="mds-chart-kit-number" style={{ insetBlockStart: '50%' }}>{axisMax / 2}</span>
                      <span className="mds-chart-kit-number" style={{ insetBlockStart: '100%' }}>0</span>
                    </div>
                  )}
                </div>
                <div className="sim-dash-days" aria-hidden="true">
                  {salesDays.map((d, i) =>
                    i === salesDays.length - 1 ? (
                      <span key={d} className="sim-dash-day-name--today">اليوم</span>
                    ) : (
                      <span key={d}>{dayWord(d)}</span>
                    ),
                  )}
                </div>
                <div className="sim-dash-legend">
                  <span>
                    <i className="sim-dash-legend-i--this" aria-hidden="true" />
                    هذه الأيام
                  </span>
                  <span>
                    <i className="sim-dash-legend-i--prev" aria-hidden="true" />
                    الأسبوع الماضي
                  </span>
                </div>
              </section>

              {/* طلباتك (ChartQuad للأعداد — بطاقة «طلباتك هذا الشهر»). */}
              <ChartQuad
                title={`طلباتك ${PERIOD_NOW[period]}`}
                center={{ label: 'المجموع', value: totalOrders, text: String(totalOrders) }}
                items={[
                  { id: 'incoming', name: 'قادمة', color: 'var(--mds-color-brand-logo)', value: incoming, text: String(incoming) },
                  { id: 'late', name: 'متأخرة', color: 'var(--mds-color-brand-signal)', value: late, text: String(late) },
                  { id: 'awaiting', name: 'بانتظار الدفع', color: 'var(--mds-color-brand-data)', value: awaiting, text: String(awaiting) },
                  { id: 'completed', name: 'مكتملة', color: 'var(--mds-color-on-anchor-secondary)', value: completed, text: String(completed) },
                ]}
              />

              {/* أين يذهب مالك (ChartRing — أعلى أربعة تصنيفات ثم «غير
                  ذلك»، ونسبة التغير لمن زاد 20% أو أكثر). */}
              {f.expenses > 0 ? (
                <ChartRing
                  title="أين يذهب مالك"
                  hidden={hidden}
                  center={{ label: `مصاريف ${PERIOD_NOUN[period]}`, value: f.expenses, text: moneyText(f.expenses), unit: 'د' }}
                  items={(() => {
                    const top = byCat.slice(0, 4);
                    const rest = byCat.slice(4);
                    const rows = top.map((c) => ({
                      cat: c.category as string | null,
                      name: CATEGORY_WORDS[c.category] ?? c.category,
                      fils: c.amount,
                    }));
                    if (rest.length > 0) {
                      rows.push({ cat: null, name: 'أخرى', fils: rest.reduce((s, c) => s + c.amount, 0) });
                    }
                    const percents = largestRemainderPercents(
                      rows.map((r) => r.fils),
                      f.expenses,
                    );
                    return rows.map((r, i) => {
                      const prev = r.cat ? (prevByCat.find((p) => p.category === r.cat)?.amount ?? 0) : 0;
                      const pct = prev > 0 ? changePercent(r.fils, prev) : null;
                      return {
                        id: `cat-${i}`,
                        name: r.name,
                        shareText: `${percents[i]}%`,
                        color: RING_COLORS[i] ?? 'var(--mds-color-surface-edge)',
                        value: r.fils,
                        text: moneyText(r.fils),
                        unit: 'د',
                        change:
                          pct !== null && pct >= 20
                            ? { text: `${pct}%`, direction: 'up' as const, label: `زاد ${pct}%` }
                            : undefined,
                      };
                    });
                  })()}
                />
              ) : null}

              {/* إنجازك (ChartTanks — المكعبات الأربعة؛ تفصيلا السداد
                  والتحصيل يخفيان مع إخفاء المبالغ، والمكعبان والنسب
                  تبقى كما في D02). */}
              <ChartTanks
                title={`إنجازك ${PERIOD_NOW[period]}`}
                items={[
                  {
                    id: 'delivered',
                    name: 'سلّمت',
                    value: pctOf(deliveredCount, totalOrders),
                    text: `${pctOf(deliveredCount, totalOrders) ?? 0}%`,
                    detail:
                      totalOrders > 0
                        ? `${deliveredCount} من ${pluralAr(totalOrders, { zero: 'لا طلبات', one: 'طلب واحد', two: 'طلبين', few: 'طلبات', many: 'طلباً' })}`
                        : undefined,
                    color: 'var(--mds-color-brand-logo)',
                    edgeColor: 'var(--mds-color-brand-anchor)',
                  },
                  {
                    id: 'ontime',
                    name: 'بالموعد',
                    value: pctOf(deliveredOnTime, deliveredCount),
                    text: `${pctOf(deliveredOnTime, deliveredCount) ?? 0}%`,
                    detail:
                      deliveredCount > 0
                        ? `${deliveredOnTime} من ${pluralAr(deliveredCount, { zero: 'لا طلبات', one: 'طلب واحد', two: 'طلبين', few: 'طلبات', many: 'طلباً' })}`
                        : undefined,
                    color: 'var(--mds-color-brand-logo)',
                    edgeColor: 'var(--mds-color-brand-anchor)',
                  },
                  {
                    id: 'paid',
                    name: 'سدّدت',
                    value: pctOf(paidAgainst, totalAgainst),
                    text: `${pctOf(paidAgainst, totalAgainst) ?? 0}%`,
                    detail:
                      totalAgainst > 0
                        ? hidden
                          ? '•••• من •••• د'
                          : `${moneyText(paidAgainst)} من ${dinarText(moneyText(totalAgainst))}`
                        : undefined,
                    color: 'var(--mds-color-brand-logo)',
                    edgeColor: 'var(--mds-color-brand-anchor)',
                  },
                  {
                    id: 'collected',
                    name: 'حصّلت',
                    value: pctOf(paidFor, totalFor),
                    text: `${pctOf(paidFor, totalFor) ?? 0}%`,
                    detail:
                      totalFor > 0
                        ? hidden
                          ? '•••• من •••• د'
                          : `${moneyText(paidFor)} من ${dinarText(moneyText(totalFor))}`
                        : undefined,
                    color: 'var(--mds-color-brand-signal)',
                    edgeColor: 'var(--mds-color-brand-signal-text)',
                  },
                ]}
              />

              {/* التفاصيل (ls): أربعة مداخل، أولها «كيف حُسب ربحك». */}
              <section className="sim-dash-card sim-dash-links">
                <h2 className="sim-dash-title">التفاصيل</h2>
                {/* جولة المكوّنات (البند 3): المداخل الأربعة ObjectRow من
                    المكتبة (MICRO-DASHBOARD-2.0 §2 رقم 10: Surface وObjectRow)؛
                    الغلاف يردّ حشوة البطاقة (16) فتحمل الصفوف حشوتها وحدها
                    (الهامش مرة واحدة) — تركيب شاشة لا قاعدة على المكوّن. */}
                <div className="sim-dash-link-rows">
                  <ObjectRow
                    leading={false}
                    label={t('rep.income')}
                    trailing={<ForwardIcon size={16} />}
                    onPress={() => dispatch({ type: 'ui/navigate', screen: 'incomeList', kind: 'forward' })}
                  />
                  <ObjectRow leading={false} label="الأكثر مبيعاً" trailing={<ForwardIcon size={16} />} onPress={() => setSheet('sales')} />
                  <ObjectRow leading={false} label="الأكثر ربحاً" trailing={<ForwardIcon size={16} />} onPress={() => setSheet('profit')} />
                  <ObjectRow
                    leading={false}
                    label={t('rep.position')}
                    trailing={<ForwardIcon size={16} />}
                    onPress={() => dispatch({ type: 'ui/navigate', screen: 'financialPosition', kind: 'forward' })}
                  />
                </div>
              </section>
            </>
          )}
        </div>

        {/* ورقتا «الأكثر مبيعاً» و«الأكثر ربحاً» — العنوان المعتمد وتحته
            الفترة (نمط ورقات اللوحة القائمة). */}
        {sheet === 'sales' ? (
          <Sheet variant="detail" label="الأكثر مبيعاً" onDismiss={() => setSheet(null)}>
            <p className="mds-type-caption sim-sheet-period">{periodTitleOf(period, today)}</p>
            <ChartRanked
              hidden={hidden}
              items={topSellers.slice(0, 5).map((t) => ({
                label: t.product,
                value: t.value / 1000,
                caption: qtyWord(t.qty, t.unit),
              }))}
            />
            {topSellers.length > 5 ? (
              <Surface density="list">
                {topSellers.slice(5).map((t) => (
                  <ObjectRow
                    key={t.product}
                    leading={false}
                    label={t.product}
                    caption={qtyWord(t.qty, t.unit)}
                    trailing={<Money value={moneyText(t.value)} />}
                  />
                ))}
              </Surface>
            ) : null}
          </Sheet>
        ) : null}
        {sheet === 'profit' ? (
          <Sheet variant="detail" label="الأكثر ربحاً" onDismiss={() => setSheet(null)}>
            <p className="mds-type-caption sim-sheet-period">{periodTitleOf(period, today)}</p>
            <p className="mds-type-caption sim-sheet-note">حسب تكلفة منتجاتك</p>
            <ChartRanked
              hidden={hidden}
              items={topProfit.slice(0, 5).map((t) => ({
                label: t.product,
                value: (t.profit ?? 0) / 1000,
                caption: hidden ? undefined : `${moneyText(t.unitCost ?? 0)} د ${perUnitWord(t.unit)}`,
              }))}
            />
            {topProfit.length > 5 ? (
              <Surface density="list">
                {topProfit.slice(5).map((t) => (
                  <ObjectRow
                    key={t.product}
                    leading={false}
                    label={t.product}
                    caption={hidden ? undefined : `${moneyText(t.unitCost ?? 0)} د ${perUnitWord(t.unit)}`}
                    trailing={<Money value={moneyText(t.profit ?? 0)} />}
                  />
                ))}
              </Surface>
            ) : null}
          </Sheet>
        ) : null}
      </div>
    </div>
  );
}
