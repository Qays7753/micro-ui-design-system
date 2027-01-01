/**
 * HeroSurface — the screen's single hero (BRIEF 1.5, 23.8 — with the ONE
 * addition addendum 1.6 allows: the optional small line, 23.25; structure
 * per addendum 1.7 ت2).
 *
 * - Fill brand-anchor, symmetric radius 16 (radius.lg), padding 20 (24 on
 *   tablet); min-height 152; height by content. No ornaments, no
 *   watermark, no gradient, no background shape (23.8 ممنوع).
 * - Stack (1.7 ت2, top to bottom):
 *   1. Label line 20 high — 14/20/500 on-anchor-secondary with the
 *      AmountVisibilityToggle at the line's end; the toggle's 48 touch
 *      area rides INSIDE the padding and does not raise the line.
 *   2. 8 → value display-hero (Rubik 40/48/500, white, tabular, −0.01em
 *      on digits; cents the same size in on-anchor-secondary; unit «د»
 *      Plex 16/24/500 on-anchor-secondary on the number's baseline, 4
 *      away).
 *   3. 8 → ONE line: the diff (arrow 14 + 13/20/600 on-anchor-secondary —
 *      direction by arrow and word ONLY, no green/red), then « · », then
 *      the source link 13/20/600 white with a 1px underline offset 3 at
 *      the line's end.
 *   4. 16 → the small line (23.25): the CONTENT's full width, height
 *      hero-sparkline-height 32, stroke signal-line in hero-sparkline
 *      (on-anchor-secondary, ق4 of VISUAL-REVIEW-1.0), and the ONE «now»
 *      endpoint dot in role.chart-now-point (brand-signal) at
 *      size.chart-now-point — terracotta means «now», and nothing else.
 * - Hidden amounts (23.22 + 1.7 ت10, read from the app's visibility
 *   context): the value renders «••••» with the unit kept, the real value
 *   leaves the page entirely, the screen reader gets «المبلغ مخفي», the
 *   swap replays the quick cross-fade (like Money), the diff line keeps
 *   the arrow and the word only, and the small line's slot STAYS without
 *   values — the shape must not leak the trend.
 * - «—» for a missing value keeps the SAME display-hero typography,
 *   alone, without the unit (owner decision 2026-11-25; و-2 item 9).
 * - A number that does not fit drops to number-lg 28/36 in ONE step
 *   (23.8) — value strings longer than 9 digit-group characters render
 *   at number-lg (the «1,250,000.125 د» case of 23.8). ROUND-FIX A1
 *   (R3/1): past that step the shared fit rule (lib/fit-amount) keeps
 *   stepping the value down the type scale until it sits in the card with
 *   its unit — by measured width, so the 200% font never cuts a digit.
 */
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { FIT_LADDERS, useFitAmount } from '../../lib/fit-amount';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { getMoneyTexts, t } from '../../i18n/ar';
import { tokens } from '../../tokens/tokens';
import { SparklineSvg, type SparkBaseline } from '../../lib/sparkline';
import { amountComparable, useValueSwap } from '../../motion/use-value-swap';
import { AmountVisibilityToggle } from '../AmountVisibilityToggle/index';
import { Money } from '../Money/index';
import { StatusBadge } from '../StatusBadge/index';
import { Skeleton } from '../Skeleton/index';
import type { HeroSurfaceAction, HeroSurfaceProps } from './HeroSurface.types';
import './HeroSurface.css';

/** Split «1,245.750» into the white part and the on-anchor-secondary part. */
function splitValue(value: string): { whole: string; cents: string } {
  const dot = value.indexOf('.');
  if (dot === -1) return { whole: value, cents: '' };
  return { whole: value.slice(0, dot), cents: value.slice(dot) };
}

