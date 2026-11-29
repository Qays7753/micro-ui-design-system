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
    // asserted against the stylesheet's own text: every keyframe in the
    // step animation touches transform alone.
    const css = readFileSync('src/components/AskThinking/AskThinking.css', 'utf-8');
    const frames = css.slice(css.indexOf('@keyframes mds-ask-thinking-step'));
    expect(frames).toContain('transform: rotate');
    expect(frames).not.toMatch(/(?:opacity|width|block-size|inline-size)\s*:/);
    expect(container.querySelector('.mds-ask-thinking-symbol')).not.toBeNull();
  });
});
