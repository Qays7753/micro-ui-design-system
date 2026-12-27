import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusTrack } from './StatusTrack';

const STAGES = [
  { label: 'أُنشئ' },
  { label: 'قيد التجهيز' },
  { label: 'قيد التنفيذ' },
  { label: 'تمّ' },
];

/** ح21 helpers — the connectors the anatomy always promised. */
const lineCount = (c: HTMLElement) => c.querySelectorAll('.mds-status-track-line').length;
const doneLineCount = (c: HTMLElement) =>
  c.querySelectorAll('.mds-status-track-line--done').length;

describe('StatusTrack (BATCH2-SPECS §1.17)', () => {
  it('renders every stage label exactly once', () => {
    const { container } = render(<StatusTrack items={STAGES} value={1} />);
    for (const s of STAGES) {
      expect(screen.getByText(s.label)).not.toBeNull();
    }
    expect(container.querySelectorAll('.mds-status-track-dot').length).toBe(4);
  });

  it('exactly one current step (ق1)', () => {
    const { container } = render(<StatusTrack items={STAGES} value={2} />);
    expect(container.querySelectorAll('.mds-status-track-step--current').length).toBe(1);
    expect(container.querySelectorAll('.mds-status-track-step--done').length).toBe(2);
  });

  it('problem tone on the current step only (§4.3 item 2)', () => {
    const { container } = render(
      <StatusTrack items={[{ label: 'أ' }, { label: 'تعذّر', tone: 'problem' }]} value={1} />,
    );
    expect(container.querySelectorAll('.mds-status-track-step--problem').length).toBe(1);
    expect(container.querySelector('.mds-status-track-step--problem')?.className).toContain('current');
  });

  it('the aria label reads stage n of m with the current name', () => {
    render(<StatusTrack items={STAGES} value={2} />);
    const label = screen.getByRole('group').getAttribute('aria-label') ?? '';
    expect(label).toContain('3');
    expect(label).toContain('4');
    expect(label).toContain('قيد التنفيذ');
  });

  it('a single stage renders without lines', () => {
    const { container } = render(<StatusTrack items={[{ label: 'وحد' }]} value={0} />);
    expect(container.querySelectorAll('.mds-status-track-dot').length).toBe(1);
  });
});

describe('StatusTrack ح21 — the track advance (MOTION-ADDENDUM §5-د)', () => {
  it('the connectors render between the steps, done up to and into the current one', () => {
    const { container } = render(<StatusTrack items={STAGES} value={2} />);
    expect(lineCount(container)).toBe(3);
    expect(doneLineCount(container)).toBe(2);
  });

  it('the first paint carries no motion phase', () => {
    const { container } = render(<StatusTrack items={STAGES} value={1} />);
    expect(container.querySelector('.mds-status-track')?.getAttribute('data-ds-track')).toBe(
      null,
    );
  });

  it('an advance fills the segment between the old and the new step (data-ds-fill)', () => {
    const view = render(<StatusTrack items={STAGES} value={1} />);
    view.rerender(<StatusTrack items={STAGES} value={2} />);
    const root = view.container.querySelector('.mds-status-track') as HTMLElement;
    expect(root.getAttribute('data-ds-track')).toBe('advancing');
    const fresh = root.querySelectorAll("[data-ds-fill='new']");
    expect(fresh.length).toBe(1);
    // the new segment is the one INTO the new current step — second in the row.
    expect(fresh[0].className).toContain('mds-status-track-line--done');
    // the already-done segment before the old current does NOT refill.
    const lines = root.querySelectorAll('.mds-status-track-line');
    expect(lines[0].getAttribute('data-ds-fill')).toBe(null);
  });

  it('a multi-step advance fills every segment it completed', () => {
    const view = render(<StatusTrack items={STAGES} value={0} />);
    view.rerender(<StatusTrack items={STAGES} value={3} />);
    const root = view.container.querySelector('.mds-status-track') as HTMLElement;
    expect(root.getAttribute('data-ds-track')).toBe('advancing');
    expect(root.querySelectorAll("[data-ds-fill='new']").length).toBe(3);
  });

  it('a regression crossfades the whole component — the old paint rides the overlay, no reverse fill', () => {
    const view = render(<StatusTrack items={STAGES} value={2} />);
    view.rerender(<StatusTrack items={STAGES} value={1} />);
    const root = view.container.querySelector('.mds-status-track') as HTMLElement;
    expect(root.getAttribute('data-ds-track')).toBe('settling');
    // NO segment animates a fill on a regression.
    expect(root.querySelectorAll("[data-ds-fill='new']").length).toBe(0);
    // the overlay paints the PREVIOUS state: step 2 was current there.
    const overlay = root.querySelector('.mds-status-track-settle-old') as HTMLElement;
    expect(overlay).not.toBe(null);
    expect(overlay.getAttribute('aria-hidden')).toBe('true');
    expect(
      overlay.querySelectorAll('.mds-status-track-step--current').length,
    ).toBe(1);
    // the live row shows the NEW state: step 1 is current now.
    const liveRow = root.querySelector(':scope > .mds-status-track-row') as HTMLElement;
    expect(
      liveRow.querySelectorAll('.mds-status-track-step--current .mds-status-track-label')[0]
        .textContent,
    ).toBe('قيد التجهيز');
  });

  it('«تعذّر» on the current step settles too (a tone flip is never an advance)', () => {
    const plain = [{ label: 'أ' }, { label: 'ب' }];
    const failed = [{ label: 'أ' }, { label: 'ب', tone: 'problem' as const }];
    const view = render(<StatusTrack items={plain} value={1} />);
    view.rerender(<StatusTrack items={failed} value={1} />);
    const root = view.container.querySelector('.mds-status-track') as HTMLElement;
    expect(root.getAttribute('data-ds-track')).toBe('settling');
  });

  it('«ملغى» (neutral) on the current step settles, and so does a same-step tone recovery', () => {
    const cancelled = [{ label: 'أ' }, { label: 'ب', tone: 'neutral' as const }];
    const view = render(<StatusTrack items={cancelled} value={1} />);
    const root0 = view.container.querySelector('.mds-status-track') as HTMLElement;
    expect(root0.getAttribute('data-ds-track')).toBe(null);
    view.rerender(<StatusTrack items={[{ label: 'أ' }, { label: 'ب' }]} value={1} />);
    expect(root0.getAttribute('data-ds-track')).toBe('settling');
  });

  it('a replaced track with the same position stays calm (a content swap is not a phase)', () => {
    const view = render(<StatusTrack items={STAGES} value={1} />);
    view.rerender(
      <StatusTrack
        items={STAGES.map((s) => ({ ...s }))}
        value={1}
      />,
    );
    const root = view.container.querySelector('.mds-status-track') as HTMLElement;
    expect(root.getAttribute('data-ds-track')).toBe(null);
  });
});
