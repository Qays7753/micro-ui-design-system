/**
 * اختبارات M8 — القوائم والسحب:
 *  - usePresence (ح14/ح15): الداخل entering→present، والخارج leaving في
 *    موضع السابق ثم يسقط، والاحتياط بلا أحداث CSS يسقط بعد المدد.
 *  - useStaggerOnce (ح13): أول زيارة للشاشة true وما بعدها false (ق2).
 *  - useSwipeAction (ح38) انتقلت إلى المكتبة مع اختباراتها (الجزء 5ج
 *    من جرد النقل) — اختباراتها في ds/src/motion/use-swipe-action.test.tsx.
 *  - صفوف المختبر للحركات الأربع تُعرض.
 */
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePresence } from '@micro/ds';
import { useStaggerOnce } from './stagger';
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
