import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ignoreOwnClick, releaseOwnClickGuards } from './ignore-own-click';

describe('ignore-own-click (DIAGNOSIS 312)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('the guard removes its listeners once its own window has ticked 100ms', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    ignoreOwnClick();
    vi.advanceTimersByTime(99);
    expect(remove).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(remove).toHaveBeenCalledTimes(2);
  });

  it('a component that unmounts releases the pending guard: nothing fires later (the timer no longer outlives the component)', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    ignoreOwnClick();
    releaseOwnClickGuards();
    vi.advanceTimersByTime(1000);
    expect(remove).not.toHaveBeenCalled();
  });
});
