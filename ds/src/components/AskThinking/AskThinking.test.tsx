import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { AskThinking } from './AskThinking';

describe('AskThinking (BATCH2-SPECS §7.9)', () => {
  it('announces «يعمل Micro على الجواب» exactly once (ق1, 23.17)', () => {
    const { rerender } = render(<AskThinking />);
    const region = screen.getByRole('status');
    expect(region.getAttribute('aria-label')).toBe(ar['ask.thinkingSr'].text);
    // a re-render of the SAME question does not re-announce (23.17)
    rerender(<AskThinking />);
    expect(screen.getAllByRole('status').length).toBe(1);
  });

  it('no visible text (§7.9 item 7)', () => {
    render(<AskThinking />);
    expect(screen.getByRole('status').textContent).toBe('');
  });

  it('the animation rides transform only (ق2)', () => {
    const { container } = render(<AskThinking />);
    // jsdom does not load imported CSS — the transform-only contract is
    // asserted against the stylesheet's own text: the STEP keyframe
    // alone (scoped before the dim keyframe's block) touches transform
    // only. The dim keyframe (the owner's §12-1 reduced-motion
    // decision) is opacity by design and lives in its own test.
    const css = readFileSync('src/components/AskThinking/AskThinking.css', 'utf-8');
    const frames = css.slice(
      css.indexOf('@keyframes mds-ask-thinking-step'),
      css.indexOf('@keyframes mds-ask-thinking-dim'),
    );
    expect(frames).toContain('transform: rotate');
    expect(frames).not.toMatch(/(?:opacity|width|block-size|inline-size)\s*:/);
    expect(container.querySelector('.mds-ask-thinking-symbol')).not.toBeNull();
  });
});

describe('AskThinking reduced-motion (the owner decision, MOTION-ADDENDUM §12-1)', () => {
  it('the reduced-motion keyframe is opacity ONLY — no transform, no rotation', () => {
    const css = readFileSync('src/components/AskThinking/AskThinking.css', 'utf-8');
    const dim = css.slice(css.indexOf('@keyframes mds-ask-thinking-dim'));
    expect(dim).toContain('opacity');
    expect(dim).not.toContain('transform');
    expect(dim).not.toContain('rotate');
    // and the reduce block rides the dim keyframe, not the skeleton pulse
    const reduce = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduce).toContain('mds-ask-thinking-dim');
    expect(reduce).not.toContain('mds-skeleton-pulse');
  });
});
