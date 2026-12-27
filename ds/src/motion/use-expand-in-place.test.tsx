/**
 * use-expand-in-place tests — ح39's phase machine (§6.1, A10).
 *
 * jsdom reads every box as 0px, so the raw clip numbers ride a mocked
 * getBoundingClientRect in the one test that asserts the measured
 * sequence; everything else asserts the phase contract the components
 * and the CSS key on.
 */
import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useRef, useState } from 'react';
import { useExpandInPlace } from './use-expand-in-place';

function Host({
  open,
  onToggle,
  collapsible,
}: {
  open: boolean;
  onToggle: () => void;
  collapsible?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { phase, clipStyle, holding } = useExpandInPlace({ open, containerRef: ref, collapsible });
  return (
    <div
      ref={ref}
      data-ds-expand={phase}
      data-testid="box"
      data-holding={holding ? 'yes' : undefined}
      style={clipStyle}
    >
      <button type="button" onClick={onToggle} data-testid="toggle">
        toggle
      </button>
      <span data-ds-expand-content="" data-testid="content">
        the content
      </span>
    </div>
  );
}

afterEach(cleanup);

describe('useExpandInPlace (ح39)', () => {
  it('the first paint records only — no round, no clip', () => {
    const { getByTestId } = render(<Host open={false} onToggle={() => {}} />);
    expect(getByTestId('box').getAttribute('data-ds-expand')).toBe('collapsed');
    expect(getByTestId('box').style.clipPath).toBe('');
  });

  it('a close on a non-collapsible host lands instantly (Radio reveal: لا طي بعدها)', () => {
    vi.useFakeTimers();
    try {
      const { getByTestId } = render(
        <StatefulHost initialOpen={true} collapsible={false} />,
      );
      fireEvent.click(getByTestId('toggle'));
      // no shrinking phase at all — the reveal just drops.
      expect(getByTestId('box').getAttribute('data-ds-expand')).toBe('collapsed');
      expect(getByTestId('box').getAttribute('data-holding')).toBe(null);
    } finally {
      vi.useRealTimers();
    }
  });

  it('an open runs the growing round and settles at open', () => {
    vi.useFakeTimers();
    try {
      const { getByTestId } = render(<StatefulHost initialOpen={false} />);
      fireEvent.click(getByTestId('toggle'));
      expect(getByTestId('box').getAttribute('data-ds-expand')).toBe('growing');
      // jsdom: 0-height boxes — the degraded round is the fade alone
      // (sm + margin), no clip ever.
      act(() => {
        vi.advanceTimersByTime(320);
      });
      expect(getByTestId('box').getAttribute('data-ds-expand')).toBe('open');
      expect(getByTestId('box').style.clipPath).toBe('');
    } finally {
      vi.useRealTimers();
    }
  });

  it('a close holds the open paint (shrinking), then lands collapsed', () => {
    vi.useFakeTimers();
    try {
      const { getByTestId } = render(<StatefulHost initialOpen={true} />);
      fireEvent.click(getByTestId('toggle'));
      expect(getByTestId('box').getAttribute('data-ds-expand')).toBe('shrinking');
      expect(getByTestId('box').getAttribute('data-holding')).toBe('yes');
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(getByTestId('box').getAttribute('data-ds-expand')).toBe('collapsed');
      expect(getByTestId('box').getAttribute('data-holding')).toBe(null);
    } finally {
      vi.useRealTimers();
    }
  });

  it('the measured round clips from the gap to zero, then lifts (mocked heights)', () => {
    vi.useFakeTimers();
    try {
      const heightFor = vi.fn<(el: HTMLElement) => number>();
      const spy = vi
        .spyOn(Element.prototype, 'getBoundingClientRect')
        .mockImplementation(function (this: HTMLElement) {
          return { height: heightFor(this), top: 0, ...zeroBox } as DOMRect;
        });
      // collapsed: 100, open: 200 — the box grows by 100.
      heightFor.mockImplementation((el) =>
        el.getAttribute('data-ds-expand') === 'collapsed' ? 100 : 200,
      );
      const { getByTestId } = render(<StatefulHost initialOpen={false} />);
      fireEvent.click(getByTestId('toggle'));
      const box = getByTestId('box');
      // the round armed: the clip starts at the measured gap (jump frame).
      expect(box.style.clipPath).toContain('100px');
      act(() => {
        vi.advanceTimersByTime(20);
      });
      // the transition frame: the clip runs to zero (jsdom prints the
      // normalized form) with the ladder's own clip-path transition.
      expect(box.style.clipPath).not.toContain('100px');
      expect(box.style.transition).toContain('clip-path');
      act(() => {
        vi.advanceTimersByTime(360);
      });
      // the round ends: the clip lifts with the layout.
      expect(box.style.clipPath).toBe('');
      expect(box.getAttribute('data-ds-expand')).toBe('open');
      spy.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });
});

const zeroBox = {
  bottom: 0,
  left: 0,
  right: 0,
  width: 0,
  x: 0,
  y: 0,
  toJSON: () => ({}),
} as const;

function StatefulHost({ initialOpen, collapsible }: { initialOpen: boolean; collapsible?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  return <Host open={open} onToggle={() => setOpen((v) => !v)} collapsible={collapsible} />;
}
