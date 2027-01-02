import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChartLine } from './ChartLine';

const YEAR = Array.from({ length: 12 }, (_, i) => ({
  label: `${11 - i}/2025`,
  value: 900 + i * 120 + (i % 3) * 40,
}));

describe('ChartLine (BATCH2-SPECS §8.4)', () => {
  it('ق1: fewer than 12 points never renders (the app draws bars)', () => {
    const { container } = render(
      <ChartLine items={Array.from({ length: 11 }, (_, i) => ({ label: String(i), value: i }))} />,
    );
    expect(container.querySelector('.mds-chart-line')).toBeNull();
  });

  it('renders the line, the area, and the endpoint dot for 12 points', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    expect(container.querySelector('.mds-chart-line-stroke')).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-area')).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-dot')).not.toBeNull();
  });

  it('four x labels at most, from the latest (§8.4)', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    expect(container.querySelectorAll('.mds-chart-line-label').length).toBeLessThanOrEqual(4);
  });

  it('the scrub: a drag shows the point value badge; the release restores (23.13)', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 320 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 80, pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-scrub-dot')).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-badge')).not.toBeNull();
    fireEvent.pointerUp(plot, { pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-scrub-dot')).toBeNull();
    expect(container.querySelector('.mds-chart-line-badge')).toBeNull();
  });

  it('hidden: the badge hides, the line stays (§8.0 المخفية)', () => {
    const { container } = render(<ChartLine items={YEAR} hidden />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 320 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 100, pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-badge')).toBeNull();
    expect(container.querySelector('.mds-chart-line-stroke')).not.toBeNull();
  });
});

describe('ChartLine time direction (4-dashboard §3, ROUND-FIX د1)', () => {
  it('the OLDEST point is at the LEFT edge and the NEWEST — the endpoint dot — at the right; a rising series climbs to the right', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const points = (container.querySelector('.mds-chart-line-stroke') as SVGPolylineElement)
      .getAttribute('points')!
      .split(' ')
      .map((p) => p.split(',').map(Number));
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    expect(xs[0]).toBeLessThan(xs[xs.length - 1]);
    // Every step moves right: x grows with the index (no mirror anywhere).
    xs.forEach((x, i) => { if (i) expect(x).toBeGreaterThan(xs[i - 1]); });
    // The values grow with the index, so the line climbs: y shrinks to the right.
    expect(ys[ys.length - 1]).toBeLessThan(ys[0]);
    // MICRO-ADMIN-C: the dot is drawn over the svg, by the same place.
    const dot = container.querySelector('.mds-chart-line-dot') as HTMLElement;
    expect(parseFloat(dot.style.insetInlineStart)).toBeCloseTo((1 - xs[xs.length - 1] / 320) * 100, 1);
  });

  it('the touch reads the point under the finger from the LEFT: a press at the right edge names the NEWEST value', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 320 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 319, pointerId: 1 });
    const badge = container.querySelector('.mds-chart-line-badge') as HTMLElement;
    expect(badge.textContent).toContain(String(YEAR[YEAR.length - 1].value));
    // The badge is placed from the RIGHT by the complement of the svg's x (the
    // newest point is at the right edge: ~0 from it).
    expect(parseFloat(badge.style.insetInlineStart)).toBeLessThan(2);
    fireEvent.pointerUp(plot, { pointerId: 1 });
    fireEvent.pointerDown(plot, { clientX: 1, pointerId: 2 });
    const first = container.querySelector('.mds-chart-line-badge') as HTMLElement;
    expect(first.textContent).toContain(String(YEAR[0].value));
    expect(parseFloat(first.style.insetInlineStart)).toBeGreaterThan(98);
  });

  it('the OLDEST label hugs the LEFT edge and the NEWEST the right; a middle label is placed by the complement of its x', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const labels = [...container.querySelectorAll<HTMLElement>('.mds-chart-line-label')];
    const start = labels.find((l) => l.classList.contains('mds-chart-line-label--start'))!;
    const end = labels.find((l) => l.classList.contains('mds-chart-line-label--end'))!;
    expect(start.textContent).toBe(YEAR[0].label);
    expect(start.style.insetInlineEnd).toBe('0px');
    expect(end.textContent).toBe(YEAR[YEAR.length - 1].label);
    expect(end.style.insetInlineStart).toBe('0px');
    const middle = labels.find((l) => !l.classList.contains('mds-chart-line-label--start') && !l.classList.contains('mds-chart-line-label--end'));
    if (middle) expect(parseFloat(middle.style.insetInlineStart)).toBeGreaterThan(30);
  });
});

