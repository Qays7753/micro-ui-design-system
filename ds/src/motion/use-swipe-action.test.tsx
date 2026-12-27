/**
 * use-swipe-action.test.tsx — اختبارات ح38 (سحب صف الإجراء المكشوف).
 * منقولة كما هي من المحاكاة (كانت في ds/sim/src/motion/m8.test.tsx قبل
 * الجزء 5ج) مع قاعدة الإفلات (كانت في motionMath.test):
 *  - ق1 التمرير العمودي لا يحرك الصف؛
 *  - ق2 الإفلات عند 50 بطيئة يفتح وعند 40 يُغلق؛
 *  - ق4 لا onAction بلا ضغط الزر؛
 *  - حارس الحافة ح09: أول 24 من اليمين رجوع شاشة لا سحب صف.
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSwipeAction } from './use-swipe-action';
import { releaseDuration } from './motion-math';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('ح38 — useSwipeAction', () => {
  function SwipeHarness({ openId, setOpenId, onAction }: { openId: string | null; setOpenId: (v: string | null) => void; onAction?: () => void }) {
    const sw = useSwipeAction({ id: 'r1', openId, setOpenId, onAction: onAction ?? (() => undefined) });
    return (
      <div
        data-testid="row"
        style={{ transform: `translateX(${sw.translateX}px)` }}
        onPointerDown={sw.onPointerDown}
        onPointerMove={sw.onPointerMove}
        onPointerUp={sw.onPointerUp}
        onPointerCancel={sw.onPointerCancel}
      />
    );
  }

  function drag(row: HTMLElement, points: Array<{ x: number; y: number }>, dtMs = 120) {
    // الزمن يمتد بين الأحداث (ساعة performance المصطنعة) — السرعة = مسافة ÷ زمن فعلي.
    fireEvent.pointerDown(row, { pointerId: 1, clientX: points[0]!.x, clientY: points[0]!.y });
    points.slice(1).forEach((p) => {
      vi.advanceTimersByTime(dtMs);
      fireEvent.pointerMove(row, { pointerId: 1, clientX: p.x, clientY: p.y });
    });
    vi.advanceTimersByTime(dtMs);
    fireEvent.pointerUp(row, { pointerId: 1, clientX: points.at(-1)!.x, clientY: points.at(-1)!.y });
  }

  it('ق1 — سحب dx=10 وdy=30 (عمودي) لا يحرك الصف', () => {
    const setOpenId = vi.fn();
    const { getByTestId } = render(<SwipeHarness openId={null} setOpenId={setOpenId} />);
    const row = getByTestId('row');
    drag(row, [{ x: 100, y: 100 }, { x: 110, y: 130 }]);
    expect(row.style.transform).toBe('translateX(0px)');
  });

  it('ق2 — إفلات عند 50 بطيئة يفتح، وعند 40 يغلق', async () => {
    const setOpenId = vi.fn();
    const { getByTestId, rerender } = render(<SwipeHarness openId={null} setOpenId={setOpenId} />);
    const row = getByTestId('row');
    // 50 بطيئة (0.1px/ms) — فوق open-ratio 0.5×96=48
    drag(row, [{ x: 100, y: 100 }, { x: 150, y: 100 }]);
    await act(async () => {
      vi.advanceTimersByTime(600);
    });
    expect(setOpenId).toHaveBeenCalledWith('r1');
    // 40 بطيئة — تحت 48 والسرعة بطيئة → إغلاق
    const setOpenId2 = vi.fn();
    rerender(<SwipeHarness openId={null} setOpenId={setOpenId2} />);
    drag(getByTestId('row'), [{ x: 200, y: 100 }, { x: 240, y: 100 }]);
    await act(async () => {
      vi.advanceTimersByTime(600);
    });
    expect(setOpenId2).toHaveBeenCalledWith(null);
  });

  it('ق4 — لا onAction إلا بضغط الزر (السحب وحده لا يفعل شيئًا)', () => {
    const onAction = vi.fn();
    const setOpenId = vi.fn();
    function Harness2() {
      const sw = useSwipeAction({ id: 'r1', openId: null, setOpenId, onAction });
      return <button data-testid="btn" onClick={sw.actionPress} />;
    }
    render(<Harness2 />);
    fireEvent.click(screen.getByTestId('btn'));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(setOpenId).toHaveBeenCalledWith(null);
  });

  it('حارس الحافة: البدء في أول 24 من اليمين لا يبدأ سحبًا (ح09 يملكها)', () => {
    const setOpenId = vi.fn();
    const { getByTestId } = render(<SwipeHarness openId={null} setOpenId={setOpenId} />);
    const row = getByTestId('row');
    Object.defineProperty(row, 'getBoundingClientRect', {
      value: () => ({ right: 390, left: 0, top: 0, bottom: 72, width: 390, height: 72, x: 0, y: 0 }),
    });
    fireEvent.pointerDown(row, { pointerId: 1, clientX: 380, clientY: 36, timeStamp: 0 });
    fireEvent.pointerMove(row, { pointerId: 1, clientX: 340, clientY: 36, timeStamp: 100 });
    fireEvent.pointerUp(row, { pointerId: 1, clientX: 330, clientY: 36, timeStamp: 200 });
    expect(row.style.transform).toBe('translateX(0px)');
  });
});

describe('قاعدة الإفلات §3.5-3', () => {
  it('ح07 ق1: 200px متبقية بسرعة 1.2 → 758 تُحصر في 420', () => {
    expect(releaseDuration({ distanceLeft: 200, distanceFull: 400, velocityPxMs: 1.2, baseMs: 360 })).toBe(420);
  });

  it('سرعة أقل من 0.3: الأساسية × النسبة المتبقية، بلا أقل من 160', () => {
    // متبقٍ 25% من 360 → 90 → يُرفع إلى 160.
    expect(releaseDuration({ distanceLeft: 100, distanceFull: 400, velocityPxMs: 0.2, baseMs: 360 })).toBe(160);
    // متبقٍ 80% من 360 → 288.
    expect(releaseDuration({ distanceLeft: 320, distanceFull: 400, velocityPxMs: 0.1, baseMs: 360 })).toBe(288);
  });

  it('سرعة عالية ومسافة قصيرة: الحد الأدنى 160', () => {
    expect(releaseDuration({ distanceLeft: 20, distanceFull: 400, velocityPxMs: 2, baseMs: 360 })).toBe(160);
  });

  it('الإشارة لا تعني شيئًا — |السرعة| فقط', () => {
    expect(
      releaseDuration({ distanceLeft: 200, distanceFull: 400, velocityPxMs: -1.2, baseMs: 360 }),
    ).toBe(420);
  });

  it('الحد الأدنى والقصى من الرموز (160 و420)', () => {
    expect(releaseDuration({ distanceLeft: 1, distanceFull: 1, velocityPxMs: 10, baseMs: 360 })).toBe(160);
    expect(releaseDuration({ distanceLeft: 5000, distanceFull: 5000, velocityPxMs: 0.31, baseMs: 360 })).toBe(420);
  });
});
