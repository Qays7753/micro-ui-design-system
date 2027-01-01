import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { FundBankIcon, FundCashIcon } from '../../icons';
import { FundPicker } from './FundPicker';
import type { FundOption } from './FundPicker.types';

afterEach(() => {
  cleanup();
});

function press(button: HTMLElement): void {
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
}

/** The two funds of the owner's decision (2027-01-02): «نقد» and «حساب»,
 *  each with its live balance — two funds only (the decision 89). */
const FUNDS: readonly FundOption[] = [
  { value: 'cash', label: 'نقد', balance: '271.250', leading: <FundCashIcon size={16} /> },
  { value: 'bank', label: 'حساب', balance: '327.250', leading: <FundBankIcon size={16} /> },
];

/** A third fund for the scroll-row (3+) and the 5+ field tests. */
const MANY: readonly FundOption[] = [
  ...FUNDS,
  { value: 'a', label: 'صندوق أ' },
  { value: 'b', label: 'صندوق ب' },
  { value: 'c', label: 'صندوق ج' },
];

describe('FundPicker (ADDENDUM §3.5)', () => {
  it('criterion 1: the form follows the count — one fund renders the plain row', () => {
    const { container } = render(<FundPicker label="من الصندوق" items={FUNDS.slice(0, 1)} value="cash" />);
    expect(container.querySelector('.mds-fund-single')).not.toBeNull();
    expect(container.querySelector('.mds-fund-chip')).toBeNull();
    expect(container.querySelector('.mds-fund-field')).toBeNull();
  });

  it('the one-fund row reads «من: نقد» — and «إلى:» with `in` (§3.5-2)', () => {
    const { container, rerender } = render(
      <FundPicker label="من الصندوق" items={FUNDS.slice(0, 1)} value="cash" direction="out" />,
    );
    const row = container.querySelector('.mds-fund-single') as HTMLElement;
    expect(row.textContent).toContain('من:');
    expect(row.textContent).toContain('نقد');
    rerender(<FundPicker label="إلى الصندوق" items={FUNDS.slice(0, 1)} value="cash" direction="in" />);
    expect((container.querySelector('.mds-fund-single') as HTMLElement).textContent).toContain('إلى:');
  });

  it('criterion 1: 2-4 funds render the chips; 5+ render the field', () => {
    const { container } = render(<FundPicker label="من الصندوق" items={FUNDS} />);
    expect(container.querySelectorAll('.mds-fund-chip')).toHaveLength(2);
    expect(container.querySelectorAll('.mds-fund-chip[role="radio"]')).toHaveLength(2);
    expect(container.querySelector('.mds-fund-field')).toBeNull();
    cleanup();
    const { container: c2 } = render(<FundPicker label="من الصندوق" items={MANY} />);
    expect(c2.querySelector('.mds-fund-field')).not.toBeNull();
    expect(c2.querySelectorAll('.mds-fund-chip')).toHaveLength(0);
  });

  it('the chips form: a radiogroup named by the label; a chip reads the balance in words (§3.5-7)', () => {
    const { container } = render(<FundPicker label="من الصندوق" items={FUNDS} value="cash" />);
    const group = screen.getByRole('radiogroup', { name: 'من الصندوق' });
    expect(group).not.toBeNull();
    // the first chip: «نقد، الرصيد 271 دينار و250 فلس»
    const cash = container.querySelector('[role="radio"]') as HTMLElement;
    expect(cash.getAttribute('aria-label')).toBe('نقد، الرصيد 271 دينار و250 فلس');
    expect(cash.getAttribute('aria-checked')).toBe('true');
  });

  it('a chip press reports its fund; the selection is single (§3.5-2)', () => {
    const onChange = vi.fn();
    render(<FundPicker label="من الصندوق" items={FUNDS} onChange={onChange} />);
    press(screen.getByRole('radio', { name: 'حساب، الرصيد 327 دينار و250 فلس' }));
    expect(onChange).toHaveBeenCalledWith('bank');
  });

  it('the pair form (the owner 2027-01-02): two funds, two buttons side by side, each with the name and the balance under it', () => {
    const { container } = render(<FundPicker label="من" items={FUNDS} value="cash" />);
    const row = container.querySelector('.mds-fund-chips--pair') as HTMLElement;
    expect(row).not.toBeNull();
    const chips = Array.from(row.querySelectorAll('.mds-fund-chip')) as HTMLElement[];
    expect(chips).toHaveLength(2);
    chips.forEach((chip) => {
      // the stack is a column: the name on its line, the balance under it
      const stack = chip.querySelector('.mds-fund-chip-stack') as HTMLElement;
      expect(stack).not.toBeNull();
      expect(stack.querySelector('.mds-fund-chip-name')).not.toBeNull();
      expect(stack.querySelector('.mds-fund-chip-balance .mds-money')).not.toBeNull();
    });
    // the pair is the two funds only, in their order: نقد then حساب
    expect(chips.map((chip) => chip.querySelector('.mds-fund-chip-name')?.textContent)).toEqual(['نقد', 'حساب']);
    // the chosen chip carries the selected look
    expect(chips[0].classList.contains('mds-filter-chip--selected')).toBe(true);
    expect(chips[1].classList.contains('mds-filter-chip--selected')).toBe(false);
    // the balance rides Money (§3.5-6)
    expect(chips[0].querySelector('.mds-fund-chip-balance')?.textContent).toContain('271');
    expect(chips[1].querySelector('.mds-fund-chip-balance')?.textContent).toContain('327');
  });

  it('criterion 2: a disabled transfer chip cannot be chosen and carries the reason (§3.5-2)', () => {
    const onChange = vi.fn();
    const transferItems = FUNDS.map((fund) => (
      fund.value === 'cash' ? { ...fund, disabled: true } : fund
    ));
    render(<FundPicker label="إلى الصندوق" items={transferItems} direction="in" onChange={onChange} />);
    const cash = screen.getByRole('radio', { name: 'نقد، الرصيد 271 دينار و250 فلس، هذا صندوق المصدر' }) as HTMLButtonElement;
    expect(cash.disabled).toBe(true);
    fireEvent.pointerDown(cash);
    fireEvent.pointerUp(cash);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('the negative balance keeps its «−» and reads below-zero red (§3.5-2 + القرار 85 §2.2)', () => {
    const belowZero: readonly FundOption[] = [
      { value: 'cash', label: 'نقد', balance: '271.250', leading: <FundCashIcon size={16} /> },
      { value: 'bank', label: 'حساب', balance: '-3', leading: <FundBankIcon size={16} /> },
    ];
    const { container } = render(<FundPicker label="من الصندوق" items={belowZero} />);
    const bank = container.querySelectorAll('[role="radio"]')[1] as HTMLElement;
    expect(bank.textContent).toContain('−');
    expect(bank.textContent).toContain('3');
    // §2.2: any balance below zero is red — Money paints it (no direction needed)
    expect(bank.querySelector('.mds-money--below')).not.toBeNull();
    // the aria words (§6): «سالب 3 دنانير» — MICRO-UI-TEXTS-2026-12-31
    expect(bank.getAttribute('aria-label')).toContain('سالب 3');
  });

  it('the 5+ field opens the sheet with row-plain rows; picking closes it (§3.5-2)', () => {
    const onChange = vi.fn();
    render(<FundPicker label="من الصندوق" items={MANY} onChange={onChange} />);
    press(screen.getByRole('button', { name: 'من الصندوق' }));
    const list = screen.getByRole('listbox', { name: 'من الصندوق' });
    expect(list.querySelectorAll('.mds-object-row')).toHaveLength(5);
    press(screen.getByRole('button', { name: /نقد/ }));
    expect(onChange).toHaveBeenCalledWith('cash');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('the single-fund press opens the funds sheet (the one row) (§3.5-2)', () => {
    const { container } = render(
      <FundPicker label="من الصندوق" items={FUNDS.slice(0, 1)} value="cash" />,
    );
    press(container.querySelector('.mds-fund-single') as HTMLElement);
    const list = screen.getByRole('listbox', { name: 'من الصندوق' });
    expect(list.querySelectorAll('.mds-object-row')).toHaveLength(1);
  });

  it('the no-choice error with more than one fund (§3.5-4)', () => {
    const { rerender } = render(<FundPicker label="من الصندوق" items={FUNDS} />);
    expect(screen.queryByText(ar['fund.choose'].text)).toBeNull();
    rerender(<FundPicker label="من الصندوق" items={FUNDS} state="error" />);
    expect(screen.getByText(ar['fund.choose'].text)).not.toBeNull();
  });

  it('the balances ride Money (the hidden-amounts contract, §3.5-6)', () => {
    const { container } = render(<FundPicker label="من الصندوق" items={FUNDS} />);
    expect(container.querySelectorAll('.mds-money')).toHaveLength(2);
  });
});
