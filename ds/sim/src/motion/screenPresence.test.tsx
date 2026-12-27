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
 *
 * «خيال الصفحة السابقة» (بلاغ المالك 22/12/2026 — القرار 81و): أربعة
 * اختبارات كاسرة للإصلاح: (1) التبويب لا يركّب طبقة خارجة أصلاً حتى في
 * بيئة متصفح (القديمة تختفي من أول إطار — قرار 81و). (2) في الفتح
 * الأمامي طبقة الدخلة تحمل --over-exit (relative;z-index:1) ما دامت
 * الخارجة موجودة ثم يزول الصنف بعدها — فلا تقفز الخارجة فوقها بعد
 * انتهاء الحركة. (3) في الرجوع الخارجة تحمل --leaving--above (z:2)
 * فتُكشف الراجعة تحتها بدل أن تختلطا. (4) الخارجة تُمرَّر إلى موضع
 * رؤية المستخدم (freezeY) فتتجمد الصفحة الممرَّرة بلا قفزة.
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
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

  it('قرار 81و: التبويب لا يركّب طبقة خارجة أصلاً حتى في بيئة متصفح — القديمة تختفي من أول إطار', () => {
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const { rerender } = render(<Harness screenKey="today" navKind="tab" label="اليوم" />);
    act(() => {
      rerender(<Harness screenKey="finance" navKind="tab" label="المالية" />);
    });
    // لا تلاشٍ متقاطع: الداخلة وحدها من أول إطار، ولا exit-tab في DOM.
    expect(document.querySelector('[data-ds-screen="exit-tab"]')).toBeNull();
    expect(document.querySelector('.sim-screen-layer--leaving')).toBeNull();
    expect(document.querySelectorAll('.sim-screen-layer').length).toBe(1);
    expect(document.querySelector('[data-ds-screen="enter-tab"]')).toBeTruthy();
    expect(screen.getAllByTestId('probe').length).toBe(1);
    expect(screen.getByTestId('probe').textContent).toBe('finance:المالية');
  });

  it('في بيئة متصفح محاكاة: الشاشة الخارجة exit-forward بمفتاحها القديم نافذة الخروج ثم تُحذف', async () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const { rerender } = render(<Harness screenKey="finance" navKind="forward" label="المالية" />);
    act(() => {
      rerender(<Harness screenKey="movements" navKind="forward" label="الحركات" />);
    });
    const leaving = document.querySelector('[data-ds-screen="exit-forward"]');
    expect(leaving).toBeTruthy();
    // السياق المثبّت: الطبقة الخارجة تحمل مفتاح الشاشة القديم (finance)
    // مع محتوى الرسم الحالي — المفتاح هو المثبَّت لا التسمية.
    const probes = screen.getAllByTestId('probe');
    expect(probes.some((p) => p.textContent === 'finance:الحركات')).toBe(true);
    expect(probes.some((p) => p.textContent === 'movements:الحركات')).toBe(true);
    // نافذة الخروج = screen.forward 280 + 80 هامش — بعدها تُحذف.
    act(() => {
      vi.advanceTimersByTime(MOTION.screen.forward + 200);
    });
    expect(document.querySelector('[data-ds-screen="exit-forward"]')).toBeNull();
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

describe('«خيال الصفحة السابقة» — التكديس والخلفية (بلاغ المالك 22/12/2026)', () => {
  it('الفتح الأمامي: الداخلة --over-exit فوق الخارجة ما دامت موجودة، ثم يزول الصنف', async () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const { rerender } = render(<Harness screenKey="market" navKind="forward" label="السوق" />);
    act(() => {
      rerender(<Harness screenKey="marketListing" navKind="forward" label="التفاصيل" />);
    });
    const entering = document.querySelector('[data-ds-screen="enter-forward"]') as HTMLElement;
    const leaving = document.querySelector('[data-ds-screen="exit-forward"]') as HTMLElement;
    expect(entering).toBeTruthy();
    expect(leaving).toBeTruthy();
    // الداخلة فوق الخارجة طول النافذة (relative;z-index:1 ضد z:0).
    expect(entering.classList.contains('sim-screen-layer--over-exit')).toBe(true);
    expect(leaving.classList.contains('sim-screen-layer--leaving--above')).toBe(false);
    act(() => {
      vi.advanceTimersByTime(MOTION.screen.forward + 200);
    });
    // بعد حذف الخارجة يزول الصنف — لا z-index دائم على الطبقة الحالية
    // (يحبس Toast تحت شريط التبويبات).
    const after = document.querySelector('.sim-screen-layer') as HTMLElement;
    expect(document.querySelectorAll('.sim-screen-layer').length).toBe(1);
    expect(after.classList.contains('sim-screen-layer--over-exit')).toBe(false);
    vi.useRealTimers();
  });

  it('شريط فوق الشاشة (شريط المطوّر): قمة المضيف تحت قمة المنفذ — الطبقة تنزل عند قمة المضيف لا قمة المنفذ', () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const rectSpy = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ top: 48, right: 360, bottom: 828, left: 0, width: 360, height: 780, x: 0, y: 48, toJSON: () => ({}) } as DOMRect);
    try {
      const { rerender } = render(<Harness screenKey="market" navKind="forward" label="السوق" />);
      act(() => {
        rerender(<Harness screenKey="marketListing" navKind="forward" label="التفاصيل" />);
      });
      const leaving = document.querySelector('[data-ds-screen="exit-forward"]') as HTMLElement;
      expect(leaving).toBeTruthy();
      // الطبقة عند قمة المضيف (48 تحت الشريط) بارتفاع المنفذ الباقي،
      // وبلا تمرير — فلا تصعد الصفحة القديمة فوق الشريط.
      expect(leaving.style.top).toBe('48px');
      expect(leaving.scrollTop).toBe(0);
      act(() => {
        vi.advanceTimersByTime(MOTION.screen.forward + 200);
      });
      expect(document.querySelector('[data-ds-screen="exit-forward"]')).toBeNull();
    } finally {
      rectSpy.mockRestore();
      vi.useRealTimers();
    }
  });

  it('الرجوع: الخارجة --leaving--above فوق الداخلة، والداخلة بلا صنف تكديس', async () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const { rerender } = render(<Harness screenKey="driverFile" navKind="forward" label="أ" />);
    act(() => {
      rerender(<Harness screenKey="driverDirectory" navKind="back" label="ب" />);
    });
    const leaving = document.querySelector('[data-ds-screen="exit-back"]') as HTMLElement;
    const entering = document.querySelector('[data-ds-screen="enter-back"]') as HTMLElement;
    expect(leaving).toBeTruthy();
    expect(leaving.classList.contains('sim-screen-layer--leaving--above')).toBe(true);
    // الراجعة تحت الخارجة — بلا z-index يقذفها فوقها.
    expect(entering.classList.contains('sim-screen-layer--over-exit')).toBe(false);
    act(() => {
      vi.advanceTimersByTime(MOTION.screen.back + 200);
    });
    expect(document.querySelector('[data-ds-screen="exit-back"]')).toBeNull();
    vi.useRealTimers();
  });

  it('الخروج من صفحة ممرَّرة: الخارجة تُمرَّر إلى موضع رؤية المستخدم (freezeY) فلا قفزة', () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    // قمة المضيف فوق منفذ العرض بـ520px — المستخدم ممرِّر إلى هذا الموضع.
    const rectSpy = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ top: -520, right: 360, bottom: 260, left: 0, width: 360, height: 1300, x: 0, y: -520, toJSON: () => ({}) } as DOMRect);
    try {
      const { rerender } = render(<Harness screenKey="market" navKind="forward" label="السوق" />);
      act(() => {
        rerender(<Harness screenKey="marketListing" navKind="forward" label="التفاصيل" />);
      });
      const leaving = document.querySelector('[data-ds-screen="exit-forward"]') as HTMLElement;
      expect(leaving).toBeTruthy();
      // الحاوية المقصوصة تُمرَّر إلى 520 (مقدار التمرير) — الصفحة القديمة
      // مجمدة كما رآها، وقمتها عند قمة المنفذ (قمة المضيف سالبة).
      expect(leaving.scrollTop).toBe(520);
      expect(leaving.style.top).toBe('0px');
      act(() => {
        vi.advanceTimersByTime(MOTION.screen.forward + 200);
      });
      expect(document.querySelector('[data-ds-screen="exit-forward"]')).toBeNull();
    } finally {
      rectSpy.mockRestore();
      vi.useRealTimers();
    }
  });
});

