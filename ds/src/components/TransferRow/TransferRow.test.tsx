import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { TransferRow } from './TransferRow';

describe('TransferRow (BATCH2-SPECS §2.2)', () => {
  it('renders the route with the visual arrow and NO sign on Money (ق1)', () => {
    const { container } = render(
      <TransferRow from={ar['fund.cashDrawer'].text} to={ar['fund.bankAccount'].text} value={45} time="أمس 9:15 مساءً" />,
    );
    const visual = container.querySelector('.mds-money-visual');
    expect(visual?.textContent).toBe('45.000د'); // gap is CSS (flex gap), not text
    expect(visual?.textContent).not.toContain('+');
    expect(visual?.textContent).not.toContain('−');
  });

  it('the arrow is aria-hidden; the label carries «من» and «إلى» (ق2)', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value={45} />,
    );
    expect(container.querySelector('.mds-transfer-row-arrow')?.getAttribute('aria-hidden')).toBe('true');
    const label = screen.getByRole('button').getAttribute('aria-label') ?? '';
    expect(label).toContain('من درج الكاش');
    expect(label).toContain('إلى الحساب البنكي');
    expect(label).not.toContain('←');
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

  it('loading renders the skeleton row with no amounts', () => {
    const { container } = render(
      <TransferRow from="أ" to="ب" value={45} state="loading" />,
    );
    expect(container.querySelector('.mds-transfer-row--loading')).not.toBeNull();
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).not.toContain('45');
  });
});

describe('TransferRow mark† (A7 — C5)', () => {
  it('default: the transfer icon rides — no party letter (C5 operational form)', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value={35} />,
    );
    // C5 (owner ruling 2026-12-13, #62): the icon rides BARE
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    expect(container.querySelector('.mds-transfer-row-icon svg')).not.toBeNull();
  });

  it('mark: the party\'s letter replaces the transfer icon', () => {
    const { container } = render(
      <TransferRow from="درج الكاش" to="الحساب البنكي" value={35} mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial?.textContent).toBe('س');
    expect(container.querySelector('.mds-entity-mark svg')).toBeNull();
  });

});


describe('TransferRow §8-2 المصحّح (قياس المنسق عند 08ccf493)', () => {
  it('basis 0 keeps the amount column on the route\'s line — the one-line end-ellipsis finally engages', () => {
    const css = readFileSync(join(__dirname, 'TransferRow.css'), 'utf8');
    expect(css).toMatch(/--money-text \.mds-object-row-text\s*\{[^}]*flex-basis: 0/s);
    expect(css).not.toMatch(/--money-text \.mds-object-row-text\s*\{[^}]*flex-basis: auto/s);
    // §2.2 بند 6: the route keeps its ONE-LINE end-ellipsis (no clamp here —
    // the movement rows' two-line clamp is MovementRow's alone).
    expect(css).not.toMatch(/--money-text \.mds-object-row-title/s);
  });

  it('§6 (البند 192): hidden amounts — the composite circle rests gray (the root modifier beats the brand-signal base)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <TransferRow from="المحفظة" to="الصندوق" value="250" />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-transfer-row--amounts-hidden')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'TransferRow.css'), 'utf8');
    // 13.34 (جولة WebKit 26/12/2026): لون الإشارة صار على الـsvg نفسه لا
    // على الحاوية — الحاوية الملونة تُحصى موضعين (span + svg الوارث)
    // والقرار 85 §3 يرسم دائرة واحدة مركّبة، فالوحدة واحدة مفتاحها
    // الـsvg. الترتيب نفسه يُحرس: الأساس قبل المخفي فيغلب الإخفاء.
    const baseIdx = css.indexOf('.mds-transfer-row-icon > svg {');
    const hiddenIdx = css.indexOf('.mds-transfer-row--amounts-hidden .mds-transfer-row-icon > svg');
    expect(baseIdx).toBeGreaterThan(-1);
    expect(hiddenIdx).toBeGreaterThan(baseIdx);
    expect(css).toMatch(/\.mds-transfer-row--amounts-hidden \.mds-transfer-row-icon > svg\s*\{[^}]*--mds-color-text-secondary/s);
    // والحاوية نفسها بلا لون إشارة (وحدة واحدة لا موضعين)
    expect(css).not.toMatch(/^\.mds-transfer-row-icon\s*\{[^}]*brand-signal/m);
  });
});
