import { describe, expect, it } from 'vitest';
import { axisCeiling, labelHidden, labelModeFor } from './chart-kit';

describe('labelModeFor / labelHidden — a number shows and the next hides (ROUND-FIX B4, R4/3)', () => {
  it('a text that fits its slot shows every label; two slots wide shows every other; wider shows the ends', () => {
    expect(labelModeFor(30, 42)).toBe('all');
    expect(labelModeFor(60, 42)).toBe('alternate');
    expect(labelModeFor(120, 42)).toBe('ends');
  });

  it('alternate counts from the latest backwards: it always shows, the one before it hides — no two shown labels are neighbours', () => {
    // latest 11 (odd): 11, 9, 7 … 1 show; the even slots hide
    expect(labelHidden('alternate', 11, 11)).toBe(false);
    expect(labelHidden('alternate', 10, 11)).toBe(true);
    expect(labelHidden('alternate', 9, 11)).toBe(false);
    expect(labelHidden('alternate', 0, 11)).toBe(true);
    // latest 10 (even): 10, 8 … 0 show
    expect(labelHidden('alternate', 10, 10)).toBe(false);
    expect(labelHidden('alternate', 9, 10)).toBe(true);
    expect(labelHidden('alternate', 0, 10)).toBe(false);
    for (let latest = 2; latest < 14; latest++) {
      for (let i = 1; i <= latest; i++) {
        const pair = !labelHidden('alternate', i, latest) && !labelHidden('alternate', i - 1, latest);
        expect(pair, `latest ${latest}: ${i} and ${i - 1} both shown`).toBe(false);
      }
      expect(labelHidden('alternate', latest, latest)).toBe(false);
    }
  });

  it('ends keeps only the first and the latest; all hides nothing', () => {
    expect(labelHidden('ends', 0, 6)).toBe(false);
    expect(labelHidden('ends', 3, 6)).toBe(true);
    expect(labelHidden('ends', 6, 6)).toBe(false);
    expect(labelHidden('all', 3, 6)).toBe(false);
  });
});

describe('axisCeiling — a rounded figure at or above the tallest bar (ROUND-FIX B4)', () => {
  it('picks the smallest of 1, 2, 2.5, 5 × 10ⁿ that covers the maximum', () => {
    expect(axisCeiling(176)).toBe(200);
    expect(axisCeiling(120)).toBe(200);
    expect(axisCeiling(8)).toBe(10);
    expect(axisCeiling(1.5)).toBe(2);
    expect(axisCeiling(40)).toBe(50);
    expect(axisCeiling(0)).toBe(1);
  });
});

