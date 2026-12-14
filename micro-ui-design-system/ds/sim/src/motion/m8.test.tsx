/**
 * اختبارات M8 — القوائم والسحب:
 *  - usePresence (ح14/ح15): الداخل entering→present، والخارج leaving في
 *    موضع السابق ثم يسقط، والاحتياط بلا أحداث CSS يسقط بعد المدد.
 *  - useStaggerOnce (ح13): أول زيارة للشاشة true وما بعدها false (ق2).
 *  - useSwipeAction (ح38): ق1 التمرير العمودي لا يحرك الصف؛ ق2 الإفلات
 *    عند 50 بطيئة تفتح وعند 40 تُغلق؛ ق4 لا onAction بلا ضغط الزر.
 *  - صفوف المختبر للحركات الأربع تُعرض.
 */
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePresence } from './usePresence';
import { useStaggerOnce } from './stagger';
import { useSwipeAction } from './useSwipeAction';
import { MotionLab } from './lab/MotionLab';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

type Row = { id: string; label: string };

describe('ح14/ح15 — usePresence', () => {
  function Harness({ rows }: { rows: Row[] }) {
    const { held, presenceOf } = usePresence(rows);
    return (
      <div>
        {held.map((r) => (
          <div key={r.id} data-presence={presenceOf(r.id)}>
            {r.label}
          </div>
        ))}
      </div>
    );
  }

  it('ح14: الجديد entering ثم present بعد الدخول الكاملة', async () => {
    const { rerender, getByText } = render(<Harness rows={[{ id: 'a', label: 'أ' }]} />);
    expect(getByText('أ').getAttribute('data-presence')).toBe('present');
    rerender(<Harness rows={[{ id: 'a', label: 'أ' }, { id: 'b', label: 'ب' }]} />);
    expect(getByText('ب').getAttribute('data-presence')).toBe('entering');
    expect(getByText('أ').getAttribute('data-presence')).toBe('present');
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(getByText('ب').getAttribute('data-presence')).toBe('present');
  });

  it('ح15: المحذوف يبقى leaving في موضع السابق ثم يسقط — وما بعده يبقى مستقرًا', async () => {
    const { rerender, getByText, queryByText } = render(
      <Harness rows={[{ id: 'a', label: 'أ' }, { id: 'b', label: 'ب' }, { id: 'c', label: 'ج' }]} />,
    );
    rerender(<Harness rows={[{ id: 'a', label: 'أ' }, { id: 'c', label: 'ج' }]} />);
    // ب غادر: يبقى مرسومًا leaving في موضعه بين أ وج
    expect(getByText('ب').getAttribute('data-presence')).toBe('leaving');
    expect(getByText('ج').getAttribute('data-presence')).toBe('present');
    const order = [...document.querySelectorAll('[data-presence]')].map((n) => n.textContent);
    expect(order).toEqual(['أ', 'ب', 'ج']);
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    // بعد المدة يسقط من الرسم
    expect(queryByText('ب')).toBeNull();
    expect(queryByText('أ')).not.toBeNull();
  });

  it('التراجع يعيد المحذوف في مكانه بدخول ح14', async () => {
    const { rerender, getByText } = render(
      <Harness rows={[{ id: 'a', label: 'أ' }, { id: 'b', label: 'ب' }, { id: 'c', label: 'ج' }]} />,
    );
    rerender(<Harness rows={[{ id: 'a', label: 'أ' }, { id: 'c', label: 'ج' }]} />);
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    // التراجع: ب يعاد في مكانه الأصلي (بين أ وج)
    rerender(<Harness rows={[{ id: 'a', label: 'أ' }, { id: 'b', label: 'ب' }, { id: 'c', label: 'ج' }]} />);
    expect(getByText('ب').getAttribute('data-presence')).toBe('entering');
    const order = [...document.querySelectorAll('[data-presence]')].map((n) => n.textContent);
    expect(order).toEqual(['أ', 'ب', 'ج']);
  });
});

describe('ح13 — useStaggerOnce', () => {
  it('أول زيارة للشاشة تُتابع وما بعدها لا (ق2)', () => {
    const { result, rerender } = renderHook(({ k }) => useStaggerOnce(k), { initialProps: { k: 's1' } });
    expect(result.current).toBe(true);
    rerender({ k: 's1' });
    expect(result.current).toBe(true); // نفس التركيب يبقى ظاهرًا (تُحسب مرة)
    const second = renderHook(() => useStaggerOnce('s1'));
    expect(second.result.current).toBe(false); // زيارة ثانية في الجلسة
    const other = renderHook(() => useStaggerOnce('s2'));
    expect(other.result.current).toBe(true);
  });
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

describe('صفوف المختبر M8', () => {
  it('ح13/ح14/ح38 تُعرض بأصفارها', async () => {
    render(<MotionLab />);
    expect(screen.getByText('ح13 تتابع الأقسام')).toBeTruthy();
    expect(screen.getByText('ح14/ح15 دخول عنصر وخروجه')).toBeTruthy();
    expect(screen.getByText('ح38 السحب على صف الطلب (§6.1 مانج)')).toBeTruthy();
    // إضافة صف — يدخل entering ثم يصير present
    fireEvent.click(screen.getByTestId('presence-add'));
    expect(document.querySelector('[data-lab-presence] [data-sim-presence="entering"]')).toBeTruthy();
    await act(async () => {
      vi.advanceTimersByTime(400);
    });
    expect(document.querySelector('[data-lab-presence] [data-sim-presence="entering"]')).toBeNull();
  });
});
