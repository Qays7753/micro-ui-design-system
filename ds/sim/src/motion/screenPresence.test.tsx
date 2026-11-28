/**
 * اختبارات M5-أ — غلاف انتقال الشاشات (ح08/ح10):
 *  - الطبقة الداخلة تحمل enter-* حسب نوع التنقل (idle في أول رسم).
 *  - في بيئة متصفح محاكاة (AnimationEvent معرَّف): الشاشة السابقة تبقى
 *    طبقةً خارجة exit-* بمفتاحها المثبّت عبر السياق — محتواها القديم لا
 *    الشاشة الجديدة مرتين — ثم تُحذف بعد نافذة الخروج.
 *  - في بيئة بلا حركات (jsdom الأصلية) تُحذف فورًا فلا يتكرر نصّ.
 */
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ScreenPresence, useScreenKey } from './screenPresence';
import { MOTION } from './tokens';

class FakeAnimationEvent {}
const originalAnimationEvent = (window as { AnimationEvent?: unknown }).AnimationEvent;

function Probe({ label, fallback }: { label: string; fallback: string }) {
  const key = useScreenKey(fallback);
  return <span data-testid="probe">{`${key}:${label}`}</span>;
}

function Harness({ screenKey, navKind, label }: { screenKey: string; navKind: 'tab' | 'forward' | 'back'; label: string }) {
  return (
    <ScreenPresence screenKey={screenKey} navKind={navKind} labScale={1}>
      <Probe label={label} fallback={screenKey} />
    </ScreenPresence>
  );
}

afterEach(() => {
  (window as { AnimationEvent?: unknown }).AnimationEvent = originalAnimationEvent;
});

describe('M5 — screenPresence (ح08/ح10)', () => {
  it('أول رسم: idle بلا طبقة خارجة', () => {
    render(<Harness screenKey="today" navKind="tab" label="اليوم" />);
    const layers = document.querySelectorAll('[data-ds-screen]');
    expect(layers.length).toBe(1);
    expect(layers[0]!.getAttribute('data-ds-screen')).toBe('idle');
    expect(screen.getByTestId('probe').textContent).toBe('today:اليوم');
  });

  it('تبديل تبويب في jsdom: الداخلة enter-tab والخارجة تُحذف فورًا فلا نصّ مكرر', async () => {
    const { rerender } = render(<Harness screenKey="today" navKind="tab" label="اليوم" />);
    act(() => {
      rerender(<Harness screenKey="finance" navKind="tab" label="المالية" />);
    });
    expect(document.querySelector('[data-ds-screen="enter-tab"]')).toBeTruthy();
    // مؤقّت الصفر يحذف الطبقة الخارجة بعد الرسم — نبضة فتتحقق.
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(document.querySelector('[data-ds-screen="exit-tab"]')).toBeNull();
    expect(screen.getAllByTestId('probe').length).toBe(1);
    expect(screen.getByTestId('probe').textContent).toBe('finance:المالية');
  });

  it('في بيئة متصفح محاكاة: الطبقة الخارجة exit-tab بمفتاحها القديم نافذة الخروج ثم تُحذف', async () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const { rerender } = render(<Harness screenKey="today" navKind="tab" label="اليوم" />);
    act(() => {
      rerender(<Harness screenKey="finance" navKind="tab" label="المالية" />);
    });
    const leaving = document.querySelector('[data-ds-screen="exit-tab"]');
    expect(leaving).toBeTruthy();
    // السياق المثبّت: الطبقة الخارجة تحمل مفتاح الشاشة القديم (today) مع
    // محتوى الرسم الحالي — المفتاح هو المثبَّت لا التسمية.
    const probes = screen.getAllByTestId('probe');
    expect(probes.some((p) => p.textContent === 'today:المالية')).toBe(true);
    expect(probes.some((p) => p.textContent === 'finance:المالية')).toBe(true);
    // نافذة الخروج = tab.out 120 + 80 هامش — بعدها تُحذف.
    act(() => {
      vi.advanceTimersByTime(MOTION.tab.out + 100);
    });
    expect(document.querySelector('[data-ds-screen="exit-tab"]')).toBeNull();
    expect(screen.getAllByTestId('probe').length).toBe(1);
    vi.useRealTimers();
  });

  it('forward يجيب enter-forward وback يجيب enter-back (السمات من نوع التنقل)', async () => {
    const { rerender } = render(<Harness screenKey="finance" navKind="forward" label="أ" />);
    act(() => {
      rerender(<Harness screenKey="movements" navKind="forward" label="ب" />);
    });
    expect(document.querySelector('[data-ds-screen="enter-forward"]')).toBeTruthy();
    act(() => {
      rerender(<Harness screenKey="finance" navKind="back" label="أ" />);
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(document.querySelector('[data-ds-screen="enter-back"]')).toBeTruthy();
    expect(screen.getByTestId('probe').textContent).toBe('finance:أ');
  });
});
