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

describe('AskConsent (ASK-2، الدفعة 2)', () => {
  const button = (name: string) => screen.getByRole('button', { name });

  it('إذن المساعد: يذكر الملاحظات والأسماء والهواتف، ولا نص يُعدّل', () => {
    const agree = vi.fn();
    render(<AskConsent variant="assistant" onSend={agree} onRefuse={f} />);
    expect(screen.getByText('ملاحظاتك، حين يحتاجها السؤال')).toBeTruthy();
    expect(screen.getByText('قد يبقى فيها ما كتبته بنفسك، مثل اسم غير مسجّل.')).toBeTruthy();
    expect(screen.getByText('أسماء الزبائن والموردين المسجّلة')).toBeTruthy();
    expect(screen.getByText('أرقام الهواتف')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'عدّل' })).toBeNull();
    expect(agree).not.toHaveBeenCalled();
    fireEvent.click(button('أوافق'));
    expect(agree).toHaveBeenCalledTimes(1);
  });
  it('من وافق سابقاً يُقال له لماذا نسأله ثانية، وسطر الصوت دائماً', () => {
    const { rerender } = render(<AskConsent variant="assistant" onSend={f} onRefuse={f} />);
    expect(screen.queryByText(/وافقت سابقاً/)).toBeNull();
    expect(screen.getByText(/تسجيلك الصوتي/)).toBeTruthy();
    rerender(<AskConsent variant="assistant" returned onSend={f} onRefuse={f} />);
    expect(screen.getByText(/وافقت سابقاً/)).toBeTruthy();
    expect(screen.getByText(/تسجيلك الصوتي/)).toBeTruthy();
  });
  it('التذكّر: يقول إنه قد يُرسل، ثم سطر واحد مع «تراجع»', () => {
    const undo = vi.fn();
    const save = vi.fn();
    const props = { variant: 'remember' as const, value: 'المحل مغلق يوم الجمعة', onChange: f, onSend: save, onRefuse: f };
    const { rerender } = render(<AskConsent {...props} />);
    expect(screen.getByText(/قد يُرسل مع أسئلتك/)).toBeTruthy();
    fireEvent.click(button('نعم'));
    expect(save).toHaveBeenCalledWith('المحل مغلق يوم الجمعة');
    rerender(<AskConsent {...props} state="done" onUndo={undo} />);
    expect(screen.getByRole('status').textContent).toContain('سأتذكّر هذا');
    expect(screen.queryByRole('button', { name: 'نعم' })).toBeNull();
    fireEvent.click(button('تراجع'));
    expect(undo).toHaveBeenCalled();
  });
  it('التحسين: النص حرفياً، وما يُرسل هو ما يظهر', () => {
    const send = vi.fn();
    const { container } = render(<AskConsent variant="improve" value="كم زائراً شاهد حسابي؟" onChange={f} onSend={send} onRefuse={f} />);
    const shown = container.querySelector('q')?.textContent;
    fireEvent.click(button('أرسل النص'));
    expect(send).toHaveBeenCalledWith(shown);
  });
  it('الفشل: يُقال، ويبقى النص، والزر «أعد المحاولة»', () => {
    render(<AskConsent variant="improve" state="failed" value="سؤال" onChange={f} onSend={f} onRefuse={f} />);
    expect(screen.getByRole('alert').textContent).toContain('لم يُرسل شيء');
    expect(screen.getByText('سؤال')).toBeTruthy();
    expect(button('أعد المحاولة')).toBeTruthy();
  });
  it('القائمة ممتلئة: لا «نعم»، والزر يفتح القائمة ولا يحفظ', () => {
    const open = vi.fn();
    const save = vi.fn();
    render(<AskConsent variant="remember" state="full" max={30} value="المحل مغلق يوم الجمعة" onChange={f} onOpen={open} onSend={save} onRefuse={f} />);
    expect(screen.getByText(/30 معلومة/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'نعم' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'عدّل' })).toBeNull();
    fireEvent.click(button('افتح القائمة'));
    expect(open).toHaveBeenCalled();
    expect(save).not.toHaveBeenCalled();
  });
  it('أكثر من مشروع: يقول لأي مشروع يُحفظ', () => {
    const { container } = render(<AskConsent variant="remember" projectName="Zman Greens" value="س" onSend={f} onRefuse={f} />);
    expect(container.textContent).toContain('يُحفظ لمشروع Zman Greens وحده.');
  });
});
