import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskThinking } from './AskThinking';

/* MICRO-R6 §7 (القرار 93): دورة ربع اللفة اعتزلت — حلّ محلها شعار
 * MicroLogo بحركة `think` من التطبيق. اختبارات الدوران (الخطوة على
 * transform والنبض في تقليل الحركة) حُذفت مع الدوران نفسه، وبقي ما
 * نجا: الإعلان مرة واحدة، والسطر المتأخر بموعده — والاختبارات
 * الجديدة تثبت العلامة بدل الرمز. */
describe('AskThinking (BATCH2-SPECS §7.9 بعد MICRO-R6 §7)', () => {
  it('announces «يعمل Micro على الجواب» exactly once (ق1, 23.17)', () => {
    const { rerender } = render(<AskThinking mark={<span data-testid="think-logo" />} />);
    const region = screen.getByRole('status');
    expect(region.getAttribute('aria-label')).toBe(ar['ask.thinkingSr'].text);
    // a re-render of the SAME question does not re-announce (23.17)
    rerender(<AskThinking mark={<span data-testid="think-logo" />} />);
    expect(screen.getAllByRole('status').length).toBe(1);
  });

  it('the app\'s mark rides the working node — no internal rotating symbol (§7)', () => {
    const { container } = render(<AskThinking mark={<span data-testid="think-logo" />} />);
    expect(screen.getByTestId('think-logo')).not.toBeNull();
    // الرمز الدائر الداخلي حُذف مع الدوران: لا `.mds-ask-thinking-symbol`
    expect(container.querySelector('.mds-ask-thinking-symbol')).toBeNull();
    expect(container.querySelector('.mds-ask-thinking-mark')).not.toBeNull();
  });

  it('the mark is decorative for the reader — the status carries the label alone (23.17)', () => {
    const { container } = render(<AskThinking mark={<span data-testid="think-logo" />} />);
    expect(container.querySelector('.mds-ask-thinking-mark')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('the late line «ما زلت أبحث…» waits caption-after then appears (§2.4)', async () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<AskThinking mark={<span data-testid="think-logo" />} />);
      // قبل الموعد: لا سطر — العمل وحده، لا نبض نص.
      expect(container.querySelector('.mds-ask-thinking-late')).toBeNull();
      // الوقت الذي يقرؤه caption-after — تُستدعى فيه setLate.
      await act(async () => {
        vi.advanceTimersByTime(6000);
      });
      const late = screen.getByText(ar['ask.thinkingStill'].text);
      expect(late.getAttribute('class')).toContain('mds-ask-thinking-late');
      expect(late.getAttribute('class')).toContain('mds-type-caption');
    } finally {
      vi.useRealTimers();
    }
  });

  it('no mark: the status alone — the caption keeps its place (§7.9 item 7)', () => {
    render(<AskThinking />);
    const region = screen.getByRole('status');
    expect(region.getAttribute('aria-label')).toBe(ar['ask.thinkingSr'].text);
    expect(screen.queryByTestId('think-logo')).toBeNull();
  });
});
