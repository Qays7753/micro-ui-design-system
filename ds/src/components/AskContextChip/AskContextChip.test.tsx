import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskContextChip } from './AskContextChip';

describe('AskContextChip (BATCH2-SPECS §7.2)', () => {
    it('79د (§6 ف10): the chip paints the SCREEN NAME alone — no drawn prefix, full sentence for the reader', () => {
    const { container } = render(<AskContextChip label="المالية · ورشة الياسمين · مالك" />);
    /* ف10: الاسم المرئي بلا «تسأل عن:» مرسومة ولا نص مقصوص — الجملة
       الكاملة عبر aria-label للقارئ وحده. */
    const chip = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(chip.textContent).not.toContain('تسأل عن');
    expect(chip.getAttribute('aria-label')).toBe(
      ar['ask.contextPrefix'].text.replace('{context}', 'المالية · ورشة الياسمين · مالك'),
    );
    expect(container.querySelector('.mds-ask-context-chip-caret')).not.toBeNull();
  });

  it('ق1: not interactive — no button/link role, no press', () => {
    const { container } = render(<AskContextChip label="المالية" />);
    expect(container.querySelector('button')).toBeNull();
    expect(container.querySelector('[role="button"]')).toBeNull();
    expect(container.querySelector('[role="link"]')).toBeNull();
    expect(container.querySelector('.mds-ask-context-chip')?.getAttribute('role')).toBeNull();
  });

  it('320: takes what remains after the close button (max-width 100%)', () => {
    const { container } = render(<AskContextChip label="المالية" />);
    const el = container.querySelector('.mds-ask-context-chip') as HTMLElement;
    expect(getComputedStyle(el).maxInlineSize).not.toBe('');
  });
});
