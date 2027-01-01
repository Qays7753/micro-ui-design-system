import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { SellerLine } from './SellerLine';
import { SellerLineStates } from './SellerLine.states';

afterEach(cleanup);

describe('SellerLine (MICRO-MARKET-2.0 §1.6, S03)', () => {
  it('draws the approved words from the dictionary — the title over the line', () => {
    const { container } = render(<SellerLine onPress={() => {}} />);
    const button = container.querySelector('button.mds-seller-line') as HTMLElement;
    expect(button.getAttribute('type')).toBe('button');
    expect(ar['sellerLine.title'].text).toBe('تبيع بالجملة؟');
    expect(ar['sellerLine.body'].text).toBe('أضف إعلانك، ويصلك أصحاب المشاريع');
    expect(container.querySelector('.mds-seller-line-title')!.textContent).toBe('تبيع بالجملة؟');
    expect(container.querySelector('.mds-seller-line-body')!.textContent).toBe('أضف إعلانك، ويصلك أصحاب المشاريع');
    // the caret is decorative; the button's name is its two lines
    const arrow = container.querySelector('svg.mds-seller-line-arrow');
    expect(arrow!.getAttribute('aria-hidden')).toBe('true');
    expect(screen.getByRole('button', { name: /تبيع بالجملة\؟.*أضف إعلانك، ويصلك أصحاب المشاريع/ })).toBe(button);
    expect(SellerLineStates).toContain('pressed');
  });

  it('a press routes to onPress once — pointer release and keyboard click alike', () => {
    const onPress = vi.fn();
    const { container } = render(<SellerLine onPress={onPress} />);
    const button = container.querySelector('button.mds-seller-line') as HTMLElement;
    fireEvent.pointerDown(button, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(button.className).toContain('mds-seller-line--pressed');
    fireEvent.pointerUp(button, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
    // the keyboard / screen-reader path: a click with no pointer behind it
    cleanup();
    const kb = render(<SellerLine onPress={onPress} />);
    fireEvent.click(kb.container.querySelector('button.mds-seller-line')!, { detail: 0 });
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('the approved measurements ride tokens (design-kit/13-market .sl)', () => {
    const css = readFileSync(join(__dirname, 'SellerLine.css'), 'utf8');
    const block = css.split('.mds-seller-line {')[1]?.split('}')[0] ?? '';
    expect(block).toContain('background-color: var(--mds-color-brand-selected-bg)');
    expect(block).toContain('border-radius: var(--mds-radius-lg)');
    expect(block).toContain('padding: var(--mds-space-12) var(--mds-space-16)');
    expect(block).toContain('min-block-size: var(--mds-size-tab-bar)');
    expect(block).toContain('margin-block-start: var(--mds-space-12)');
    expect(block).toContain('inline-size: 100%');
    expect(css).toContain('var(--mds-type-caption-size)');
    expect(css).toContain('var(--mds-color-text-secondary)');
    expect(css).toContain('scale(var(--mds-motion-press-scale-tile))');
  });
});

/* 23.2: a disabled band must look disabled — the sheet carries the rule
   (ds-states probes the computed change in the browser). */
it('الحالة المعطّلة: القاعدة :disabled موجودة في ملف المكوّن وتُمرَّر الخاصية', () => {
  const css = readFileSync(join(__dirname, 'SellerLine.css'), 'utf8');
  expect(css).toMatch(/\.mds-seller-line:disabled\s*\{[^}]*--mds-color-disabled-bg/);
  const { container } = render(<SellerLine onPress={() => {}} disabled />);
  expect(container.querySelector('button')?.disabled).toBe(true);
});
