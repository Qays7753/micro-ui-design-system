import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartQuad, quadTextCramped } from './ChartQuad';
import type { ChartQuadProps } from './ChartQuad.types';

const cell = (id: string, value: number | null) => ({ id, name: id, value, text: String(value), unit: 'د', color: 'red' });
const make = (v: [number | null, number | null, number | null, number | null]): ChartQuadProps => ({
  title: 'مالك',
  center: { label: 'معك الآن', value: 1240, text: '1,240', unit: 'د' },
  items: [cell('أ', v[0]), cell('ب', v[1]), cell('ج', v[2]), cell('د', v[3])],
});

describe('ChartQuad', () => {
  it('الناقص «—» لا صفر، والصفر والسالب بلا عمود', () => {
    const { container } = render(<ChartQuad {...make([210, null, 0, -5])} />);
    expect(container.querySelectorAll('.mds-chart-quad-bar--none')).toHaveLength(3);
    const text = container.querySelector('.mds-chart-quad-cell--2')?.textContent;
    expect(text).toContain('—');
    expect(text).not.toContain('0');
  });
  it('الطول بنسبة الرقم، والأكبر يصل إلى الطرف', () => {
    const { container } = render(<ChartQuad {...make([200, 100, 1, 50])} />);
    const sizes = [...container.querySelectorAll<HTMLElement>('.mds-chart-quad-cell')].map((c) =>
      Number(c.style.getPropertyValue('--mds-chart-quad-size')),
    );
    expect(sizes).toEqual([1, 0.5, 0.1, 0.25]);
  });
  it('مخفية: مبالغ مختلفة تعطي الرسم نفسه حرفياً، وبلا أي رقم', () => {
    const one = render(<ChartQuad {...make([210, 160, 43, 45])} hidden />).container;
    const two = render(<ChartQuad {...make([1, 9999999, 0, 7])} hidden />).container;
    const grid = (c: HTMLElement) => c.querySelector('ul')?.outerHTML;
    expect(grid(one)).toBe(grid(two));
    expect(one.textContent).not.toMatch(/\d/);
  });
  it('عيب المالك 27/12: لا طبقة هالة أصلاً — نسخة نص واحدة لكل خلية بلا ظل', () => {
    // كانت طبقة mds-chart-quad-halo المكررة ترسم النص بلون الورق
    // وتحيطه text-shadow فتظهر «هالة بيضاء» فوق الخلايا الملونة.
    // أُلغيت: نسخة نص واحدة لكل خلية، والعمود يقف قبل النص.
    const { container } = render(<ChartQuad {...make([1472, 210, 43, 45])} />);
    expect(container.querySelectorAll('.mds-chart-quad-halo')).toHaveLength(0);
    expect(container.querySelectorAll('.mds-chart-quad-cell .mds-chart-quad-text')).toHaveLength(4);
  });
  it('قرار القائمة (رقم لا يتسع): لا يبقى للعمود أثر مرئي — عُشر الخلية', () => {
    // خلية 146: حصة نص 82 تجعل العمود 60 (عُشرها 14.6) — شبكة.
    expect(quadTextCramped(146, 82, 4)).toBe(false);
    // مبلغ السبع خانات: حصة النص 110 لا تترك للعمود إلا 12 < 14.6 — قائمة.
    expect(quadTextCramped(146, 110, 4)).toBe(false); // 360: يبقى 32 ≥ 14.6
    expect(quadTextCramped(126, 110, 4)).toBe(true); // 320: يبقى 12 < 12.6
    // حصة النص تلتهم الخلية كلها — قائمة قطعاً.
    expect(quadTextCramped(126, 126, 4)).toBe(true);
    // jsdom (لا قياس): صفرا العرض والارتفاع ليسا ضيقاً.
    expect(quadTextCramped(0, 0, 4)).toBe(false);
  });
});
