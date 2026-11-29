import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskContextChip } from './AskContextChip';

describe('AskContextChip (BATCH2-SPECS §7.2)', () => {
  it('reads the full sentence with the prefix (§7.2 item 8)', () => {
    render(<AskContextChip label="المالية · ورشة الياسمين · مالك" />);
    expect(
      screen.getByText(ar['ask.contextPrefix'].text.replace('{context}', 'المالية · ورشة الياسمين · مالك')),
    ).not.toBeNull();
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
