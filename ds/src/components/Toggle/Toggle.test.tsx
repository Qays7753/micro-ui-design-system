import { render, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { Toggle } from './Toggle';
import { ToggleStates } from './Toggle.states';

const toggleCss = () => readFileSync(join(__dirname, 'Toggle.css'), 'utf8');
const switchCss = () => readFileSync(join(__dirname, '../Switch/Switch.css'), 'utf8');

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
    // The drawing IS Switch's (1-toggle §4): its tokens live in Switch.css —
    // the row keeps its own tokens (the gap, the press) in Toggle.css.
    const css = switchCss();
    expect(css).toContain('--mds-size-toggle-track-52');
    expect(css).toContain('--mds-size-toggle-track-32');
    expect(css).toContain('--mds-size-toggle-thumb');
    // F5.6 (#74): the ladder's own names, and the thumb rides transform
    expect(css).toContain('--mds-motion-duration-sm');
    expect(css).toContain('--mds-motion-ease-micro');
    expect(css).toContain('transform: translateX');
    expect(css).not.toContain('transition: inline-size');
    expect(css).not.toContain('--mds-motion-quick');
    expect(css).toContain('--mds-color-brand-anchor');
  });

  it('1-تونغل §1 (القرار 87): the slide is a FIXED token distance — never a percentage — and the text→switch gap is space-12', () => {
    // The slide rides Switch.css now (one drawing with the standalone
    // control): the track's own tokens carry the distance — 52 − 24 −
    // 2×2 (the space-2 pads) − 2×2 (the two hairline borders) = 20 toward
    // the physical end; a percentage never appears (in translateX it
    // resolves against the thumb's own box, not the track's).
    const css = switchCss();
    expect(css).toMatch(/--mds-switch-slide: calc\(\s*var\(--mds-size-toggle-track-52\) - var\(--mds-size-toggle-thumb\) - 2 \* var\(--mds-space-2\) -\s*2 \* var\(--mds-border-track-line\)/);
    expect(css).not.toMatch(/translateX\(calc\(100%/);
    // the RTL flip stays a sign flip on the same fixed distance
    expect(css).toMatch(/\[dir='rtl'\] \.mds-switch-track\s*\{[^}]*--mds-switch-slide: calc\(\s*-1 \*/s);
    // and the row's gap from the text is the ladder's space-12 (the
    // old --mds-space-3 never existed — the addendum's «ثم 12») — the
    // gap rides the track itself now (the wrapper span is gone).
    const rowCss = toggleCss();
    expect(rowCss).toMatch(/\.mds-toggle \.mds-switch-track\s*\{[^}]*margin-inline-start: var\(--mds-space-12\)/s);
  });

  it('the label starts at the row padding — the shared control-text margin is the leading-control gap, not Toggle\'s (§1.7, ملاصقة 0.18.0)', () => {
    // الفجوة الاثنتا عشرة (base.css .mds-control-text) لصفوف تقودها دائرة
    // أو مربع؛ تشريح Toggle تسمية أولاً عند حشوة الصف والمفتاح في النهاية
    // — فالإزاحة هنا صفر صراحةً كي لا يرث المفتاح فجوة الدائرة.
    // (دمجت القاعدتان في محدد واحد — stylelint no-duplicate-selectors؛
    // التصريح نفسه بقي: margin-inline-start: 0 داخل .mds-toggle-text.)
    const css = toggleCss();
    const block = css.slice(css.indexOf('.mds-toggle-text'), css.indexOf('}', css.indexOf('.mds-toggle-text')));
    expect(block).toContain('margin-inline-start: 0;');
    expect(css.split('.mds-toggle-text {').length).toBe(2); // القاعدة نفسها مرة واحدة
    // والفجوة المشتركة نفسها في base.css على الرمز الحقيقي 12 لا الرمز الميت.
    const base = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    const baseBlock = base.slice(base.indexOf('.mds-control-text'), base.indexOf('}', base.indexOf('.mds-control-text')));
    expect(baseBlock).toContain('var(--mds-space-12)');
  });

  it('the row carries the Switch drawing itself — ONE label, ONE input right before the track (1-toggle §4)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} selected />);
    // the drawing is Switch's own anatomy, driven by the row's own input
    const track = container.querySelector('.mds-switch-track');
    const input = container.querySelector('[role="switch"]') as HTMLInputElement;
    expect(track).not.toBeNull();
    expect(input.className).toContain('mds-toggle-input');
    expect(input.className).toContain('mds-switch-input');
    // the model's row contract: the input DIRECTLY precedes the track —
    // Switch.css drives the drawing with input:checked + .mds-switch-track
    expect(input.nextElementSibling).toBe(track);
    // never a nested control: ONE input, ONE track — the row is the label
    expect(container.querySelectorAll('input')).toHaveLength(1);
    expect(container.querySelectorAll('.mds-switch-track')).toHaveLength(1);
    // the row keeps its own state hooks for the sim and the states slice
    expect((container.querySelector('.mds-toggle') as HTMLElement).className).toContain('mds-toggle--selected');
  });

  it('the row-scoped press: the whole row is the press zone (ق1 — the model\'s label:active)', () => {
    const css = toggleCss();
    // the press copies the model's row rules (label:active input:enabled+.sw)
    // scoped to the row, while the drawing stays one file with Switch.
    expect(css).toMatch(/\.mds-toggle:active \.mds-switch-input:enabled \+ \.mds-switch-track\s*\{[^}]*background: var\(--mds-color-surface-pressed\)/s);
    expect(css).toMatch(/\.mds-toggle:active \.mds-switch-input:enabled:checked \+ \.mds-switch-track\s*\{[^}]*background: var\(--mds-color-brand-anchor-pressed\)/s);
    expect(css).toMatch(/\.mds-toggle:active \.mds-switch-input:enabled \+ \.mds-switch-track \.mds-switch-thumb\s*\{[^}]*transform: scale\(0\.8\)/s);
    expect(css).toMatch(/\.mds-toggle:active \.mds-switch-input:enabled:checked \+ \.mds-switch-track \.mds-switch-thumb\s*\{[^}]*translateX\(var\(--mds-switch-slide\)\) scale\(1\.08\)/s);
  });

  it('the label is a SETTING NAME, and the grayscale state rides the thumb + check (ق3, §1.7-8)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} selected />);
    expect(container.textContent).toContain(ar['button.hideAmounts'].text);
    // the ON thumb carries the check icon (non-color signal)
    expect(container.querySelector('.mds-switch-thumb svg')).not.toBeNull();
  });

  it('the OFF thumb is BARE — the check rides the ON state only (the audit catch)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} />);
    const css = switchCss();
    expect(css).toMatch(/\.mds-switch-thumb svg\s*\{[^}]*opacity: 0/s);
    expect(css).toMatch(/\.mds-switch-input:checked \+ \.mds-switch-track svg\s*\{[^}]*opacity: 1/s);
    // structure: the check element exists but the OFF opacity is 0
    expect(container.querySelector('.mds-switch-thumb svg')).not.toBeNull();
  });

  it('disables cleanly with disabled-bg track and disabled-fg label (§1.7-4)', () => {
    const { container } = render(<Toggle label={ar['button.hideAmounts'].text} disabled />);
    const input = container.querySelector('[role="switch"]') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    // the drawing's disabled colors ride Switch.css (input:disabled + track)
    expect(switchCss()).toMatch(/\.mds-switch-input:disabled \+ \.mds-switch-track\s*\{[^}]*background: var\(--mds-color-disabled-bg\)/s);
    // the row's own text grays in Toggle.css
    expect(toggleCss()).toContain('--mds-color-disabled-fg');
  });

  it('ON+disabled: the marker grays like the model (.on.di) — gray track, white thumb, faded check', () => {
    // «مشغّل ومعطّل»: the track grays to handle (NOT brand), the thumb
    // stays white and the check fades to disabled-fg — the model's own
    // .sw.on.di, carried by the shared Switch.css drawing.
    const css = switchCss();
    const onDisabled = css.match(/\.mds-switch-input:disabled:checked \+ \.mds-switch-track\s*\{[^}]*\}/s);
    expect(onDisabled).not.toBeNull();
    expect(onDisabled![0]).toContain('background: var(--mds-color-handle)');
    expect(onDisabled![0]).toContain('border-color: var(--mds-color-handle)');
    expect(css).toMatch(
      /\.mds-switch-input:disabled:checked \+ \.mds-switch-track \.mds-switch-thumb\s*\{[^}]*background: var\(--mds-color-surface\)/s,
    );
    expect(css).toMatch(
      /\.mds-switch-input:disabled:checked \+ \.mds-switch-track svg path\s*\{[^}]*fill: var\(--mds-color-disabled-fg\)/s,
    );
  });
});