describe('البند 228 — درع نافذة الدخول (تسليح الدرع لأول تركيب للمضيف)', () => {
  /* دخول التطبيق من شاشة الأدوار أو من J07 لا يمر بنافذة انتقال — لا
   * طبقة خارجة. النافذة الجديدة تسلّم الدرع من أول تركيب: النقرة
   * المصنّعة للّمسة الداخلة (هبوطها قبل تركيب المضيف فلا زوج له)
   * تُبتلع فلا تفتح بلاطة في الشاشة الأولى، والمس الحقيقي بعدها يمر
   * بزوجه، وبعد النافذة لا حكم للدرع. */
  function EntryHost({ onClick }: { onClick: () => void }) {
    return (
      <ScreenPresence screenKey="today" navKind="tab" labScale={1}>
        <button type="button" onClick={onClick}>بلاطة قسم</button>
      </ScreenPresence>
    );
  }

  it('داخل نافذة الدخول: المصنّعة بلا زوج (سلسلة mousedown ثم click بمعرف اللمسة) تُبتلع فلا تفتح البلاطة', () => {
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const onClick = vi.fn();
    render(<EntryHost onClick={onClick} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    // سلسلة المتصفح المصنّعة داخل الـ48ms (المسبار dbg — البند 120):
    // mousedown يسلّم ثم click بمعرف لمسة الدخول التي هبطت على شاشة
    // الأدوار قبل تركيب المضيف — لا زوج لهذا المعرف في الدرع.
    fireEvent.mouseDown(tile);
    fireEvent.click(tile, { pointerId: 5 });
    expect(onClick).not.toHaveBeenCalled();
  });

  it('المس الحقيقي داخل النافذة لا يُمس: هبوطه على المضيف قبل نقرته بمعرفه فيمر', () => {
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const onClick = vi.fn();
    render(<EntryHost onClick={onClick} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    fireEvent.pointerDown(tile, { pointerId: 1, pointerType: 'touch', isPrimary: true });
    fireEvent.click(tile, { pointerId: 1 });
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('بعد نافذة الدخول: الدرع مطفأ — النقرة نفسها تمر بلا ابتلاع', () => {
    vi.useFakeTimers();
    (window as { AnimationEvent?: unknown }).AnimationEvent = FakeAnimationEvent;
    const onClick = vi.fn();
    render(<EntryHost onClick={onClick} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    // النافذة = screen.forward 280 + 80 هامش — بعدها لا مستمعين.
    act(() => {
      vi.advanceTimersByTime(MOTION.screen.forward + 200);
    });
    fireEvent.mouseDown(tile);
    fireEvent.click(tile, { pointerId: 5 });
    expect(onClick).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('بيئة بلا حركات (jsdom): نافذة الدخول صفر — النقرات الخالصة تمر كما في Sheet (#17)', async () => {
    const onClick = vi.fn();
    render(<EntryHost onClick={onClick} />);
    const tile = screen.getByRole('button', { name: 'بلاطة قسم' });
    fireEvent.click(tile, { pointerId: 11 });
    fireEvent.click(tile);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(onClick).toHaveBeenCalledTimes(2);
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
