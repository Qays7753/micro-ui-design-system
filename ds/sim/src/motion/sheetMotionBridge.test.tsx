/**
 * اختبارات جسر الأوراق (M4) — على Sheet حقيقية من المكتبة، والجسر مركَّب:
 *  - ح05: التركيز على العنوان بعد animationend الدخول، لا قبله ولا
 *    لحركة دخول غريبة، وفي النسخة المخفّضة كذلك.
 *  - ح06: الحدث sim-sheet-closed يُطلق بعد transitionend للتحويل على لوحة
 *    closing بتفاصيل اسم الورقة، وبلا إغلاق لا حدث، والinline يُنظَّف.
 *  - ح07: قاعدة الإفلات §3.5-3 — inline transition يوضع على اللوحة عند
 *    الإفلات قبل حركة المكوّن (محصورة 160–420)، والرجوع بحدّه الأدنى،
 *    والـinline يُنظَّف عند transitionend، والمكوّن نفسه ما زال يقرر.
 */
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Sheet } from '@micro/ds';
import { SHEET_CLOSED_EVENT, installSheetMotionBridge } from './sheetMotionBridge';
import { MOTION } from './tokens';

function DemoSheet() {
  // onDismiss noop: المكوّن يستدعيه بعد حركة الخروج في jsdom فورًا
  // (لا تحويلات) — بلا لن يرمي finishDismiss.
  return (
    <Sheet label="ورقة التجربة" onDismiss={() => undefined}>
      المحتوى
    </Sheet>
  );
}

function dragY(panel: HTMLElement, y: number) {
  // المكوّن يكتب إزاحة السحب inline أثناء السحب — نكتبها كما يفعل.
  panel.style.transform = `translateY(${y}px)`;
}

/** jsdom بلا AnimationEvent — حدث عام باسم الحركة مرفقًا يدويًا. */
function animEnd(name: string): Event {
  const e = new Event('animationend', { bubbles: true });
  Object.defineProperty(e, 'animationName', { value: name });
  return e;
}

