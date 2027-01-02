import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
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

  it('whatsAppLabel on the OLD links pair: WhatsApp comes FIRST (order rule) with its custom label', () => {
    render(<ContactBar value="0791234567" label="أ" pair="links" whatsAppLabel="ذكّره عبر واتساب" />);
    const first = document.querySelector('.mds-contact-bar-row')!.firstElementChild!;
    expect(first.textContent).toContain('ذكّره عبر واتساب');
  });

  it('whatsAppLabel on the default channel pair: the custom label shows, D1 keeps «اتصل» first', () => {
    render(<ContactBar value="0791234567" label="أ" whatsAppLabel="ذكّره عبر واتساب" />);
    const [first, second] = Array.from(document.querySelector('.mds-contact-bar-row')!.children);
    expect(first!.textContent).toBe(ar['contact.call'].text);
    expect(second!.textContent).toContain('ذكّره عبر واتساب');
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

describe('ContactBar — MARKET 2.1.7 options (B3, M-09)', () => {
  it('placement="sticky": the ActionBar shell class rides the root (القرار 29)', () => {
    const { container } = render(<ContactBar value="0791234567" label="أ" placement="sticky" />);
    expect(container.querySelector('.mds-contact-bar--sticky')).not.toBeNull();
    // the inline default carries no sticky class
    const plain = render(<ContactBar value="0791234567" label="أ" />);
    expect(plain.container.querySelector('.mds-contact-bar--sticky')).toBeNull();
  });

  it('primaryChannel="whatsapp" on the OLD links pair (ق2): that button is primary and FIRST in the row', () => {
    const { container } = render(
      <ContactBar value="0791234567" label="أ" pair="links" primaryChannel="whatsapp" />,
    );
    const row = container.querySelector('.mds-contact-bar-row') as HTMLElement;
    const first = row.firstElementChild as HTMLElement;
    expect(first.textContent).toBe(ar['contact.whatsapp'].text);
    expect(first.className).toContain('mds-button--primary');
    const second = first.nextElementSibling as HTMLElement;
    expect(second.textContent).toBe(ar['contact.call'].text);
    expect(second.className).toContain('mds-button--secondary');
  });

  it('primaryChannel="call" on the OLD links pair: call is primary and first', () => {
    const { container } = render(
      <ContactBar value="0791234567" label="أ" pair="links" primaryChannel="call" />,
    );
    const row = container.querySelector('.mds-contact-bar-row') as HTMLElement;
    const first = row.firstElementChild as HTMLElement;
    expect(first.textContent).toBe(ar['contact.call'].text);
    expect(first.className).toContain('mds-button--primary');
  });

  it('status: the line rides above the buttons with its icon and caption text', () => {
    const { container } = render(
      <ContactBar value="0791234567" label="أ" status={{ text: 'خارج ساعات التواصل (9ص–6م)، قد يتأخر الرد.' }} />,
    );
    const statusLine = container.querySelector('.mds-contact-bar-status') as HTMLElement;
    expect(statusLine).not.toBeNull();
    expect(statusLine.textContent).toContain('خارج ساعات التواصل');
    // above the buttons: the status precedes the row in the DOM
    const row = container.querySelector('.mds-contact-bar-row') as HTMLElement;
    expect(row.compareDocumentPosition(statusLine) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
  });

  it('disabled: both buttons carry aria-disabled (ق3 — dead presses)', () => {
    const { container } = render(
      <ContactBar value="0791234567" label="أ" disabled />,
    );
    for (const link of container.querySelectorAll('.mds-contact-bar-link')) {
      expect(link.getAttribute('aria-disabled')).toBe('true');
    }
  });

  it('numberLine="bottom": the compact line UNDER the pair, caption-strong number + copy sm', () => {
    const { container } = render(
      <ContactBar value="079 123 4567" label="أ" showNumber numberLine="bottom" />,
    );
    const bottom = container.querySelector('.mds-contact-bar-number--bottom') as HTMLElement;
    expect(bottom).not.toBeNull();
    // the number rides caption-strong inside the dir="ltr" span
    const number = bottom.querySelector('.mds-contact-bar-number-text') as HTMLElement;
    expect(number.textContent).toBe('079 123 4567');
    expect(number.className).toContain('mds-type-caption-strong');
    expect(number.getAttribute('dir')).toBe('ltr');
    // the copy action rides the line (the text-sm button with copy 16)
    expect(bottom.textContent).toContain(ar['contact.copyNumberAction'].text);
    // the pair stays ABOVE the bottom line: the row precedes it in the DOM
    const row = container.querySelector('.mds-contact-bar-row') as HTMLElement;
    expect(row.compareDocumentPosition(bottom) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('onBeforeOpen (ق1): the first press calls it, awaits the number, opens with it; busy state rides', async () => {
    let resolveFetch: (v: string) => void = () => {};
    const onBeforeOpen = vi.fn(() => new Promise<string>((res) => { resolveFetch = res; }));
    render(<ContactBar value="0791234567" label="أ" onBeforeOpen={onBeforeOpen} />);
    const call = screen.getByLabelText(/اتصل بـ/);
    fireEvent(call, new MouseEvent('click', { bubbles: true, cancelable: true }));
    expect(onBeforeOpen).toHaveBeenCalledTimes(1);
    // while fetching: aria-busy on the pressed channel
    expect(call.getAttribute('aria-busy')).toBe('true');
    resolveFetch('079 555 0000');
    await vi.waitFor(() => {
      expect(screen.getByLabelText(/اتصل بـ/).getAttribute('aria-busy')).toBeNull();
    });
    expect(onBeforeOpen).toHaveBeenCalledTimes(1);
  });

  it('onBeforeOpen failure (ق1): the error sentence replaces the status line; the buttons return', async () => {
    const onBeforeOpen = vi.fn(() => Promise.reject(new Error('offline')));
    const { container } = render(
      <ContactBar value="0791234567" label="أ" onBeforeOpen={onBeforeOpen} />,
    );
    fireEvent(screen.getByLabelText(/واتساب/), new MouseEvent('click', { bubbles: true, cancelable: true }));
    await vi.waitFor(() => {
      expect(container.querySelector('.mds-contact-bar-status')?.textContent)
        .toBe(ar['contact.numberError'].text);
    });
    expect(screen.getByLabelText(/واتساب/).getAttribute('aria-busy')).toBeNull();
  });

  it('R3 (DIAGNOSIS #106): the top number line isolates the digits LTR — the phone rides bdi dir="ltr" like the bottom line', () => {
    const { container } = render(<ContactBar value="0791234567" label="أ" showNumber />);
    const line = container.querySelector('.mds-contact-bar-number--top .mds-contact-bar-number-text, .mds-contact-bar-number .mds-contact-bar-number-text');
    const bdi = line?.querySelector('bdi.mds-isolated-value');
    expect(bdi?.getAttribute('dir')).toBe('ltr');
    expect(bdi?.textContent).toBe('0791234567');
    expect(line?.textContent).toBe('0791234567');
    // the copy button still carries the raw number in its aria-label
    expect(screen.getByLabelText(ar['contact.copyNumber'].text.replace('{name}', 'أ'))).not.toBeNull();
  });
});

describe('ContactBar pair="channel" + offline (13-market S14)', () => {
  const NAME = 'مؤسسة الخطيب للتغليف';

  it('ROUND-FIX §9 (owner 31/12/2026): `channel` is the DEFAULT pair — no `pair` needed; `links` is explicit and OLD', () => {
    // without `pair`: the root carries the channel modifier and both
    // buttons wear their channel colours
    const { container } = render(<ContactBar value="079 123 4567" label={NAME} />);
    expect(container.querySelector('.mds-contact-bar--channel')).not.toBeNull();
    const [call, wa] = Array.from(container.querySelectorAll('.mds-contact-bar-link'));
    expect(call!.className).toContain('mds-contact-bar-channel-call');
    expect(wa!.className).toContain('mds-contact-bar-channel-whatsapp');
    expect(call!.className).not.toContain('mds-button--secondary');
    expect(wa!.className).not.toContain('mds-button--secondary');
    // with pair="links": the OLD pair exactly as the default used to draw
    // it — two secondary buttons, no channel modifier, no preference line
    const old = render(<ContactBar value="079 123 4567" label={NAME} pair="links" />);
    expect(old.container.querySelector('.mds-contact-bar--channel')).toBeNull();
    const [oldCall, oldWa] = Array.from(old.container.querySelectorAll('.mds-contact-bar-link'));
    for (const a of [oldCall!, oldWa!]) {
      expect(a.className).toContain('mds-button--secondary');
      expect(a.className).not.toContain('mds-contact-bar-channel-call');
      expect(a.className).not.toContain('mds-contact-bar-channel-whatsapp');
    }
    expect(old.container.querySelector('.mds-contact-bar-preference')).toBeNull();
  });

  it('the links pair without a preference draws «اتصل» first — the order the old default had', () => {
    const { container } = render(<ContactBar value="0791234567" label={NAME} pair="links" />);
    const [first, second] = Array.from(container.querySelector('.mds-contact-bar-row')!.children);
    expect(first!.textContent).toBe(ar['contact.call'].text);
    expect(second!.textContent).toBe(ar['contact.whatsapp'].text);
  });

  it('the channel pair: اتصل wears the anchor colors and واتساب the WhatsApp green — NOT primary/secondary', () => {
    const { container } = render(<ContactBar value="079 123 4567" label={NAME} pair="channel" />);
    const call = screen.getByRole('link', { name: ar['sr.contactCall'].text.replace('{name}', NAME) });
    const wa = screen.getByRole('link', { name: ar['sr.contactWhatsapp'].text.replace('{name}', NAME) });
    expect(call.className).toContain('mds-contact-bar-channel-call');
    expect(call.className).not.toContain('mds-button--primary');
    expect(call.className).not.toContain('mds-button--secondary');
    expect(wa.className).toContain('mds-contact-bar-channel-whatsapp');
    expect(container.querySelector('.mds-contact-bar--channel')).not.toBeNull();
  });

  it('D1: the channel pair never swaps — «اتصل» first (the right in RTL) whatever the preference; the preference is one line above (S14 «يتبدل المكان» superseded 31/12/2026)', () => {
    for (const primaryChannel of ['whatsapp', 'call'] as const) {
      const { container } = render(<ContactBar value="079 123 4567" label={NAME} pair="channel" primaryChannel={primaryChannel} />);
      const row = container.querySelector('.mds-contact-bar-row') as HTMLElement;
      const [first, second] = [row.children[0] as HTMLElement, row.children[1] as HTMLElement];
      expect(first.textContent).toBe(ar['contact.call'].text);
      expect(first.className).toContain('mds-contact-bar-channel-call');
      expect(second.textContent).toBe(ar['contact.whatsapp'].text);
      expect(second.className).toContain('mds-contact-bar-channel-whatsapp');
      // the colors ride the channel classes, never the primary/secondary swap
      expect(first.className).not.toContain('mds-button--primary');
      expect(second.className).not.toContain('mds-button--primary');
      // the preference line: the owner's literal text, directly above the pair
      const line = container.querySelector('.mds-contact-bar-preference') as HTMLElement;
      expect(line.textContent).toBe(ar[primaryChannel === 'whatsapp' ? 'contact.prefersWhatsapp' : 'contact.prefersCall'].text);
      expect(line.textContent).toBe(primaryChannel === 'whatsapp' ? 'يفضّل المورد واتساب' : 'يفضّل المورد الاتصال');
      expect(line.nextElementSibling).toBe(row);
      expect(line.className).toContain('mds-type-caption');
    }
  });

  it('D1: without a preference the channel pair has no line, and the links pair keeps its old swap', () => {
    const plain = render(<ContactBar value="079 123 4567" label={NAME} pair="channel" />);
    expect(plain.container.querySelector('.mds-contact-bar-preference')).toBeNull();
    const links = render(<ContactBar value="079 123 4567" label={NAME} pair="links" primaryChannel="whatsapp" />);
    // the OLD variant (labelled قديم): unchanged — the preferred button is first, no line
    expect(links.container.querySelector('.mds-contact-bar-preference')).toBeNull();
    const row = links.container.querySelector('.mds-contact-bar-row') as HTMLElement;
    expect((row.children[0] as HTMLElement).textContent).toBe(ar['contact.whatsapp'].text);
  });

  it('D1: the preference line rides under the status line and above the pair, and with status both show', () => {
    const { container } = render(
      <ContactBar value="079 123 4567" label={NAME} pair="channel" primaryChannel="call" status={{ text: 'خارج ساعات التواصل' }} />,
    );
    const bar = container.querySelector('.mds-contact-bar') as HTMLElement;
    const order = Array.from(bar.children).map((c) => c.className.split(' ')[0]);
    expect(order.indexOf('mds-contact-bar-status')).toBeLessThan(order.indexOf('mds-contact-bar-preference'));
    expect(order.indexOf('mds-contact-bar-preference')).toBeLessThan(order.indexOf('mds-contact-bar-row'));
  });

  it('R5/6: the buttons are anchors but never underlined — the CSS contract', () => {
    const css = readFileSync(join(__dirname, 'ContactBar.css'), 'utf8');
    expect(css).toMatch(/\.mds-contact-bar-link\s*\{[^}]*text-decoration:\s*none;/);
  });

  it('R2/1: the bottom number line rides the shared isolation too (bdi dir=ltr, nowrap) — never splits at 200%', () => {
    const { container } = render(<ContactBar value="079 123 4567" label="أ" showNumber numberLine="bottom" />);
    const bottom = container.querySelector('.mds-contact-bar-number--bottom') as HTMLElement;
    const bdi = bottom.querySelector('bdi.mds-isolated-value') as HTMLElement;
    expect(bdi).not.toBeNull();
    expect(bdi.getAttribute('dir')).toBe('ltr');
    expect(bdi.textContent).toBe('079 123 4567');
  });

  it('offline: both buttons sit neutral with NO href — the links never open (S14 بلا إنترنت)', () => {
    const { container } = render(<ContactBar value="079 123 4567" label={NAME} pair="channel" offline />);
    expect(container.querySelector('.mds-contact-bar--offline')).not.toBeNull();
    const links = Array.from(container.querySelectorAll('.mds-contact-bar-link')) as HTMLAnchorElement[];
    expect(links.length).toBe(2);
    for (const a of links) {
      expect(a.getAttribute('href')).toBeNull();
      expect(a.getAttribute('aria-disabled')).toBe('true');
    }
  });

  it('the offline CSS and the channel pair carry the model measurements', () => {
    const css = readFileSync(join(__dirname, 'ContactBar.css'), 'utf8');
    expect(css).toContain('.mds-contact-bar--channel .mds-contact-bar-link');
    expect(css).toContain('var(--mds-color-contact-whatsapp)');
    expect(css).toContain('var(--mds-color-contact-whatsapp-pressed)');
    expect(css).toContain('.mds-contact-bar--offline .mds-contact-bar-link');
  });
});

describe('FIX-LIBRARY 49 — the channel pair label is the button type (S14 .bt 16/600)', () => {
  it('the channel rule sets the button size/line and outranks the sticky label-strong rule (#90) for the channel pair alone', () => {
    const css = readFileSync(join(__dirname, 'ContactBar.css'), 'utf8');
    const rule = css.match(/\.mds-contact-bar--channel \.mds-contact-bar-row \.mds-contact-bar-link\s*\{([^}]*)\}/);
    expect(rule).not.toBeNull();
    expect(rule![1]).toContain('font-size: var(--mds-type-button-size)');
    expect(rule![1]).toContain('line-height: var(--mds-type-button-line)');
    // the rule comes AFTER the sticky #90 rule in the file, so the channel pair wins at equal specificity
    expect(css.indexOf('.mds-contact-bar--channel .mds-contact-bar-row .mds-contact-bar-link')).toBeGreaterThan(
      css.indexOf('.mds-contact-bar--sticky .mds-contact-bar-row .mds-button'),
    );
  });
});
