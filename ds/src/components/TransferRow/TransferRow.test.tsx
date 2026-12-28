import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { TransferRow } from './TransferRow';

describe('TransferRow (BATCH2-SPECS §2.2 + MICRO-R7 06-rows)', () => {
  it('renders the route title and NO sign on Money (ق1)', () => {
    const { container } = render(
      <TransferRow from={ar['fund.cashDrawer'].text} to={ar['fund.bankAccount'].text} value={45} time="أمس 9:15 مساءً" />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toBe('45.000د'); // gap is CSS (flex gap), not text
    expect(visual?.textContent).not.toContain('+');
    expect(visual?.textContent).not.toContain('−');
  });

  it('the title is ONE line «من الكاش إلى الحساب» inside SlideName — the route trio is gone (06-rows §3)', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value={45} />,
    );
    const title = container.querySelector('.mds-object-row-title') as HTMLElement;
    expect(title.querySelector('.mds-slide-name-text')?.textContent).toBe('من درج الكاش إلى الحساب البنكي');
    // the visual text arrow and the route trio are DELETED (06-rows §3)
    expect(container.querySelector('.mds-transfer-row-route')).toBeNull();
    expect(container.querySelector('.mds-transfer-row-from')).toBeNull();
    expect(container.querySelector('.mds-transfer-row-arrow')).toBeNull();
    expect(container.querySelector('.mds-transfer-row-to')).toBeNull();
    expect(container.textContent).not.toContain('←');
    // the CSS twins are gone too — no route rules, no money-text
    const css = readFileSync(join(__dirname, 'TransferRow.css'), 'utf8');
    expect(css).not.toMatch(/mds-transfer-row-route/);
    expect(css).not.toMatch(/--money-text/);
    // the reader still hears «من … إلى …» (§4 — ما لا يُلمس)
    const label = screen.getByRole('button').getAttribute('aria-label') ?? '';
    expect(label).toContain('من درج الكاش');
    expect(label).toContain('إلى الحساب البنكي');
  });

  it('الاسم الطويل: the long route title rides the row complete (06-rows §1)', () => {
    const longFrom = 'درج الكاش الرئيسي في الفرع الأول بوسط البلد';
    const { container } = render(
      <TransferRow from={longFrom} to="الحساب البنكي" value={45} />,
    );
    expect(container.querySelector('.mds-slide-name-text')?.textContent).toBe(`من ${longFrom} إلى الحساب البنكي`);
    expect(container.querySelector('[data-ds-check="slide-name"]')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-title')?.textContent).not.toContain('…');
  });

  it('المبالغ الكبيرة: a seven-khanat amount renders whole with small fils (R06/R13)', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value="1,892,750.250" time="26/11" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('1,892,750');
    expect(container.querySelector('.mds-money--fils-small')).not.toBeNull();
    // the date rides the tail slot isolated LTR (R3)
    expect(container.querySelector('.mds-object-row-time bdi[dir="ltr"]')?.textContent).toContain('26/11');
  });

  it('المبلغ الأقل من دينار: 0.450 renders all ONE size — no fils-small (06-rows §3)', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value="0.450" />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('0.450');
    expect(container.querySelector('.mds-money--fils-small')).toBeNull();
  });

  it('the circle 40 leads — filled brand-signal with the white arrows 20 (06-rows §1)', () => {
    const { container } = render(<TransferRow from="درج الكاش" to="الحساب البنكي" value={35} />);
    const circle = container.querySelector('.mds-row-circle');
    expect(circle?.classList.contains('mds-row-circle--transfer')).toBe(true);
    expect(circle?.querySelector('svg')?.getAttribute('width')).toBe('20');
    // the paint lives in ObjectRow.css (the shape owner)
    const css = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-row-circle--transfer\s*\{[^}]*--mds-color-brand-signal/s);
  });

  it('hidden amounts render «•••• د» (§2.2 item 6)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <TransferRow from="أ" to="ب" value={45} />
      </AmountVisibilityProvider>,
    );
    const text = container.querySelector('.mds-money-visual')?.textContent ?? '';
    expect(text).toContain('••••');
    expect(text).not.toContain('45');
  });

  it('a null value renders the missing dash, never a zero', () => {
    const { container } = render(
      <TransferRow from="أ" to="ب" value={null} />,
    );
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('—');
  });

  it('loading renders the skeleton row with no amounts (R08 — the shared row-skeleton)', () => {
    const { container } = render(
      <TransferRow from="أ" to="ب" value={45} state="loading" />,
    );
    expect(container.querySelector('.mds-transfer-row--loading')).not.toBeNull();
    expect(container.querySelector('.mds-row-circle.mds-skeleton')).not.toBeNull();
    expect(container.querySelector('.mds-object-row-text.mds-row-skeleton')).not.toBeNull();
    expect(container.querySelector('.mds-row-skeleton--end')).not.toBeNull();
    expect(container.querySelector('.mds-object-row--passive')).not.toBeNull();
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).not.toContain('45');
  });
});

describe('TransferRow mark† (A7 — C5)', () => {
  it('default: the circle rides — no party letter (C5 operational form)', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value={35} />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(container.querySelector('.mds-row-circle svg')).not.toBeNull();
  });

  it('mark: the party\'s letter replaces the circle', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value={35} mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial?.textContent).toBe('س');
    expect(container.querySelector('.mds-row-circle')).toBeNull();
    expect(container.querySelector('.mds-object-row--mark')).not.toBeNull();
  });
});

describe('TransferRow §6 (البند 192 — MICRO-R7)', () => {
  it('hidden amounts: the circle keeps its shape and rests gray (--muted)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <TransferRow from="المحفظة" to="الصندوق" value="250" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-row-circle--muted')).not.toBeNull();
    expect(container.querySelector('.mds-row-circle svg')).not.toBeNull();
  });
});