describe('جسر الأوراق (M4)', () => {
  let cleanupBridge: (() => void) | null = null;
  beforeEach(() => {
    cleanupBridge = installSheetMotionBridge();
  });
  afterEach(() => {
    cleanupBridge?.();
    cleanupBridge = null;
  });

  function openWithHeight(height: number) {
    render(<DemoSheet />);
    const sheet = document.querySelector('.mds-sheet') as HTMLElement;
    const panel = sheet.querySelector('.mds-sheet-panel') as HTMLElement;
    const grab = sheet.querySelector('.mds-sheet-grab') as HTMLElement;
    vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue({
      height,
      width: 390,
      top: 0,
      left: 0,
      right: 390,
      bottom: height,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    return { sheet, panel, grab };
  }

  it('ح05 ق2 — animationend الدخول يركّز العنوان (بعد الحركة لا قبلها)', () => {
    render(<DemoSheet />);
    const panel = document.querySelector('.mds-sheet-panel') as HTMLElement;
    const title = panel.querySelector('.mds-sheet-title') as HTMLElement;
    expect(document.activeElement).not.toBe(title);
    act(() => {
      panel.dispatchEvent(animEnd('ds-sheet-in'));
    });
    expect(document.activeElement).toBe(title);
    expect(title.getAttribute('tabindex')).toBe('-1');
  });

  it('ح05 — النسخة المخفّضة (تقليل الحركة) تركّز كذلك، والغريبة لا تركّز', () => {
    const first = render(<DemoSheet />);
    const panel = document.querySelector('.mds-sheet-panel') as HTMLElement;
    const title = panel.querySelector('.mds-sheet-title') as HTMLElement;
    act(() => {
      panel.dispatchEvent(animEnd('ds-sheet-in-reduced'));
    });
    expect(document.activeElement).toBe(title);
    first.unmount();
    const second = render(<DemoSheet />);
    const panel2 = document.querySelector('.mds-sheet-panel') as HTMLElement;
    const title2 = panel2.querySelector('.mds-sheet-title') as HTMLElement;
    act(() => {
      panel2.dispatchEvent(animEnd('ds-other'));
    });
    expect(document.activeElement).not.toBe(title2);
    second.unmount();
  });

  it('ح06 — transitionend للتحويل على لوحة closing يطلق الحدث باسم الورقة', () => {
    const events: string[] = [];
    const onClosed = (e: Event) => {
      events.push((e as CustomEvent<{ label: string | null }>).detail?.label ?? '');
    };
    document.addEventListener(SHEET_CLOSED_EVENT, onClosed);
    render(<DemoSheet />);
    const sheet = document.querySelector('.mds-sheet') as HTMLElement;
    sheet.classList.add('mds-sheet--closing');
    const panel = sheet.querySelector('.mds-sheet-panel') as HTMLElement;
    act(() => {
      panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    });
    document.removeEventListener(SHEET_CLOSED_EVENT, onClosed);
    expect(events).toEqual(['ورقة التجربة']);
  });

  it('ح06 — تحويل آخر أو لوحة بلا إغلاق لا يطلقان الحدث، والinline يُنظَّف في المسارين', () => {
    const events: string[] = [];
    const onClosed = () => events.push('x');
    document.addEventListener(SHEET_CLOSED_EVENT, onClosed);
    render(<DemoSheet />);
    const sheet = document.querySelector('.mds-sheet') as HTMLElement;
    const panel = sheet.querySelector('.mds-sheet-panel') as HTMLElement;
    panel.style.transition = 'transform 420ms var(--ds-motion-ease-micro)';
    // بلا closing + تحويل transform: نظف inline بلا حدث.
    act(() => {
      panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    });
    expect(events).toEqual([]);
    expect(panel.style.transition).toBe('');
    // closing + opacity: لا حدث.
    sheet.classList.add('mds-sheet--closing');
    act(() => {
      panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'opacity', bubbles: true }));
    });
    expect(events).toEqual([]);
    document.removeEventListener(SHEET_CLOSED_EVENT, onClosed);
  });

  it('ح07 — إفلات سريع بعيد: المدة تحصر في release-max 420 بمنحنى micro', async () => {
    const { panel, grab } = openWithHeight(500);
    // pointerdown ثم حركات متتابعة بفجوات حقيقية → سرعة مستقرة ≈1px/ms.
    fireEvent.pointerDown(grab, { pointerId: 1, clientY: 100 });
    dragY(panel, 200);
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 120 });
    await new Promise((r) => setTimeout(r, 20));
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 140 });
    await new Promise((r) => setTimeout(r, 20));
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 160 });
    await new Promise((r) => setTimeout(r, 20));
    fireEvent.pointerUp(grab, { pointerId: 1, clientY: 160 });
    // dragY 200 من ارتفاع 500: المتبقي 300؛ 4.55×300÷السرعة ≥ 420 لأي
    // سرعة ≤ 3.25 — والسرعة هنا ≈1 فالمحصورة 420.
    expect(panel.style.transition).toContain('420ms');
    expect(panel.style.transition).toContain('var(--ds-motion-ease-micro)');
  });

  it('ح07 — رجوع تحت العتبة: المدة inline من قاعدة الإفلات محصورة 160–420', () => {
    const { panel, grab } = openWithHeight(500);
    fireEvent.pointerDown(grab, { pointerId: 1, clientY: 100 });
    dragY(panel, 50);
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 110 });
    fireEvent.pointerUp(grab, { pointerId: 1, clientY: 110 });
    // المسار النسبي أو بالسرعة حسب توقيت fireEvent — القاعدة نفسها
    // تحصّ المدة في حدها (وحدود القاعدة نفسها مغطاة في motionMath.test).
    const m = panel.style.transition.match(/transform (\d+)ms/);
    expect(m).toBeTruthy();
    const dur = Number(m![1]);
    expect(dur).toBeGreaterThanOrEqual(160);
    expect(dur).toBeLessThanOrEqual(420);
    expect(panel.style.transition).toContain('var(--ds-motion-ease-micro)');
  });

  it('ح07 — transitionend يزيل الـinline حتى لا يعلق على إغلاق لاحق', () => {
    const { panel, grab } = openWithHeight(500);
    fireEvent.pointerDown(grab, { pointerId: 1, clientY: 100 });
    dragY(panel, 50);
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 110 });
    fireEvent.pointerUp(grab, { pointerId: 1, clientY: 110 });
    expect(panel.style.transition).not.toBe('');
    act(() => {
      panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    });
    expect(panel.style.transition).toBe('');
  });

  it('ح07 ق1 — الملحق بالأرقام: 200px بسرعة 1.2 → 420', async () => {
    const { panel, grab } = openWithHeight(500);
    fireEvent.pointerDown(grab, { pointerId: 1, clientY: 0 });
    dragY(panel, 200);
    // سرعة ≈1px/ms (تحت حد 3.25 الذي يجعل 4.55×300÷السرعة ≥ 420).
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 20 });
    await new Promise((r) => setTimeout(r, 20));
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 40 });
    fireEvent.pointerUp(grab, { pointerId: 1, clientY: 220 });
    expect(panel.style.transition).toContain('420ms');
  });

  it('ح07 — المكوّن نفسه ما زال يقرر الإغلاق: dragY ≥ 30% يفتح مسار الإغلاق', () => {
    const { sheet, panel, grab } = openWithHeight(500);
    fireEvent.pointerDown(grab, { pointerId: 1, clientY: 0 });
    dragY(panel, 200); // 40% ≥ 30%
    fireEvent.pointerMove(grab, { pointerId: 1, clientY: 10 });
    fireEvent.pointerUp(grab, { pointerId: 1, clientY: 210 });
    // المكتبة تقرر الإغلاق (closing) وستكتب translateY(100%) في إطارها —
    // والمدة inline بقاعدة الإفلات تسبق قاعدة الإغلاق (inline فوق class).
    expect(sheet.classList.contains('mds-sheet--closing')).toBe(true);
    expect(panel.style.transition).toContain('ms');
  });

  it('دالة التنظيف تزيل مستمعاته (لا تركيز بعد التنظيف)', () => {
    render(<DemoSheet />);
    const panel = document.querySelector('.mds-sheet-panel') as HTMLElement;
    const title = panel.querySelector('.mds-sheet-title') as HTMLElement;
    cleanupBridge?.();
    cleanupBridge = null;
    act(() => {
      panel.dispatchEvent(animEnd('ds-sheet-in'));
    });
    expect(document.activeElement).not.toBe(title);
  });

  it('الميزانية المدة سليمة: exit.lg وrelease-max من الرموز لا من قيم خام', () => {
    expect(MOTION.exit.lg).toBe(250);
    expect(MOTION.gesture['release-max']).toBe(420);
    expect(MOTION.gesture['sheet-dismiss-ratio']).toBe(0.3);
    expect(MOTION.keyboard).toBe(280);
  });
});
