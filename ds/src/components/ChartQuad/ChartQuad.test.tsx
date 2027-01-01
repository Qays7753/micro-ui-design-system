import { render } from '@testing-library/react';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { describe, expect, it } from 'vitest';
import { ChartQuad, quarterSize, quadTextCramped } from './ChartQuad';
import type { ChartQuadProps } from './ChartQuad.types';

const cell = (id: string, value: number | null) => ({ id, name: id, value, text: String(value), unit: 'د', color: 'red' });
const make = (v: [number | null, number | null, number | null, number | null]): ChartQuadProps => ({
  title: 'مالك',
  center: { label: 'معك الآن', value: 1240, text: '1,240', unit: 'د' },
  items: [cell('أ', v[0]), cell('ب', v[1]), cell('ج', v[2]), cell('د', v[3])],
});
const sizes = (c: HTMLElement, prop = '--mds-chart-quad-size') =>
  [...c.querySelectorAll<HTMLElement>('.mds-chart-quad-cell')].map((el) => Number(el.style.getPropertyValue(prop)));

describe('ChartQuad', () => {
  it('الناقص «—» لا صفر، والصفر والسالب بلا ربع', () => {
    const { container } = render(<ChartQuad {...make([210, null, 0, -5])} />);
    expect(container.querySelectorAll('.mds-chart-quad-quarter--none')).toHaveLength(3);
    const text = container.querySelector('.mds-chart-quad-cell--2')?.textContent;
    expect(text).toContain('—');
    expect(text).not.toContain('0');
  });
  it('مساحة الربع تتبع الرقم (الجذر)، والأكبر يصل إلى الطرف (4.3)', () => {
    // نصف القطر = √(د² + (الرقم ÷ الأكبر) × (ك² − د²))، د 37 وك 78:
    // 100 من 200: √(1369 + 0.5 × 4715) = 61 → (61 − 37) ÷ 41 = 0.586 لا 0.5.
    const { container } = render(<ChartQuad {...make([200, 100, 1, 50])} />);
    expect(sizes(container)).toEqual([1, 0.586, 0.171, 0.329]);
    // أقل سُمك ظاهر 7 حتى يُرى أصغر رقم: 7 ÷ 41 = 0.171.
    expect(quarterSize(1, 200).toFixed(3)).toBe('0.171');
    expect(quarterSize(0, 200)).toBe(0);
    expect(quarterSize(null, 200)).toBe(0);
  });
  it('الدرجات الثلاث لجدول 4.3: كل عرض هاتف بنصف قطره (ك 70 ثم 60)', () => {
    // 43 من 210 على 350: √(1369 + 0.205 × (4900 − 1369)) = 46.9 → 0.265.
    expect(quarterSize(43, 210, 1).toFixed(3)).toBe('0.265');
    // وعلى 320 (د 31، ك 60): √(961 + 0.205 × (3600 − 961)) = 38.9 → 0.267.
    expect(quarterSize(43, 210, 2).toFixed(3)).toBe('0.267');
    const { container } = render(<ChartQuad {...make([210, 160, 43, 45])} />);
    expect(sizes(container, '--mds-chart-quad-size-medium')).toEqual([1, 0.809, 0.265, 0.276]);
    expect(sizes(container, '--mds-chart-quad-size-small')).toEqual([1, 0.811, 0.267, 0.278]);
  });
  it('مخفية (D02): الأرباع تبقى بأحجامها الحقيقية وبلا أي رقم', () => {
    // الصورة D02: الإخفاء يبدّل الأرقام إلى «••••» وحدها؛ الرسوم لا تتغير.
    const shown = render(<ChartQuad {...make([210, 160, 43, 45])} />).container;
    const hidden = render(<ChartQuad {...make([210, 160, 43, 45])} hidden />).container;
    expect(sizes(hidden)).toEqual(sizes(shown));
    expect(hidden.textContent).not.toMatch(/\d/);
    expect(hidden.querySelectorAll('.mds-chart-quad-quarter--none')).toHaveLength(0);
  });
  it('عيب المالك 27/12: لا طبقة هالة أصلاً — نسخة نص واحدة لكل خلية بلا ظل', () => {
    // كانت طبقة mds-chart-quad-halo المكررة ترسم النص بلون الورق
    // وتحيطه text-shadow فتظهر «هالة بيضاء» فوق الخلايا الملونة.
    // أُلغيت: نسخة نص واحدة لكل خلية، والربع يقف قبل النص.
    const { container } = render(<ChartQuad {...make([1472, 210, 43, 45])} />);
    expect(container.querySelectorAll('.mds-chart-quad-halo')).toHaveLength(0);
    expect(container.querySelectorAll('.mds-chart-quad-cell .mds-chart-quad-text')).toHaveLength(4);
  });
  it('قرار القائمة: لا يبقى للربع سُمكه الأدنى بجانب النص (د + 7)', () => {
    // 390 (الخلية 161): حصة النص 92 تترك 65 ≥ 37 + 7 — شبكة (D01).
    expect(quadTextCramped(161, 92, 4)).toBe(false);
    // 360 (الخلية 146): حصة النص 88 تترك 54 — شبكة.
    expect(quadTextCramped(146, 88, 4)).toBe(false);
    // مبلغ السبع خانات على 360 (حصة 110): يبقى 32 < 44 — قائمة.
    expect(quadTextCramped(146, 110, 4)).toBe(true);
    // 320 (الخلية 126، الدائرة 31): حصة 82 تترك 40 ≥ 38 — شبكة (D06).
    expect(quadTextCramped(126, 82, 4)).toBe(false);
    expect(quadTextCramped(126, 110, 4)).toBe(true);
    // حصة النص تلتهم الخلية كلها — قائمة قطعاً.
    expect(quadTextCramped(126, 126, 4)).toBe(true);
    // jsdom (لا قياس): صفرا العرض والارتفاع ليسا ضيقاً.
    expect(quadTextCramped(0, 0, 4)).toBe(false);
  });
  it('عين البطل عامة (D02): داخل مزوّد الإخفاء تُخفى أرقام الرسوم وإن لم يمرّرها المضيف', () => {
    const global = render(
      <AmountVisibilityProvider hidden>
        <ChartQuad {...make([210, 160, 43, 45])} />
      </AmountVisibilityProvider>,
    ).container;
    expect(global.textContent).not.toMatch(/\d/);
    expect(global.querySelectorAll('.mds-chart-quad-quarter--none')).toHaveLength(0);
    // والخاصية الصريحة تغلب المزوّد.
    const explicit = render(
      <AmountVisibilityProvider hidden>
        <ChartQuad {...make([210, 160, 43, 45])} hidden={false} />
      </AmountVisibilityProvider>,
    ).container;
    expect(explicit.textContent).toContain('210');
  });
});
