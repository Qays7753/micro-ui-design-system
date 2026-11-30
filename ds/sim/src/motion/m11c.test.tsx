/**
 * اختبارات M11-ج — تركيب الوصول والعرض الحي (الملحق قسم 9):
 *  - ت4/ح32/ح33: بوابة الوصول — first-launch عند أول إقلاع (العلم يُسجَّل)،
 *    handoff في كل إقلاع بعده؛ الطبقة تُحذف عند onArrivalEnd؛ شاشة الأدوار
 *    لا تُركّب شيئًا (البوابة داخل قوقعة التطبيق فقط).
 *  - ت19/ح34: رمز الترحيب يجمع (data-sim-symbol-motion=assemble).
 *  - ت18/ح23: شارة العرض الحية على البطاقة — plenty بلا شارة، قريباً
 *    عند ≤60 دقيقة، انتهى بعدها — بلا عدّاد.
 */
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { arrivalKindForLaunch, SymbolArrivalGate } from './arrivalGate';
import { QuoteExpiry } from '../screens/parts';
import { RoleScreen } from '../shell/RoleScreen';
import { SimProvider } from '../state/store';

beforeEach(() => {
  vi.useFakeTimers();
  window.localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

describe('ت4 — بوابة الوصول ح32/ح33', () => {
  it('أول إقلاع: first-launch والعلم يُسجَّل، والثاني: handoff', () => {
    expect(arrivalKindForLaunch(false)).toBe('first-launch');
    expect(window.localStorage.getItem('micro-sim:arrived')).toBe('1');
    expect(arrivalKindForLaunch(false)).toBe('handoff');
    expect(arrivalKindForLaunch(false)).toBe('handoff');
  });

  it('الطبقة تُركَّب بحمولتها وتُحذف عند onArrivalEnd (الإجمالي 1000 لح32)', () => {
    // jsdom بلا iPhone في UA — أندرويد الشبيه: الدخول 120 قبل المرحلة أ
    // (ملحق 1.1) فالإجمالي 1120 والنهاية عند 1160 (المجموع +40).
    const a = render(
      <SimProvider>
        <SymbolArrivalGate />
      </SimProvider>,
    );
    // القراءة في تأثير — تكة أولى.
    act(() => {
      vi.advanceTimersByTime(10);
    });
    const layer = a.container.querySelector('[data-sim-arrival]');
    expect(layer?.getAttribute('data-sim-arrival')).toBe('first-launch');
    expect(layer?.getAttribute('data-sim-arrival-android')).toBe('');
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(a.container.querySelector('[data-sim-arrival]')).toBeNull();
    a.unmount();
  });

  it('handoff: الطبقة بحمولته وتنتهي عند 360 (الطيران وحده)', () => {
    window.localStorage.setItem('micro-sim:arrived', '1');
    const a = render(
      <SimProvider>
        <SymbolArrivalGate evaluationOverride={false} />
      </SimProvider>,
    );
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(a.container.querySelector('[data-sim-arrival]')?.getAttribute('data-sim-arrival')).toBe('handoff');
    // أندرويد: الدخول 120 قبل المرحلة ج — الإجمالي 480 والنهاية 520.
    act(() => {
      vi.advanceTimersByTime(560);
    });
    expect(a.container.querySelector('[data-sim-arrival]')).toBeNull();
    a.unmount();
  });
});

describe('ت19 — الترحيب يجمع ح34', () => {
  it('رمز شاشة الأدوار بحركة التجمّع (لا طبقة وصول هنا — ت4)', () => {
    const a = render(
      <SimProvider>
        <RoleScreen />
      </SimProvider>,
    );
    expect(a.container.querySelector('[data-sim-role-screen]')).not.toBeNull();
    expect(a.container.querySelector('[data-sim-symbol-motion="assemble"]')).not.toBeNull();
    expect(a.container.querySelector('[data-sim-arrival]')).toBeNull();
    a.unmount();
  });
});

describe('ت18 — شارة العرض الحية على البطاقة', () => {
  it('plenty: بلا شارة؛ قريباً عند ≤60 دقيقة؛ انتهى بعدها', () => {
    const a = render(<QuoteExpiry expiresInMinutes={120} />);
    // 120 دقيقة كاملة: plenty — لا شارة (بلا عدّاد).
    expect(a.container.querySelector('[data-sim-expiry]')).toBeNull();
    // بعد 62 دقيقة: متبقٍ 58 — قريباً.
    act(() => {
      vi.advanceTimersByTime(62 * 60 * 1000);
    });
    const wrap = a.container.querySelector('[data-sim-expiry]');
    expect(wrap?.getAttribute('data-sim-expiry')).toBe('soon-in');
    expect(a.container.querySelector('.sim-expiry__badge')?.textContent).toBe('ينتهي قريباً');
    // بعد 121 دقيقة: انتهى.
    act(() => {
      vi.advanceTimersByTime(59 * 60 * 1000);
    });
    expect(a.container.querySelector('[data-sim-expiry]')?.getAttribute('data-sim-expiry')).toBe('expired-in');
    expect(a.container.querySelector('.sim-expiry__state')?.textContent).toBe('انتهى');
    a.unmount();
  });

  it('بلا انتهاء (expiresInMinutes غير معرّف): لا شيء أبدًا', () => {
    const a = render(<QuoteExpiry />);
    act(() => {
      vi.advanceTimersByTime(3 * 60 * 60 * 1000);
    });
    expect(a.container.querySelector('[data-sim-expiry]')).toBeNull();
    a.unmount();
  });
});
