import { describe, expect, it } from 'vitest';
import { labelHidden, labelModeFor } from './chart-kit';

describe('labelModeFor / labelHidden — a number shows and the next hides (ROUND-FIX B4, R4/3)', () => {
  it('a text that fits its slot shows every label; two slots wide shows every other; wider shows the ends', () => {
    expect(labelModeFor(30, 42)).toBe('all');
    expect(labelModeFor(60, 42)).toBe('alternate');
    expect(labelModeFor(120, 42)).toBe('ends');
  });

  it('alternate keeps the first and the latest: an odd latest takes the slot before it', () => {
    expect(labelHidden('alternate', 0, 11)).toBe(false);
    expect(labelHidden('alternate', 1, 11)).toBe(true);
    expect(labelHidden('alternate', 2, 11)).toBe(false);
    // latest 11 is odd: 10 yields so 10 and 11 never sit side by side
    expect(labelHidden('alternate', 10, 11)).toBe(true);
    expect(labelHidden('alternate', 11, 11)).toBe(false);
    // latest 10 is even: everything odd hides, 10 stays
    expect(labelHidden('alternate', 9, 10)).toBe(true);
    expect(labelHidden('alternate', 10, 10)).toBe(false);
  });

  it('ends keeps only the first and the latest; all hides nothing', () => {
    expect(labelHidden('ends', 0, 6)).toBe(false);
    expect(labelHidden('ends', 3, 6)).toBe(true);
    expect(labelHidden('ends', 6, 6)).toBe(false);
    expect(labelHidden('all', 3, 6)).toBe(false);
  });
});
