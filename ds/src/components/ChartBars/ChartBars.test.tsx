import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar, t } from '../../i18n/ar';
import { ChartBars } from './ChartBars';

const DAYS = [
  { label: '23/11', value: 120 },
  { label: '24/11', value: 200 },
  { label: '25/11', value: 90 },
  { label: '26/11', value: 310 },
  { label: '27/11', value: 260 },
  { label: '28/11', value: 180 },
  { label: '29/11', value: 240 },
];

describe('ChartBars (BATCH2-SPECS §8.1/8.2 + MANAGE 3.12)', () => {
  it('renders one bar per item with the axis labels (§8.1)', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    expect(container.querySelectorAll('.mds-chart-bars-bar').length).toBe(7);
    expect(screen.getByText('26/11')).not.toBeNull();
  });

  it('the latest bar carries chart-highlight (§8.1 colors)', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    const bars = container.querySelectorAll('.mds-chart-bars-bar');
    expect(bars[6].className).toContain('mds-chart-bars-bar--latest');
    expect(bars[0].className).not.toContain('mds-chart-bars-bar--latest');
  });

  it('the app designates the latest point (Part 3, the owner\'s phone review): a week chart marks TODAY even mid-array; an out-of-range designation falls back to the last item', () => {
    // TODAY = Friday (index 5) inside the seven-day week: the terracotta
    // must sit on ITS name, never blindly on the week's final slot.
    const { container } = render(<ChartBars items={DAYS} latest={5} />);
    const bars = container.querySelectorAll('.mds-chart-bars-bar');
    expect(bars[5].className).toContain('mds-chart-bars-bar--latest');
    expect(bars[6].className).not.toContain('mds-chart-bars-bar--latest');
    // a malformed designation never crashes the chart: the closed series'
    // own last item stays the latest.
    const fb = render(<ChartBars items={DAYS} latest={99} />);
    const fbBars = fb.container.querySelectorAll('.mds-chart-bars-bar');
    expect(fbBars[6].className).toContain('mds-chart-bars-bar--latest');
  });

  it('§8.2: negatives draw BELOW the zero line in problem color with «−»', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: 'أسبوع 1', value: 40 },
          { label: 'أسبوع 2', value: 85 },
          { label: 'أسبوع 3', value: -35 },
          { label: 'أسبوع 4', value: 60 },
        ]}
      />,
    );
    expect(container.querySelector('.mds-chart-bars-zero')).not.toBeNull();
    const bars = container.querySelectorAll('.mds-chart-bars-bar');
    expect(bars[2].className).toContain('mds-chart-bars-bar--negative');
    /* خ4 (لوحة §3.8): القيمة المكتوبة من دالة المكتبة (79ز) — «−35.000 د»
       بثلاث خانات وفاصل، لا الرقم الخام «−35». */
    const negValue = container.querySelector('.mds-chart-bars-negative-value') as HTMLElement;
    expect(negValue).not.toBeNull();
    expect(negValue.textContent).toContain('35.000');
    expect(negValue.textContent).not.toBe('−35');
    expect(bars[3].className).toContain('mds-chart-bars-bar--latest-negative');
  });

  it('خ4: العمود السالب الناقص حدّ بلا تعبئة كما الموجب (المواصفة §3.8)', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: 'أ', value: 40 },
          { label: 'ب', value: -35, incomplete: true },
        ]}
      />,
    );
    const negBar = container.querySelector('.mds-chart-bars-bar--negative') as HTMLElement;
    expect(negBar.className).toContain('mds-chart-bars-bar--incomplete');
  });

  it('البند 6 من 1.2: القيمة السالبة لا تُكتب فوق العمود حين يزيد العدد على 6 — وتُكتب عند 6 فأقل', () => {
    const six = render(
      <ChartBars
        items={[
          { label: '1', value: 10 },
          { label: '2', value: 10 },
          { label: '3', value: 10 },
          { label: '4', value: 10 },
          { label: '5', value: 10 },
          { label: '6', value: -35 },
        ]}
      />,
    );
    expect(six.container.querySelector('.mds-chart-bars-negative-value')).not.toBeNull();
    six.unmount();
    const seven = render(
      <ChartBars
        items={[
          { label: '1', value: 10 },
          { label: '2', value: 10 },
          { label: '3', value: 10 },
          { label: '4', value: 10 },
          { label: '5', value: 10 },
          { label: '6', value: 10 },
          { label: '7', value: -35 },
        ]}
      />,
    );
    expect(seven.container.querySelector('.mds-chart-bars-negative-value')).toBeNull();
  });

  it('خ5: مع إخفاء المبالغ لا رقم في اسم قارئ الشاشة — الأسماء وحدها', () => {
    const { container } = render(
      <ChartBars
        hidden
        items={[
          { label: 'أسبوع الأول', value: 40 },
          { label: 'أسبوع الثاني', value: -35, incomplete: true },
        ]}
      />,
    );
    const root = container.querySelector('[role="img"]') as HTMLElement;
    expect(root.getAttribute('aria-label')).not.toMatch(/\d/);
    expect(root.getAttribute('aria-label')).toContain('أسبوع الأول');
    expect(root.getAttribute('aria-label')).toContain('أسبوع الثاني');
  });

  it('خ2/خ3: خط الصفر داخل غلاف منطقة الرسم، والتسميات تحت منطقة الرسم لا داخله', () => {
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    // غلاف منطقة الرسم: ارتفاع الأعمدة بلا حزام التسميات
    const areaBlock = css.split('.mds-chart-bars-area {')[1]?.split('}')[0] ?? '';
    expect(areaBlock).toContain('calc(var(--mds-size-chart-height) - var(--mds-size-chart-label-height))');
    // الخانة بارتفاع منطقة الرسم نفسها
    const slotBlock = css.split('.mds-chart-bars-slot {')[1]?.split('\n}')[0] ?? '';
    expect(slotBlock).toContain('calc(var(--mds-size-chart-height) - var(--mds-size-chart-label-height))');
    // التسمية تحت منطقة الرسم (أعلى التسمية = أسفل المنطقة)
    const labelBlock = css.split('.mds-chart-bars-label {')[1]?.split('}')[0] ?? '';
    expect(labelBlock).toContain('inset-block-start: 100%');
    // الأولى والأخيرة تمتدان إلى داخل الرسم فلا تقص عند الإطار
    expect(css).toContain('.mds-chart-bars-slot:first-child .mds-chart-bars-label');
    expect(css).toContain('.mds-chart-bars-slot:last-child .mds-chart-bars-label');
    const { container } = render(
      <ChartBars items={[{ label: 'أ', value: 40 }, { label: 'ب', value: -35 }]} />,
    );
    const area = container.querySelector('.mds-chart-bars-area') as HTMLElement;
    expect(area.querySelector('.mds-chart-bars-zero')).not.toBeNull();
  });

  it('خ1: عرض العمود من نسبة الرمز (bar-width-ratio) بسقف bar-max-width، لا رمز مفقود', () => {
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    const barBlock = css.split('.mds-chart-bars-bar {')[1]?.split('\n}')[0] ?? '';
    expect(barBlock).toContain('calc(var(--mds-quality-bar-width-ratio) * 100%)');
    expect(barBlock).toContain('max-inline-size: var(--mds-size-bar-max-width)');
    // الرمز المفقود الذي كان يقرؤه المكوّن لم يعد موجوداً
    expect(css).not.toContain('size-chart-bar-max');
  });

  it('q1 of 8.2: no brand-signal color with negative data', () => {
    const { container } = render(
      <ChartBars items={[{ label: 'أ', value: 5 }, { label: 'ب', value: -3 }]} />,
    );
    expect(container.querySelector('.mds-chart-bars-bar--negative')).not.toBeNull();
    // the stylesheet maps the negative bar to the problem color — never
    // brand-signal (the negative-block check)
    const css = readFileSync('src/components/ChartBars/ChartBars.css', 'utf-8');
    const negativeBlock = css.slice(css.indexOf('.mds-chart-bars-bar--negative'));
    expect(negativeBlock).toContain('status-problem-fg');
    expect(negativeBlock).not.toContain('brand-signal');
  });

  it('MANAGE 3.12 q1: the incomplete bar renders with the outline class', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: 'أ', value: 5 },
          { label: 'ب', value: 3, incomplete: true },
        ]}
      />,
    );
    const bar = container.querySelectorAll('.mds-chart-bars-bar')[1];
    expect(bar.className).toContain('mds-chart-bars-bar--incomplete');
  });

  it('MANAGE 3.12 q2: the legend shows ONLY with an incomplete bar', () => {
    const { container, rerender } = render(<ChartBars items={DAYS} />);
    expect(container.querySelector('.mds-chart-bars-legend')).toBeNull();
    rerender(<ChartBars items={[{ label: 'أ', value: 5 }, { label: 'ب', value: 3, incomplete: true }]} />);
    expect(container.querySelector('.mds-chart-bars-legend')).not.toBeNull();
    expect(screen.getByText(ar['chart.incomplete'].text)).not.toBeNull();
  });

  it('the sr name reads the incomplete triple (3.12 item 3)', () => {
    render(<ChartBars items={[{ label: '22/11', value: 5 }, { label: 'ب', value: 3, incomplete: true }]} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('aria-label')).toContain('بيانات غير مكتملة');
  });

  it('the scrub: a drag highlights the bar and its value badge (23.13)', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    const rect = { left: 0, width: 288 } as DOMRect;
    plot.getBoundingClientRect = () => rect;
    fireEvent.pointerDown(plot, { clientX: 200, pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-bar--scrub')).not.toBeNull();
    expect(container.querySelector('.mds-chart-bars-badge')).not.toBeNull();
    fireEvent.pointerUp(plot, { pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-bar--scrub')).toBeNull();
    expect(container.querySelector('.mds-chart-bars-badge')).toBeNull();
  });

  it('hidden: the badge and the written negative value hide (§8.0 hidden)', () => {
    const { container } = render(
      <ChartBars items={[{ label: 'أ', value: 5 }, { label: 'ب', value: -3 }]} hidden />,
    );
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 50, pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-badge')).toBeNull();
    expect(container.querySelector('.mds-chart-bars-negative-value')).toBeNull();
  });
});

describe('ChartBars shortLabel (لوحة المؤشرات §1.2 البند 5 / §3.5)', () => {
  it('the axis shows the SHORT label while the screen reader and the touch badge keep the full one', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: '22/11/2026 – 28/11/2026', shortLabel: '22/11', value: 120 },
          { label: '29/11/2026 – 05/12/2026', shortLabel: '29/11', value: 200 },
        ]}
      />,
    );
    // المحور يحمل القصير
    const texts = Array.from(container.querySelectorAll('.mds-chart-bars-label-text'));
    expect(texts.map((t) => t.textContent)).toEqual(['22/11', '29/11']);
    // وقارئ الشاشة يحمل الكامل
    const root = container.querySelector('[role="img"]') as HTMLElement;
    expect(root.getAttribute('aria-label')).toContain('22/11/2026 – 28/11/2026');
    expect(root.getAttribute('aria-label')).toContain('29/11/2026 – 05/12/2026');
  });

  it('the touch badge prepends the FULL label when the axis carries the short one', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: '22/11/2026 – 28/11/2026', shortLabel: '22/11', value: 120 },
          { label: '29/11/2026 – 05/12/2026', shortLabel: '29/11', value: 200 },
        ]}
      />,
    );
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 25, pointerId: 1 });
    const badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    expect(badge).not.toBeNull();
    expect(badge.textContent).toContain('22/11/2026 – 28/11/2026');
    expect(badge.textContent).toContain('120');
  });

  it('without shortLabel the axis and the badge keep the label as it was', () => {
    const { container } = render(
      <ChartBars items={[{ label: '23/11', value: 120 }, { label: '24/11', value: 200 }]} />,
    );
    const texts = Array.from(container.querySelectorAll('.mds-chart-bars-label-text'));
    expect(texts.map((t) => t.textContent)).toEqual(['23/11', '24/11']);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 100 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 25, pointerId: 1 });
    const badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    expect(badge.textContent).not.toContain('23/11'); // بلا قصير: المبلغ وحده
  });
});


