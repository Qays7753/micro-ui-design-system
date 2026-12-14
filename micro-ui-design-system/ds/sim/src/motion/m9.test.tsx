/**
 * اختبارات M9 — البيانات:
 *  - useChartMorph (ح19/ح20): الظهور بلا نمو، التغيّر بنفس العدد scaleY
 *    من النسبة القديمة÷الجديدة، العدّ المختلف تلاشٍ، القيم مخفية أثناء morph.
 *  - useLiveExpiry (ح23): «قريباً» عند T−60 و«انتهى» عند T بالفحص
 *    المصطناع، بلا تحديث أسرع من دقيقة (ق1/ق2).
 *  - useExpandInPlace (ح39): التوسيع قصّ بالفرق والطي بعكسه، والسهم 180.
 *  - صفوف المختبر تُعرض بأصفارها.
 */
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useChartMorph } from './chartMorph';
import { useLiveExpiry } from './useLiveExpiry';
import { useExpandInPlace } from './expandInPlace';
import { MotionLab } from './lab/MotionLab';
import { useRef } from 'react';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('ح19/ح20 — useChartMorph', () => {
  it('ح19: الظهور بوضع appearing ثم idle — بلا scaleY (ق1: transform الأعمدة none في الإطارات)', () => {
    const { result } = renderHook(() => useChartMorph([
      { key: 'a', value: 50 }, { key: 'b', value: 30 },
    ]));
    act(() => result.current.appear());
    expect(result.current.phase).toBe('appearing');
    result.current.bars.forEach((b) => expect(b.scaleYFrom).toBeNull());
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current.phase).toBe('idle');
  });

  it('ح20: نفس العدد — scaleYFrom = القديم÷الجديد والقيم مخفية أثناء morph', () => {
    const { result } = renderHook(() => useChartMorph([
      { key: 'a', value: 40 }, { key: 'b', value: 80 },
    ]));
    act(() => result.current.morph([{ key: 'a', value: 80 }, { key: 'b', value: 40 }]));
    expect(result.current.phase).toBe('morphing');
    expect(result.current.labelsHidden).toBe(true);
    const a = result.current.bars.find((b) => b.key === 'a')!;
    const b = result.current.bars.find((b) => b.key === 'b')!;
    expect(a.scaleYFrom).toBeCloseTo(0.5); // 40→80: يبدأ بنصف الارتفاع الجديد
    expect(b.scaleYFrom).toBeCloseTo(2); // 80→40: يبدأ بمضاعفه
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current.phase).toBe('idle');
    expect(result.current.labelsHidden).toBe(false);
    expect(result.current.bars.find((x) => x.key === 'a')!.value).toBe(80);
  });

  it('ح20 — عدد مختلف: تلاشٍ sm والبيانات تتبدل بعده', () => {
    const { result } = renderHook(() => useChartMorph([
      { key: 'a', value: 40 }, { key: 'b', value: 80 },
    ]));
    act(() => result.current.morph([{ key: 'a', value: 40 }, { key: 'b', value: 80 }, { key: 'c', value: 20 }]));
    expect(result.current.phase).toBe('morphing');
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(result.current.bars).toHaveLength(3);
    expect(result.current.phase).toBe('idle');
  });

  it('ح20 — عمود 0→غير0 يظهر بالتلاشٍ بلا scaleY، والعكس يختفي', () => {
    const { result } = renderHook(() => useChartMorph([
      { key: 'a', value: 0 }, { key: 'b', value: 50 },
    ]));
    act(() => result.current.morph([{ key: 'a', value: 30 }, { key: 'b', value: 0 }]));
    const a = result.current.bars.find((b) => b.key === 'a')!;
    const b = result.current.bars.find((b) => b.key === 'b')!;
    expect(a.zeroReveal).toBe(true);
    expect(a.scaleYFrom).toBeNull();
    expect(b.zeroHide).toBe(true);
  });
});

describe('ح23 — useLiveExpiry', () => {
  it('ق1: الشارة «قريباً» في أول فحص بعد T−60 و«انتهى» بعد T — بساعة مصطنعة', () => {
    const T = Date.now() + 90 * 60 * 1000;
    const { result } = renderHook(() => useLiveExpiry(T));
    expect(result.current.phase).toBe('plenty');
    act(() => {
      vi.advanceTimersByTime(100); // الفحص الأول (مؤقت 0)
    });
    expect(result.current.phase).toBe('plenty'); // 90 دقيقة متبقية
    act(() => {
      vi.advanceTimersByTime(31 * 60 * 1000); // متبقٍ 59 دقيقة
    });
    expect(result.current.phase).toBe('soon');
    act(() => {
      vi.advanceTimersByTime(60 * 60 * 1000); // انتهى
    });
    expect(result.current.phase).toBe('expired');
  });

  it('ق2: بلا تحديث أسرع من دقيقة — الفحص التالي محاذى لبداية الدقيقة', () => {
    const T = Date.now() + 90 * 60 * 1000;
    const { result } = renderHook(() => useLiveExpiry(T));
    act(() => {
      vi.advanceTimersByTime(100);
    });
    const next = result.current.nextTickInMs;
    expect(next).toBeGreaterThan(0);
    expect(next).toBeLessThanOrEqual(60_000);
  });
});

describe('ح39 — useExpandInPlace', () => {
  function ExpandHarness() {
    const ref = useRef<HTMLDivElement | null>(null);
    const ex = useExpandInPlace(ref);
    return (
      <div>
        <div ref={ref} className="sim-expand" style={ex.clipStyle} data-lab-expand={ex.expanded ? 'open' : 'closed'}>
          {ex.expanded ? <div data-testid="extra" style={ex.contentStyle}>المزيد</div> : null}
        </div>
        <button data-testid="toggle" onClick={ex.toggle}>{ex.expanded ? 'أطوِ' : 'إظهار المزيد'}</button>
        <span data-testid="arrow" style={ex.arrowStyle} data-lab-arrow={ex.expanded ? '180' : '0'} />
      </div>
    );
  }

  it('التوسيع: المحتوى يظهر والسهم 180 — والطي يعيد الأصل', () => {
    const { getByTestId } = render(<ExpandHarness />);
    expect(screen.queryByTestId('extra')).toBeNull();
    fireEvent.click(getByTestId('toggle'));
    expect(getByTestId('extra')).toBeTruthy();
    expect(getByTestId('arrow').getAttribute('data-lab-arrow')).toBe('180');
    fireEvent.click(getByTestId('toggle'));
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.queryByTestId('extra')).toBeNull();
    expect(getByTestId('arrow').getAttribute('data-lab-arrow')).toBe('0');
  });
});

describe('صفوف المختبر M9', () => {
  it('ح19–ح23 وح39 تُعرض', () => {
    render(<MotionLab />);
    expect(screen.getByText('ح19 الظهور + ح20 تغيّر البيانات')).toBeTruthy();
    expect(screen.getByText('ح21 المسار + ح22 نسبة الدفع')).toBeTruthy();
    expect(screen.getByText('ح23 الوقت الحي')).toBeTruthy();
    expect(screen.getByText('ح39 التوسيع والطي في المكان (§6.1 مانج)')).toBeTruthy();
    fireEvent.click(screen.getByTestId('lab-chart-appear'));
    expect(document.querySelector('[data-lab-chart="appearing"]')).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(300);
    });
  });
});
