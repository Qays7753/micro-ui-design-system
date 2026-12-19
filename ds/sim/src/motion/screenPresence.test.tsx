/**
 * اختبارات M5-أ — غلاف انتقال الشاشات (ح08/ح10):
 *  - الطبقة الداخلة تحمل enter-* حسب نوع التنقل (idle في أول رسم).
 *  - في بيئة متصفح محاكاة (AnimationEvent معرَّف): الشاشة السابقة تبقى
 *    طبقةً خارجة exit-* بمفتاحها المثبّت عبر السياق — محتواها القديم لا
 *    الشاشة الجديدة مرتين — ثم تُحذف بعد نافذة الخروج.
 *  - في بيئة بلا حركات (jsdom الأصلية) تُحذف فورًا فلا يتكرر نصّ.
 *
 * «الخيال» (مراجعة هاتف المالك على 0.17.5): انتقالان متتاليان من النوع
 * نفسه كانا يُبقيان طبقة الدخول عنصراً واحداً بقيمة data-ds-screen نفسها
 * فلا يعيد المتصفح تشغيل حركة CSS — تُرسم الشاشة الجديدة فوراً تحت نسخة
 * القديمة الخارجة. الاختبارات أدناه تكسر إن عاد العنصر نفسه عبر تنقلين
 * (لا حركة معاد تشغيلها)، أو ركدت طبقة الخروج في تعمّق سريع متالٍ، أو
 * ظهرت طبقة خارجة أصلاً تحت تقليل الحركة (التبديل الفوري).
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

describe('«الخيال» — الحركتان تبدآن من جديد في كل تنقل (مراجعة الهاتف 0.17.5)', () => {
  it('تعمّمان أماميان متتاليان: طبقة الدخول عنصر جديد في كل تنقل فتعيد المتصفح تشغيل حركتها', () => {
    const { rerender } = render(<Harness screenKey="delivery" navKind="forward" label="أ" />);
    act(() => {
      rerender(<Harness screenKey="driverDirectory" navKind="forward" label="ب" />);
    });
    const first = document.querySelector('[data-ds-screen="enter-forward"]');
    expect(first).toBeTruthy();
    act(() => {
      rerender(<Harness screenKey="driverFile" navKind="forward" label="ج" />);
    });
    const second = document.querySelector('[data-ds-screen="enter-forward"]');
    expect(second).toBeTruthy();
    // العنصر نفسه بقيمة صفة واحدة = animation-name لم يتغير = لا حركة
    // تعاد من أول إطار — هذا كان جذر «الخيال».
    expect(second).not.toBe(first);
  });

  it('تبويبان متتاليان: طبقة الدخول عنصر جديد كذلك (enter-tab→enter-tab)', () => {
    const { rerender } = render(<Harness screenKey="market" navKind="tab" label="أ" />);
    act(() => {
      rerender(<Harness screenKey="myListings" navKind="tab" label="ب" />);
    });
    const first = document.querySelector('[data-ds-screen="enter-tab"]');
    expect(first).toBeTruthy();
    act(() => {
      rerender(<Harness screenKey="savedListings" navKind="tab" label="ج" />);
    });
    const second = document.querySelector('[data-ds-screen="enter-tab"]');
    expect(second).toBeTruthy();
    expect(second).not.toBe(first);
  });

  it('تعمّق سريع متالٍ داخل نافذة الخروج: طبقة الخروج عنصر جديد فلا تخرج حركتها من منتصفها', () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const { rerender } = render(<Harness screenKey="delivery" navKind="forward" label="أ" />);
    act(() => {
      rerender(<Harness screenKey="driverDirectory" navKind="forward" label="ب" />);
    });
    const firstExit = document.querySelector('[data-ds-screen="exit-forward"]');
    expect(firstExit).toBeTruthy();
    act(() => {
      rerender(<Harness screenKey="driverFile" navKind="forward" label="ج" />);
    });
    const secondExit = document.querySelector('[data-ds-screen="exit-forward"]');
    expect(secondExit).toBeTruthy();
    expect(secondExit).not.toBe(firstExit);
    act(() => {
      vi.advanceTimersByTime(MOTION.screen.forward + 200);
    });
    expect(document.querySelector('[data-ds-screen="exit-forward"]')).toBeNull();
    vi.useRealTimers();
  });

  it('تقليل الحركة: تبديل فوري — لا طبقة خارجة والصفة idle', () => {
    const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';
    const originalMatchMedia = window.matchMedia.bind(window);
    const fakeMql = {
      matches: true,
      media: REDUCE_QUERY,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    } as unknown as MediaQueryList;
    window.matchMedia = ((q: string) =>
      q === REDUCE_QUERY ? fakeMql : originalMatchMedia(q)) as typeof window.matchMedia;
    try {
      const { rerender } = render(<Harness screenKey="today" navKind="tab" label="أ" />);
      act(() => {
        rerender(<Harness screenKey="finance" navKind="tab" label="ب" />);
      });
      expect(document.querySelector('[data-ds-screen="exit-tab"]')).toBeNull();
      expect(document.querySelector('[data-ds-screen="enter-tab"]')).toBeNull();
      expect(document.querySelector('[data-ds-screen="idle"]')).toBeTruthy();
      expect(screen.getAllByTestId('probe').length).toBe(1);
      expect(screen.getByTestId('probe').textContent).toBe('finance:ب');
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