function HeroValue({ value, profit = false, unit }: { value?: string; profit?: boolean; unit?: string }) {
  const { hidden } = useAmountVisibility();
  const missing = value === undefined;
  // 23.22 [مؤكد]: hidden = «••••» and the real value never renders; missing
  // = «—» alone (و-2 item 9). Both keep the value's own typography.
  const glyph = missing
    ? getMoneyTexts().missingGlyph
    : hidden
      ? getMoneyTexts().hiddenGlyph
      : null;
  const { whole, cents } = splitValue(value ?? getMoneyTexts().missingGlyph);
  // 23.8: «1,250,000.125 د» does not fit at 40 — drop to number-lg
  // 28/36 in ONE step, no gradual shrinking. 9 chars covers the quoted
  // example without catching «12,345,678» (8) which does fit. The hidden
  // bullets keep the value's size class (the slot never reflows).
  const long = (value ?? '').length > 9;
  /* ROUND-FIX A1 (R3/1): the drop is decided by the card's WIDTH through
   * the shared fit rule (lib/fit-amount) — the run plus its unit steps down
   * the type scale until the whole value sits in the hero on one line
   * (measured: «1,250,000.125 د» stuck 109.7px out of a 288px card at 360
   * on the 200% font; one step to number-lg was not enough there). The
   * character rule above stays as the class (and the floor); the hook
   * writes the smaller token on the value's own root, so both ح17 layers
   * agree. jsdom has no layout and keeps the class rule alone. */
  const hostRef = useRef<HTMLSpanElement>(null);
  useFitAmount({
    content: hostRef,
    // 4-dashboard §4.1 (د2): the profit card's 44 number has its own ladder
    // (display-profit first), the same measured rule.
    ladder: profit ? FIT_LADDERS.profit : FIT_LADDERS.hero,
    // The profit card's unit rides INSIDE the value (it scales with the
    // fitted number, 4-dashboard §4.1), so it is part of the measured run.
    unit: profit ? undefined : (el) => el.closest('.mds-hero-visual')?.querySelector(':scope > .mds-hero-unit') ?? null,
    box: (el) => el.closest('.mds-hero-amount'),
    enabled: !missing && !hidden,
  });
  const sizeClass = long
    ? 'mds-hero-value--lg mds-number-lg'
    : profit
      ? 'mds-hero-value--profit'
      : 'mds-hero-value--hero mds-type-display-hero';
  return (
    <span ref={hostRef} className={`mds-hero-value ${profit ? 'mds-hero-value--profit-card ' : ''}${sizeClass}`}>
      {/* LTR isolation like Money: the full number keeps its logical
          digit order in the RTL line (A1 — «1,245.750» never reads
          «750.1,245»). */}
      <bdi dir="ltr">
        {glyph !== null ? (
          // البند 265: القيمة الناقصة رمزٌ يُقرأ «شرطة» — يُخفى عن القارئ
          // وتقول جملة المعنى نفسها التي يقولها Money بقيمة ناقصة (شقيق
          // مخفي بصرياً بعد العزلة).
          <span className="mds-hero-value-glyph" aria-hidden={missing ? 'true' : undefined}>{glyph}</span>
        ) : (
          <>
            <span className="mds-hero-value-whole">{whole}</span>
            {cents ? (
              <span className="mds-hero-value-cents">{cents}</span>
            ) : null}
          </>
        )}
      </bdi>
      {/* 4-dashboard §4.1 (د2): in the profit card the unit «د» is half the
          number's size and sits inside the run, so it follows the fitted
          step; the missing «—» keeps no unit (و-2 item 9). */}
      {profit && unit && !missing ? <span className="mds-hero-unit mds-hero-unit--profit">{unit}</span> : null}
      {missing ? <span className="mds-visually-hidden">{t('money.ariaMissing')}</span> : null}
    </span>
  );
}

