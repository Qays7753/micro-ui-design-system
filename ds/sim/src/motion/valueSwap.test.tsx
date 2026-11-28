/**
 * اختبارات ح17 — ValueSwap (تبدّل الرقم):
 *  - أول عرض بلا حركة (ق3): لا طبقة قديمة ولا سمات بدّل.
 *  - الزيادة: القديمة تحمل القيمة القديمة والمخفية عن القارئ، والجديدة
 *    القيمة الجديدة، والسمة data-sim-value-swap='up'.
 *  - النقص يقلب السمة down، والتساوي لا يعيد الحركة، والقيم المتتالية
 *    ترفع عدّاد النسخة (فلا تتداخل حركتان).
 *  - النافذة تنظف بعد الإضاءة فلا يبقى رقم قديم في DOM (ح17 الممنوع).
 *  - onAnchor يضع data-sim-value-flash='anchor' (رمز 8.3).
 */
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ValueSwap } from './valueSwap';

function Harness({ value, onAnchor = false }: { value: number; onAnchor?: boolean }) {
  return (
    <ValueSwap value={value} onAnchor={onAnchor}>
      {(v) => <span data-testid="money">{v}</span>}
    </ValueSwap>
  );
}

describe('ح17 — ValueSwap', () => {
  it('أول عرض بلا حركة: لا طبقة قديمة ولا سمة بدّل (ق3)', () => {
    render(<Harness value={100} />);
    expect(document.querySelector('.sim-value-swap__old')).toBeNull();
    expect(document.querySelector('[data-sim-value-swap="up"]')).toBeNull();
    expect(document.querySelector('[data-sim-value-swap="down"]')).toBeNull();
    expect(screen.getByTestId('money').textContent).toBe('100');
  });

  it('الزيادة: القديمة بالقيمة القديمة aria-hidden والجديدة بالجديدة والسمة up', () => {
    const { rerender } = render(<Harness value={100} />);
    act(() => {
      rerender(<Harness value={150} />);
    });
    expect(document.querySelector('[data-sim-value-swap="up"]')).toBeTruthy();
    const old = document.querySelector('.sim-value-swap__old');
    expect(old?.getAttribute('aria-hidden')).toBe('true');
    expect(old?.textContent).toBe('100'); // القديمة بالقديم لا بالجديد
    expect(document.querySelector('.sim-value-swap__new')?.textContent).toBe('150');
    expect(document.querySelector('.sim-value-swap__flash')).toBeTruthy();
  });

  it('النقص يقلب السمة down', () => {
    const { rerender } = render(<Harness value={150} />);
    act(() => {
      rerender(<Harness value={120} />);
    });
    expect(document.querySelector('[data-sim-value-swap="down"]')).toBeTruthy();
    expect(document.querySelector('.sim-value-swap__old')?.textContent).toBe('150');
  });

  it('التساوي لا يعيد الحركة، والنسخة تتصاعد للقيم المتتالية', () => {
    const { rerender } = render(<Harness value={100} />);
    act(() => {
      rerender(<Harness value={200} />);
    });
    expect(document.querySelector('[data-sim-value-n]')?.getAttribute('data-sim-value-n')).toBe('1');
    act(() => {
      rerender(<Harness value={200} />);
    });
    expect(document.querySelector('[data-sim-value-n]')?.getAttribute('data-sim-value-n')).toBe('1');
    act(() => {
      rerender(<Harness value={260} />);
    });
    expect(document.querySelector('[data-sim-value-n]')?.getAttribute('data-sim-value-n')).toBe('2');
  });

  it('النافذة تنظف الطبقة القديمة بعد الإضاءة (لا رقم قديم عالق في DOM)', async () => {
    vi.useFakeTimers();
    const { rerender } = render(<Harness value={100} />);
    act(() => {
      rerender(<Harness value={180} />);
    });
    expect(document.querySelector('.sim-value-swap__old')).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(1200); // flash 800 + هامش 240 + فاصل
    });
    expect(document.querySelector('.sim-value-swap__old')).toBeNull();
    expect(document.querySelector('.sim-value-swap__flash')).toBeNull();
    expect(screen.getByTestId('money').textContent).toBe('180');
    vi.useRealTimers();
  });

  it('onAnchor يضع سم المرساة (رمز 8.3: value-flash-on-anchor)', () => {
    const { rerender } = render(<Harness value={100} onAnchor />);
    act(() => {
      rerender(<Harness value={140} onAnchor />);
    });
    expect(document.querySelector("[data-sim-value-flash='anchor']")).toBeTruthy();
  });

  it('الرموز ح17 سليمة: value من 8.1 لا قيم خام', async () => {
    const { MOTION } = await import('./tokens');
    expect(MOTION.value).toEqual({ shift: 6, out: 120, in: 200, overlap: 60, flash: 800 });
  });
});
