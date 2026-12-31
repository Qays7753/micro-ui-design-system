import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { AskConsent } from './index';

const f = () => {};

describe('AskConsent (MICRO-R8)', () => {
  it('يعرض نص السؤال حرفياً، وما لا يُرسل', () => {
    render(<AskConsent value="كيف أصوّر منتجاتي؟" onChange={f} onSend={f} onRefuse={f} />);
    expect(screen.getByText('كيف أصوّر منتجاتي؟')).toBeTruthy();
    expect(screen.getByText('بياناتك المالية، وطلباتك، وأسماء زبائنك')).toBeTruthy();
  });
  it('لا يرسل إلا بالضغط، ويرسل النص وحده', () => {
    const send = vi.fn();
    render(<AskConsent value=" كيف؟ " onChange={f} onSend={send} onRefuse={f} />);
    expect(send).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'أرسل السؤال' }));
    expect(send).toHaveBeenCalledWith('كيف؟');
  });
  it('«عدّل» يفتح النص للكتابة', () => {
    const change = vi.fn();
    render(<AskConsent value="سؤال" onChange={change} onSend={f} onRefuse={f} />);
    fireEvent.click(screen.getByRole('button', { name: 'عدّل' }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'سؤال آخر' } });
    expect(change).toHaveBeenCalledWith('سؤال آخر');
  });
  it('نص فارغ: لا يُرسل', () => {
    const send = vi.fn();
    render(<AskConsent value="  " onChange={f} onSend={send} onRefuse={f} />);
    fireEvent.click(screen.getByRole('button', { name: 'أرسل السؤال' }));
    expect(send).not.toHaveBeenCalled();
  });

  it('D8 (R5/5): الرئيسية «أرسل السؤال» على اليسار — أول ولد في الصف، والصف معكوس', () => {
    const { container } = render(<AskConsent value="كيف أصوّر منتجاتي؟" onChange={f} onSend={f} onRefuse={f} />);
    const row = container.querySelector('.mds-ask-consent-actions') as HTMLElement;
    const labels = [...row.querySelectorAll('button')].map((b) => b.textContent?.trim());
    // DOM: الرئيسية أولاً (تُقرأ أولاً، وهي السطر الأعلى حين يتكدّس الزوجان)
    expect(labels).toEqual(['أرسل السؤال', 'لا ترسل']);
    // CSS: row-reverse يجلس الولد الأول على جهة النهاية — اليسار في RTL
    const css = readFileSync(join(__dirname, 'AskConsent.css'), 'utf8');
    expect(css).toMatch(/\.mds-ask-consent-actions\s*\{[^}]*flex-direction:\s*row-reverse/);
    expect(css).toMatch(/\.mds-ask-consent-actions\s*\{[^}]*flex-wrap:\s*wrap/);
  });
});