function HeroSparkline({
  values,
  fill = false,
  baseline,
  previous,
}: {
  values: readonly number[];
  fill?: boolean;
  baseline?: SparkBaseline;
  previous?: readonly number[];
}) {
  const { hidden } = useAmountVisibility();
  // «يبقى بلا قيم» (23.22 + 1.7 ت10): hidden amounts keep the 32-high
  // full-width slot but draw neither the line nor the endpoint dot — no
  // digit, no trend leak. The slot itself stays so the card never jumps.
  //
  // لوحة المؤشرات §2.1 (البند 12 من 1.2): في البطاقة الجديدة يأخذ
  // خط التراكوتا ما يبقى من ارتفاع البطاقة (25 في مبيعات اليوم و65 في
  // رصيدك) — fill يقيس ارتفاعه الحي (ResizeObserver) فيرسم المسار
  // بنسب صحيحة داخل الصندوق المرن؛ ويبقى ارتفاع الرمز الثابت حين
  // لا قياس (jsdom) — قياس ChartBars نفسه.
  const span = useRef<HTMLSpanElement>(null);
  const [liveHeight, setLiveHeight] = useState<number>(
    tokens.size['hero-sparkline-height'],
  );
  useLayoutEffect(() => {
    if (!fill) return;
    const el = span.current;
    if (!el) return;
    const measure = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setLiveHeight((was) => (Math.abs(was - h) < 1 ? was : h));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return; // jsdom
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fill]);
  // 4-dashboard §4.1 (ROUND-FIX ب4): the previous period's line behind the
  // period's — ONE scale for both (the min and max of everything drawn).
  const height = fill ? liveHeight : tokens.size['hero-sparkline-height'];
  const hasPrevious = previous !== undefined && previous.length > 0;
  const all = hasPrevious ? [...values, ...previous] : values;
  const scale = hasPrevious
    ? { min: baseline === 'zero' ? 0 : Math.min(...all), max: Math.max(...all) }
    : undefined;
  return (
    <span
      ref={span}
      className={
        'mds-hero-sparkline' +
        (fill ? ' mds-hero-headline-spark' : '') +
        (hasPrevious ? ' mds-hero-sparkline--trend' : '')
      }
      aria-hidden="true"
    >
      {hasPrevious ? (
        <SparklineSvg
          values={previous}
          hidden={hidden}
          height={height}
          fullWidth
          baseline={baseline}
          scale={scale}
          lineClassName="mds-hero-sparkline-previous"
          dotClassName="mds-hero-sparkline-previous-end"
        />
      ) : null}
      <SparklineSvg
        values={values}
        hidden={hidden}
        height={height}
        fullWidth
        baseline={baseline}
        scale={scale}
        lineClassName="mds-hero-sparkline-line"
        dotClassName="mds-hero-sparkline-dot"
        dotSize={tokens.size['chart-now-point']}
      />
    </span>
  );
}

/* 4-dashboard §4.1 (ROUND-FIX د2): the profit card's LARGE line — the
   approved shape, measured from MICRO-DASHBOARD.html (`.hr .ch`): a 358-wide
   viewBox stretched to the card's full bleed (preserveAspectRatio none, like
   the hero sparkline), x from 16 to 342 (the approved inset), the line
   white at size.hero-trend-stroke, the PREVIOUS period behind it in
   on-anchor-secondary at 55% and size.hero-trend-previous-stroke, the «now»
   point size.hero-profit-dot in brand-signal with a size.hero-profit-dot-ring
   of the card's own colour, and the AREA under the line filled with a
   gradient of on-anchor-secondary (34% at the line's top to 0 at its base).
   ONE vertical scale for both lines, zero included: all values at or above
   zero — zero is the base (the area runs to the bottom edge) and the top
   value sits size.hero-profit-pad under the top (D01); a value below zero —
   the scale runs from the lowest to the highest with the same pad at both
   ends, the ZERO line appears at its true place and nothing is filled (D03:
   «يظهر خط الصفر، والخط ينزل تحته، بلا تعبئة»). A `null` previous point
   breaks its line (the gap stays in place). The drawing carries no digit,
   so it stays when amounts are hidden (D02: the charts keep their shapes). */
const PROFIT_W = 358;
const PROFIT_X = 16;

