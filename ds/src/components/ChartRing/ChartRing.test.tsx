import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChartRing } from './ChartRing';

const items = (v: Array<number | null>) =>
  v.map((value, i) => ({ id: `${i}`, name: `بند ${'أبجده'[i]}`, value, text: String(value), unit: 'د', shareText: '45%', color: 'red' }));
const center = { label: 'مصاريف الشهر', value: 640, text: '640', unit: 'د' };

describe('ChartRing', () => {
  it('الضغط يظهر النسبة، وضغطة ثانية ترجع المجموع', () => {
    const pressed = vi.fn();
    const { container } = render(<ChartRing title="ت" center={center} items={items([288, 128])} onSelectItem={pressed} />);
    const row = screen.getAllByRole('button')[0]!;
    fireEvent.click(row);
    expect(container.querySelector('.mds-chart-ring-center')?.textContent).toContain('45%');
    fireEvent.click(row);
    expect(container.querySelector('.mds-chart-ring-center')?.textContent).toContain('640');
    expect(pressed.mock.calls).toEqual([['0'], [null]]);
  });
  it('مخفية (D02): الأجزاء تبقى بألوانها وبلا أي رقم', () => {
    const { container } = render(<ChartRing title="ت" center={center} items={items([288, 128])} hidden />);
    expect(container.querySelectorAll('.mds-chart-ring-slice')).toHaveLength(2);
    fireEvent.click(screen.getAllByRole('button')[0]!);
    expect(container.textContent).not.toMatch(/\d/);
    // الصف 44 (size.chart-ring-row) واسم البند 400 كما في النموذج.
    const css = readFileSync(join(__dirname, 'ChartRing.css'), 'utf8');
    expect(css).toMatch(/\.mds-chart-kit-card \.mds-chart-ring-row\s*\{[^}]*min-block-size:\s*var\(--mds-size-chart-ring-row\)/);
    expect(css).toMatch(/\.mds-chart-kit-card \.mds-chart-ring-row\s*\{[^}]*padding:\s*0 var\(--mds-space-16\)/);
    expect(css).toMatch(/\.mds-chart-ring-name\s*\{[^}]*font-weight:\s*var\(--mds-type-body-weight\)/);
  });
  it('الناقص والصفر والسالب: صف بلا جزء', () => {
    const { container } = render(<ChartRing title="ت" center={center} items={items([288, null, 0, -4, 10])} />);
    expect(container.querySelectorAll('.mds-chart-ring-slice')).toHaveLength(2);
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });
});
