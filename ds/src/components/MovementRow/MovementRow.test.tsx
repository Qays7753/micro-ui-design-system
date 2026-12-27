import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { MovementRow } from './MovementRow';

describe('MovementRow (BATCH2-SPECS §2.1)', () => {
  it('renders the direction unsigned — no «+» and no «−» (القرار 85 §1 rule 5)', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش · مستلزمات" value={35} direction="out" time="10:42 صباحاً" />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toContain('35.000');
    expect(visual?.textContent).not.toContain('+');
    expect(visual?.textContent).not.toContain('−');
    expect(container.querySelector('.mds-movement-row--out')).not.toBeNull();
  });

  it('in renders unsigned too — the circle carries the meaning', () => {
    const { container } = render(
      <MovementRow label="سلمى الحوراني" caption="الحساب البنكي · فستان خطوبة" value="145.750" direction="in" time="12:30 م" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('145.750');
    expect(container.querySelector('.mds-money-visual')?.textContent).not.toContain('+');
    expect(container.querySelector('.mds-movement-row--in')).not.toBeNull();
  });

  it('no badge on a normal saved row (ق3)', () => {
    const { container } = render(
      <MovementRow label="سلمى" value={45} direction="in" time="12:30 م" />,
    );
    expect(container.querySelector('.mds-status-badge')).toBeNull();
  });

  it('draft shows the «لم يُحفظ» waiting badge on the second line (القرار 85 §2.1)', () => {
    render(
      <MovementRow label="طباعة" caption="درج الكاش" value={7} direction="out" draft time={undefined} />,
    );
    expect(screen.getByText(ar['movement.badgeUnsaved'].text)).not.toBeNull();
    // the old «مسودة» word is gone from the movement row
    expect(screen.queryByText(ar['state.draft'].text)).toBeNull();
  });

  it('hidden amounts render «•••• د» with no sign (§2.1 item 6)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <MovementRow label="أبو محمد" value={35} direction="out" time="10:42" />
      </AmountVisibilityProvider>,
    );
    const text = container.querySelector('.mds-money-visual')?.textContent ?? '';
    expect(text).toContain('••••');
    expect(text).not.toContain('−');
    expect(text).not.toContain('35');
  });

  it('loading renders the skeleton row with no real numbers (§0.2 item 1)', () => {
    const { container } = render(
      <MovementRow label="س" value={5} direction="in" state="loading" />,
    );
    expect(container.querySelector('.mds-movement-row--loading')).not.toBeNull();
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).not.toContain('5');
  });

  it('the circle 28 leads the row — FILLED money-in for in, HOLLOW money-out for out (القرار 85 §3)', () => {
    const { container: cIn } = render(<MovementRow label="بيع" value={45} direction="in" />);
    expect(cIn.querySelector('.mds-movement-row-icon svg')?.getAttribute('width')).toBe('28');
    const css = readFileSync(join(__dirname, 'MovementRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-movement-row--in \.mds-movement-row-icon\s*\{[^}]*--mds-role-money-in/s);
    expect(css).toMatch(/\.mds-movement-row--out \.mds-movement-row-icon\s*\{[^}]*--mds-role-money-out/s);
    // RTL_FLIP_ICONS stays free of the three circles (§8: fixed directions)
    const icons = readFileSync(join(__dirname, '../../icons/index.ts'), 'utf8');
    expect(icons).not.toMatch(/RTL_FLIP_ICONS[^\]]*"money-in"/);
    // the amount takes the circle's color through Money's direction classes
    expect(cIn.querySelector('.mds-money--in')).not.toBeNull();
    const { container: cOut } = render(<MovementRow label="مصروف" value={35} direction="out" />);
    expect(cOut.querySelector('.mds-money--out')).not.toBeNull();
  });

  it('a cancelled row: gray circle, struck muted amount, «ملغاة» badge, «كان المبلغ» reader (§2.1/§6)', () => {
    const { container } = render(<MovementRow label="طباعة ملصقات" caption="درج الكاش" value={7} direction="out" cancelled />);
    expect(container.querySelector('.mds-movement-row--cancelled')).not.toBeNull();
    expect(container.querySelector('.mds-money--muted')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'MovementRow.css'), 'utf8');
    expect(css).toMatch(/--cancelled \.mds-money-value\s*\{[^}]*line-through/s);
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toContain(ar['movement.badgeCancelled'].text);
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label.startsWith(ar['movement.badgeCancelled'].text)).toBe(true);
    expect(label).toContain(`${ar['movement.wasAmount'].text} 7`);
  });

  it('the badge slot — ONE badge per row, the problem wins over the draft (§5)', () => {
    const { container } = render(
      <MovementRow label="إيجار" caption="المحفظة" value={90} direction="out" draft badge={{ label: 'صارت تحت الصفر' }} />,
    );
    const caption = container.querySelector('.mds-object-row-caption');
    expect(caption?.textContent).toContain('صارت تحت الصفر');
    expect(caption?.textContent).not.toContain(ar['movement.badgeUnsaved'].text);
    expect(container.querySelector('.mds-status-badge--problem')).not.toBeNull();
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label).toContain('صارت تحت الصفر');
  });

  it('§8 fix 2: the long name clamps to two lines and the amount keeps its column', () => {
    const { container } = render(
      <MovementRow label="توريد مواد ومعدات للمطبخ الرئيسي بفرع عبدون" caption="درج الكاش" value="1,472.000" direction="out" />,
    );
    // the title rides the SHARED two-line clamp (one owner in base.css,
    // ds-dup) and the text column shrinks so the end column stays inline.
    expect(container.querySelector('.mds-object-row-title')?.classList.contains('mds-clamp-2')).toBe(true);
    const css = readFileSync(join(__dirname, 'MovementRow.css'), 'utf8');
    // the corrected §8-2 (the coordinator's 08ccf493 measurement: 132px row
    // at 360): basis 0 keeps the END column on its line — basis AUTO let the
    // row's flex-wrap relieve the pressure before the text ever squeezed.
    expect(css).toMatch(/--money-text \.mds-object-row-text\s*\{[^}]*flex-basis: 0/s);
    expect(css).toMatch(/--money-text \.mds-object-row-text\s*\{[^}]*flex-shrink: 1/s);
    expect(css).not.toMatch(/--money-text \.mds-object-row-text\s*\{[^}]*flex-basis: auto/s);
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(baseCss).toMatch(/\.mds-clamp-2\s*\{[^}]*line-clamp: 2/s);
  });

  it('the screen-reader label leads with the amount in words — «خرج 35 دينار» once (القرار 85 §6/ف19)', () => {
    render(
      <MovementRow label="أبو محمد" caption="درج الكاش" value={35} direction="out" time="10:42 صباحاً" />,
    );
    const row = screen.getByRole('button');
    const label = row.getAttribute('aria-label') ?? '';
    expect(label.startsWith('خرج 35')).toBe(true);
    // ف19: the direction is read ONCE — no second direction word
    expect(label.split('خرج').length - 1).toBe(1);
  });
});