describe('ChartBars القرار 85 (§2.7/§8)', () => {
  it('the WRITTEN below-zero value rides the loss red, unsigned (§2.7)', () => {
    const { container } = render(
      <ChartBars items={[{ label: 'أ', value: 3 }, { label: 'ب', value: -2 }]} />,
    );
    const neg = container.querySelector('.mds-chart-bars-negative-value .mds-money--loss');
    expect(neg).not.toBeNull();
    expect(neg?.textContent).not.toContain('−');
    // jsdom's zero-width plot cannot light the touch badge (the scrub ratio
    // divides by the rect) — the touch value's meaning mapping is asserted
    // at the source: §2.7 «لونه من الجدول بلا إشارة» — loss red / in green.
    const src = readFileSync(join(__dirname, 'ChartBars.tsx'), 'utf8');
    expect(src).toContain("direction={d.value < 0 ? 'loss' : 'in'}");
  });
});

describe('ChartBars — the written loss value is never covered (ROUND-FIX A2, R4/1)', () => {
  // The measured defect (probe-a2-loss, both engines, 360/320 × 100%/200%):
  // «35.000 د» is wider than its slot, rests over the neighbours' bars at
  // the zero line, and the later slot painted over it — 3 of 6 sample
  // points (the digit ends and «د») were under a bar at 100%, 4 at 200%.
  // The fix is CSS (a stacking layer above the bars + the surface behind
  // the digits); jsdom cannot paint, so the contract is locked at the
  // source and the behavioural proof rides probe-a2-loss.py.
  it('the loss value sits on layer.sticky above the bars and carries the surface behind its digits', () => {
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-chart-bars-negative-value {'));
    const block = rule.slice(0, rule.indexOf('}'));
    expect(block).toContain('z-index: var(--mds-layer-sticky)');
    const pill = css.slice(css.indexOf('.mds-chart-bars-negative-value .mds-money {'));
    expect(pill.slice(0, pill.indexOf('}'))).toContain('background-color: var(--mds-color-surface)');
  });
});

describe('ChartBars — the title is never clamped (ROUND-FIX B5, R4/2)', () => {
  it('`label` renders the answer as the head line ABOVE the chart, before the img in the document', () => {
    // The review's picture (lib-review/4 §2): the answer title was cut
    // after two lines on the 200% font («…أعـ…»). The chart now owns its
    // title (lib/chart-kit ChartTitle): one block, no clamp.
    const { container } = render(<ChartBars label="مبيعات الأسبوع: 1,400 د، أعلى يوم الخميس" items={DAYS} />);
    expect(container.querySelector('.mds-chart-title')?.textContent).toBe('مبيعات الأسبوع: 1,400 د، أعلى يوم الخميس');
    expect(container.querySelector('[role="img"]')?.getAttribute('aria-label')?.startsWith('مبيعات الأسبوع: 1,400 د، أعلى يوم الخميس. ')).toBe(true);
    // the title comes BEFORE the chart in the document
    expect(container.firstElementChild?.classList.contains('mds-chart-title')).toBe(true);
    // without a label nothing precedes the chart and its words are unchanged
    const plain = render(<ChartBars items={DAYS} />);
    expect(plain.container.querySelector('.mds-chart-title')).toBeNull();
    expect(plain.container.firstElementChild?.getAttribute('role')).toBe('img');
  });
});

describe('ChartBars axis labels — a number shows and the next hides (ROUND-FIX B4, R4/3)', () => {
  it('a label wider than its slot but narrower than two shows every other one, the first and the latest kept', () => {
    const textW = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollWidth');
    const slotW = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
    Object.defineProperty(HTMLElement.prototype, 'scrollWidth', { configurable: true, get: () => 60 });
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => 42 });
    try {
      const { container } = render(
        <ChartBars items={[10, 20, 30, 40, 50, 60, 70].map((v, i) => ({ label: `2${i}/11`, value: v }))} />,
      );
      const all = Array.from(container.querySelectorAll('.mds-chart-bars-label-text'));
      // shown: the first (even like the latest 6), 2, 4 and the latest; 1, 3, 5 hide
      const shown = all.filter((t) => !t.classList.contains('mds-chart-bars-label-text--off')).map((t) => t.textContent);
      expect(shown).toEqual(['20/11', '22/11', '24/11', '26/11']);
      // the hidden ones keep their text in the DOM (still measurable)
      expect(all.filter((t) => t.classList.contains('mds-chart-bars-label-text--off')).map((t) => t.textContent)).toEqual(['21/11', '23/11', '25/11']);
      expect(container.querySelector('.mds-chart-bars')?.className).toContain('mds-chart-bars--labels-alternate');
    } finally {
      if (textW) Object.defineProperty(HTMLElement.prototype, 'scrollWidth', textW);
      if (slotW) Object.defineProperty(HTMLElement.prototype, 'clientWidth', slotW);
    }
  });

  it('in the alternate mode the visible label may run over its hidden neighbour (never clipped)', () => {
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-chart-bars--labels-alternate .mds-chart-bars-label-text'));
    const body = rule.slice(0, rule.indexOf('}'));
    expect(rule).toContain(':not(.mds-chart-bars-label-text--off)');
    expect(body).toContain('max-inline-size: none');
    expect(body).toContain('overflow: visible');
    const off = css.slice(css.indexOf('.mds-chart-bars-label-text--off {'));
    expect(off.slice(0, off.indexOf('}'))).toContain('visibility: hidden');
  });
});


