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
 *   at number-lg (the «1,250,000.125 د» case of 23.8).
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { usePress } from '../../lib/use-press';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { getMoneyTexts, t } from '../../i18n/ar';
import { tokens } from '../../tokens/tokens';
import { SparklineSvg, type SparkBaseline } from '../../lib/sparkline';
import { amountComparable, useValueSwap } from '../../motion/use-value-swap';
import { AmountVisibilityToggle } from '../AmountVisibilityToggle/index';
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

function HeroValue({ value }: { value?: string }) {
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
  // A14's follow-up (REPORT-B, the second agent's note): at font 200% the
  // SAME value also does not fit — the measured live case was 392px wide
  // inside a 360 screen. 23.8's own rule decides by FIT, not by char
  // count: the drop engages whenever the run does not fit at the hero
  // size. The measurer is TRANSIENT: it is created inside the layout
  // effect, read, and removed synchronously — the settled DOM never
  // carries it, so it never joins the page's logical text (the ds-bidi
  // scan reads per-character rects of the settled row; a persistent
  // hidden measurer's digits concatenated with the real value's and
  // broke the numeric run's order — measured, both engines), and the
  // comparison runs after every render (the 100/200% key re-render
  // included), independent of the applied class so the decision never
  // loops.
  const [wide, setWide] = useState(false);
  const hostRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    // The AVAILABLE width is the amount block's own box (the visual is a
    // shrink-to-fit inline-flex — it always wraps the content, so it can
    // never be the fit's judge).
    const host = hostRef.current;
    const box = host?.closest('.mds-hero-amount') ?? host?.parentElement;
    if (!box || !host) return;
    // The transient measurer: the same digits at the hero size, out of
    // the flow and invisible, attached only for the width read.
    const m = document.createElement('span');
    m.className = 'mds-hero-value-measure mds-hero-value mds-type-display-hero';
    m.setAttribute('aria-hidden', 'true');
    m.dir = 'ltr';
    m.textContent = glyph !== null ? glyph : `${whole}${cents}`;
    // 7c (the repair round, item 7 / font 200%): the UNIT rides the
    // measurement — 2.2's «القيمة» is the number WITH its unit, and the
    // drop to number-lg engages when the whole LINE does not fit at the
    // hero size. Before, the digits alone decided: a value whose digits
    // fit while digits+unit did not kept the huge hero size and the unit
    // dropped alone under it (the measured live case: a 7-glyph value at
    // 200% — 280px digits + 20px unit against a 288px box). The clone is
    // read-only DOM: the settled tree keeps the real unit alone (the
    // transient-measurer contract the closure round locked).
    const unit = host.parentElement?.querySelector(':scope > .mds-hero-unit');
    if (unit) m.appendChild(unit.cloneNode(true));
    host.appendChild(m);
    const doesNotFit = m.offsetWidth > box.clientWidth + 1;
    m.remove();
    setWide((was) => (was === doesNotFit ? was : doesNotFit));
  });
  const dropped = long || wide;
  const sizeClass = dropped
    ? 'mds-hero-value--lg mds-number-lg'
    : 'mds-hero-value--hero mds-type-display-hero';
  return (
    <span ref={hostRef} className={`mds-hero-value ${sizeClass}`}>
      {/* The transient measurer lives only inside the layout effect (see
          above) — the settled DOM carries the real value alone. */}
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
      {missing ? <span className="mds-visually-hidden">{t('money.ariaMissing')}</span> : null}
    </span>
  );
}

function HeroSparkline({
  values,
  fill = false,
  baseline,
}: {
  values: readonly number[];
  fill?: boolean;
  baseline?: SparkBaseline;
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
  return (
    <span
      ref={span}
      className={
        'mds-hero-sparkline' + (fill ? ' mds-hero-headline-spark' : '')
      }
      aria-hidden="true"
    >
      <SparklineSvg
        values={values}
        hidden={hidden}
        height={fill ? liveHeight : tokens.size['hero-sparkline-height']}
        fullWidth
        baseline={baseline}
        lineClassName="mds-hero-sparkline-line"
        dotClassName="mds-hero-sparkline-dot"
        dotSize={tokens.size['chart-now-point']}
      />
    </span>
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
  debt,
  draft,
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
                <HeroSparkline values={draft} fill baseline={draftScale} />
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
                )}
                {swapped ? (
                  <span className="mds-visually-hidden">
                    {getMoneyTexts().hidden}
                  </span>
                ) : null}
              </p>
              {direction || debt ? (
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
              {draft ? <HeroSparkline values={draft} baseline={draftScale} /> : null}
            </>
          )}
        </>
      )}
    </section>
  );
}
