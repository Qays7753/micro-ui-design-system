/**
 * ChartBars — the vertical bars chart (BATCH2-SPECS §8.1 + §8.2 +
 * MANAGE 3.12).
 *
 * - 2–12 slots (the slot = 288 ÷ count at 320; flex proportions in
 *   CSS); the bar's height is its share of the range — geometry from
 *   the values, like the sparkline's path (never a displayed number).
 * - Negative values (§8.2): the zero line rides its real position, the
 *   negative bar draws BELOW it in status-problem-fg with its far-end
 *   rounded, and its written value under the bar with «−». The LATEST
 *   bar carries chart-highlight-negative; no brand-signal anywhere
 *   (ق1 of 8.2).
 * - MANAGE 3.12: an incomplete bar has NO fill, an outline alone
 *   (size.incomplete-stroke, brand-data) with the usual radii; the
 *   legend (the stroked square + «بيانات غير مكتملة») shows ONLY when
 *   an incomplete bar exists (ق2). Its screen reader reads «<الفترة>،
 *   <القيمة>، بيانات غير مكتملة».
 * - The touch scrub (23.13 / §8.0): a drag on the plot highlights the
 *   bar under the finger (chart-scrub) with the value badge above it;
 *   the release restores. The first appearance rides motion.growth
 *   staggered once; updates after it are motion.fade (ق-ر4: no growth
 *   replay on data change — no remount, CSS runs the growth once).
 * - Screen reader: role="img" — its label arrives from the app through
 *   aria-label (the summary sentence, §8.0 item قارئ الشاشة).
 */
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { Money } from '../Money/index';
import type { ChartBarItem, ChartBarsProps } from './ChartBars.types';
import { ChartTitle, axisCeiling, keepInside, labelHidden, labelModeFor } from '../../lib/chart-kit';
import './ChartBars.css';

/** The slot's share of the plot height, as a percentage string. */
function barHeight(value: number, min: number, max: number): string {
  const span = Math.max(max - min, 1);
  const h = Math.abs(value) / span;
  return `${(h * 100).toFixed(2)}%`;
}