describe('ChartBars previous and axis (ROUND-FIX B4, 4-dashboard §4.4)', () => {
  const days = [
    { label: 'سبت', value: 85 },
    { label: 'أحد', value: 120 },
    { label: 'إثنين', value: 64 },
  ];
  const previous = [92, 88, null];

  it('previous draws a wider bar behind each day (none for a null), the legend names both periods, the reader hears the previous value', () => {
    const { container } = render(<ChartBars items={days} previous={previous} />);
    const root = container.querySelector('.mds-chart-bars') as HTMLElement;
    expect(root.classList.contains('mds-chart-bars--previous')).toBe(true);
    const behind = container.querySelectorAll('.mds-chart-bars-previous');
    expect(behind).toHaveLength(2);
    const texts = Array.from(container.querySelectorAll('.mds-chart-bars-legend-text')).map((t) => t.textContent);
    expect(texts).toEqual([t('chart.thisPeriod'), t('chart.previousPeriod')]);
    expect(root.getAttribute('aria-label')).toContain('والفترة الماضية 92');
    expect(root.getAttribute('aria-label')).not.toContain('والفترة الماضية null');
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    const rule = css.slice(css.indexOf('.mds-chart-bars-previous {'));
    expect(rule.slice(0, rule.indexOf('}'))).toContain('inline-size: var(--mds-size-chart-bar-previous)');
    expect(rule.slice(0, rule.indexOf('}'))).toContain('background-color: var(--mds-color-surface-edge)');
    const bar = css.slice(css.indexOf('.mds-chart-bars--previous .mds-chart-bars-bar {'));
    expect(bar.slice(0, bar.indexOf('}'))).toContain('inline-size: var(--mds-size-chart-bar)');
  });

  it('axis numbers the base, the honest half and a rounded top above the tallest bar of both periods; three lines; none under a loss', () => {
    const { container, rerender } = render(<ChartBars items={days} previous={previous} axis />);
    const numbers = Array.from(container.querySelectorAll('.mds-chart-bars-axis-number')).map((n) => n.textContent ?? '');
    expect(numbers[0]).toContain('200');
    expect(numbers[1]).toContain('100');
    expect(numbers[2]).toContain('0');
    expect(container.querySelectorAll('.mds-chart-bars-grid')).toHaveLength(3);
    expect(container.querySelector('.mds-chart-bars-plot')?.className).toContain('mds-chart-bars-plot--axis');
    expect(container.querySelector('.mds-chart-bars-axis')?.getAttribute('aria-hidden')).toBe('true');
    rerender(<ChartBars items={[...days, { label: 'ثلاثاء', value: -35 }]} axis />);
    expect(container.querySelector('.mds-chart-bars-axis')).toBeNull();
    expect(container.querySelectorAll('.mds-chart-bars-grid')).toHaveLength(0);
  });

  it('the touch badge carries the previous value under the value', () => {
    const { container } = render(<ChartBars items={days} previous={previous} />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 300 }) as DOMRect;
    // RTL: the first slot (previous 92) sits at the inline start — the right
    fireEvent.pointerDown(plot, { clientX: 50, pointerId: 1 });
    const badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    expect(badge.querySelector('.mds-chart-bars-badge-previous')?.textContent).toContain('92');
  });
});

