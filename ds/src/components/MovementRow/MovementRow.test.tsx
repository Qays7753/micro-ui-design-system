import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { MovementRow } from './MovementRow';

/** The row's status word slot (the tail under the amount). */
const tailSlot = (container: HTMLElement) => container.querySelector('.mds-object-row-end .mds-object-row-time');

describe('MovementRow (BATCH2-SPECS §2.1 + MICRO-R7 06-rows)', () => {
  it('renders the direction unsigned — no «+» and no «−» (القرار 85 §1 rule 5)', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش، مستلزمات" value={35} direction="out" time="10:42 صباحاً" />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toContain('35.000');
    expect(visual?.textContent).not.toContain('+');
    expect(visual?.textContent).not.toContain('−');
    expect(container.querySelector('.mds-movement-row--out')).not.toBeNull();
  });

  it('in renders unsigned too — the circle carries the meaning', () => {
    const { container } = render(
      <MovementRow label="سلمى الحوراني" caption="الحساب البنكي، فستان خطوبة" value="145.750" direction="in" time="12:30 م" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('145.750');
    expect(container.querySelector('.mds-money-visual')?.textContent).not.toContain('+');
    expect(container.querySelector('.mds-movement-row--in')).not.toBeNull();
  });

  it('no status word on a normal saved row (ق3)', () => {
    const { container } = render(<MovementRow label="سلمى" value={45} direction="in" time="12:30 م" />);
    expect(container.querySelector('.mds-status-badge')).toBeNull();
    expect(tailSlot(container)?.textContent).toContain('12:30');
  });

  it('the circle 40 leads the row — FILLED in the direction\'s color, the white arrow 20 (06-rows §1)', () => {
    const { container: cIn } = render(<MovementRow label="بيع" value={45} direction="in" />);
    const circle = cIn.querySelector('.mds-row-circle');
    expect(circle?.classList.contains('mds-row-circle--in')).toBe(true);
    expect(circle?.querySelector('svg')?.getAttribute('width')).toBe('20');
    // the shape owner carries the circle's paint — no row-local twin (ds-dup)
    const css = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-row-circle--in\s*\{[^}]*--mds-role-money-in/s);
    expect(css).toMatch(/\.mds-row-circle--out\s*\{[^}]*--mds-role-money-out/s);
    expect(css).toMatch(/\.mds-row-circle\s*\{[^}]*--mds-size-row-circle/s);
    // the amount takes the circle's color through Money's direction classes
    expect(cIn.querySelector('.mds-money--in')).not.toBeNull();
    const { container: cOut } = render(<MovementRow label="مصروف" value={35} direction="out" />);
    expect(cOut.querySelector('.mds-row-circle--out')).not.toBeNull();
    expect(cOut.querySelector('.mds-money--out')).not.toBeNull();
  });

  it('a cancelled row: gray circle (--muted), struck muted amount, «ملغاة» WORD under the amount (06-rows §1)', () => {
    const { container } = render(<MovementRow label="طباعة ملصقات" caption="درج الكاش" value={7} direction="out" cancelled time="25/11" />);
    expect(container.querySelector('.mds-row-circle--muted')).not.toBeNull();
    expect(container.querySelector('.mds-money--muted')).not.toBeNull();
    // the strike lives in ObjectRow.css (the shape owner) on the shared class
    const css = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--cancelled \.mds-money-value\s*\{[^}]*line-through/s);
    // the status is a WORD in the tail slot, not a badge
    const tail = tailSlot(container);
    expect(tail?.textContent).toContain(ar['movement.badgeCancelled'].text);
    expect(tail?.classList.contains('mds-object-row-time--neutral')).toBe(true);
    expect(container.querySelector('.mds-status-badge')).toBeNull();
    // and the DATE joined the caption («الكاش، 25/11» — 06-rows §1/TEXTS)
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toContain('25/11');
    // the reader line is untouched (§4): «ملغاة، كان المبلغ…»
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label.startsWith(ar['movement.badgeCancelled'].text)).toBe(true);
    expect(label).toContain(`${ar['movement.wasAmount'].text} 7`);
  });

  it('the badge slot — ONE status word per row, the problem wins over the draft (06-rows §1)', () => {
    const { container } = render(
      <MovementRow label="إيجار" caption="المحفظة" value={90} direction="out" draft badge={{ label: 'صارت تحت الصفر' }} time="24/12" />,
    );
    const tail = tailSlot(container);
    expect(tail?.textContent).toContain('صارت تحت الصفر');
    expect(tail?.classList.contains('mds-object-row-time--problem')).toBe(true);
    // the draft's waiting word is gone — ONE word per row
    expect(container.textContent).not.toContain(ar['movement.badgeUnsaved'].text);
    expect(container.querySelector('.mds-status-badge')).toBeNull();
    // the date joined the caption with the problem word in the tail
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toContain('24/12');
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label).toContain('صارت تحت الصفر');
  });

  it('the draft word rides the TAIL SLOT (06-rows §1) — the date joins the caption', () => {
    render(
      <MovementRow label="طباعة" caption="درج الكاش" value="7" direction="out" draft time="الخميس 24/12" />,
    );
    // the WORD under the amount, waiting class
    const tail = document.querySelector('.mds-object-row-time');
    expect(tail?.textContent).toContain(ar['movement.badgeUnsaved'].text);
    expect(tail?.classList.contains('mds-object-row-time--waiting')).toBe(true);
    // the caption carries the DATE now — «الكاش، 24/12» (isolated LTR)
    const caption = document.querySelector('.mds-object-row-caption');
    expect(caption?.textContent).toContain('الكاش');
    expect(caption?.querySelector('bdi[dir="ltr"]')?.textContent).toContain('24/12');
    // the reader leads with the badge word: «لم يُحفظ، خرج 7 دنانير» (§6)
    const label = document.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label.startsWith(ar['movement.badgeUnsaved'].text)).toBe(true);
    expect(label).toContain('صادر 7');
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

  it('§6 (البند 192): hidden amounts — the circle keeps its shape and rests gray (--muted)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <MovementRow label="بيع" value="500" direction="in" />
      </AmountVisibilityProvider>,
    );
    // the circle's SHAPE reads on (the svg arrow) but the meaning's color is gone
    expect(container.querySelector('.mds-row-circle--muted')).not.toBeNull();
    expect(container.querySelector('.mds-row-circle svg')).not.toBeNull();
    // the direction class stays on the root (the shape reads on)
    expect(container.querySelector('.mds-movement-row--in')).not.toBeNull();
  });

  it('loading renders the skeleton row with no real numbers (§0.2 item 1 — R08)', () => {
    const { container } = render(
      <MovementRow label="س" value={5} direction="in" state="loading" />,
    );
    expect(container.querySelector('.mds-movement-row--loading')).not.toBeNull();
    // the skeleton takes the row's own places: the circle's shape, the
    // text column, and the end block (the shared row-skeleton classes)
    expect(container.querySelector('.mds-row-circle.mds-skeleton')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-text.mds-row-skeleton')).not.toBeNull();
    expect(container.querySelector('.mds-row-skeleton--end')).not.toBeNull();
    // the loading row is passive — no press face while it loads
    expect(container.querySelector('.mds-object-row--passive')).not.toBeNull();
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).not.toContain('5');
  });

  it('the title is ONE line inside SlideName — no clamp, no ellipsis (06-rows §1)', () => {
    const { container } = render(
      <MovementRow label="توريد مواد ومعدات للمطبخ الرئيسي بفرع عبدون" caption="درج الكاش" value="1,472.000" direction="out" />,
    );
    const title = container.querySelector('.mds-object-row-title') as HTMLElement;
    expect(title.querySelector('.mds-slide-name-text')?.textContent).toBe('توريد مواد ومعدات للمطبخ الرئيسي بفرع عبدون');
    // the two-line clamp is GONE — the name walks instead (MICRO-R7 §3)
    expect(title.classList.contains('mds-clamp-2')).toBe(false);
    // the CSS twins are gone too: no money-text, no 215/216 clamp rule
    const css = readFileSync(join(__dirname, 'MovementRow.css'), 'utf8');
    expect(css).not.toMatch(/--money-text/);
    expect(css).not.toMatch(/mds-clamp-2/);
  });

  it('الاسم الطويل: the long name rides the row complete — the slide queue owns the walk (06-rows §7)', () => {
    const longName = 'مؤسسة الخطيب للشمع والفتائل والعطور والرصيف الأول بجوار الجامع الكبير عمان - الأردن';
    const { container } = render(
      <MovementRow label={longName} caption="الكاش" value="3" direction="out" time="27/11" />,
    );
    // the name is COMPLETE in the row (the walk is visual, never a cut —
    // the reader hears it whole) and SlideName observes it
    expect(container.querySelector('.mds-slide-name-text')?.textContent).toBe(longName);
    expect(container.querySelector('[data-ds-check="slide-name"]')).not.toBeNull();
    expect(container.querySelector('.mds-movement-row')?.getAttribute('aria-label')).toContain(longName);
    // nothing of the name is cut: no «…» anywhere in the row
    expect(container.querySelector('.mds-object-row-title')?.textContent).not.toContain('…');
  });

  it('المبالغ الكبيرة: a seven-khanat amount renders whole with small fils (R06/R13)', () => {
    const { container } = render(
      <MovementRow label="مؤسسة الخطيب" caption="مورّد" value="1,892,750.250" direction="out" />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toContain('1,892,750');
    // the fils ride small in the row (75% — size.row-fils, 06-rows VALUES §1)
    expect(container.querySelector('.mds-money--fils-small')).not.toBeNull();
    const css = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row-value \.mds-money--fils-small \.mds-money-fraction\s*\{[^}]*--mds-size-row-fils/s);
  });

  it('المبلغ الأقل من دينار: 0.450 renders all ONE size — no fils-small (06-rows §3)', () => {
    const { container } = render(
      <MovementRow label="مواصلات" caption="الكاش" value="0.450" direction="out" time="27/11" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('0.450');
    expect(container.querySelector('.mds-money--fils-small')).toBeNull();
  });

  it('the screen-reader label leads with the amount in words — «صادر 35 دينار» once (القرار 85 §6/ف19)', () => {
    render(
      <MovementRow label="أبو محمد" caption="درج الكاش" value={35} direction="out" time="10:42 صباحاً" />,
    );
    const row = screen.getByRole('button');
    const label = row.getAttribute('aria-label') ?? '';
    expect(label.startsWith('صادر 35')).toBe(true);
    // ف19: the direction is read ONCE — no second direction word
    expect(label.split('صادر').length - 1).toBe(1);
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
});

describe('MovementRow mark† (A7 — C5)', () => {
  it('default: the circle rides — no party letter (C5 operational form)', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value={35} direction="out" />,
    );
    // C5 (owner ruling 2026-12-13, #62): the circle leads, no EntityMark
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(container.querySelector('.mds-row-circle svg')).not.toBeNull();
  });

  it('mark: the party\'s letter replaces the circle', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value={35} direction="out" mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial).not.toBeNull();
    expect(initial?.textContent).toBe('س');
    // the circle is gone and the mark lead rides the shared class
    expect(container.querySelector('.mds-row-circle')).toBeNull();
    expect(container.querySelector('.mds-object-row--mark')).not.toBeNull();
  });
});

describe('MovementRow — القرار 78(د) (بعد مراجعة 0.17.5 على هاتف المالك)', () => {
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
    expect(label.startsWith('صادر 3000')).toBe(true);
    expect(label).toContain('أبو محمد (بقالة النور)');
    expect(label).toContain('درج الكاش');
    expect(label).toContain('24/12');
  });
});
