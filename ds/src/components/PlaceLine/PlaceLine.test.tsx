import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PlaceLine } from './PlaceLine';
import { PlaceLineStates } from './PlaceLine.states';

afterEach(cleanup);

describe('PlaceLine (MICRO-MARKET-2.0 §1.3, S01)', () => {
  it('draws the place with its pin and caret — one button carrying the word', () => {
    const { container } = render(<PlaceLine label="كل الأردن" onPress={() => {}} />);
    const button = container.querySelector('button.mds-place-line') as HTMLElement;
    expect(button).not.toBeNull();
    expect(button.getAttribute('type')).toBe('button');
    expect(button.textContent).toBe('كل الأردن');
    expect(container.querySelectorAll('svg.mds-place-line-pin')).toHaveLength(1);
    expect(container.querySelectorAll('svg.mds-place-line-caret')).toHaveLength(1);
    // every icon is decorative: the button's name is the word itself
    for (const svg of container.querySelectorAll('svg')) expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(screen.getByRole('button', { name: 'كل الأردن' })).toBe(button);
    expect(PlaceLineStates).toContain('city');
  });

  it('a chosen city is the word — the app owns the place', () => {
    render(<PlaceLine label="إربد" onPress={() => {}} />);
    expect(screen.getByRole('button', { name: 'إربد' })).not.toBeNull();
  });

  it('a press routes to onPress once — pointer release and keyboard click alike', () => {
    const onPress = vi.fn();
    const { container } = render(<PlaceLine label="كل الأردن" onPress={onPress} />);
    const button = container.querySelector('button.mds-place-line') as HTMLElement;
    fireEvent.pointerDown(button, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(button.className).toContain('mds-place-line--pressed');
    fireEvent.pointerUp(button, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(button.className).not.toContain('mds-place-line--pressed');
    // the pointer release's own click (inside the echo window) is NOT a
    // second press
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
    // the keyboard / screen-reader path: a click with no pointer behind it
    cleanup();
    const kb = render(<PlaceLine label="كل الأردن" onPress={onPress} />);
    fireEvent.click(kb.container.querySelector('button.mds-place-line')!, { detail: 0 });
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('the approved measurements ride tokens (design-kit/13-market .cy)', () => {
    const css = readFileSync(join(__dirname, 'PlaceLine.css'), 'utf8');
    const block = css.split('.mds-place-line {')[1]?.split('}')[0] ?? '';
    expect(block).toContain('gap: var(--mds-space-4)');
    expect(block).toContain('min-block-size: var(--mds-size-touch-min)');
    expect(block).toContain('padding-inline: var(--mds-space-4)');
    expect(block).toContain('font-weight: var(--mds-type-button-weight)');
    expect(block).toContain('color: var(--mds-color-text-primary)');
    expect(css).toContain('var(--mds-color-brand-text)');
    expect(css).toContain('var(--mds-color-text-secondary)');
    expect(css).toContain('scale(var(--mds-motion-press-scale-tile))');
  });
});

/* 23.2: a disabled place line must look disabled — the sheet carries the
   rule (ds-states probes the computed change in the browser). */
it('الحالة المعطّلة: القاعدة :disabled موجودة في ملف المكوّن وتُمرَّر الخاصية', () => {
  const css = readFileSync(join(__dirname, 'PlaceLine.css'), 'utf8');
  expect(css).toMatch(/\.mds-place-line:disabled\s*\{[^}]*--mds-color-disabled-fg/);
  const { container } = render(<PlaceLine label="كل الأردن" onPress={() => {}} disabled />);
  expect(container.querySelector('button')?.disabled).toBe(true);
});