describe('ChartBars time direction (4-dashboard §3, ROUND-FIX د1)', () => {
  it('the OLDEST slot sits on the LEFT and the NEWEST on the right: row-reverse on the RTL page, DOM order (the reader\'s order) unchanged, no mirror', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    const slots = [...container.querySelectorAll('.mds-chart-bars-slot')];
    expect(slots[0].textContent).toContain('23/11');
    expect(slots[6].textContent).toContain('29/11');
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    expect(css).toMatch(/\.mds-chart-bars-plot\s*\{[^}]*flex-direction:\s*row-reverse/);
    expect(css).not.toMatch(/scaleX\(-1\)/);
  });

  it('the touch reads the slot under the finger from the LEFT: the first fifth of the plot is the OLDEST bar', () => {
    const { container } = render(<ChartBars items={DAYS} />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 280 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 20, pointerId: 1 });
    const slot = container.querySelector('[data-ds-scrub]') as HTMLElement;
    expect(slot.querySelector('.mds-chart-bars-label-text')?.textContent).toBe('23/11');
    expect(container.querySelector('.mds-chart-bars-badge')?.textContent).toContain('120');
    fireEvent.pointerMove(plot, { clientX: 270, pointerId: 1 });
    const last = container.querySelector('[data-ds-scrub]') as HTMLElement;
    expect(last.querySelector('.mds-chart-bars-label-text')?.textContent).toBe('29/11');
  });

  it('the edge labels keep their page toward the INSIDE: the first slot\'s runs right (inset-inline-start) and the last slot\'s left (inset-inline-end)', () => {
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    expect(css).toMatch(/\.mds-chart-bars-slot:first-child \.mds-chart-bars-label\s*\{[^}]*inset-inline-start:\s*calc\(-1 \* 100%\)/);
    expect(css).toMatch(/\.mds-chart-bars-slot:first-child \.mds-chart-bars-label\s*\{[^}]*justify-content:\s*flex-end/);
    expect(css).toMatch(/\.mds-chart-bars-slot:last-child \.mds-chart-bars-label\s*\{[^}]*inset-inline-end:\s*calc\(-1 \* 100%\)/);
    expect(css).toMatch(/\.mds-chart-bars-slot:last-child \.mds-chart-bars-label\s*\{[^}]*justify-content:\s*flex-start/);
    // The latest rule comes BEFORE the edge rules, so an edge slot keeps its edge page.
    const latest = css.indexOf("[data-ds-label='latest'] .mds-chart-bars-label");
    const first = css.indexOf('.mds-chart-bars-slot:first-child .mds-chart-bars-label');
    expect(latest).toBeGreaterThan(-1);
    expect(latest).toBeLessThan(first);
  });
});