describe('ChartLine — الدفعة ج من لوحة الإدارة', () => {
  const xy = (s: string) => s.trim().split(/[\sLM]+/).filter((p) => p.includes(',')).map((p) => p.split(',').map(Number));
  const gap = YEAR.concat(YEAR).map((d, i) => ({ label: `${i}`, value: i >= 8 && i <= 10 ? null : d.value }));

  it('التلوين يتبع الخط: ينزل تحت أول نقطة، ويمر بنقاط الخط نفسها، ويعود تحت آخرها', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const line = xy(container.querySelector('.mds-chart-line-stroke')!.getAttribute('points')!);
    const area = xy(container.querySelector('.mds-chart-line-area')!.getAttribute('d')!.replace('Z', ''));
    expect(area.slice(1, -1)).toEqual(line);
    expect(area[0][0]).toBe(line[0][0]);
    expect(area[area.length - 1][0]).toBe(line[line.length - 1][0]);
    expect(area[0][1]).toBe(area[area.length - 1][1]);
  });

  it('النقطة خارج الرسم الذي يتمدد، فتبقى دائرة', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    expect(container.querySelector('svg .mds-chart-line-dot')).toBeNull();
    expect(container.querySelector('svg circle')).toBeNull();
    expect(container.querySelector('.mds-chart-line-dot')).not.toBeNull();
  });

  it('القيمة غير المعروفة تقطع الخط وتلوينه، ولا تُرسم صفراً، وشارتها «—»', () => {
    const { container } = render(<ChartLine items={gap} />);
    expect(container.querySelectorAll('.mds-chart-line-stroke')).toHaveLength(2);
    expect(container.querySelectorAll('.mds-chart-line-area')).toHaveLength(2);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 230 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 90, pointerId: 1 });
    expect(container.querySelector('.mds-chart-line-badge')!.textContent).toBe('—');
    expect(container.querySelector('.mds-chart-line-scrub-dot')).toBeNull();
  });

  it('آخر قيمة غير معروفة: النقطة على آخر معروف، والاسم المقروء «غير معروف»', () => {
    const items = YEAR.concat(YEAR).map((d, i) => ({ label: `${i}`, value: i >= 22 ? null : d.value }));
    const { container } = render(<ChartLine items={items} />);
    const x = 5 + (21 / 23) * 310;
    expect(parseFloat((container.querySelector('.mds-chart-line-dot') as HTMLElement).style.insetInlineStart)).toBeCloseTo((1 - x / 320) * 100, 1);
    expect(container.querySelector('.mds-chart-line')!.getAttribute('aria-label')).toContain('غير معروف');
    expect(container.querySelector('.mds-chart-line')!.getAttribute('aria-label')).not.toContain('null');
  });

  it('كلها صفر: خط مستوٍ. وكلها غير معروفة: لا خط ولا نقطة', () => {
    const { container, rerender } = render(<ChartLine items={YEAR.map((d) => ({ ...d, value: 0 }))} />);
    const ys = xy(container.querySelector('.mds-chart-line-stroke')!.getAttribute('points')!).map((p) => p[1]);
    expect(new Set(ys).size).toBe(1);
    rerender(<ChartLine items={YEAR.map((d) => ({ ...d, value: null }))} />);
    expect(container.querySelector('.mds-chart-line-stroke')).toBeNull();
    expect(container.querySelector('.mds-chart-line-dot')).toBeNull();
  });

  it('المبالغ مخفية: لا رقم في الاسم المقروء', () => {
    const { container } = render(<ChartLine items={YEAR} hidden />);
    expect(container.querySelector('.mds-chart-line')!.getAttribute('aria-label')).not.toContain(String(YEAR[11].value));
  });

  it('التواريخ: تتسع كلها، أو الطرفان، أو الطرفان على سطرين', () => {
    const width = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
    const room = vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(320);
    const mode = () => render(<ChartLine items={YEAR} />).container.querySelector('.mds-chart-line-labels')!.className;
    expect(mode()).toBe('mds-chart-line-labels');
    room.mockReturnValue(290);
    expect(mode()).toContain('--ends');
    room.mockReturnValue(190);
    expect(mode()).toContain('--stacked');
    width.mockRestore();
    room.mockRestore();
  });

  it('خ92: مع count الرقم عدد لا مبلغ — الشارة بلا «د» وبلا كسور', () => {
    const { container } = render(<ChartLine items={YEAR} count />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 230 }) as DOMRect;
    fireEvent.pointerDown(plot, { clientX: 220, pointerId: 1 });
    const money = container.querySelector('.mds-chart-line-badge .mds-money') as HTMLElement;
    expect(money).not.toBeNull();
    expect(container.querySelector('.mds-chart-line-badge .mds-money-unit')).toBeNull();
    expect(money.textContent).not.toContain('.');
  });

  it('خ92: الشارة لا تخرج من الرسم عند أول تاريخ — keepInside يزيحها', () => {
    const { container } = render(<ChartLine items={YEAR} />);
    const plot = container.querySelector('.mds-chart-line-plot') as HTMLElement;
    plot.getBoundingClientRect = () => ({ left: 0, width: 230 }) as DOMRect;
    // تظهر الشارة أولاً ثم يُزوَّر مقياسها: عند أول تاريخ نصفها خارج الرسم
    fireEvent.pointerDown(plot, { clientX: 220, pointerId: 1 });
    const badge = container.querySelector('.mds-chart-line-badge') as HTMLElement;
    badge.getBoundingClientRect = () => ({ left: -60, right: 20, width: 80 }) as DOMRect;
    fireEvent.pointerMove(plot, { clientX: 4, pointerId: 1 });
    expect(badge.style.translate).toBe('60px'); // CSSOM يوحّد «60px 0»
    // في وسط الرسم: لا إزاحة
    badge.getBoundingClientRect = () => ({ left: 100, right: 180, width: 80 }) as DOMRect;
    fireEvent.pointerMove(plot, { clientX: 140, pointerId: 1 });
    expect(badge.style.translate).toBe('');
  });

});