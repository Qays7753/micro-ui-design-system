import { describe, expect, it, vi } from 'vitest';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { Sheet } from './Sheet';

const TITLE = 'ورقة';

describe('PROOF: window-level Escape blast radius (agent-1 Sheet bug)', () => {
  it('one Escape dismisses EVERY mounted sheet, not just the top one', async () => {
    const onDismissBase = vi.fn();
    const onDismissTop = vi.fn();
    // A real stack: the base sheet live, the second sheet takes level 2 on top.
    render(<Sheet label={TITLE} onDismiss={onDismissBase} />);
    const { container } = render(<Sheet label={TITLE} onDismiss={onDismissTop} />);
    await waitFor(() => {
      expect(container.querySelector('[data-ds-sheet-level="2"]')).not.toBeNull();
    });
    expect(onDismissBase).not.toHaveBeenCalled();
    expect(onDismissTop).not.toHaveBeenCalled();

    // ONE user keystroke.
    fireEvent.keyDown(window, { key: 'Escape' });

    // The bug: BOTH sheets hear the window keydown and dismiss themselves.
    await waitFor(() => expect(onDismissTop).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(onDismissBase).toHaveBeenCalledTimes(1));
    // Correct behavior per 23.11/23.15 would leave the base sheet open:
    // only the top sheet may close on a single Escape.
    expect(onDismissBase).toHaveBeenCalledTimes(1); // FAILING EXPECTATION if fixed — proof of the bug
  });
});
