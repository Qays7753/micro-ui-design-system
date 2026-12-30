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
    expect(screen.getByText('تحت الصفر')).toBeTruthy();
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
    expect(screen.getByText('لم تغيّر شيئاً بعد.')).toBeTruthy();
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