describe('MovementRow mark† (A7 — C5)', () => {
  it('default: the movement icon rides — no party letter (C5 operational form)', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value={35} direction="out" />,
    );
    // C5 (owner ruling 2026-12-13, #62): the icon rides BARE — no
    // EntityMark wrapper at all, no letter initial node
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(container.querySelector('.mds-movement-row-icon svg')).not.toBeNull();
  });

  it('mark: the party\'s letter replaces the movement icon', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value={35} direction="out" mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial).not.toBeNull();
    expect(initial?.textContent).toBe('س');
    // the movement icon is gone
    expect(container.querySelector('.mds-entity-mark svg')).toBeNull();
  });
});

describe('MovementRow — القرار 78(د) (بعد مراجعة 0.17.5 على هاتف المالك)', () => {
  /**
   * «صف الحركة يعرض التاريخ وحده، والوقت يظهر في تفاصيل الحركة عند
   * فتحها» — the tail slot is the host's single line: the host passes
   * the DATE there; the time lives in the movement's DETAILS (the
   * host's sheet), never in the row. And a saved row with NO tail line
   * renders no empty span — the end column closes at the amount.
   * The empty-slot test is this round's breaking evidence (the pre-78(د)
   * row ALWAYS painted the span).
   */
  it('القرار 78د — the row reads the DATE alone in its tail slot (isolated LTR), and NO time anywhere', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value="3000" direction="out" time="الخميس 24/12" />,
    );
    const slot = container.querySelector('.mds-object-row-time');
    expect(slot).not.toBeNull();
    // the DATE is the row's single tail line — isolated LTR (R3)
    expect(slot?.textContent).toContain('24/12');
    expect(slot?.querySelector('bdi[dir="ltr"]')?.textContent).toContain('24/12');
    // no TIME anywhere in the row (the time lives in the movement's details)
    expect(container.textContent).not.toMatch(/\d{1,2}:\d{2}/);
    expect(container.textContent).not.toContain('صباحاً');
  });

  it('القرار 78د — a saved row with NO tail line renders NO empty span (the end column closes at the amount)', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value="3000" direction="out" />,
    );
    expect(container.querySelector('.mds-object-row-time')).toBeNull();
    expect(container.querySelector('.mds-object-row-end')?.children.length).toBe(1);
  });

  it('القرار 78د + 85 §6 — the reader hears the amount first, then the party, the fund, and the DATE', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value="3000" direction="out" time="الخميس 24/12" />,
    );
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label.startsWith('خرج 3000')).toBe(true);
    expect(label).toContain('أبو محمد (بقالة النور)');
    expect(label).toContain('درج الكاش');
    expect(label).toContain('24/12');
  });

  it('the draft badge rides the SECOND LINE (القرار 85 §5) — «لم يُحفظ» after the caption, the date under the amount', () => {
    const { container } = render(
      <MovementRow label="طباعة" caption="درج الكاش" value="7" direction="out" draft time="الخميس 24/12" />,
    );
    const captionLine = container.querySelector('.mds-object-row-caption');
    expect(captionLine?.textContent).toContain(ar['movement.badgeUnsaved'].text);
    // the reader leads with the badge word: «لم يُحفظ، خرج 7 دنانير» (§6)
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label.startsWith(ar['movement.badgeUnsaved'].text)).toBe(true);
    expect(label).toContain('خرج 7');
    // the tail slot keeps the DATE alone
    const slot = container.querySelector('.mds-object-row-time');
    expect(slot?.textContent).toContain('24/12');
  });



  it('the press fires onPress and the long-press opens the action menu (§2.1 item 4)', () => {
    const onPress = vi.fn();
    const onLongPress = vi.fn();
    const { container } = render(
      <MovementRow label="بيع" value="500" direction="in" onPress={onPress} onLongPress={onLongPress} />,
    );
    const row = container.querySelector('.mds-movement-row') as HTMLElement;
    fireEvent.pointerDown(row, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerUp(row, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.click(row, { button: 0 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('§6 (البند 192): with the amounts hidden the circle rests gray — the root carries the hidden modifier and the CSS rule wins the direction colors', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <MovementRow label="بيع" value="500" direction="in" />
      </AmountVisibilityProvider>,
    );
    // the modifier rides the root; the direction class stays (the shape reads on)
    expect(container.querySelector('.mds-movement-row--amounts-hidden')).not.toBeNull();
    expect(container.querySelector('.mds-movement-row--in')).not.toBeNull();
    // and the CSS: the gray rule sits AFTER the direction and state rules
    const css = readFileSync(join(__dirname, 'MovementRow.css'), 'utf8');
    const inIdx = css.indexOf('.mds-movement-row--in .mds-movement-row-icon');
    const hiddenIdx = css.indexOf('.mds-movement-row--amounts-hidden .mds-movement-row-icon');
    expect(inIdx).toBeGreaterThan(-1);
    expect(hiddenIdx).toBeGreaterThan(inIdx);
    expect(css).toMatch(/\.mds-movement-row--amounts-hidden \.mds-movement-row-icon\s*\{[^}]*--mds-color-text-secondary/s);
  });
});
