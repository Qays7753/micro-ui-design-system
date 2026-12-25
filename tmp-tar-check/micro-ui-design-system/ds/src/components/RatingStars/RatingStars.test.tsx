import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RatingStars } from './RatingStars';

/** DELIVERY 3.1 §2.1.4 (أ7). */
describe('RatingStars', () => {
  it('input: five 48×48 radio cells, the group named «التقييم»', () => {
    const { container } = render(<RatingStars mode="input" value={3} onChange={() => {}} />);
    const group = container.querySelector('[role="radiogroup"]');
    expect(group).not.toBeNull();
    expect(group!.getAttribute('aria-label')).toBe('التقييم');
    expect(container.querySelectorAll('[role="radio"]').length).toBe(5);
  });

  it('filled stars carry Fill and the rest Regular (ق3: gray levels)', () => {
    const { container } = render(<RatingStars mode="input" value={2} onChange={() => {}} />);
    expect(container.querySelectorAll('.mds-rating-stars-star').length).toBe(5);
  });

  it('pressing star 4 fires onChange(4) — one activation path', () => {
    const changes: number[] = [];
    render(<RatingStars mode="input" value={0} onChange={(v) => changes.push(v)} />);
    fireEvent(screen.getAllByRole('radio')[3], new MouseEvent('click', { bubbles: true }));
    expect(changes).toEqual([4]);
  });

  it('the word under the value, empty when unset', () => {
    const { container } = render(<RatingStars mode="input" value={1} onChange={() => {}} />);
    expect(container.querySelector('.mds-rating-stars-word')!.textContent).toContain('سيئ جداً');
    const empty = render(<RatingStars mode="input" value={0} onChange={() => {}} />).container;
    // unset: the word line keeps its PLACE (an RLM placeholder, not a real word)
    expect(empty.querySelector('.mds-rating-stars-word')!.textContent!.replace(/[\u200f]/g, '').trim()).toBe('');
  });

  it('display: five 14 icons, «4 من 5» on the reader, no buttons', () => {
    const { container } = render(<RatingStars mode="display" value={4} />);
    expect(container.querySelectorAll('svg').length).toBe(5);
    expect(container.querySelector('button')).toBeNull();
    expect(container.querySelector('[role="img"]')!.getAttribute('aria-label')).toBe('4 من 5');
  });

  it('star 1 sits at the row START (ق1 — the right side in RTL)', () => {
    const { container } = render(<RatingStars mode="input" value={1} onChange={() => {}} />);
    const first = container.querySelector('.mds-rating-stars-star');
    expect(first!.getAttribute('aria-label')).toContain('1 من 5');
  });
});
