import { readFileSync } from 'node:fs';
import { join } from 'node:path';
/**
 * BeforeAfter.test.tsx — the edit's effect table (MICRO-R3-2
 * 4-edit-movement §1/§3/§7 — القرار 89): the row's shape (name · now →
 * after), the idle line, the below-zero crossing with its badge and hint,
 * the hidden-balances bullets, and the loading skeleton.
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { BeforeAfter } from './BeforeAfter';

describe('BeforeAfter (MICRO-R3-2 4-edit-movement — القرار 89)', () => {
  it('renders the heading and each row: the name, the now number, the arrow, and the after number (§3)', () => {
    const { container } = render(
      <BeforeAfter
        heading="بعد الحفظ"
        items={[
          { label: 'الكاش', now: 271.25, after: 166.25 },
        ]}
      />,
    );
    expect(screen.getByText('بعد الحفظ')).toBeTruthy();
    expect(screen.getByText('الكاش')).toBeTruthy();
    // §3: the now number rides Money muted (text-secondary) and the after
    // one Money lg — both present in the row.
    const row = container.querySelector('.mds-before-after-row');
    expect(row).not.toBeNull();
    expect(row?.querySelectorAll('.mds-money').length).toBe(2);
    expect(row?.querySelector('.mds-before-after-arrow[aria-hidden="true"]')).toBeTruthy();
    // The dl/dt/dd anatomy (KeyValueList's pattern, composed).
    expect(container.querySelector('dl.mds-before-after')).toBeTruthy();
    expect(container.querySelectorAll('dt').length).toBeGreaterThanOrEqual(2);
  });

  it('a below-zero AFTER renders red with the «تحت الصفر» badge and the hint line (V04)', () => {
    const { container } = render(
      <BeforeAfter
        heading="بعد الحفظ"
        items={[{ label: 'الكاش', now: 3, after: -2 }]}
        belowZeroHint="ربما نسيت تسجيل شيء دخل الكاش."
      />,
    );
    const row = container.querySelector('.mds-before-after-row');
    expect(row?.getAttribute('data-below')).toBe('');
    expect(screen.getByText('سالب')).toBeTruthy();
    expect(screen.getByText('ربما نسيت تسجيل شيء دخل الكاش.')).toBeTruthy();
    // Money's own below-zero red carries the number («−2.000 د»).
    expect(row?.querySelector('.mds-money--below')).toBeTruthy();
  });

  it('an above-zero AFTER renders ordinary: no badge, no hint (§3)', () => {
    render(
      <BeforeAfter
        heading="بعد الحفظ"
        items={[{ label: 'الكاش', now: 100, after: 160 }]}
        belowZeroHint="ربما نسيت تسجيل شيء دخل الكاش."
      />,
    );
    expect(screen.queryByText('تحت الصفر')).toBeNull();
    expect(screen.queryByText('ربما نسيت تسجيل شيء دخل الكاش.')).toBeNull();
  });

  it('EMPTY rows render the idle line «لم تغيّر شيئاً بعد.» (§3)', () => {
    render(<BeforeAfter heading="بعد الحفظ" items={[]} />);
    expect(screen.getByText('لا توجد تغييرات بعد.')).toBeTruthy();
  });

  it('balancesHidden rests BOTH columns on the hidden bullets — no digit leaks (§3)', () => {
    const { container } = render(
      <BeforeAfter
        heading="بعد الحفظ"
        balancesHidden
        items={[{ label: 'الكاش', now: 271.25, after: 166.25 }]}
      />,
    );
    const row = container.querySelector('.mds-before-after-row');
    expect(row?.textContent).not.toContain('271');
    expect(row?.textContent).not.toContain('166');
    expect((row?.textContent ?? '').match(/••••/g)?.length).toBe(2);
    // Below-zero logic rests too: no badge while hidden (ف17 — the shape
    // never tells which side the balance falls on).
    expect(screen.queryByText('تحت الصفر')).toBeNull();
  });

  it('the app-wide hidden context hides the balances the same way (§3)', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <BeforeAfter heading="بعد الحفظ" items={[{ label: 'الكاش', now: 3, after: -2 }]} />
      </AmountVisibilityProvider>,
    );
    const row = container.querySelector('.mds-before-after-row');
    expect(row?.textContent).not.toContain('2.000');
    expect(screen.queryByText('تحت الصفر')).toBeNull();
  });

  it('loading rests on the skeleton and hides nothing of the numbers (there are none)', () => {
    const { container } = render(
      <BeforeAfter heading="بعد الحفظ" items={[{ label: 'الكاش', now: 1, after: 2 }]} state="loading" />,
    );
    expect(container.querySelector('.mds-skeleton')).toBeTruthy();
    expect(container.querySelector('.mds-before-after-row')).toBeNull();
    expect(container.getAttribute('aria-busy') ?? container.querySelector('dl')?.getAttribute('aria-busy')).toBe('true');
  });
});

describe('MICRO-ADMIN: words', () => {
  it('names both sides, and money rows beside it stay money', () => {
    const { container } = render(<BeforeAfter heading="ما تغيّر" items={[{ label: 'السعر', now: '1', after: '2' }, { label: 'العنوان', now: { text: 'كراتين' }, after: { text: 'كراتين شحن' } }]} />);
    expect(container.querySelector('.mds-before-after-row--text')!.textContent).toBe('العنوانكانكراتينصاركراتين شحن');
    expect(container.querySelectorAll('.mds-money').length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector('[data-below]')).toBeNull();
  });
});

describe("BeforeAfter — the card is the component's own shape (ROUND-FIX ب6, R3/6)", () => {
  it('the rows are a card (surface, hairline surface-edge, radius-lg, rows 52 with 16 inline) with a line between rows; the heading sits outside it', () => {
    const css = readFileSync(join(__dirname, 'BeforeAfter.css'), 'utf8');
    const rows = css.slice(css.indexOf('.mds-before-after-rows {'));
    const block = rows.slice(0, rows.indexOf('}'));
    expect(block).toContain('background-color: var(--mds-color-surface)');
    expect(block).toContain('var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(block).toContain('border-radius: var(--mds-radius-lg)');
    expect(block).toContain('padding: 0 var(--mds-space-16)');
    // ROUND-FIX د5 (V05): the row is 52 tall, NOW 15 and AFTER 18/600.
    const row = css.slice(css.indexOf('.mds-before-after-row {'), css.indexOf('.mds-before-after-name {'));
    expect(row).toContain('min-block-size: var(--mds-size-before-after-row)');
    expect(css).toMatch(/\.mds-money\.mds-money--inherit\.mds-before-after-now\s*\{[^}]*font-size:\s*var\(--mds-type-before-after-now-size\)/);
    expect(css).toMatch(/\.mds-money\.mds-money--inherit\.mds-before-after-after-money\s*\{[^}]*font-size:\s*var\(--mds-type-before-after-after-size\)/);
    expect(css).toMatch(/\.mds-money\.mds-money--inherit\.mds-before-after-after-money\s*\{[^}]*font-weight:\s*var\(--mds-type-amount-row-weight\)/);
    expect(css).toMatch(/\.mds-before-after-row \+ \.mds-before-after-row\s*\{[^}]*line-table/s);
    const { container } = render(<BeforeAfter heading="بعد الحفظ" items={[{ label: 'الكاش', now: '271.250', after: '264.250' }, { label: 'الحساب', now: '327.250', after: '320.250' }]} />);
    const heading = container.querySelector('.mds-before-after-heading') as HTMLElement;
    const card = container.querySelector('.mds-before-after-rows') as HTMLElement;
    expect(card.contains(heading)).toBe(false);
    expect(container.querySelectorAll('.mds-before-after-row')).toHaveLength(2);
  });

  it('the arrow sits WITH the second number — inside the after group — so it drops with it on the 200% font', () => {
    const { container } = render(<BeforeAfter heading="بعد الحفظ" items={[{ label: 'الكاش', now: '271.250', after: '264.250' }]} />);
    const after = container.querySelector('.mds-before-after-after') as HTMLElement;
    expect(after.querySelector('.mds-before-after-arrow')).not.toBeNull();
    expect(after.querySelector('.mds-money.mds-before-after-after-money')).not.toBeNull();
  });
});
