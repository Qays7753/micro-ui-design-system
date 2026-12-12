import { cleanup, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { ListingStatusBadge } from './ListingStatusBadge';

describe('ListingStatusBadge (BATCH2-SPECS §5.7)', () => {
  it('waiting and done render their badge words', () => {
    const w = render(<ListingStatusBadge tone="waiting" />);
    expect(w.getByText(ar['listing.reviewPending'].text)).not.toBeNull();
    w.unmount();
    const d = render(<ListingStatusBadge tone="done" />);
    expect(d.getByText(ar['listing.approved'].text)).not.toBeNull();
  });

  it('rejected ALWAYS carries its reason (ق1)', () => {
    const { container } = render(<ListingStatusBadge tone="rejected" caption="الصور غير واضحة" />);
    expect(container.textContent).toContain(ar['listing.rejected'].text);
    expect(container.textContent).toContain('الصور غير واضحة');
  });

  it('rejected without a reason throws in dev (ق1 guard)', () => {
    expect(() => render(<ListingStatusBadge tone="rejected" />)).toThrow();
  });

  it('the aria reads «مرفوض: السبب» (§5.7 item 7)', () => {
    render(<ListingStatusBadge tone="rejected" caption="الصور غير واضحة" />);
    expect(screen.getByRole('status').getAttribute('aria-label')).toContain('الصور غير واضحة');
  });
});

describe('ListingStatusBadge market states (A9 — السوق 2.1.10)', () => {
  it('التسع حالات: نغمتها وأيقونتها وشارة نصية (التسميات من التطبيق)', () => {
    const cases: Array<[string, string, string]> = [
      ['draft', 'مسودة', 'neutral'],
      ['inReview', 'قيد المراجعة', 'info'],
      ['published', 'منشور', 'done'],
      ['needsAvailability', 'يحتاج تأكيد التوفر', 'waiting'],
      ['hiddenUnconfirmed', 'مخفي لعدم التأكيد', 'waiting'],
      ['paused', 'موقوف', 'neutral'],
    ];
    for (const [state, label] of cases) {
      const { container } = render(<ListingStatusBadge state={state as never} label={label} />);
      expect(container.querySelector('.mds-status-badge')?.textContent).toContain(label);
      expect(container.querySelector('.mds-status-badge svg')).toBeTruthy();
      expect(container.querySelector('.mds-listing-status-reason')).toBeNull();
      cleanup();
    }
  });

  it('الحالات الثلاث ذات السبب ترفض بلا caption (ق1)', () => {
    for (const state of ['needsEdits', 'rejected', 'pausedByAdmin']) {
      expect(() => render(<ListingStatusBadge state={state as never} label="x" />)).toThrow();
      cleanup();
    }
    const { container } = render(
      <ListingStatusBadge state="pausedByAdmin" label="موقوف من الإدارة" caption="مخالفة الشروط" />,
    );
    expect(container.querySelector('.mds-listing-status-reason')?.textContent).toBe('مخالفة الشروط');
    cleanup();
    const { container: c2 } = render(
      <ListingStatusBadge state="needsEdits" label="يحتاج تعديلاً" caption="الصور غير واضحة" />,
    );
    expect(c2.querySelector('.mds-listing-status-reason')?.textContent).toBe('الصور غير واضحة');
  });

  it('الشكل الثلاثي القائم كما هو بلا state', () => {
    const { container } = render(<ListingStatusBadge tone="waiting" />);
    expect(container.querySelector('.mds-status-badge')?.textContent).toContain(ar['listing.reviewPending'].text);
    expect(container.querySelector('.mds-status-badge svg')).toBeTruthy();
  });
});
