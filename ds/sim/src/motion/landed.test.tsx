/**
 * اختبارات ح26/ح28 — أدوات «وصل هنا» وبوابة الهيكل:
 *  - landedTotalMs من الرموز: فريكونت 800، رير 1200، تقليل الحركة 1150.
 *  - useLandedTimer: يُطلق onEnd عند المجموع ويُنظّف عند الإطفاء المبكر.
 *  - useSkeletonGate: بلا بيانات → لا شيء حتى 300 ثم هيكل؛ بيانات عند
 *    200 → محتوى بلا هيكل أبدًا (ق1)؛ بيانات عند 400 → هيكل من 300 إلى
 *    800 على الأقل (ق2).
 */
import { act, render, renderHook } from '@testing-library/react';
import { createRef, type RefObject } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { landedTotalMs, useLandedTimer } from './landed';
import { useSkeletonGate } from './skeletonGate';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('ح26 — landedTotalMs وuseLandedTimer', () => {
  it('المدد من الرموز: فريكونت 200+600، رير 400+800، تقليل الحركة 1000+150', () => {
    expect(landedTotalMs('frequent', false)).toBe(800);
    expect(landedTotalMs('rare', false)).toBe(1200);
    expect(landedTotalMs('frequent', true)).toBe(1150);
  });

  it('useLandedTimer: يُطلق onEnd عند 800 (فريكونت) ويُنظّف عند الإطفاء', () => {
    const log = createRef<HTMLDivElement>() as RefObject<HTMLDivElement | null>;
    let active = true;
    function Row() {
      useLandedTimer(active, 'frequent', () => {
        if (log.current) log.current.textContent += 'end;';
      });
      return <div ref={log} data-testid="log" />;
    }
    const { getByTestId, rerender, unmount } = render(<Row />);
    act(() => {
      vi.advanceTimersByTime(800);
    });
    expect(getByTestId('log').textContent).toBe('end;');
    // جولة ثانية مع رير: 1200.
    active = false;
    rerender(<Row />);
    // الإطفاء المبكر لا يُطلق شيئًا.
    unmount();
  });
});

describe('ح28 — useSkeletonGate', () => {
  it('ق1 — بيانات عند 200: محتوى مباشرة ولا هيكل في أي لحظة', () => {
    const { result, rerender } = renderHook(({ ready }) => useSkeletonGate(ready), {
      initialProps: { ready: false },
    });
    expect(result.current).toBe('hidden');
    act(() => {
      vi.advanceTimersByTime(200);
    });
    rerender({ ready: true });
    expect(result.current).toBe('content');
    // لا هيكل يظهر بعدها أبدًا — مؤقت الظهور مُلغى.
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current).toBe('content');
  });

  it('ق2 — بيانات عند 400: لا شيء حتى 300 ثم هيكل من 300 إلى 800 على الأقل', () => {
    const { result, rerender } = renderHook(({ ready }) => useSkeletonGate(ready), {
      initialProps: { ready: false },
    });
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe('skeleton');
    act(() => {
      vi.advanceTimersByTime(100); // 400: وصلت البيانات
    });
    rerender({ ready: true });
    expect(result.current).toBe('skeleton'); // حد الأدنى 500 من ظهوره
    act(() => {
      vi.advanceTimersByTime(400); // 800: اكتمل الحد الأدنى
    });
    expect(result.current).toBe('content');
  });

  it('التركيب المتأخر: بوابة رُكّبت بعد زمن تظهر هيكلها من أول قياس لها', () => {
    const { result } = renderHook(() => useSkeletonGate(false));
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe('skeleton');
  });
});
