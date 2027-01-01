import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartRanked } from './ChartRanked';

const TOP5 = [
  { label: 'مخبز الأصيل للجملة', value: 1840 },
  { label: 'مؤسسة الخطيب للأقمشة', value: 1220 },
  { label: 'مطعم الديوان', value: 860 },
  { label: 'صيدلية النهر', value: 540 },
  { label: 'مكتبة الياسمين', value: 300 },
];

describe('ChartRanked (BATCH2-SPECS §8.3 + MANAGE 3.12)', () => {
  it('renders the name lines with the values; the first bar is brand-anchor', () => {
    const { container } = render(<ChartRanked items={TOP5} />);
    expect(screen.getByText('مخبز الأصيل للجملة')).not.toBeNull();
    expect(container.querySelectorAll('.mds-chart-ranked-bar').length).toBe(5);
    expect(container.querySelectorAll('.mds-chart-ranked-bar--first').length).toBe(1);
  });

  it('ق1: the name never clips (no ellipsis, the line grows)', () => {
    const { container } = render(<ChartRanked items={TOP5} />);
    const name = container.querySelector('.mds-chart-ranked-name') as HTMLElement;
    expect(name.textContent).toBe('مخبز الأصيل للجملة');
    // jsdom loads no stylesheet — the no-clip contract rides the CSS text
    // itself: the name wraps by words (ROUND-FIX د6: a name longer than
    // the line at 200% wraps, never runs past its card) and no
    // overflow/text-overflow rule ever clips it.
    const css = readFileSync('src/components/ChartRanked/ChartRanked.css', 'utf-8');
    const nameBlock = css.slice(css.indexOf('.mds-chart-ranked-name'), css.indexOf('}', css.indexOf('.mds-chart-ranked-name')));
    expect(nameBlock).toContain('white-space: normal');
    expect(nameBlock).toContain('overflow-wrap: anywhere');
    expect(nameBlock).not.toMatch(/overflow:\s*hidden|text-overflow/);
    expect(nameBlock).not.toContain('overflow:');
  });

  it('MANAGE 3.12: the optional second caption line rides its row', () => {
    render(
      <ChartRanked
        items={[{ label: 'قماش ساتان', value: 960, caption: '0.900 د للوحدة' }, { label: 'آخر', value: 100 }]}
      />,
    );
    expect(screen.getByText('0.900 د للوحدة')).not.toBeNull();
  });

  it('five at most: the rest renders the «الكل» action', () => {
    const { container } = render(
      <ChartRanked
        items={[...TOP5, { label: 'سادس', value: 90 }, { label: 'سابع', value: 80 }]}
        onPress={() => {}}
      />,
    );
    expect(container.querySelectorAll('.mds-chart-ranked-bar').length).toBe(5);
    expect(screen.getByText('الكل')).not.toBeNull();
  });

  it('hidden: the written values leave, the bars stay (§8.0 المخفية)', () => {
    const { container } = render(<ChartRanked items={TOP5} hidden />);
    expect(container.querySelector('.mds-chart-ranked-value')).toBeNull();
    expect(container.querySelectorAll('.mds-chart-ranked-bar').length).toBe(5);
  });

  it('خ5: مع إخفاء المبالغ لا يبقى رقم في اسم قارئ الشاشة (لوحة §3.8)', () => {
    const { container } = render(
      <ChartRanked items={[{ label: 'مخبز الأصيل', value: 1840 }, { label: 'مطعم الديوان', value: 860 }]} hidden />,
    );
    const root = container.querySelector('[role="img"]') as HTMLElement;
    expect(root.getAttribute('aria-label')).not.toMatch(/\d/);
    expect(root.getAttribute('aria-label')).toContain('مخبز الأصيل');
    // ظاهرة: القيم باقية في الاسم
    const { container: shown } = render(
      <ChartRanked items={[{ label: 'مخبز الأصيل', value: 1840 }, { label: 'مطعم الديوان', value: 860 }]} />,
    );
    expect((shown.querySelector('[role="img"]') as HTMLElement).getAttribute('aria-label')).toContain('1840');
  });
});


describe('ChartRanked القرار 85 (§2.4)', () => {
  it('direction colors the WRITTEN value alone; the bars keep the identity colors', () => {
    const { container } = render(
      <ChartRanked
        items={[
          { label: 'فستان سهرة', value: 480, direction: 'in' },
          { label: 'تقصير بنطال', value: 100 },
        ]}
      />,
    );
    const values = container.querySelectorAll('.mds-chart-ranked-value .mds-money');
    expect(values[0]?.classList.contains('mds-money--in')).toBe(true);
    expect(values[1]?.classList.contains('mds-money--in')).toBe(false);
  });
});

describe('ChartRanked — the title is never clamped (ROUND-FIX B5, R4/2)', () => {
  it('`label` renders the answer as the head line ABOVE the chart, before the img in the document', () => {
    // The review's picture (lib-review/4 §2): the answer title was cut
    // after two lines on the 200% font («…أعـ…»). The chart now owns its
    // title (lib/chart-kit ChartTitle): one block, no clamp.
    const { container } = render(<ChartRanked label="أعلى 5 زبائن بالقيمة هذا الشهر" items={TOP5} />);
    expect(container.querySelector('.mds-chart-title')?.textContent).toBe('أعلى 5 زبائن بالقيمة هذا الشهر');
    expect(container.firstElementChild?.classList.contains('mds-chart-title')).toBe(true);
  });
});
