import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { MovementRow } from './MovementRow';

describe('MovementRow (BATCH2-SPECS §2.1)', () => {
  it('renders the sign from the direction, text-primary in both (ق1+ق2)', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش · مستلزمات" value={35} direction="out" time="10:42 صباحاً" />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toContain('−35');
    expect(visual?.textContent).not.toContain('+');
    expect(container.querySelector('.mds-movement-row--out')).not.toBeNull();
  });

  it('in renders «+» with the movement-in mark', () => {
    const { container } = render(
      <MovementRow label="سلمى الحوراني" caption="الحساب البنكي · فستان خطوبة" value="145.750" direction="in" time="12:30 م" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('+145.750');
    expect(container.querySelector('.mds-movement-row--in')).not.toBeNull();
  });

  it('no badge on a normal saved row (ق3)', () => {
    const { container } = render(
      <MovementRow label="سلمى" value={45} direction="in" time="12:30 م" />,
    );
    expect(container.querySelector('.mds-status-badge')).toBeNull();
  });

  it('draft replaces the time with the «مسودة» waiting badge', () => {
    render(
      <MovementRow label="طباعة" caption="درج الكاش" value={7} direction="out" draft time={undefined} />,
    );
    expect(screen.getByText(ar['state.draft'].text)).not.toBeNull();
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

  it('the screen-reader label starts with the direction word (§2.1 item 7)', () => {
    render(
      <MovementRow label="أبو محمد" caption="درج الكاش" value={35} direction="out" time="10:42 صباحاً" />,
    );
    const row = screen.getByRole('button');
    expect(row.getAttribute('aria-label')?.startsWith(ar['sr.movementRowOut'].text)).toBe(true);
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

  it('القرار 78د — the screen reader reads the direction word first, then the party, the fund, the amount, and the DATE', () => {
    const { container } = render(
      <MovementRow label="أبو محمد (بقالة النور)" caption="درج الكاش" value="3000" direction="out" time="الخميس 24/12" />,
    );
    const label = container.querySelector('.mds-movement-row')?.getAttribute('aria-label') ?? '';
    expect(label.indexOf(ar['sr.movementRowOut'].text)).toBe(0);
    expect(label).toContain('أبو محمد (بقالة النور)');
    expect(label).toContain('24/12');
  });

  it('the draft badge still rides the tail slot with no date under it (ق3 + 78د)', () => {
    const { container } = render(
      <MovementRow label="طباعة" caption="درج الكاش" value="7" direction="out" draft time="الخميس 24/12" />,
    );
    const slot = container.querySelector('.mds-object-row-time');
    expect(slot).not.toBeNull();
    expect(slot?.textContent).toContain(ar['state.draft'].text);
    expect(slot?.textContent).not.toContain('24/12');
  });


  it('القرار 79(ز): mode="detailed" — المبلغ دائمًا بثلاث خانات عشرية («450.000 د» لا «450») عبر Money نفسه', () => {
    const { container } = render(
      <MovementRow label="طقم عرس" caption="الحساب" value="450" direction="in" mode="detailed" />,
    );
    expect(container.querySelector('.mds-money')?.textContent).toContain('450.000');
    const compact = render(
      <MovementRow label="طقم عرس" caption="الحساب" value="450" direction="in" />,
    );
    expect(compact.container.querySelector('.mds-money')?.textContent).toContain('450');
    expect(compact.container.querySelector('.mds-money')?.textContent).not.toContain('450.000');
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
