import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskLimit } from './AskLimit';

describe('AskLimit (BATCH2-SPECS §7.8)', () => {
  it('the two spec sentences render as given', () => {
    render(<AskLimit label={ar['ask.limitPermission'].text} />);
    expect(screen.getByText(ar['ask.limitPermission'].text)).not.toBeNull();
  });

  it('ق1: no problem color anywhere — the text rides text-secondary', () => {
    render(<AskLimit label={ar['ask.limitData'].text} />);
    const el = screen.getByRole('status');
    expect(el.className).not.toContain('problem');
    expect(el.textContent).toBe(ar['ask.limitData'].text);
  });

  it('no button (§7.8 item 2)', () => {
    const { container } = render(<AskLimit label={ar['ask.limitData'].text} />);
    expect(container.querySelector('button')).toBeNull();
  });

  it('the sr name is «Micro: <الجملة>» (§7.8 item 7)', () => {
    render(<AskLimit label={ar['ask.limitPermission'].text} />);
    expect(screen.getByRole('status').getAttribute('aria-label')).toBe(
      `${ar['ask.microPrefix'].text} ${ar['ask.limitPermission'].text}`,
    );
  });
});