describe('ChartBars — the approved axis chart (4-dashboard §4.4, ROUND-FIX د3, D05)', () => {
  const WEEK = [
    { label: 'سبت', value: 85 }, { label: 'أحد', value: 120 }, { label: 'إثنين', value: 64 },
    { label: 'ثلاثاء', value: 142 }, { label: 'أربعاء', value: 98 }, { label: 'خميس', value: 176 }, { label: 'اليوم', value: 131 },
  ];
  const PREV = [92, 88, 104, 96, 120, 130, 98];

  it('the axis numbers sit in their OWN column beside the plot — no grid line can cross them', () => {
    const { container } = render(<ChartBars items={WEEK} previous={PREV} axis />);
    const root = container.querySelector('.mds-chart-bars') as HTMLElement;
    expect(root.classList.contains('mds-chart-bars--axis')).toBe(true);
    const body = root.querySelector(':scope > .mds-chart-bars-body') as HTMLElement;
    expect(body).not.toBeNull();
    const plot = body.querySelector(':scope > .mds-chart-bars-plot') as HTMLElement;
    const axis = body.querySelector(':scope > .mds-chart-bars-axis') as HTMLElement;
    expect(plot).not.toBeNull();
    expect(axis).not.toBeNull();
    // The numbers are NOT inside the plot any more (the lines span the plot alone).
    expect(plot.querySelector('.mds-chart-bars-axis')).toBeNull();
    expect(axis.querySelectorAll('.mds-chart-bars-axis-number')).toHaveLength(3);
    expect(plot.querySelectorAll('.mds-chart-bars-grid')).toHaveLength(3);
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-body\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) var\(--mds-size-chart-axis-width\)/);
    expect(css).not.toMatch(/\.mds-chart-bars-plot--axis\s*\{[^}]*padding-inline-end/);
    // Without the axis there is no body: the plot stays the root's direct child.
    const plain = render(<ChartBars items={WEEK} />).container;
    expect(plain.querySelector('.mds-chart-bars-body')).toBeNull();
    expect(plain.querySelector('.mds-chart-bars > .mds-chart-bars-plot')).not.toBeNull();
  });

  it('D05 — the pressed day keeps its dark badge after the finger leaves; a second press on the same day clears it; a press on another day moves it', () => {
    const { container } = render(<ChartBars items={WEEK} previous={PREV} axis />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 280 }) as DOMRect;
    // Thursday = slot 5 → x 200..240.
    fireEvent.pointerDown(plot, { clientX: 220, pointerId: 1 });
    fireEvent.pointerUp(plot, { pointerId: 1 });
    let badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    expect(badge).not.toBeNull();
    expect(badge.closest('.mds-chart-bars-slot')?.querySelector('.mds-chart-bars-label-text')?.textContent).toBe('خميس');
    expect(badge.textContent).toContain('176');
    expect(badge.textContent).toContain('الماضي 130');
    // A second press on the same day clears it.
    fireEvent.pointerDown(plot, { clientX: 220, pointerId: 2 });
    fireEvent.pointerUp(plot, { pointerId: 2 });
    expect(container.querySelector('.mds-chart-bars-badge')).toBeNull();
    // A press on Sunday moves it there.
    fireEvent.pointerDown(plot, { clientX: 60, pointerId: 3 });
    fireEvent.pointerUp(plot, { pointerId: 3 });
    badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    expect(badge.closest('.mds-chart-bars-slot')?.querySelector('.mds-chart-bars-label-text')?.textContent).toBe('أحد');
  });

  it('the badge draws whole dinars and the previous line carries no unit («176 د»، «الماضي 130»)', () => {
    const { container } = render(<ChartBars items={WEEK} previous={PREV} axis />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 280 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 220, pointerId: 1 });
    fireEvent.pointerUp(plot, { pointerId: 1 });
    const badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    const moneys = Array.from(badge.querySelectorAll('.mds-money'));
    expect(moneys[0].textContent).not.toContain('.000');
    expect(moneys[0].textContent).toContain('176');
    expect(moneys[1].textContent).not.toContain('.000');
    expect(moneys[1].textContent).not.toContain('120 د');
    // The other charts keep the three decimals in their badge.
    const plain = render(<ChartBars items={WEEK} previous={PREV} />).container;
    const plainPlot = plain.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plainPlot.getBoundingClientRect = () => ({ left: 0, width: 280 }) as DOMRect;
    fireEvent.pointerDown(plainPlot, { clientX: 220, pointerId: 1 });
    expect(plain.querySelector('.mds-chart-bars-badge')?.textContent).toContain('176.000');
  });

  it('without the axis the release still restores the badge (23.13 unchanged for the other charts)', () => {
    const { container } = render(<ChartBars items={WEEK} />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 280 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 220, pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-badge')).not.toBeNull();
    fireEvent.pointerUp(plot, { pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-badge')).toBeNull();
  });

  it('the approved bars and days: brand-logo days at radius 5, the previous at 7, «اليوم» in the brand text colour, 12/16 days and digits', () => {
    render(<ChartBars items={WEEK} previous={PREV} axis />);
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-bar\s*\{[^}]*background-color:\s*var\(--mds-color-brand-logo\)/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-bar\s*\{[^}]*border-radius:\s*var\(--mds-radius-chart-bar\) var\(--mds-radius-chart-bar\) 0 0/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-bar--latest\s*\{[^}]*background-color:\s*var\(--mds-role-chart-highlight\)/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-previous\s*\{[^}]*var\(--mds-radius-chart-bar-previous\)/);
    expect(css).toMatch(/\[data-ds-label='latest'\] \.mds-chart-bars-label-text\s*\{[^}]*color:\s*var\(--mds-color-brand-signal-text\)/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-label-text\s*\{[^}]*font-size:\s*var\(--mds-type-micro-size\)/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-badge\s*\{[^}]*inset-block-start:\s*calc\(-1 \* var\(--mds-size-chart-badge-lift\)\)/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-badge\s*\{[^}]*background-color:\s*var\(--mds-color-text-primary\)/);
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-body\s*\{[^}]*margin-block-start:\s*calc\(var\(--mds-space-12\) \+ var\(--mds-space-14\)\)/);
  });
  it('لوحة المؤشرات 2.0 §4.4: مع title يصير الرسم بطاقة اللوحة برأسها المعتمد، وبلا title يبقى مجردداً', () => {
    const bare = render(<ChartBars items={WEEK} previous={PREV} axis />).container;
    expect(bare.querySelector('.mds-chart-kit-card')).toBeNull();
    expect(bare.querySelector('.mds-chart-bars')?.parentElement).toBe(bare);
    const { container } = render(
      <ChartBars title="مبيعات آخر 7 أيام" total={<span>816</span>} change={<span>12%</span>} note="117 د في اليوم" items={WEEK} previous={PREV} axis />,
    );
    const card = container.querySelector('.mds-chart-bars-card') as HTMLElement;
    expect(card.classList.contains('mds-chart-kit-card')).toBe(true);
    const heading = card.querySelector('h2') as HTMLElement;
    expect(heading.textContent).toBe('مبيعات آخر 7 أيام');
    expect(heading.className).toBe('mds-chart-kit-title');
    expect(card.getAttribute('aria-labelledby')).toBe(heading.id);
    expect(card.querySelector('.mds-chart-bars-total')?.textContent).toBe('816');
    expect(card.querySelector('.mds-chart-bars-change')?.textContent).toBe('12%');
    expect(card.querySelector('.mds-chart-bars-note')?.textContent).toBe('117 د في اليوم');
    expect(card.querySelector('.mds-chart-bars')?.getAttribute('aria-label')).toContain('مبيعات آخر 7 أيام.');
    // النقص بالأحمر، والمخفية بلا فرق ولا سطر.
    const down = render(<ChartBars title="ت" change={<span>3%</span>} tone="down" items={WEEK} />).container;
    expect(down.querySelector('.mds-chart-bars-change')?.classList.contains('mds-chart-bars-change--down')).toBe(true);
    const css = readFileSync(join(__dirname, 'ChartBars.css'), 'utf8');
    expect(css).toMatch(/\.mds-chart-bars-card > \.mds-chart-bars\s*\{[^}]*margin-block-start:\s*var\(--mds-space-16\)/);
    expect(css).toMatch(/\.mds-chart-bars-change--down\s*\{[^}]*color:\s*var\(--mds-role-money-below\)/);
    // المفتاح 12 تحت الأيام (فجوة الجذر 8 + 4) — D01.
    expect(css).toMatch(/\.mds-chart-bars--axis \.mds-chart-bars-legend\s*\{[^}]*margin-block-start:\s*var\(--mds-space-4\)/);
  });

  it('خ92: مع count الرقم عدد لا مبلغ — الشارة بلا «د»', () => {
    const { container } = render(
      <ChartBars
        items={[
          { label: 'أمس', value: 43 },
          { label: 'اليوم', value: 56 },
        ]}
        count
      />,
    );
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    fireEvent.pointerDown(plot, { clientX: 10, pointerId: 1 });
    const badge = container.querySelector('.mds-chart-bars-badge') as HTMLElement;
    expect(badge).not.toBeNull();
    // الرقم بلا وحدة «د» وبلا كسور — والمحتوى داخل غلاف واحد يُزاح (خ92)
    expect(badge.querySelector('.mds-money-unit')).toBeNull();
    expect(badge.querySelector('.mds-chart-bars-badge-in .mds-money')?.textContent).not.toContain('.');
    fireEvent.pointerUp(plot);
  });

  it('خ92: غلاف الشارة يُزاح حتى يدخل الرسم عند أول عمود وآخره', () => {
    const items = [
      { label: '22/11/2026', shortLabel: '22/11', value: 120 },
      { label: '29/11/2026', shortLabel: '29/11', value: 310 },
    ];
    /* قياس على مستوى النموذج: الشارة تُبنى من جديد مع كل عمود يلمسه
       الإصبع، فتعيين المقياس على عنصر واحد تفوّته. */
    const rect = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function mockRect(this: HTMLElement) {
        if (this.classList.contains('mds-chart-bars-badge-in')) return { left: -30, right: 90, width: 120 } as DOMRect;
        if (this.classList.contains('mds-chart-bars-plot')) return { left: 0, right: 300, width: 300 } as DOMRect;
        return { left: 0, right: 0, width: 0 } as DOMRect;
      });
    const { container } = render(<ChartBars items={items} />);
    const plot = container.querySelector('.mds-chart-bars-plot') as HTMLElement;
    fireEvent.pointerDown(plot, { clientX: 280, pointerId: 1 });
    expect(container.querySelector('.mds-chart-bars-badge-in')).not.toBeNull();
    // عند أول تاريخ نصف الشارة خارج الرسم (يسار الشاشة) — تُزاح داخلَه
    fireEvent.pointerMove(plot, { clientX: 6, pointerId: 1 });
    expect((container.querySelector('.mds-chart-bars-badge-in') as HTMLElement)!.style.translate).toBe('30px');
    // في وسط الرسم: لا إزاحة
    rect.mockImplementation(function mockRect2(this: HTMLElement) {
      if (this.classList.contains('mds-chart-bars-badge-in')) return { left: 100, right: 220, width: 120 } as DOMRect;
      if (this.classList.contains('mds-chart-bars-plot')) return { left: 0, right: 300, width: 300 } as DOMRect;
      return { left: 0, right: 0, width: 0 } as DOMRect;
    });
    fireEvent.pointerMove(plot, { clientX: 280, pointerId: 1 });
    expect((container.querySelector('.mds-chart-bars-badge-in') as HTMLElement)!.style.translate).toBe('');
    rect.mockRestore();
    fireEvent.pointerUp(plot);
  });

});