function ProfitLine({ values, previous }: { values: readonly number[]; previous?: readonly (number | null)[] }) {
  const gradient = useId();
  const H = tokens.size['hero-profit-height'];
  const pad = tokens.size['hero-profit-pad'];
  const prev: readonly (number | null)[] = previous ?? [];
  const known = prev.filter((v): v is number => v !== null && v !== undefined);
  const lo = Math.min(0, ...values, ...known);
  const hi = Math.max(0, ...values, ...known);
  const span = hi - lo;
  // The approved inset: x 16..342 on the 358 viewBox, one step per point.
  const x = (i: number, n: number) =>
    n === 1 ? PROFIT_W - PROFIT_X : PROFIT_X + (i / (n - 1)) * (PROFIT_W - 2 * PROFIT_X);
  /* y: below-zero values pad the base too; otherwise zero IS the base. */
  const y = (v: number) => {
    if (span === 0) return H;
    const top = pad;
    const base = lo < 0 ? H - pad : H;
    return base - ((v - lo) / span) * (base - top);
  };
  const pts = (series: readonly number[]) => series.map((v, i) => `${x(i, series.length).toFixed(2)},${y(v).toFixed(2)}`);
  const line = pts(values);
  const area = lo >= 0 && values.length >= 2
    ? `M ${line.join(' L ')} L ${x(values.length - 1, values.length).toFixed(2)} ${H} L ${x(0, values.length).toFixed(2)} ${H} Z`
    : null;
  /* The previous period: consecutive runs of known points, each its own
     polyline (a null point leaves a real gap at its place). */
  const runs: string[][] = [];
  let run: string[] = [];
  prev.forEach((v, i) => {
    if (v === null || v === undefined) {
      if (run.length > 1) runs.push(run);
      run = [];
      return;
    }
    run.push(`${x(i, prev.length).toFixed(2)},${y(v).toFixed(2)}`);
  });
  if (run.length > 1) runs.push(run);
  const end = values.length - 1;
  return (
    <svg
      className="mds-hero-profit-svg"
      viewBox={`0 0 ${PROFIT_W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
          <stop className="mds-hero-profit-area-top" offset="0" />
          <stop className="mds-hero-profit-area-end" offset="1" />
        </linearGradient>
      </defs>
      {area ? <path className="mds-hero-profit-area" d={area} fill={`url(#${gradient})`} /> : null}
      {lo < 0 ? <line className="mds-hero-profit-zero" x1={PROFIT_X} x2={PROFIT_W - PROFIT_X} y1={y(0)} y2={y(0)} vectorEffect="non-scaling-stroke" /> : null}
      {runs.map((r, i) => (
        <polyline key={i} className="mds-hero-sparkline-previous mds-hero-profit-previous" points={r.join(' ')} vectorEffect="non-scaling-stroke" />
      ))}
      {values.length >= 2 ? (
        <polyline className="mds-hero-sparkline-line mds-hero-profit-line" points={line.join(' ')} vectorEffect="non-scaling-stroke" />
      ) : null}
      {values.length >= 1 ? (
        /* The «now» point: a zero-length round-capped path (a perfect circle
           under the stretch), brand-signal with the card's own ring. */
        <>
          <path
            className="mds-hero-profit-dot-ring"
            d={`M ${x(end, values.length).toFixed(2)} ${y(values[end]).toFixed(2)} L ${x(end, values.length).toFixed(2)} ${y(values[end]).toFixed(2)}`}
            strokeWidth={tokens.size['hero-profit-dot'] + 2 * tokens.size['hero-profit-dot-ring']}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            fill="none"
          />
          <path
            className="mds-hero-sparkline-dot"
            d={`M ${x(end, values.length).toFixed(2)} ${y(values[end]).toFixed(2)} L ${x(end, values.length).toFixed(2)} ${y(values[end]).toFixed(2)}`}
            strokeWidth={tokens.size['hero-profit-dot']}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            fill="none"
          />
        </>
      ) : null}
    </svg>
  );
}

/* البند 1 من 1.2 (§2.1): زر الاختصار — أيقونة وكلمة في تعبئة
 * role.hero-action-bg، المرئي 40 داخل لمس 48، وح02 عند الضغط. */
function HeroActionButton({ action }: { action: HeroSurfaceAction }) {
  const { isPressed, pressProps } = usePress({ onPress: action.onPress });
  return (
    <button
      type="button"
      className={[
        'mds-hero-action',
        isPressed ? 'mds-hero-action--pressed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-exempt=""
      aria-label={action.srLabel ?? action.label}
      {...pressProps}
    >
      {action.icon}
      <span>{action.label}</span>
    </button>
  );
}

export function HeroSurface({
  label,
  value,
  variant = 'number',
  loading = false,
  trailing,
  direction,
  split,
  debt,
  draft,
  trend,
  start,
  draftScale,
  layout = 'stack',
  actions,
  onDismiss,
  onChange,
  className,
  id,
  style,
  ref,
  ...rest
}: HeroSurfaceProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onDismiss?.() });
  // The app's own context, read ONCE at the surface level (the internal
  // default provider that shadowed it is removed — 23.22's app-owned state
  // reaches the value, the unit and the sparkline alike).
  const { hidden } = useAmountVisibility();
  // ج5 (MAIN-SCREENS §2.2): variant="status" — the value is WORDS, not an
  // amount: no visibility swap ever applies to it, and the toggle rides
  // amounts only (§2.2.1). The number variant keeps the behavior exactly.
  const status = variant === 'status';
  const swapped = hidden && value !== undefined && !status;
  // ح17 (A10, the addendum §5-ب): a real value change after the first paint
  // with the amounts visible swaps the old number out and the new one in —
  // on the hero the flash rides the ANANCHOR color (symbols 8.3), and the
  // unit stays at its final place outside the layers («الوحدة في مكانها
  // النهائي فوراً»). Words (status), the hidden round and loading never
  // arm it.
  const valueSwap = useValueSwap<string | undefined>(amountComparable(value), {
    enabled: !status && !swapped && !loading,
    raw: value,
    onAnchor: true,
  });
  /* البند 1 من 1.2 (لوحة المؤشرات): بطاقتا القسم 2 — stack (الكل
   * الباقي) كما هو حرفياً؛ headline يجلب ترتيب القسم 2 و192 وزرين
   * لبطاقة «مبيعات اليوم» وحدها (§2.3). الزران يعملان حتى في
   * التحميل (§2.2) والبطاقة نفسها لا تُضغط. */
  const headline = layout === 'headline';
  /* 4-dashboard §4.1 (ROUND-FIX د2): `split` IS the profit card — the approved
     order top to bottom: the name and the eye, the number, ONE comparison
     line, the large line with the previous period behind it, «اليوم» and
     the start date and the key under it, then «دخل» and «خرج» at the bottom
     with each change beside its number. Without `split` every hero keeps
     its look. */
  const profit = !headline && split !== undefined;
  const shownActions = headline ? (actions ?? []).slice(0, 2) : [];
  const headlineRow = useRef<HTMLDivElement>(null);
  const [diffBelow, setDiffBelow] = useState(false);
  useLayoutEffect(() => {
    if (!headline || !direction) return;
    const el = headlineRow.current;
    if (!el) return;
    // «حين يضيق المكان» (§2.2، الخط الكبير): الصف يلف — الاسم والعين
    // في سطر والفرق تحته. الكشف موضعي لا ارتفاعي: صندوق العين 48
    // بحافة −16 يرفع ارتفاع الصف إلى 32 حتى في سطر واحد، فقياس
    // الارتفاع (سطر التسمية × 1.5) كان يقلب «الفرق تحت» دائماً بلا
    // ضيق فعلي — فالبطل 192 في المصمم و226 في المتصفح. القياس: هل
    // الفرق في سطر الاسم نفسه؟ ولأن أساس 100% (data-diff-below) يفرض
    // سطره، يُسقط الأساس لحظة القياس ثم يُستعاد — فلا يُغلق القياس
    // على نفسه (قياس ChartBars نفسه: الاسم دائماً في سطره الأول)
    // وإعادة الفحص مع تكبير الجذر.
    const check = () => {
      const live = headlineRow.current;
      if (!live) return;
      const name = live.querySelector<HTMLElement>('.mds-hero-headline-name');
      const diff = live.querySelector<HTMLElement>('.mds-hero-headline-diff');
      if (!name || !diff) {
        setDiffBelow((was) => (was === false ? was : false));
        return;
      }
      const forced = diff.style.flexBasis;
      diff.style.flexBasis = 'auto';
      // عناصر السطر الواحد تتمركز عمودياً فتختلف قممها قليلاً (الاسم 30
      // والفرق 23 في صندوق 32) — القياس تقاطع عمودي: الفرق في سطر الاسم
      // إذا تداخلت بيوته، ولفّه يرميه تحته بلا تداخل.
      const n = name.getBoundingClientRect();
      const d = diff.getBoundingClientRect();
      // jsdom بلا محرك تخطيط: كل البيوت صفرية فلا تُقاس — البطل كما هو.
      const below = n.height === 0 && d.height === 0
        ? false
        : d.top >= n.bottom - 2 || d.bottom <= n.top + 2;
      diff.style.flexBasis = forced;
      setDiffBelow((was) => (was === below ? was : below));
    };
    check();
    // خطوط الشبكة (روبيك/بلكس) تكتمل بعد أول تخطيط، وعروض النصوص العربية
    // بالخط البديل أعرض — بلا إعادة القياس يعلق «الفرق تحت» من قياس
    // البديل و360 تعرض 230 بدل 192. يعاد الفحص حين تكتمل الخطوط.
    (document as Document & { fonts?: { ready?: Promise<void> } }).fonts?.ready
      ?.then(() => check())
      .catch(() => {});
    if (typeof ResizeObserver === 'undefined') return; // jsdom
    const ro = new ResizeObserver(check);
    ro.observe(el);
    if (typeof MutationObserver === 'undefined') return; // jsdom
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style'],
    });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [headline, direction, label]);
  // §2.2/§5 (القرار 85): the hero's own value below zero carries the
  // badge (ف11: the TOTAL below zero shows «−» and the badge; a fund
  // below zero while the total is positive leaves the dark card clean).
  const heroBelowZero =
    !status &&
    !hidden &&
    typeof value === 'string' &&
    (value.trim().startsWith('-') || value.trim().startsWith('−'));
  const classes = [
    'mds-hero-surface',
    status ? 'mds-hero-surface--status' : '',
    headline ? 'mds-hero-surface--headline' : '',
    headline && !shownActions.length ? 'mds-hero-surface--no-actions' : '',
    headline && direction ? 'mds-hero-surface--with-diff' : '',
    split ? 'mds-hero-surface--split' : '',
    profit ? 'mds-hero-surface--profit' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="hero-surface"
      aria-busy={loading || undefined}
      {...rest}
    >
      {headline ? (
        /* ============================================================
         * لوحة المؤشرات §2.1/§2.4 — ترتيب القسم 2 حرفياً: الاسم والفرق
         * والعين، فالرقم والمصدر، فخط التراكوتا (ما يبقى من الارتفاع)،
         * فالفاصل، فالزران (إن وجدا). التحميل (§2.2): الاسم ظاهر
         * والفرق والمصدر غائبان ومكان التراكوتا محجوز والفاصل ظاهر
         * والزران يعملان — فلا شيء يتحرك.
         * ========================================================== */
        <>
          <div
            className="mds-hero-headline"
            ref={headlineRow}
            data-diff-below={diffBelow ? 'on' : undefined}
          >
            <span className="mds-hero-headline-name mds-type-title-section">{label}</span>
            {loading || !direction ? null : (
              <span className="mds-hero-headline-diff mds-type-caption">
                {direction}
              </span>
            )}
            {!status ? (
              <AmountVisibilityToggle
                className="mds-hero-toggle"
                tone="on-anchor"
                onChange={onChange}
              />
            ) : null}
          </div>
          {loading ? (
            <>
              <p className="mds-hero-amount mds-hero-amount--headline">
                <Skeleton variant="hero" />
              </p>
              <span
                className="mds-hero-headline-spark mds-hero-headline-spark--placeholder"
                aria-hidden="true"
              />
            </>
          ) : (
            <>
              <p className="mds-hero-amount mds-hero-amount--headline">
                <span
                  className="mds-hero-visual"
                  key={swapped ? 'hidden' : 'shown'}
                  aria-hidden={swapped || undefined}
                >
                  <span
                    className={[
                      'mds-hero-value-swap',
                      valueSwap.n !== null ? 'mds-value-swap' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    {...valueSwap.attrs}
                  >
                    {valueSwap.n !== null ? (
                      <span
                        className="mds-value-swap-old"
                        key={`o${valueSwap.n}`}
                      >
                        <HeroValue value={valueSwap.from ?? undefined} />
                      </span>
                    ) : null}
                    <span
                      className="mds-value-swap-new"
                      key={`n${valueSwap.n ?? 0}`}
                    >
                      <HeroValue value={value} />
                    </span>
                    {valueSwap.n !== null ? (
                      <span
                        className="mds-value-swap-flash"
                        key={`f${valueSwap.n}`}
                      />
                    ) : null}
                  </span>
                  {trailing && value !== undefined ? (
                    <span className="mds-hero-unit">{trailing}</span>
                  ) : null}
                </span>
                {debt ? (
                  <button
                    type="button"
                    className={[
                      'mds-hero-source',
                      isPressed ? 'mds-hero-source--pressed' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    data-ds-exempt=""
                    {...pressProps}
                  >
                    {debt}
                  </button>
                ) : null}
                {swapped ? (
                  <span className="mds-visually-hidden">
                    {getMoneyTexts().hidden}
                  </span>
                ) : null}
              </p>
              {draft ? (
                <HeroSparkline values={draft} fill baseline={draftScale} previous={trend?.previous.filter((v): v is number => v !== null)} />
              ) : (
                <span className="mds-hero-headline-spark" aria-hidden="true" />
              )}
            </>
          )}
          <span className="mds-hero-divider" aria-hidden="true" />
          {shownActions.length ? (
            <div
              className="mds-hero-actions"
              role="group"
              aria-label={t('hero.shortcutsSr')}
            >
              {shownActions.map((action) => (
                <HeroActionButton key={action.label} action={action} />
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <>
          <header className="mds-hero-header">
            <span className="mds-hero-label">{label}</span>
            {/* §5 (القرار 85): «تحت الصفر» في سطر «رصيدك» قبل زر الإخفاء —
                automatic from the VALUE (توضيح 8: the badge follows it,
                never a seed constant) and gone with the hiding (§6). The
                dark card's NUMBER stays white either way (§2.6): the badge
                speaks, the digits never color there. */}
            {heroBelowZero ? (
              <StatusBadge tone="problem" label={t('money.badgeBelowZero')} />
            ) : null}
            {/* §2.2.1 (ج5): the toggle rides AMOUNTS only — the status hero
                (words) carries none. */}
            {!status ? (
              <AmountVisibilityToggle
                className="mds-hero-toggle"
                tone="on-anchor"
                onChange={onChange}
              />
            ) : null}
          </header>
          {loading ? (
            /* §2.2's states (ج5): the SAME surface, with a skeleton for the
                value (size.skeleton-hero) and for one line — the real value
                never joins the page while loading, and the region is
                aria-busy (23.17). */
            <>
              <p className="mds-hero-amount">
                <Skeleton variant="hero" />
              </p>
              <p className="mds-hero-line">
                <Skeleton variant="caption" />
              </p>
              {profit ? (
                /* د2: the chart's place is kept while loading (7: «هيكل بشكل
                   كل بطاقة») — the same box, no drawing, and the row under it
                   carries no amount. */
                <>
                  <div className="mds-hero-profit-chart mds-hero-profit-chart--placeholder" aria-hidden="true" />
                  <div className="mds-hero-profit-axis mds-type-micro">
                    <span>{t('dateWord.today')}</span>
                  </div>
                </>
              ) : null}
            </>
          ) : (
            <>
              <p className="mds-hero-amount">
                {/* The key remounts the visual on every shown/hidden swap so the
                quick cross-fade of 23.22 replays (like Money); while hidden the
                visual is silent and the screen reader gets the phrase. */}
                {status ? (
                  /* ج5 (§2.2): the status words at title-screen (28/36/600) in
                  on-anchor — words, no cents split, no glyph, no drop. */
                  <span className="mds-hero-visual" key="status">
                    <span className="mds-hero-value mds-hero-value--status">
                      {value}
                    </span>
                  </span>
                ) : (
                  <span
                    className="mds-hero-visual"
                    key={swapped ? 'hidden' : 'shown'}
                    aria-hidden={swapped || undefined}
                  >
                    <span
                      className={[
                        'mds-hero-value-swap',
                        valueSwap.n !== null ? 'mds-value-swap' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      {...valueSwap.attrs}
                    >
                      {valueSwap.n !== null ? (
                        <span
                          className="mds-value-swap-old"
                          key={`o${valueSwap.n}`}
                        >
                          <HeroValue value={valueSwap.from ?? undefined} profit={profit} unit={trailing} />
                        </span>
                      ) : null}
                      <span
                        className="mds-value-swap-new"
                        key={`n${valueSwap.n ?? 0}`}
                      >
                        <HeroValue value={value} profit={profit} unit={trailing} />
                      </span>
                      {valueSwap.n !== null ? (
                        <span
                          className="mds-value-swap-flash"
                          key={`f${valueSwap.n}`}
                        />
                      ) : null}
                    </span>
                    {/* 4-dashboard §4.1 (د2): the profit card's unit rides
                        inside the value (it follows the fitted number). */}
                    {trailing && value !== undefined && !profit ? (
                      <span className="mds-hero-unit">{trailing}</span>
                    ) : null}
                  </span>
                )}
                {swapped ? (
                  <span className="mds-visually-hidden">
                    {getMoneyTexts().hidden}
                  </span>
                ) : null}
              </p>
              {profit || direction || debt ? (
                /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
                on-anchor-secondary), then « · », then the source link
                (caption-strong 13/20/600 on-anchor, underline) at the line's
                end. */
                <p className="mds-hero-line">
                  {direction ? (
                    <span className="mds-hero-diff">{direction}</span>
                  ) : null}
                  {direction && debt ? (
                    <span className="mds-hero-line-sep" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  {debt ? (
                    <button
                      type="button"
                      className={[
                        'mds-hero-source',
                        isPressed ? 'mds-hero-source--pressed' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      data-ds-exempt=""
                      {...pressProps}
                    >
                      {debt}
                    </button>
                  ) : null}
                </p>
              ) : null}
              {profit ? (
                /* 4-dashboard §4.1 (ROUND-FIX د2): the large line, then under it
                   «اليوم» at the right, the previous period's key between, and
                   the start date at the left (12/16, on-anchor-secondary). The
                   key shows with its line only (5.2: no previous period, no
                   faint line). No digit rides the drawing, so it stays when
                   the amounts are hidden (D02). */
                <>
                  <div className="mds-hero-profit-chart">
                    {draft && draft.length > 0 ? <ProfitLine values={draft} previous={trend?.previous} /> : null}
                  </div>
                  <div className="mds-hero-profit-axis mds-type-micro">
                    <span>{t('dateWord.today')}</span>
                    {trend && trend.previous.some((v) => v !== null) ? (
                      <span className="mds-hero-profit-key">
                        <i className="mds-hero-profit-key-line" aria-hidden="true" />
                        {trend.label}
                      </span>
                    ) : null}
                    {start ? <span className="mds-hero-profit-start">{IsolatedText({ text: start })}</span> : null}
                  </div>
                </>
              ) : draft ? (
                <HeroSparkline values={draft} baseline={draftScale} previous={trend?.previous.filter((v): v is number => v !== null)} />
              ) : null}
              {split ? (
                /* ROUND-FIX B4 (design-kit/4-dashboard §4.1), moved to the
                   card's END by د2: «دخل وخرج» — the period's IN and OUT in
                   two columns (one column when they do not fit): the word,
                   the number and its change ratio BESIDE the number; the
                   ratio is always white here and leaves with hidden amounts
                   (D02). Money carries the hidden bullets. */
                <div className="mds-hero-split">
                  {(['in', 'out'] as const).map((side) => (
                    <div className="mds-hero-split-cell" key={side}>
                      <span className="mds-hero-split-label mds-type-caption">
                        {side === 'in' ? getMoneyTexts().inWord : getMoneyTexts().outWord}
                      </span>
                      <div className="mds-hero-split-row">
                        <Money size="section" value={split[side].value} whole={split[side].whole} />
                        {split[side].change && !hidden ? (
                          <span className="mds-hero-split-change mds-type-caption-strong">{split[side].change}</span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </>
          )}
        </>
      )}
    </section>
  );
}
