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

describe('AskLimit (ASK-2، البند 11)', () => {
  it('أكثر من 3: لا يُرسم شيء', () => {
    const { container } = render(<AskLimit count={4} />);
    expect(container.firstChild).toBeNull();
  });
  it.each([[3, 'بقي لك اليوم 3 أجوبة'], [2, 'جوابان'], [1, 'جواب واحد']])('بقي %i', (count, words) => {
    const { container } = render(<AskLimit count={count} time="غداً" />);
    expect(container.textContent).toContain(words);
    expect(container.textContent).not.toContain('تعود');
  });
  it('0: انتهت، ومتى تعود، وما بقي يعمل', () => {
    render(<AskLimit count={0} time="غداً الساعة 12:00 ص" />);
    const said = screen.getByRole('status').getAttribute('aria-label');
    expect(said).toContain('انتهت أجوبة المساعد الذكي لليوم.');
    expect(said).toContain('تعود غداً الساعة 12:00 ص.');
    expect(said).toContain('الأرقام والبحث والتسجيل تعمل الآن كالمعتاد.');
  });
});
