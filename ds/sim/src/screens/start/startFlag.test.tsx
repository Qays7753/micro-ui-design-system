/**
 * startFlag.test.tsx — «لا مدخل على main» (conf98 الجزء 2):
 * مع START_FLOW_READY = false لا شيء من رحلة الدخول يُرسم —
 * شاشة الأدوار القائمة تظهر كما هي، ولا عنصر sim-start في
 * الشجرة أبدًا. يُشغَّل المفتاح في اختبار StartFlow نفسه.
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
    // وشاشة الأدوار القائمة حاضرة
    expect(screen.getByText('ورشة الياسمين للخياطة')).toBeTruthy();
  });
});
