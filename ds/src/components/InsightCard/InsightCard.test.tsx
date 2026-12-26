import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InsightCard } from './InsightCard';

describe('InsightCard (MANAGE-SPECS 2.10)', () => {
  it('renders the title, the note ONCE, the sentence with Money, the lines', () => {
    const { container } = render(
      <InsightCard
        title="صافي الربح"
        note="حسب تكلفة منتجاتك"
        sentence={['صافي ربحك ', { money: 312 }, ' د']}
        lines={[{ parts: ['منها معدات بقيمة ', { money: 90 }, ' د'] }]}
      />,
    );
    expect(screen.getByText('صافي الربح')).not.toBeNull();
    expect(container.querySelectorAll('.mds-insight-card-note').length).toBe(1);
    expect(container.querySelectorAll('.mds-money').length).toBe(2);
    expect(screen.getByText(/منها معدات/)).not.toBeNull();
  });

  it('q1: navigate has NO aria-expanded and carries the forward icon', () => {
    const { container } = render(
      <InsightCard sentence={['نص']} expandable="navigate" title="الأعلى ربحاً" onNavigate={() => {}} />,
    );
    const el = container.querySelector('.mds-insight-card-wrap') as HTMLElement;
    expect(el.getAttribute('role')).toBe('link');
    expect(el.getAttribute('aria-expanded')).toBeNull();
    expect(container.querySelector('.mds-insight-card-indicator')).not.toBeNull();
  });

  it('q2: none is NOT interactive (no button role)', () => {
    const { container } = render(<InsightCard sentence={['نص']} expandable="none" />);
    const el = container.querySelector('.mds-insight-card-wrap') as HTMLElement;
    expect(el.getAttribute('role')).toBeNull();
  });

  it('inline: button + aria-expanded; the toggle expands and composes the chart', () => {
    const onToggle = vi.fn();
    const { container } = render(
      <InsightCard
        sentence={['نص']}
        expandable="inline"
        title="الأعلى ربحاً"
        onToggle={onToggle}
      >
        <span>الرسم</span>
      </InsightCard>,
    );
    const el = container.querySelector('.mds-insight-card-wrap') as HTMLElement;
    expect(el.getAttribute('role')).toBe('button');
    expect(el.getAttribute('aria-expanded')).toBe('false');
    // q3: collapsed NEVER composes the chart
    expect(screen.queryByText('الرسم')).toBeNull();
    fireEvent.click(el);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(el.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('الرسم')).not.toBeNull();
    // ح39 (A10): the chart mounted exactly when the expansion STARTS — the
    // surface carries the growing phase and the content carries the fade
    // channel; the indicator is the round's own arrow.
    const surface = container.querySelector('.mds-insight-card') as HTMLElement;
    expect(surface.getAttribute('data-ds-expand')).toBe('growing');
    const content = surface.querySelector('[data-ds-expand-content]') as HTMLElement;
    expect(content.className).toContain('mds-insight-card-content');
    const arrow = surface.querySelector('[data-ds-expand-arrow]');
    expect(arrow?.className).toContain('mds-insight-card-indicator');
  });

  it('loading: two skeleton lines, no sentence', () => {
    const { container } = render(
      <InsightCard sentence={['نص']} state="loading" />,
    );
    expect(container.querySelectorAll('.mds-skeleton').length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByText('نص')).toBeNull();
  });

  it('the waiting line carries its color tone', () => {
    const { container } = render(
      <InsightCard
        sentence={['نص']}
        lines={[{ parts: ['بيانات غير مكتملة'], tone: 'waiting' }]}
      />,
    );
    expect(container.querySelector('.mds-insight-card-line--waiting')).not.toBeNull();
    expect(screen.getByText('بيانات غير مكتملة')).not.toBeNull();
  });
});


describe('InsightCard القرار 85 (§2.6 exception)', () => {
  it('a sentence part may carry the meaning — «ينقصك 1,069.750» renders the number red', () => {
    const { container } = render(
      <InsightCard
        title="صافي قيمة المشروع"
        sentence={['إذا حصّلت ما لك ودفعت ما عليك، ينقصك ', { money: '1,069.750', direction: 'loss' }, ' د.']}
      />,
    );
    expect(container.querySelector('.mds-money--loss')).not.toBeNull();
  });
});
