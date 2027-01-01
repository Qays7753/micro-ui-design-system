import { cleanup, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { ListingHeader } from './ListingHeader';
import { ListingHeaderStates } from './ListingHeader.states';

afterEach(cleanup);

const TITLE = 'ملصقات مطبوعة باركود، رول 1000 ملصق';

describe('ListingHeader (MICRO-MARKET-2.0 §3.2, S12)', () => {
  it('fixed price: the title, then «6.300 د / رول», then the condition · place · date line', () => {
    const { container } = render(
      <ListingHeader title={TITLE} price={{ amount: 6.3, unit: 'رول' }} lines={['جديد', 'الزرقاء', 'منذ أسبوع']} />,
    );
    const root = container.querySelector('header.mds-listing-header') as HTMLElement;
    expect(root.querySelector('h2')!.textContent).toBe(TITLE);
    expect(root.querySelector('.mds-money')!.textContent).toContain('6.300');
    expect(root.querySelector('.mds-listing-header-price-part')!.textContent).toBe('/ رول');
    expect(root.querySelector('.mds-listing-header-price-part')!.className).not.toContain('--note');
    // C2.4 (isolate.tsx glueSeparators): « · » rides non-breaking spaces so it never starts nor ends a line
    expect(root.querySelector('.mds-listing-header-meta')!.textContent).toBe('جديد\u00A0·\u00A0الزرقاء\u00A0·\u00A0منذ أسبوع');
    // the order: title, price, line
    expect([...root.children].map((c) => c.className.split(' ')[0])).toEqual([
      'mds-listing-header-title',
      'mds-listing-header-price',
      'mds-listing-header-meta',
    ]);
    expect(ListingHeaderStates).toContain('fixed');
  });

  it('by quantity: the app\'s «من» precedes the amount; starts at: the app\'s word precedes it', () => {
    const a = render(<ListingHeader title={TITLE} price={{ prefix: 'من', amount: 6.3, unit: 'رول' }} />);
    const parts = a.container.querySelectorAll('.mds-listing-header-price-part');
    expect(parts[0]!.textContent).toBe('من');
    expect(parts[1]!.textContent).toBe('/ رول');
    cleanup();
    const b = render(<ListingHeader title={TITLE} price={{ prefix: 'يبدأ من', amount: 18.9 }} />);
    expect(b.container.querySelector('.mds-listing-header-price-part')!.textContent).toBe('يبدأ من');
    expect(b.container.querySelectorAll('.mds-listing-header-price-part')).toHaveLength(1);
  });

  it('on request: the dictionary\'s sentence alone — no amount, no parts', () => {
    const { container } = render(<ListingHeader title={TITLE} price={{ byRequest: true }} />);
    const note = container.querySelector('.mds-listing-header-price--note') as HTMLElement;
    expect(note.textContent).toBe(ar['listing.priceOnRequest'].text);
    expect(container.querySelector('.mds-money')).toBeNull();
    expect(container.querySelector('.mds-listing-header-price-part')).toBeNull();
  });

  it('no lines, no caption line; a date inside the line rides the isolation', () => {
    const a = render(<ListingHeader title={TITLE} price={{ amount: 1 }} />);
    expect(a.container.querySelector('.mds-listing-header-meta')).toBeNull();
    cleanup();
    const b = render(<ListingHeader title={TITLE} price={{ amount: 1 }} lines={['مستعمل', 'إربد', '12/2026']} />);
    const meta = b.container.querySelector('.mds-listing-header-meta') as HTMLElement;
    expect(meta.querySelector('bdi.mds-isolated-value')!.textContent).toBe('12/2026');
    expect(meta.textContent).toBe('مستعمل\u00A0·\u00A0إربد\u00A0·\u00A012/2026');
  });

  it('the approved measurements ride tokens (design-kit/13-market .dtl, .dpr .nm, .cap)', () => {
    const css = readFileSync(join(__dirname, 'ListingHeader.css'), 'utf8');
    const title = css.split('.mds-listing-header-title {')[1]?.split('}')[0] ?? '';
    expect(title).toContain('margin: var(--mds-space-16) 0 0');
    expect(title).toContain('var(--mds-type-title-detail-size)');
    const price = css.split('.mds-listing-header-price {')[1]?.split('}')[0] ?? '';
    expect(price).toContain('var(--mds-type-number-price-size)');
    expect(price).toContain('var(--mds-type-number-price-line)');
    expect(price).toContain('var(--mds-type-number-price-weight)');
    const part = css.split('.mds-listing-header-price-part {')[1]?.split('}')[0] ?? '';
    expect(part).toContain('var(--mds-type-label-size)');
    expect(part).toContain('var(--mds-color-text-secondary)');
    const meta = css.split('.mds-listing-header-meta {')[1]?.split('}')[0] ?? '';
    expect(meta).toContain('margin: var(--mds-space-4) 0 0');
  });
});
