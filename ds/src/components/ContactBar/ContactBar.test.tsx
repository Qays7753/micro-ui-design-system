import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { ContactBar, toInternational } from './ContactBar';

describe('ContactBar (BATCH2-SPECS §4.5)', () => {
  it('renders call and whatsapp links with icons and labels', () => {
    render(<ContactBar value="079 123 4567" label="عمر الزعبي" />);
    expect(screen.getByText(ar['contact.call'].text)).not.toBeNull();
    expect(screen.getByText(ar['contact.whatsapp'].text)).not.toBeNull();
    expect(screen.getByLabelText('اتصل بـعمر الزعبي')).not.toBeNull();
  });

  it('international form in the links (ق1): 079… → +96279…', () => {
    render(<ContactBar value="079 123 4567" label="أ" />);
    const call = screen.getByLabelText(/اتصل بـ/);
    expect(call.getAttribute('href')).toBe('tel:+962791234567');
    const wa = screen.getByLabelText(/واتساب/);
    expect(wa.getAttribute('href')).toBe('https://wa.me/962791234567');
  });

  it('market adds the outside-Micro caption', () => {
    render(<ContactBar value="0791234567" label="أ" market />);
    expect(screen.getByText(ar['contact.marketNote'].text)).not.toBeNull();
  });

  it('locked shows placeholders, never a number (ق2)', () => {
    const { container } = render(<ContactBar value="0791234567" label="أ" locked />);
    expect(container.textContent).not.toContain('079');
    expect(container.textContent).not.toContain('962');
  });

  it('driver density grows the targets (class contract)', () => {
    const { container } = render(<ContactBar value="0791234567" label="أ" density="large" />);
    expect(container.querySelector('.mds-contact-bar--large')).not.toBeNull();
  });

  it('toInternational strips spaces and the leading zero', () => {
    expect(toInternational('079 123 4567')).toBe('+962791234567');
  });
});

describe('ContactBar — DELIVERY 3.1 §2.3.1 options (أ5)', () => {
  it('showNumber: the number line + the copy button above the row', () => {
    const { container } = render(<ContactBar value="079 123 4567" label="عمر" showNumber />);
    expect(container.querySelector('.mds-contact-bar-number')).not.toBeNull();
    expect(screen.getByText('079 123 4567')).not.toBeNull();
    expect(screen.getByRole('button', { name: /انسخ رقم/ })).not.toBeNull();
  });

  it('message rides the WhatsApp link encoded (ق3), capped', () => {
    render(<ContactBar value="0791234567" label="أ" message="مرحبا، سؤال عن الطلب" />);
    const wa = screen.getByLabelText(/واتساب/);
    expect(wa.getAttribute('href')).toContain('?text=');
    expect(wa.getAttribute('href')).toContain(encodeURIComponent('مرحبا، سؤال عن الطلب'));
    const long = 'x'.repeat(1500);
    render(<ContactBar value="0791234567" label="ب" message={long} />);
    const wa2 = screen.getAllByLabelText(/واتساب/)[0];
    expect((wa2.getAttribute('href') || '').length).toBeLessThanOrEqual('https://wa.me/962791234567?text='.length + 1000);
  });

  it('whatsAppLabel: WhatsApp comes FIRST (order rule) with its custom label', () => {
    render(<ContactBar value="0791234567" label="أ" whatsAppLabel="ذكّره عبر واتساب" />);
    const first = document.querySelector('.mds-contact-bar-row')!.firstElementChild!;
    expect(first.textContent).toContain('ذكّره عبر واتساب');
  });

  it('channels="call": «اتصل» alone — no WhatsApp anywhere (ق of 2.3.1)', () => {
    const { container } = render(<ContactBar value="0791234567" label="أ" channels="call" />);
    expect(container.querySelector('.mds-contact-bar--call-only')).not.toBeNull();
    expect(screen.queryByLabelText(/واتساب/)).toBeNull();
  });

  it('canCall=false: no tel: link — «اتصل» opens the sheet instead (ق4)', () => {
    render(<ContactBar value="0791234567" label="أ" canCall={false} />);
    const call = screen.getByLabelText(/اتصل بـ/);
    expect(call.getAttribute('href')).toBeNull();
    fireEvent(call, new MouseEvent('click', { bubbles: true, cancelable: true }));
    const sheet = screen.getByRole('dialog');
    expect(sheet).not.toBeNull();
    expect(screen.getByText('0791234567')).not.toBeNull();
  });

  it('copied state: the copy button confirms (status line)', () => {
    render(<ContactBar value="0791234567" label="أ" showNumber />);
    fireEvent(screen.getByRole('button', { name: /انسخ رقم/ }), new MouseEvent('click', { bubbles: true }));
    expect(screen.getByText(ar['contact.copied'].text)).not.toBeNull();
  });
});
