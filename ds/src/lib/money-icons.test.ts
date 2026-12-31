import { describe, expect, it } from 'vitest';
import { ArrowDownLeftIcon, ArrowUpRightIcon, HandArrowDownIcon, HandArrowUpIcon, TransferIcon } from '../icons';
import { MONEY_ICONS, debtHandMeaning, moneyIconFor } from './money-icons';

describe('money icons — the one source (ROUND-FIX D2)', () => {
  it('an ARROW for money that moved and a HAND for money still owed or due', () => {
    expect(MONEY_ICONS.in).toBe(ArrowDownLeftIcon);
    expect(MONEY_ICONS.out).toBe(ArrowUpRightIcon);
    expect(MONEY_ICONS.transfer).toBe(TransferIcon);
    // D2: hand-arrow-down for «لك», hand-arrow-up for «عليك»
    expect(MONEY_ICONS.forYou).toBe(HandArrowDownIcon);
    expect(MONEY_ICONS.againstYou).toBe(HandArrowUpIcon);
  });

  it('moneyIconFor answers the mapping and the debt direction maps to the hand', () => {
    expect(moneyIconFor('forYou')).toBe(HandArrowDownIcon);
    expect(debtHandMeaning('in')).toBe('forYou');
    expect(debtHandMeaning('out')).toBe('againstYou');
  });
});
