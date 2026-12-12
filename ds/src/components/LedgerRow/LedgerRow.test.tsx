import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LedgerRow } from './LedgerRow';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

describe('LedgerRow (MANAGE-SPECS 2.7)', () => {
  it('renders the title, the caption parts, and the amount', () => {
    render(
      <LedgerRow
        label="بيع أو طلب"
        caption={['سلمى الحوراني', 'نقد']}
        amount={{ value: 25, direction: 'in' }}
      />,
    );
    expect(screen.getByText('بيع أو طلب')).not.toBeNull();
    expect(screen.getByText('سلمى الحوراني')).not.toBeNull();
    expect(document.querySelector('.mds-money')).not.toBeNull();
  });

  it('ق5: no EntityMark in the DOM', () => {
    const { container } = render(
      <LedgerRow label="بيع" caption={['ن']} amount={{ value: 25, direction: 'in' }} />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });

  it('ق4: the only possible badge is «ملغاة» (with cancelled)', () => {
    const { container } = render(
      <LedgerRow
        label="إيجار"
        caption={['حساب']}
        amount={{ value: 150, direction: 'out' }}
        cancelled={{ label: 'ملغاة' }}
      />,
    );
    expect(screen.getByText('ملغاة')).not.toBeNull();
    expect(container.querySelectorAll('.mds-status-badge').length).toBe(1);
  });

  it('the row press fires onPress', () => {
    const onPress = vi.fn();
    render(
      <LedgerRow label="بيع" caption={['ن']} amount={{ value: 25, direction: 'none' }} onPress={onPress} />,
    );
    press(screen.getByText('بيع').closest('.mds-ledger-row') as Element);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('LedgerRow mark† (A7 — C5)', () => {
  it('default: NO mark — the title starts the row (C5 operational form)', () => {
    const { container } = render(
      <LedgerRow label="بيع بالجملة" caption={['درج الكاش', '27/11/2026']} amount={{ value: 25, direction: 'in' }} />,
    );
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });

  it('mark: the party\'s EntityMark rides — the 72 row-with-mark anatomy', () => {
    const { container } = render(
      <LedgerRow label="بيع بالجملة" caption={['درج الكاش']} amount={{ value: 25, direction: 'in' }} mark="سلمى الحوراني" />,
    );
    const initial = container.querySelector('.mds-entity-mark-initial');
    expect(initial?.textContent).toBe('س');
    expect(container.querySelector('.mds-ledger-row--with-mark')).not.toBeNull();
  });
});
