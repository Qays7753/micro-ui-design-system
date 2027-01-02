/**
 * helpFlag.test.tsx — «لا مدخل على main» (MICRO-HELP-PHOTO-INSTALL،
 * أمر المالك 26/12/2026): مع PANEL_NEXT_READY = false لا شيء من شاشات
 * المساعدة والقص والتنزيل يُرسم — لا شاشة ولا ورقة ولا مدخل قياس
 * (؟extra= يعمل والمفتاح مطفأ لا شيء). تُشغَّل الشاشات في ملفاتها عند
 * القياس.
 */
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PANEL_NEXT_READY } from '../../state/featureFlags';
import { App } from '../../App';

describe('PANEL_NEXT_READY = false على main (لا مدخل)', () => {
  it('المفتاح مطفأ بالفعل في featureFlags.ts', () => {
    expect(PANEL_NEXT_READY).toBe(false);
  });

  it('لا أثر لأي شاشة من الشاشات الثلاث في الشجرة', () => {
    const { container } = render(<App />);
    expect(container.querySelector('[data-sim-screen-body="help"]')).toBeNull();
    expect(container.querySelector('[data-sim-screen-body="cropProject"]')).toBeNull();
    expect(container.querySelector('[data-sim-screen-body="cropPerson"]')).toBeNull();
    expect(container.querySelector('.mds-help-ask')).toBeNull();
    expect(container.querySelector('.sim-install-app')).toBeNull();
  });
});