export function ChartBars({
  label,
  title: heading,
  total,
  change,
  tone = 'up',
  note,
  items,
  latest: latestProp,
  best,
  previous,
  axis = false,
  hidden = false,
  count = false,
  className,
  id,
  style,
  ref,
  ...rest
}: ChartBarsProps) {
  const plot = useRef<HTMLDivElement>(null);
  const badgeIn = useRef<HTMLSpanElement>(null);
  const badgeEl = useRef<HTMLSpanElement>(null);
  const [scrub, setScrub] = useState<number | null>(null);
  /* 4-dashboard §4.4 (ROUND-FIX د3): on the axis chart the pressed day KEEPS
     its badge after the finger leaves (D05: «الضغط على يوم يظهر شارة داكنة»
     — a radio in the approved model); a second press on the same day clears
     it. The other charts keep 23.13's scrub (the release restores). */
  const [selected, setSelected] = useState<number | null>(null);
  const [labelMode, setLabelMode] = useState<'all' | 'alternate' | 'ends'>('all');
  // The 8.0 re-check, callable from the touch path too («والباقي عند اللمس»).
  const recheckLabels = useRef<() => void>(() => {});

  const values = items.map((d) => d.value);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  /* 4-dashboard §4.4 (ROUND-FIX ب4): with the previous period or the axis,
     the scale takes the previous bars too, and the axis tops it with a
     rounded figure (axisCeiling) so the tallest bar stays under the line. */
  const prevValues = (previous ?? []).map((v) => (typeof v === 'number' && v > 0 ? v : 0));
  const showPrevious = previous !== undefined;
  const showAxis = axis && !items.some((d) => d.value < 0);
  const top = showAxis
    ? axisCeiling(Math.max(max, ...prevValues, 0))
    : Math.max(max, ...prevValues);
  const span = Math.max(max - min, 1);
  // The zero line's real offset from the plot's top (§8.2).
  const zeroOffset = min < 0 ? `${((max - 0) / span) * 100}%` : '100%';
  const anyNegative = min < 0;
  // §8.0 «الأحدث»: the app designates the latest point (a week chart's
  // TODAY is not always the last slot — the owner's phone review); a
  // closed series keeps the last item as its own latest.
  const latest =
    typeof latestProp === 'number' && latestProp >= 0 && latestProp < items.length
      ? latestProp
      : items.length - 1;
  const anyIncomplete = items.some((d) => d.incomplete);

  // 3.12: a week label too long for its slot — only the FIRST and LAST
  // labels stay; the rest arrive at the touch (the scrub badge). The
  // check re-runs on resize (VISUAL-REVIEW-B item 20): the mount-time
  // check alone missed a root-font change applied after mount (the lab's
  // 200% wave measured all seven labels still clipping).
  useLayoutEffect(() => {
    const el = plot.current;
    if (!el || items.length < 2) return;
    const slots = el.querySelectorAll<HTMLElement>('.mds-chart-bars-label');
    if (slots.length < 3) return;
    // check() re-queries from the LIVE plot ref every time: the garden
    // re-renders between mount and a later zoom, and a captured node goes
    // detached (its scrollWidth collapses) — the old capture measured a
    // dead tree and the state never moved (VISUAL-REVIEW-B item 20's
    // recorded mystery — this re-query is the fix).
    const check = () => {
      const live = plot.current;
      if (!live) return;
      const liveSlots = live.querySelectorAll<HTMLElement>('.mds-chart-bars-label');
      const slot = liveSlots[0];
      if (!slot) return;
      /* خ3: الصفحة الإضافية للأولى والأخيرة صارت أوسع من خانتها، فقياس
         الاتساع يبقى على خانة الأصل (parentElement) — النص يتسع في
         خانته أم لا، لا في صندوقه الموسع. */
      const slotBox = slot.parentElement as HTMLElement | null;
      if (!slotBox) return;
      /* R4/3 (ROUND-FIX ب4): the WIDEST text decides (the months 10, 11
         and 12 are wider than 1–9 — measuring the first slot alone left
         them piled on each other at 200%); every text stays in the DOM
         (the hidden ones invisible, still measurable) so the widest is
         never lost behind the mode it caused. */
      const widest = Array.from(live.querySelectorAll<HTMLElement>('.mds-chart-bars-label-text')).reduce(
        (w, text) => Math.max(w, text.scrollWidth),
        0,
      );
      if (!widest) return;
      setLabelMode(labelModeFor(widest, slotBox.clientWidth));
    };
    recheckLabels.current = check;
    check();
    /* ROUND-FIX د6 (webkit): the mount-time measure can run before the web
       font is applied or before a zoomed page has re-laid its far content
       out (the fallback's narrower digits said «fits»); once the fonts are
       ready and once more after the first frame the texts are measured
       again. */
    document.fonts?.ready.then(check).catch(() => undefined);
    const settle = window.setTimeout(check, 600);
    if (typeof ResizeObserver === 'undefined') return; // jsdom
    // Watch the TEXT box (its caption line height doubles with the root
    // font) AND the document's inline style: a post-mount zoom leaves the
    // plot's box unchanged, and the lab and the app both zoom by setting
    // documentElement.style.fontSize — the mutation is the reliable
    // trigger, the text box covers layout-driven reflows.
    if (typeof MutationObserver === 'undefined') return; // jsdom
    // The lab and the app both zoom by setting documentElement.style
    // .fontSize — that mutation is the reliable trigger, and check()
    // re-queries the live plot, so no captured node can go stale.
    /* ROUND-FIX د6 (webkit): the mutation arrives BEFORE the engine has
       re-laid the text out at the new size — a synchronous measure read
       the OLD widths and the days stayed clipped; the re-check waits two
       frames (the lab and the app zoom by the root font, never per frame). */
    let frame = 0;
    let timer = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(check);
      });
      /* webkit lays the zoomed text out later than two frames: one more
         re-check once the fonts and the layout have settled. */
      timer = window.setTimeout(check, 400);
      document.fonts?.ready.then(check).catch(() => undefined);
    };
    const mo = new MutationObserver(later);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    /* A chart mounted before it is laid out (a lazily shown section measures
       every text at 0) re-checks when its plot gets a box (webkit). */
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      mo.disconnect();
      ro.disconnect();
    };
  }, [items]);

  /* خ92 (قرار المالك 2027-01-02): شارة اللمس داخل الشاشة عند الطرفين —
     محتوى الشارة أوسع من خانة العمود الذي تظهر فوقه، فتُقاس بعد كل ظهور
     أو انتقال وتُزاح (خاصية translate فوق تمركزها) حتى تدخل كاملة داخل
     صندوق الرسم. في نمط المحور الحبة الداكنة هي الشارة نفسها فتُزاح
     كلها؛ في الباقي يُزاح غلاف المحتوى. */
  useLayoutEffect(() => {
    const box = plot.current;
    if (!box) return;
    if (scrub === null && !(showAxis && selected !== null)) return;
    if (hidden) return;
    const el = showAxis ? badgeEl.current : badgeIn.current;
    if (!el) return;
    keepInside(el, box);
  }, [scrub, selected, hidden, showAxis, items, count, labelMode]);

  const scrubFrom = (clientX: number) => {
    recheckLabels.current();
    const el = plot.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = (clientX - r.left) / r.width;
    const idx = Math.min(items.length - 1, Math.max(0, Math.floor(ratio * items.length)));
    setScrub(idx);
  };

  /* خ5 (لوحة §3.8): مع إخفاء المبالغ لا يبقى أي رقم في اسم قارئ
     الشاشة — الأسماء وحدها (والعلامة الدالة على النقص إن وُجدت).
     الأرقام قِيَم مالية، ومن يعرفها يعرف هامش الربح (البند 14). */
  const srName = items
    .map((d, i) =>
      [
        d.label,
        hidden ? '' : String(d.value),
        showPrevious && prevValues[i] > 0 && !hidden ? t('chart.srPrevious', { value: String(prevValues[i]) }) : '',
        d.incomplete ? t('chart.incompleteSr') : '',
      ]
        .filter(Boolean)
        .join(t('sr.listSeparator')),
    )
    .join(t('sr.listSeparator'));

  /* The old sentence title stays the bare chart's; a `title` draws the
     approved dashboard card instead (4.4). */
  const sentenceTitle =
    heading === undefined && label !== undefined && label !== null ? <ChartTitle label={label} /> : null;
  const titleWords = typeof heading === 'string' ? `${heading}. ` : typeof label === 'string' ? `${label}. ` : '';
  const headingId = useId();
  /* The plot (the slots), drawn once: alone, or inside the axis body. */
  const plotBox = (
      <div
        ref={plot}
        className={'mds-chart-bars-plot' + (showAxis ? ' mds-chart-bars-plot--axis' : '')}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          scrubFrom(e.clientX);
        }}
        onPointerMove={(e) => {
          if (scrub !== null) scrubFrom(e.clientX);
        }}
        onPointerUp={() => {
          if (showAxis) setSelected((was) => (scrub !== null && was !== scrub ? scrub : null));
          setScrub(null);
        }}
        onPointerCancel={() => setScrub(null)}
      >
        {/* خ2: خط الصفر داخل غلاف منطقة الرسم وحدها (ارتفاع الأعمدة
            بلا حزام التسميات) فلا ينزل عن قاعدتها. */}
        {anyNegative || showAxis ? (
          <span className="mds-chart-bars-area" aria-hidden="true">
            {anyNegative ? <span className="mds-chart-bars-zero" style={{ insetBlockStart: zeroOffset }} /> : null}
            {/* 4-dashboard §4.4: المحور — ثلاثة خطوط خفيفة: القاعدة والنصف والأعلى. */}
            {showAxis
              ? ['0%', '50%', '100%'].map((at) => <span key={at} className="mds-chart-bars-grid" style={{ insetBlockStart: at }} />)
              : null}
          </span>
        ) : null}
        {items.map((d: ChartBarItem, i) => (
          <span
            key={d.label}
            className="mds-chart-bars-slot"
            data-ds-scrub={scrub === i || undefined}
            data-ds-label={i === 0 ? 'first' : i === latest ? 'latest' : undefined}
          >
            {d.value < 0 ? (
              /* §8.2: the negative bar hangs FROM the zero line downward —
                 its zone starts at the zero line (insetBlockStart =
                 zeroOffset) and spans to the plot bottom; the bar grows
                 from the zone's top (transform-origin: top). The zone is
                 the full slot, so barHeight's % resolves against the slot
                 and the proportions match the positive bars.
                 خ4: العمود السالب الناقص حدّ بلا تعبئة كما الموجب — */
              <span className="mds-chart-bars-barzone">
                <span
                  className={[
                    'mds-chart-bars-bar',
                    'mds-chart-bars-bar--negative',
                    i === latest ? 'mds-chart-bars-bar--latest-negative' : '',
                    i === best ? 'mds-chart-bars-bar--best' : '',
                    d.incomplete ? 'mds-chart-bars-bar--incomplete' : '',
                    scrub === i ? 'mds-chart-bars-bar--scrub' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ blockSize: barHeight(d.value, min, top), insetBlockStart: zeroOffset }}
                />
              </span>
            ) : (
              /* §8.2: positive bars stand ON the zero line when negatives
                 exist — the zone's bottom edge sits at (100% − zeroOffset)
                 from the slot bottom, i.e. exactly at the zero line. The
                 old code passed zeroOffset itself, which lifted the bars
                 (73%) above the line (27%) by the whole positive area. */
              <span className="mds-chart-bars-barzone">
                {/* 4-dashboard §4.4 (ROUND-FIX ب4): عمود الفترة الماضية خلف
                    عمود اليوم — أعرض بلون surface-edge، على القاعدة نفسها. */}
                {showPrevious && prevValues[i] > 0 ? (
                  <span
                    className="mds-chart-bars-previous"
                    style={{
                      blockSize: barHeight(prevValues[i], min, top),
                      insetBlockEnd: anyNegative ? `calc(100% - ${zeroOffset})` : '0%',
                    }}
                  />
                ) : null}
                <span
                  className={[
                    'mds-chart-bars-bar',
                    i === latest ? (anyNegative ? 'mds-chart-bars-bar--latest-negative' : 'mds-chart-bars-bar--latest') : '',
                    i === best ? 'mds-chart-bars-bar--best' : '',
                    d.incomplete ? 'mds-chart-bars-bar--incomplete' : '',
                    scrub === i ? 'mds-chart-bars-bar--scrub' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{
                    blockSize: barHeight(d.value, min, top),
                    insetBlockEnd: anyNegative ? `calc(100% - ${zeroOffset})` : '0%',
                  }}
                />
              </span>
            )}
            {(scrub === i || (showAxis && selected === i)) && !hidden ? (
              <span className="mds-chart-bars-badge" ref={badgeEl}>
                {/* خ92: المحتوى في غلاف واحد يُقاس ويُزاح حتى لا يخرج من
                    الرسم عند الطرفين (المحتوى أوسع من خانة العمود). */}
                <span className="mds-chart-bars-badge-in" ref={badgeIn}>
                  {/* البند 5 من 1.2: حين يعرض المحور القصير تسمية الشارة
                      اللمسية تعرض الاسم الكامل («22/11/2026 – 28/11/2026»)
                      كما في §3.5: «اللمس يُظهر قيمة العمود» كاملة — وبلا
                      قصير تبقى الشارة المبلغ وحده كما كانت. */}
                  {d.shortLabel ? (
                    <span className="mds-chart-bars-badge-label mds-type-caption">{d.label}</span>
                  ) : null}
                  {/* القرار 85 §2.7: the touched/beside value takes its color from
                      the §2.4 table with NO sign — a loss bar reads red
                      (the label beside it names it), a profit bar green.
                      خ92: مع `count` الرقم عدد لا مبلغ — يُكتب بلا «د»
                      وبلا لون مال (Money whole بلا وحدة). */}
                  {count ? (
                    <Money value={Math.abs(d.value)} size="md" whole unit="none" />
                  ) : (
                    <Money value={Math.abs(d.value)} direction={d.value < 0 ? 'loss' : 'in'} size="md" whole={showAxis} />
                  )}
                  {/* 4-dashboard §4.4: الشارة تعرض الماضي تحت قيمة اليوم. */}
                  {showPrevious && prevValues[i] > 0 ? (
                    <span className="mds-chart-bars-badge-previous mds-type-caption">
                      {t('chart.previousShort')} <Money value={prevValues[i]} size="inherit" whole={showAxis} unit={showAxis || count ? 'none' : undefined} />
                    </span>
                  ) : null}
                </span>
              </span>
            ) : null}
            {/* خ4 (لوحة §3.8) + البند 6 من 1.2: القيمة المكتوبة من
                دالة المكتبة (79ز: «−35.000 د» لا «−35») فوق العمود تحت
                خط الصفر، ولا تُكتب البتة حين يزيد عدد الأعمدة على 6
                (تظهر عند اللمس) — والدرع يقيها الإخفاء كما البقية. */}
            {d.value < 0 && !hidden && i !== best && items.length <= 6 ? (
              <span
                className="mds-chart-bars-negative-value"
                style={{ insetBlockEnd: `calc(100% - ${zeroOffset} + var(--mds-space-4))` }}
              >
                {/* §2.7: «الخسارة تحت الخط وبالأحمر» — the written value
                    above a below-zero bar rides the loss red, unsigned.
                    خ92: مع `count` يُكتب بلا «د». */}
                {count ? (
                  <Money value={Math.abs(d.value)} size="md" whole unit="none" />
                ) : (
                  <Money value={Math.abs(d.value)} direction="loss" size="md" />
                )}
              </span>
            ) : null}
            <span className="mds-chart-bars-label">
              {/* R4/3: a hidden label keeps its text in the DOM (invisible,
                  still measurable — the widest text decides the mode). */}
              <span
                className={['mds-chart-bars-label-text mds-type-caption', labelHidden(labelMode, i, latest) ? 'mds-chart-bars-label-text--off' : '']
                  .filter(Boolean)
                  .join(' ')}
              >
                {/* R3 (check 21): the axis date («23/11») isolated LTR.
                    البند 5 من 1.2: القصير تحت المحور، والكامل لقارئ
                    الشاشة (srName أعلاه) ولشارة اللمس. */}
                {IsolatedText({ text: d.shortLabel ?? d.label })}
              </span>
            </span>
          </span>
        ))}
      </div>

  );

  const chart = (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
          'mds-chart-bars',
          labelMode === 'alternate' ? 'mds-chart-bars--labels-alternate' : labelMode === 'ends' ? 'mds-chart-bars--labels-ends' : '',
          showPrevious ? 'mds-chart-bars--previous' : '',
          showAxis ? 'mds-chart-bars--axis' : '',
          className,
        ]
        .filter(Boolean)
        .join(' ')}
      role="img"
      aria-label={titleWords + srName}
      data-ds-check="chart-bars"
      {...rest}
    >
      {showAxis ? (
        /* 4-dashboard §4.4 (ROUND-FIX د3): on the axis chart the numbers live
           in their OWN column beside the plot (30 + 8, at its end) — the three
           grid lines span the plot alone, so no line crosses a number (D05:
           «ثلاثة خطوط خفيفة، وأرقامها يساراً»). Before, both shared the plot's
           box and the lines ran under the digits. */
        <div className="mds-chart-bars-body">
          {plotBox}
          <span className="mds-chart-bars-axis" aria-hidden="true">
            {/* D02: hidden amounts leave the axis column empty — the lines
                stay, the figures go (no «•••» on the axis). */}
            {hidden
              ? null
              : [top, top / 2, 0].map((v) => (
                  <span key={v} className="mds-chart-bars-axis-number">
                    <Money value={v} whole unit="none" size="inherit" />
                  </span>
                ))}
          </span>
        </div>
      ) : (
        plotBox
      )}
      {anyIncomplete ? (
        <span className="mds-chart-bars-legend">
          <span className="mds-chart-bars-legend-swatch" aria-hidden="true" />
          <span className="mds-chart-bars-legend-text mds-type-caption">{t('chart.incomplete')}</span>
        </span>
      ) : null}
      {/* 4-dashboard §4.4: مفتاح الفترتين — هذه الأيام بلون السلسلة،
          والفترة الماضية بـsurface-edge. */}
      {showPrevious ? (
        <span className="mds-chart-bars-legend">
          <span className="mds-chart-bars-legend-swatch mds-chart-bars-legend-swatch--series" aria-hidden="true" />
          <span className="mds-chart-bars-legend-text mds-type-caption">{t('chart.thisPeriod')}</span>
          <span className="mds-chart-bars-legend-swatch mds-chart-bars-legend-swatch--previous" aria-hidden="true" />
          <span className="mds-chart-bars-legend-text mds-type-caption">{t('chart.previousPeriod')}</span>
        </span>
      ) : null}
    </div>
  );

  if (heading === undefined) {
    return (
      <>
        {sentenceTitle}
        {chart}
      </>
    );
  }
  /* 4.4 (D01): the card and its head — the title with the headline number
     under it, and the period's difference with its line at the other end;
     the two columns centre against each other. */
  return (
    <section className="mds-chart-kit-card mds-chart-bars-card" aria-labelledby={headingId}>
      <div className="mds-chart-bars-head">
        <div className="mds-chart-bars-start">
          <h2 id={headingId} className="mds-chart-kit-title">
            {IsolatedText({ text: heading })}
          </h2>
          {total !== undefined ? <div className="mds-chart-bars-total">{total}</div> : null}
        </div>
        {change !== undefined || note !== undefined ? (
          <div className="mds-chart-bars-end">
            {change !== undefined ? (
              <div className={['mds-chart-bars-change mds-type-caption', tone === 'down' ? 'mds-chart-bars-change--down' : ''].filter(Boolean).join(' ')}>
                {change}
              </div>
            ) : null}
            {note !== undefined ? <div className="mds-chart-bars-note mds-type-caption">{note}</div> : null}
          </div>
        ) : null}
      </div>
      {chart}
    </section>
  );
}
