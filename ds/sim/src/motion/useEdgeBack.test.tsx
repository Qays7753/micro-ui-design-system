/**
 * اختبارات ح09 — useEdgeBack (السحب من الحافة):
 *  - البداية في أول 24px من الحافة اليمنى فقط، والانخراط بعد slop 8.
 *  - المتابعة 1:1 (transition none) والسابقة 30%×(1−التقدم).
 *  - الإتمام: 35% أو سرعة 0.5px/ms — inline transition بقاعدة الإفلات ثم
 *    onBack بعد transitionend لا قبلها، ومرة واحدة.
 *  - الإلغاء: رجوع بقاعدة الإفلات بلا onBack، وpointercancel إعادة فورية.
 */
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useEdgeBack } from './useEdgeBack';
import { MOTION } from './tokens';

function Harness({
  enabled,
  onBack,
}: {
  enabled: boolean;
  onBack: () => void;
}) {
  const { currentRef, previousRef, active } = useEdgeBack({ enabled, onBack, labScale: 1 });
  return (
    <>
      <div ref={currentRef} data-testid="current" style={{ width: 390, height: 700 }}>
        الحالية
      </div>
      <div ref={previousRef} data-testid="previous" hidden={!active}>
        السابقة
      </div>
      <span data-testid="active">{String(active)}</span>
    </>
  );
}

function setup(enabled = true) {
  const onBack = vi.fn();
  const { getByTestId } = render(<Harness enabled={enabled} onBack={onBack} />);
  const current = getByTestId('current') as HTMLElement;
  const previous = getByTestId('previous') as HTMLElement;
  vi.spyOn(current, 'getBoundingClientRect').mockReturnValue({
    width: 390,
    height: 700,
    top: 0,
    left: 0,
    right: 390,
    bottom: 700,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
  // jsdom بلا transitionend حقيقية — نطلقها يدويًا بعد كل إفلات.
  const fireTransitionEnd = () =>
    act(() => {
      current.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    });
  return { onBack, current, previous, fireTransitionEnd, getByTestId };
}

describe('ح09 — useEdgeBack', () => {
  it('لمسة قرب الحافة بلا سحب: لا انخراط ولا طبقة سابقة ولا onBack', () => {
    const { current, onBack, getByTestId } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 380, clientY: 300 });
    fireEvent.pointerUp(current, { pointerId: 1, clientX: 380, clientY: 300 });
    expect(getByTestId('active').textContent).toBe('false');
    expect(current.style.transform).toBe('');
    expect(onBack).not.toHaveBeenCalled();
  });

  it('pointerdown بعيد عن الحافة اليمنى (أول 24px) لا يبدأ شيئًا', () => {
    const { current, onBack, getByTestId } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 300, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 250, clientY: 300 });
    fireEvent.pointerUp(current, { pointerId: 1, clientX: 250, clientY: 300 });
    expect(getByTestId('active').textContent).toBe('false');
    expect(current.style.transform).toBe('');
    expect(onBack).not.toHaveBeenCalled();
  });

  it('المتابعة 1:1 بلا transition، والسابقة تحت 30%×(1−التقدم)', () => {
    const { current, previous, getByTestId } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 385, clientY: 300 });
    // slop 8px ثم انخراط
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 375, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 305, clientY: 300 }); // dx=80
    expect(getByTestId('active').textContent).toBe('true');
    expect(current.style.transition).toBe('none');
    expect(current.style.transform).toBe('translateX(-80px)');
    // 30% × (1 − 80/390) ≈ 97.7px من اليمين نحو 0
    expect(previous.style.transform).toContain('translateX(');
    expect(parseFloat(previous.style.opacity)).toBeCloseTo(
      MOTION.screen['underlay-opacity'] + (1 - MOTION.screen['underlay-opacity']) * (80 / 390),
      5,
    );
  });

  it('الإتمام بالمسافة (35%): inline بقاعدة الإفلات ثم onBack بعد transitionend مرة واحدة', () => {
    const { current, previous, onBack, fireTransitionEnd } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 385, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 375, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 145, clientY: 300 }); // dx=240 ≥ 35%
    fireEvent.pointerUp(current, { pointerId: 1, clientX: 145, clientY: 300 });
    const m = current.style.transition.match(/transform (\d+)ms/);
    expect(m).toBeTruthy();
    const dur = Number(m![1]);
    expect(dur).toBeGreaterThanOrEqual(160);
    expect(dur).toBeLessThanOrEqual(420);
    expect(current.style.transform).toBe('translateX(-100%)');
    expect(previous.style.opacity).toBe('1');
    expect(onBack).not.toHaveBeenCalled(); // بعد الحركة لا قبلها
    fireTransitionEnd();
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(current.style.transform).toBe('');
  });

  it('الإتمام بالسرعة (flick أسرع من 0.5px/ms تحت 35%) يكمل', () => {
    const { current, onBack, fireTransitionEnd } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 385, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 375, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 340, clientY: 300 }); // dx=50 <35%
    fireEvent.pointerUp(current, { pointerId: 1, clientX: 339, clientY: 300 });
    // السرعة عند الرفع: الفجوة بين آخر حركة والرفع صغيرة وسالبة (يسارًا).
    expect(current.style.transform).toBe('translateX(-100%)');
    fireTransitionEnd();
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('الإلغاء تحت العتبة: رجوع بقاعدة الإفلات إلى 0 بلا onBack', async () => {
    const { current, previous, onBack, fireTransitionEnd } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 385, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 375, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 365, clientY: 300 });
    await new Promise((r) => setTimeout(r, 25)); // فجوة حقيقية — السرعة تهدأ تحت 0.5
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 355, clientY: 300 }); // dx=30
    fireEvent.pointerUp(current, { pointerId: 1, clientX: 355, clientY: 300 });
    expect(current.style.transform).toContain('translateX(0');
    expect(previous.style.transform).toContain('translateX(');
    fireTransitionEnd();
    expect(onBack).not.toHaveBeenCalled();
    expect(current.style.transform).toBe('');
  });

  it('pointercancel أثناء السحب: إعادة فورية بلا حركة ولا onBack', () => {
    const { current, onBack, getByTestId } = setup();
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 385, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 375, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 305, clientY: 300 });
    fireEvent.pointerCancel(current, { pointerId: 1 });
    expect(getByTestId('active').textContent).toBe('false');
    expect(current.style.transform).toBe('');
    expect(onBack).not.toHaveBeenCalled();
  });

  it('disabled لا يربط شيئًا (الملحق ق2)', () => {
    const { current, onBack, getByTestId } = setup(false);
    fireEvent.pointerDown(current, { pointerId: 1, clientX: 385, clientY: 300 });
    fireEvent.pointerMove(current, { pointerId: 1, clientX: 305, clientY: 300 });
    fireEvent.pointerUp(current, { pointerId: 1, clientX: 305, clientY: 300 });
    expect(getByTestId('active').textContent).toBe('false');
    expect(current.style.transform).toBe('');
    expect(onBack).not.toHaveBeenCalled();
  });
});
