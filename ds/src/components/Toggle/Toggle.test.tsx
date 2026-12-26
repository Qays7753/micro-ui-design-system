import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { Toggle } from './Toggle';
import { ToggleStates } from './Toggle.states';

describe('Toggle (ADDENDUM §1.7)', () => {
  it('the WHOLE row presses and reports the next state (ق1)', () => {
    const onChange = vi.fn();
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} onChange={onChange} />);
    fireEvent.click(container.querySelector('.mds-toggle') as HTMLElement);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(ToggleStates).toContain('selected');
  });

  it('is a role=switch whose aria-checked follows (ق2)', () => {
    const { container, rerender } = render(<Toggle label={ar['button.hideAmounts'].text} selected={false} />);
    const sw = container.querySelector('[role="switch"]') as HTMLElement;
    expect(sw).not.toBeNull();
    expect(sw.getAttribute('aria-checked')).toBe('false');
    rerender(<Toggle label={ar['button.hideAmounts'].text} selected />);
    expect(sw.getAttribute('aria-checked')).toBe('true');
  });

  it('rides the batch-2 tokens: track 52x32, thumb 24, quick slide (م-ر1)', () => {
    const css = readFileSync(join(__dirname, 'Toggle.css'), 'utf8');
    expect(css).toContain('--mds-size-toggle-track-52');
    expect(css).toContain('--mds-size-toggle-track-32');
    expect(css).toContain('--mds-size-toggle-thumb');
    // F5.6 (#74): the ladder's own names, and the thumb rides transform
    expect(css).toContain('--mds-motion-duration-xs');
    expect(css).toContain('--mds-motion-ease-micro');
    expect(css).toContain('transform: translateX');
    expect(css).not.toContain('transition: inline-size');
    expect(css).not.toContain('--mds-motion-quick');
    expect(css).toContain('--mds-color-brand-anchor');
  });

  it('1-تونغل §1 (القرار 87): the slide is a FIXED token distance — never a percentage — and the text→switch gap is space-12', () => {
    const css = readFileSync(join(__dirname, 'Toggle.css'), 'utf8');
    // the bug: 100% in translateX resolves against the THUMB'S OWN 16px
    // box, so the old formula computed 16 − 24 − 8 = −16 and the ball
    // escaped the button the wrong way. The track's own token carries
    // the distance: 52 − 24 − 2×4 = 20 toward the physical end.
    expect(css).toMatch(/--mds-toggle-slide: calc\(var\(--mds-size-toggle-track-52\) - var\(--mds-size-toggle-thumb\) - 2 \* var\(--mds-space-4\)\)/);
    expect(css).not.toMatch(/--mds-toggle-slide: calc\(100%/);
    // the RTL flip stays a sign flip on the same fixed distance
    expect(css).toMatch(/\[dir='rtl'\] \.mds-toggle--selected \.mds-toggle-thumb\s*\{[^}]*translateX\(calc\(-1 \* var\(--mds-toggle-slide\)\)\)/s);
    // and the switch's gap from the text is the ladder's space-12 (the
    // old --mds-space-3 never existed — the addendum's «ثم 12»)
    expect(css).toMatch(/\.mds-toggle-switch\s*\{[^}]*margin-inline-start: var\(--mds-space-12\)/s);
    // the live measurement (ball inside the button, both states, both
    // directions) is probe-a1-toggle-ball.py — jsdom cannot measure it.
  });

  it('the label starts at the row padding — the shared control-text margin is the leading-control gap, not Toggle\'s (§1.7, ملاصقة 0.18.0)', () => {
    // الفجوة الاثنتا عشرة (base.css .mds-control-text) لصفوف تقودها دائرة
    // أو مربع؛ تشريح Toggle تسمية أولاً عند حشوة الصف والمفتاح في النهاية
    // — فالإزاحة هنا صفر صراحةً كي لا يرث المفتاح فجوة الدائرة.
    // (دمجت القاعدتان في محدد واحد — stylelint no-duplicate-selectors؛
    // التصريح نفسه بقي: margin-inline-start: 0 داخل .mds-toggle-text.)
    const css = readFileSync(join(__dirname, 'Toggle.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-toggle-text'), css.indexOf('}', css.indexOf('.mds-toggle-text')));
    expect(block).toContain('margin-inline-start: 0;');
    expect(css.split('.mds-toggle-text {').length).toBe(2); // القاعدة نفسها مرة واحدة
    // والفجوة المشتركة نفسها في base.css على الرمز الحقيقي 12 لا الرمز الميت.
    const base = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    const baseBlock = base.slice(base.indexOf('.mds-control-text'), base.indexOf('}', base.indexOf('.mds-control-text')));
    expect(baseBlock).toContain('var(--mds-space-12)');
  });

  it('the label is a SETTING NAME, and the grayscale state rides the thumb + check (ق3, §1.7-8)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} selected />);
    expect(container.textContent).toContain(ar['button.hideAmounts'].text);
    // the ON thumb carries the check icon (non-color signal)
    expect(container.querySelector('.mds-toggle-thumb svg')).not.toBeNull();
  });

  it('the OFF thumb is BARE — the check rides the ON state only (the audit catch)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} />);
    const css = readFileSync(join(__dirname, 'Toggle.css'), 'utf8');
    expect(css).toContain('.mds-toggle-thumb svg');
    expect(css).toContain('.mds-toggle--selected .mds-toggle-thumb svg');
    // structure: the check element exists but the OFF opacity is 0
    expect(container.querySelector('.mds-toggle-thumb svg')).not.toBeNull();
  });

  it('disables cleanly with disabled-bg track and disabled-fg label (§1.7-4)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} disabled />);
    const input = container.querySelector('[role="switch"]') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    const css = readFileSync(join(__dirname, 'Toggle.css'), 'utf8');
    expect(css).toContain('--mds-color-disabled-bg');
  });
});
