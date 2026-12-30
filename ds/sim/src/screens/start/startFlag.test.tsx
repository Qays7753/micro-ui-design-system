/**
 * startFlag.test.tsx — «لا مدخل على main» (conf98 الجزء 2):
 * مع START_FLOW_READY = false لا شيء من رحلة الدخول يُرسم —
 * شاشة الأدوار القائمة تظهر كما هي، ولا عنصر sim-start في
 * الشجرة أبدًا. يُشغَّل المفتاح في اختبار StartFlow نفسه. ومعه عرض
 * المشاهدة (StartShow.tsx — جولة MICRO-R8) خلف المفتاح نفسه.
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { START_FLOW_READY } from '../../state/featureFlags';
import { App } from '../../App';

describe('START_FLOW_READY = false على main (لا مدخل)', () => {
  it('المفتاح مطفأ بالفعل في featureFlags.ts', () => {
    expect(START_FLOW_READY).toBe(false);
  });

  it('شاشة الأدوار القائمة تظهر ولا أثر لرحلة الدخول', () => {
    const { container } = render(<App />);
    // لا عنصر من رحلة الدخول في الشجرة
    expect(container.querySelector('.sim-start')).toBeNull();
    expect(container.querySelector('[data-sim-role-screen="start"]')).toBeNull();
    /* جولة MICRO-R8 (قرار المالك 1 — عرض المشاهدة): شريط التنقل والشرائح
       خلف المفتاح نفسه — لا مدخل إليها على main. */
    expect(container.querySelector('.sim-startshow')).toBeNull();
    expect(container.querySelector('.sim-startshow-bar[data-sim-bar]')).toBeNull();
    expect(container.querySelector('[data-sim-show-index]')).toBeNull();
    expect(screen.queryByRole('button', { name: 'الشاشة التالية' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'تخطَّ إلى السيناريوهات' })).toBeNull();
    // وشاشة الأدوار القائمة حاضرة
    expect(screen.getByText('Zman Greens')).toBeTruthy();
  });
});
