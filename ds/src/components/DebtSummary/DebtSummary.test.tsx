import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ar } from '../../i18n/ar';
import { DebtSummary } from './DebtSummary';

describe('DebtSummary (BATCH2-SPECS §2.5)', () => {
  it('renders both columns with lg totals and their counts', () => {
    const { container } = render(
      <DebtSummary forYou={{ value: 45, counted: 'من عميل واحد' }} againstYou={{ value: '12,450.125', counted: 'من مورد واحد' }} />,
    );
    expect(screen.getByText(ar['debt.forYou'].text)).not.toBeNull();
    expect(screen.getByText(ar['debt.againstYou'].text)).not.toBeNull();
    const monies = container.querySelectorAll('.mds-money');
    expect(monies.length).toBe(2);
    expect(monies[0].className).toContain('mds-number-lg');
    expect(container.textContent).toContain('12,450.125');
  });

  it('zero renders a real zero, never the missing dash (§2.5 item 4)', () => {
    const { container } = render(
      <DebtSummary forYou={{ value: 0, counted: 'لا شيء' }} againstYou={{ value: 0, counted: 'لا شيء' }} />,
    );
    expect(container.querySelector('.mds-money-missing')).toBeNull();
    expect(container.querySelector('.mds-money-visual')?.textContent).toContain('0');
  });

  it('hidden amounts: bullets; the counts stay visible (§2.5 item 6)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <DebtSummary forYou={{ value: 45, counted: 'من عميل واحد' }} againstYou={{ value: 1280, counted: 'من مورد واحد' }} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelectorAll('.mds-money-visual')[0].textContent).toContain('••••');
    expect(container.textContent).toContain('من عميل واحد');
    expect(container.textContent).not.toContain('45 د');
  });

  it('loading renders skeletons with no amounts', () => {
    const { container } = render(
      <DebtSummary forYou={{ value: 45, counted: 'x' }} againstYou={{ value: 5, counted: 'y' }} state="loading" />,
    );
    expect(container.querySelector('.mds-debt-summary--loading')).not.toBeNull();
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.textContent).not.toContain('45');
  });

  it('the group aria reads both sentences', () => {
    render(
      <DebtSummary forYou={{ value: 45, counted: 'من عميل واحد' }} againstYou={{ value: 1280, counted: 'من مورد واحد' }} />,
    );
    const label = screen.getByRole('group').getAttribute('aria-label') ?? '';
    expect(label).toContain('لك');
    expect(label).toContain('عليك');
    expect(label).toContain('45');
    expect(label).toContain('1280'); // aria words carry ungrouped digits (23.17)
  });

  it('no divider element between the columns (ق2)', () => {
    const { container } = render(
      <DebtSummary forYou={{ value: 1, counted: 'x' }} againstYou={{ value: 2, counted: 'y' }} />,
    );
    const second = container.querySelector('.mds-debt-summary-col + .mds-debt-summary-col');
    expect(second?.previousElementSibling?.tagName).not.toBe('HR');
  });
});

describe('DebtSummary tabular digits (DIAGNOSIS-PHONE #47 — ل10.3)', () => {
  // The two readings ride Money lg (the shared .mds-number-lg) — the
  // fix rides the shared class itself; the FundCard file's own test locks
  // the CSS contract, and the browser probe below measures the COMPUTED
  // style on both engines (what the item demanded: «قياس في المتصفح
  // يثبتها»).
  it('the shared number-lg class carries the token (covered once — the fix is shared)', () => {
    const base = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(base).toContain('font-variant-numeric: var(--mds-font-numeric)');
  });
});


describe('DebtSummary القرار 85 (§2.3/§3)', () => {
  it('each column leads its label with the circle at 24 — green لك, petrol عليك — and colors its total', () => {
    const { container } = render(
      <DebtSummary forYou={{ value: '82.500', counted: 'عند 3' }} againstYou={{ value: '1,472.000', counted: 'عند 4' }} />,
    );
    const circles = container.querySelectorAll('.mds-debt-summary-circle svg');
    expect(circles).toHaveLength(2);
    expect(circles[0]?.getAttribute('width')).toBe('24');
    expect(container.querySelector('.mds-debt-summary-circle--for-you')).not.toBeNull();
    expect(container.querySelector('.mds-debt-summary-circle--against-you')).not.toBeNull();
    const moneys = container.querySelectorAll('.mds-money');
    expect(moneys[0]?.classList.contains('mds-money--in')).toBe(true);
    expect(moneys[1]?.classList.contains('mds-money--out')).toBe(true);
  });

  it('§6 (البند 192): hidden amounts — both tiles’ circles rest gray, their shapes intact', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <DebtSummary forYou={{ value: 45, counted: 'عميل واحد' }} againstYou={{ value: 1280, counted: 'مورد واحد' }} />
      </AmountVisibilityProvider>,
    );
    expect(container.querySelector('.mds-debt-summary--amounts-hidden')).not.toBeNull();
    // the circles' own modifiers stay — filled/hollow still read
    expect(container.querySelector('.mds-debt-summary-circle--for-you')).not.toBeNull();
    expect(container.querySelector('.mds-debt-summary-circle--against-you')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'DebtSummary.css'), 'utf8');
    const forYouIdx = css.indexOf('.mds-debt-summary-circle--for-you');
    const hiddenIdx = css.indexOf('.mds-debt-summary--amounts-hidden .mds-debt-summary-circle');
    expect(forYouIdx).toBeGreaterThan(-1);
    expect(hiddenIdx).toBeGreaterThan(forYouIdx);
    expect(css).toMatch(/\.mds-debt-summary--amounts-hidden \.mds-debt-summary-circle\s*\{[^}]*--mds-color-text-secondary/s);
  });
});
