import { act, cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StrictMode } from 'react';
import { ar } from '../../i18n/ar';
import { DensityProvider } from '../../lib/density';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Button } from './Button';

// Labels come from the dictionary (no Arabic literals here — ds-copy).
const LABEL = ar['button.all'].text;
const SAVING = ar['saveState.sending'].text;
import { ButtonStates } from './Button.states';

afterEach(() => {
  vi.useRealTimers();
});

describe('Button (BRIEF 9.3, 23.2, 23.3)', () => {
  it('renders the primary 52 button with radius and min-width classes', () => {
    const { container } = render(<Button>{LABEL}</Button>);
    const button = screen.getByRole('button');
    expect(button).toBe(container.querySelector('.mds-button--primary'));
    expect(container.querySelector('.mds-button--md')).not.toBeNull();
  });

  it('carries the four variants with one class each (23.18)', () => {
    for (const variant of ['primary', 'secondary', 'text', 'danger'] as const) {
      const { container, unmount } = render(<Button variant={variant}>{LABEL}</Button>);
      expect(container.querySelector(`.mds-button--${variant}`)).not.toBeNull();
      unmount();
    }
    expect(ButtonStates).toContain('danger');
  });

  it('tone="anchor" rides the SECONDARY and the TEXT button — the draft border class, none on the filled variants (القرار 37, P6.1 + DIAGNOSIS 272)', () => {
    // On secondary: the class carries the treatment (border.draft in
    // brand-anchor + brand-anchor ink over the surface background).
    const anchor = render(<Button variant="secondary" tone="anchor">{LABEL}</Button>);
    expect(anchor.container.querySelector('.mds-button--secondary.mds-button--tone-anchor')).not.toBeNull();
    anchor.unmount();
    // On text (DIAGNOSIS 272): the ink becomes on-anchor for the first
    // project's «لاحقاً» under the hero.
    const text = render(<Button variant="text" tone="anchor">{LABEL}</Button>);
    expect(text.container.querySelector('.mds-button--text.mds-button--tone-anchor')).not.toBeNull();
    text.unmount();
    // On the filled variants the tone is inert — the class never rides
    // them (a filled primary next to a hero is the case the rule exists
    // to REPLACE, so it must not appear half-styled either).
    for (const variant of ['primary', 'danger'] as const) {
      const inert = render(<Button variant={variant} tone="anchor">{LABEL}</Button>);
      expect(inert.container.querySelector('.mds-button--tone-anchor')).toBeNull();
      inert.unmount();
    }
    // CSS contract: the anchor rule paints surface + border.draft +
    // brand-anchor ink, and presses to surface-pressed like ت3's canvas
    // secondary (same resting surface).
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toMatch(/\.mds-button--secondary\.mds-button--tone-anchor\s*\{[^}]*--mds-border-draft[^}]*--mds-color-brand-anchor/);
    expect(css).toMatch(/mds-button--tone-anchor\[data-pressed\][^}]*--mds-color-surface-pressed/);
  });

  it('supports the sm size with the compact classes (23.3)', () => {
    const { container } = render(<Button size="sm">{LABEL}</Button>);
    expect(container.querySelector('.mds-button--sm')).not.toBeNull();
  });

  it('density="large" rides the driver heights (أ2 + ش1): md 56, sm 52 with its own 56 touch', () => {
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toMatch(/\.mds-button--md\.mds-button--large\s*\{[^}]*--mds-size-touch-driver/);
    expect(css).toMatch(/\.mds-button--sm\.mds-button--large\s*\{[^}]*--mds-size-control-md/);
    // ش1: the driver sm's 56 touch comes from the button's OWN pseudo box
    // (#23's lesson) — never the container row
    expect(css).toMatch(/\.mds-button--sm\.mds-button--large::before\s*\{[^}]*--mds-size-touch-driver/);
    // the font never grows: no font-size rule rides the density modifiers
    const largeBlock = css.match(/\.mds-button--md\.mds-button--large\s*\{[^}]*\}/)?.[0] ?? '';
    expect(largeBlock).not.toContain('font-size');
    const mdLarge = render(<Button density="large">{LABEL}</Button>);
    expect(mdLarge.container.querySelector('.mds-button--md.mds-button--large')).not.toBeNull();
    const smLarge = render(<Button size="sm" density="large">{LABEL}</Button>);
    expect(smLarge.container.querySelector('.mds-button--sm.mds-button--large')).not.toBeNull();
    // regular default: no large class
    const plain = render(<Button>{LABEL}</Button>);
    expect(plain.container.querySelector('.mds-button--large')).toBeNull();
  });

  it('reads the DensityProvider; an explicit prop wins (أ2, 2.3.3)', () => {
    const fromContext = render(
      <DensityProvider density="large">
        <Button>{LABEL}</Button>
      </DensityProvider>,
    );
    expect(fromContext.container.querySelector('.mds-button--large')).not.toBeNull();
    const explicitWins = render(
      <DensityProvider density="large">
        <Button density="regular">{LABEL}</Button>
      </DensityProvider>,
    );
    expect(explicitWins.container.querySelector('.mds-button--large')).toBeNull();
  });

  it('fires onPress on click and supports onLongPress wiring', () => {
    const onPress = vi.fn();
    const onLongPress = vi.fn();
    render(<Button onPress={onPress} onLongPress={onLongPress}>{LABEL}</Button>);
    const button = screen.getByRole('button');
    // usePress listens to pointer events, not click (BRIEF 23.2 press model).
    fireEvent.pointerDown(button);
    fireEvent.pointerUp(button);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onLongPress).not.toHaveBeenCalled();
  });

  it('shows the spinner and aria-busy while loading, no icon slot (23.3 + 1.7 ت11)', () => {
    vi.useFakeTimers();
    const { container } = render(<Button loading>{SAVING}</Button>);
    // ت11: aria-busy and the press-disabled are immediate; the SPINNER waits
    // for motion.pending-delay — a pending that resolves inside it never
    // flashes an indicator at all.
    expect(screen.getByRole('button').getAttribute('aria-busy')).toBe('true');
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    act(() => vi.advanceTimersByTime(300));
    expect(container.querySelector('.mds-button-spinner')).not.toBeNull();
    expect(container.querySelector('.mds-button-icon')).toBeNull();
    vi.useRealTimers();
  });

  it('never flashes a spinner when loading resolves inside the delay (ت11)', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(<Button loading>{SAVING}</Button>);
    act(() => vi.advanceTimersByTime(200));
    rerender(<Button loading={false}>{SAVING}</Button>);
    act(() => vi.advanceTimersByTime(3000));
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    vi.useRealTimers();
  });

  it('renders one leading icon and one trailing icon max (23.3)', () => {
    const { container } = render(
      <Button leading={<svg data-testid="lead" />} trailing={<svg data-testid="trail" />}>
        {LABEL}
      </Button>,
    );
    expect(container.querySelector('[data-testid="lead"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="trail"]')).not.toBeNull();
  });

  it('disables natively and keeps the label legible (23.2)', () => {
    render(<Button disabled>{LABEL}</Button>);
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.textContent).not.toBe('');
  });

  it('ignores presses while disabled or loading (23.24(15))', () => {
    const onPress = vi.fn();
    const { rerender } = render(<Button disabled onPress={onPress}>{LABEL}</Button>);
    const press = () => {
      const button = screen.getByRole('button');
      fireEvent.pointerDown(button);
      fireEvent.pointerUp(button);
    };
    press();
    expect(onPress).not.toHaveBeenCalled();
    rerender(<Button loading onPress={onPress}>{SAVING}</Button>);
    press();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('passes data attributes through to the button (the lab check hooks)', () => {
    const { container } = render(<Button data-ds-check="button-md">{LABEL}</Button>);
    expect(container.querySelector('[data-ds-check="button-md"]')).not.toBeNull();
  });

  it('أ15: the root carries the component default, the caller value replaces it (post-fix proof)', () => {
    // The أ15 mark rides the ROOT as an attribute (literal BEFORE {...rest}):
    // the default renders on the root element, and a caller-passed value
    // replaces it — never the other way around, and never as a text child.
    const plain = render(<Button>{LABEL}</Button>).container;
    expect(plain.querySelector('[data-ds-check="button"]')).not.toBeNull();
    expect(plain.textContent).not.toContain('data-ds-check');

    const custom = render(<Button data-ds-check="button-md">{LABEL}</Button>).container;
    expect(custom.querySelector('[data-ds-check="button-md"]')).not.toBeNull();
    expect(custom.querySelector('[data-ds-check="button"]')).toBeNull();
    expect(custom.textContent).not.toContain('data-ds-check');
  });

  it('exposes its state list for the lab and the gates (BRIEF 9.0)', () => {
    expect(ButtonStates).toContain('loading');
    expect(ButtonStates).toContain('pressed');
    expect(ButtonStates).toContain('sm');
  });
  it('a secondary on canvas swaps to surface + hairline (ت3, 1.7)', () => {
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toContain('.mds-button--secondary.mds-button--on-canvas');
    expect(css).toContain('background-color: var(--mds-color-surface)');
    expect(css).toContain('var(--mds-color-surface-edge)');
    const { container } = render(<Button variant="secondary" mode="canvas">{LABEL}</Button>);
    expect(container.querySelector('.mds-button--on-canvas')).not.toBeNull();
  });

  it('a secondary on the FOCUS surface takes the same surface + hairline treatment (أ14, ق1/ج2)', () => {
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toContain('.mds-button--secondary.mds-button--on-focus');
    const focusRule = css.match(/\.mds-button--secondary\.mds-button--on-focus\s*\{[^}]*\}/)?.[0] ?? '';
    expect(focusRule).toContain('background-color: var(--mds-color-surface)');
    expect(focusRule).toContain('var(--mds-color-surface-edge)');
    // presses to surface-pressed (its resting background is the surface)
    expect(css).toMatch(/\.mds-button--secondary\.mds-button--on-focus:active,\s*\.mds-button--secondary\.mds-button--on-focus\[data-pressed\]\s*\{[^}]*--mds-color-surface-pressed/);
    const { container } = render(<Button variant="secondary" mode="focus">{LABEL}</Button>);
    expect(container.querySelector('.mds-button--on-focus')).not.toBeNull();
    // mode="focus" rides the class on ANY variant (the button reports where
    // it rides) — but the CSS rule styles the SECONDARY only: a primary on
    // the focus surface keeps brand-anchor (ق1: one hero surface + one
    // focus surface + one primary button per screen, each its own color).
  });
});

describe('Button MANAGE saveState (MANAGE-COMPONENTS-SPECS §3.4, PLAN-MANAGE MA3)', () => {
  afterEach(() => cleanup());

  it('criterion 1: the label keeps its box in every state — the width never moves', () => {
    // The label span stays in the flow (visibility, never display) while
    // the spinner/✓ overlay centers over it.
    const states = ['idle', 'sending', 'saved', 'failed'] as const;
    for (const state of states) {
      const { container } = render(
        <Button saveState={state} onPress={() => {}}>احفظ الحركة</Button>,
      );
      const label = container.querySelector('.mds-button-label') as HTMLElement;
      expect(label, state).not.toBeNull();
      expect(label.textContent).toBe('احفظ الحركة');
    }
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toContain('visibility: hidden');
    expect(css).not.toContain('display: none');
  });

  it('criterion 3: a saved arriving before the pending delay never shows the spinner (ق3)', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(
      <Button saveState="sending" onPress={() => {}}>احفظ الحركة</Button>,
    );
    // 250ms in — before the 300ms delay: no spinner yet...
    act(() => vi.advanceTimersByTime(250));
    expect(container.querySelector('.mds-button-savefx .mds-button-spinner')).toBeNull();
    // ...and saved lands: the check, never the spinner.
    rerender(<Button saveState="saved" onPress={() => {}}>احفظ الحركة</Button>);
    act(() => vi.advanceTimersByTime(50));
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-check')).not.toBeNull();
    vi.useRealTimers();
  });

  it('sending past the delay replaces the label with the spinner (ح24)', () => {
    vi.useFakeTimers();
    const { container } = render(
      <Button saveState="sending" onPress={() => {}}>احفظ الحركة</Button>,
    );
    act(() => vi.advanceTimersByTime(350));
    expect(container.querySelector('.mds-button-savefx .mds-button-spinner')).not.toBeNull();
    expect(container.getAttribute('aria-busy') ?? container.querySelector('button')?.getAttribute('aria-busy')).toBe('true');
    vi.useRealTimers();
  });

  it('criterion 2: onSaveShown at check-draw 300 + hold 200 = 500 ±16 from saved (ق2 §6.1)', () => {
    vi.useFakeTimers();
    const onSaveShown = vi.fn();
    const { rerender } = render(
      <Button saveState="sending" onSaveShown={onSaveShown} onPress={() => {}}>احفظ الحركة</Button>,
    );
    act(() => vi.advanceTimersByTime(300));
    rerender(
      <Button saveState="saved" onSaveShown={onSaveShown} onPress={() => {}}>احفظ الحركة</Button>,
    );
    expect(onSaveShown).not.toHaveBeenCalled();
    // §6.1's own order (DIAGNOSIS #11, resolved by the spec): the check
    // draws COMPLETE first (300), then the hold carries the perception
    // (200) — the shot lands at 500 from the saved ARRIVAL, so the sheet
    // never leaves while the ✓ is still mid-draw. 500 − 16 not yet.
    act(() => vi.advanceTimersByTime(484));
    expect(onSaveShown).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(32));
    expect(onSaveShown).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('saved announces «حُفظ» politely and draws the check left-to-right (ح25)', () => {
    const { container } = render(
      <Button saveState="saved" onPress={() => {}}>احفظ الحركة</Button>,
    );
    const status = container.querySelector('[role="status"]');
    expect(status?.textContent).toBe('حُفظ');
    expect(status?.className).toContain('mds-visually-hidden');
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toContain('clip-path: inset(0 100% 0 0)');
    expect(css).toContain('var(--mds-motion-check-draw)');
    // Reduced motion lands it complete (ح25).
    const reduced = css.split('@media (prefers-reduced-motion: reduce)')[1] ?? '';
    expect(reduced).toContain('.mds-button-check');
  });

  it('failed returns the label immediately, no motion (§3.4)', () => {
    const { container } = render(
      <Button saveState="failed" onPress={() => {}}>احفظ الحركة</Button>,
    );
    expect(container.querySelector('.mds-button-savefx')).toBeNull();
    expect(container.querySelector('.mds-button-label')?.textContent).toBe('احفظ الحركة');
  });
});

describe('Button saveState determinism (the third agent\'s timing request — DIAGNOSIS-PHONE «للوكيل الأول» 7)', () => {
  afterEach(() => cleanup());

  it('a saved landing before the FIRST frame never mounts the spinner', () => {
    // sending → saved inside one act: the pending-delay timer never
    // fires, and no commit in between can carry the spinner. The FINAL
    // tree is asserted (not mid-flight frames) — the order React and
    // the fake timers flush same-tick updates is exactly what must NOT
    // matter (the sim\'s flaky sequences all asserted mid-flight trees).
    vi.useFakeTimers();
    const { container, rerender } = render(
      <Button saveState="sending" onPress={() => {}}>{LABEL}</Button>,
    );
    act(() => {
      rerender(<Button saveState="saved" onPress={() => {}}>{LABEL}</Button>);
    });
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-check')).not.toBeNull();
    // nothing retro-mounts after the delay window passes, either
    act(() => vi.advanceTimersByTime(1000));
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-check')).not.toBeNull();
  });

  it('failed cancels the pending-delay timer — no spinner ever lands after it', () => {
    vi.useFakeTimers();
    const { container, rerender } = render(
      <Button saveState="sending" onPress={() => {}}>{LABEL}</Button>,
    );
    // 200ms in: the show timer is armed but has not fired…
    act(() => vi.advanceTimersByTime(200));
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    // …failed lands: the label returns, and the armed timer is GONE.
    rerender(<Button saveState="failed" onPress={() => {}}>{LABEL}</Button>);
    act(() => vi.advanceTimersByTime(2000));
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-savefx')).toBeNull();
    expect(container.querySelector('.mds-button-label')?.textContent).toBe(LABEL);
  });

  it('a very late saved (the spinner long showing) swaps to the check; onSaveShown stays 500 from the LANDING', () => {
    vi.useFakeTimers();
    const onSaveShown = vi.fn();
    const { container, rerender } = render(
      <Button saveState="sending" onSaveShown={onSaveShown} onPress={() => {}}>{LABEL}</Button>,
    );
    // five seconds of pending: the spinner has long since replaced the label.
    act(() => vi.advanceTimersByTime(5000));
    expect(container.querySelector('.mds-button-savefx .mds-button-spinner')).not.toBeNull();
    // the response finally lands: the spinner goes, the check arrives…
    rerender(<Button saveState="saved" onSaveShown={onSaveShown} onPress={() => {}}>{LABEL}</Button>);
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-check')).not.toBeNull();
    // …and the shot is 500 from THIS landing (not from the sending start) —
    // the draw completes first, then the hold carries it (§6.1).
    expect(onSaveShown).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(484));
    expect(onSaveShown).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(32));
    expect(onSaveShown).toHaveBeenCalledTimes(1);
  });

  it('DIAGNOSIS #12: the show shot survives the button\'s unmount — a screen that rebuilds its content in response to the save does not orphan the sheet\'s close commitment', () => {
    vi.useFakeTimers();
    const onSaveShown = vi.fn();
    const { unmount } = render(
      <Button saveState="saved" onSaveShown={onSaveShown} onPress={() => {}}>{LABEL}</Button>,
    );
    // The save landed, the sheet rebuilt its content and DETACHED the
    // button mid-hold (the sim's draft-sheet story: the old effect's
    // unmount cleanup used to cancel the shot — the close never fired).
    unmount();
    act(() => vi.advanceTimersByTime(484));
    expect(onSaveShown).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(32));
    expect(onSaveShown).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('DIAGNOSIS #7: a FAILED save superseding the gesture cancels the pending shot — onSaveShown never announces a failed save', () => {
    vi.useFakeTimers();
    const onSaveShown = vi.fn();
    const { rerender } = render(
      <Button saveState="saved" onSaveShown={onSaveShown} onPress={() => {}}>{LABEL}</Button>,
    );
    act(() => vi.advanceTimersByTime(200));
    // the gesture is superseded by a failure before the draw completes…
    rerender(<Button saveState="failed" onPress={() => {}}>{LABEL}</Button>);
    act(() => vi.advanceTimersByTime(5000));
    expect(onSaveShown).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('a StrictMode double effect never double-fires the shot (one shot per landed gesture)', () => {
    vi.useFakeTimers();
    const onSaveShown = vi.fn();
    render(
      <StrictMode>
        <Button saveState="saved" onSaveShown={onSaveShown} onPress={() => {}}>{LABEL}</Button>
      </StrictMode>,
    );
    act(() => vi.advanceTimersByTime(2000));
    expect(onSaveShown).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('the exact boundary is deterministic: saved landing at the delay\'s own tick never leaves a spinner', () => {
    // 300ms is the delay\'s own tick: whether the armed commit or the
    // saved rerender flushes first is up to the scheduler — the FINAL
    // committed tree must be identical either way (no spinner, the
    // check present, the label\'s box intact).
    vi.useFakeTimers();
    const { container, rerender } = render(
      <Button saveState="sending" onPress={() => {}}>{LABEL}</Button>,
    );
    act(() => {
      vi.advanceTimersByTime(300);
      rerender(<Button saveState="saved" onPress={() => {}}>{LABEL}</Button>);
    });
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-check')).not.toBeNull();
    act(() => vi.advanceTimersByTime(1000));
    expect(container.querySelector('.mds-button-spinner')).toBeNull();
    expect(container.querySelector('.mds-button-check')).not.toBeNull();
  });
});

describe('Button sm — the visible height IS the touch (ش1، القرار 47)', () => {
  it('sm rides size.control-sm 48 — the #23 pseudo-expansion is gone with the 44 pill', () => {
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-control-sm)');
    // the 44 pill and its expansion left with ش1
    expect(css).not.toContain('min-height: var(--mds-size-button-compact)');
    expect(css).not.toContain('.mds-button--sm:not(.mds-button--large)::before');
    // ش8: sm's radius is radius.md — radius.inset is retired from the library
    expect(css).not.toContain('var(--mds-radius-inset)');
  });

  it('DIAGNOSIS 269: tone="filled" marks a danger button as the filled confirm; other variants ignore it', () => {
    const danger = render(<Button variant="danger" tone="filled">{ar['button.back'].text}</Button>);
    expect(danger.container.querySelector('.mds-button--tone-filled')).not.toBeNull();
    const primary = render(<Button tone="filled">{ar['button.back'].text}</Button>);
    expect(primary.container.querySelector('.mds-button--tone-filled')).toBeNull();
  });

  it('DIAGNOSIS 269: mode="on-dark" marks a text button riding a dark surface; other variants ignore it', () => {
    const text = render(<Button variant="text" mode="on-dark">{ar['button.back'].text}</Button>);
    expect(text.container.querySelector('.mds-button--on-dark')).not.toBeNull();
    const secondary = render(<Button variant="secondary" mode="on-dark">{ar['button.back'].text}</Button>);
    expect(secondary.container.querySelector('.mds-button--on-dark')).toBeNull();
  });

  it('lib-review R1/13: a SECONDARY is visible on the canvas by itself — mode defaults to auto, the CSS reads the place', () => {
    const { container } = render(<Button variant="secondary">{LABEL}</Button>);
    const b = container.querySelector('.mds-button') as HTMLElement;
    // no mode class by default: the CSS context rule decides (canvas → outlined)
    for (const cls of ['mds-button--on-canvas', 'mds-button--on-surface', 'mds-button--on-focus', 'mds-button--tone-anchor']) {
      expect(b.classList.contains(cls)).toBe(false);
    }
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    // the automatic rule: outside every library container → surface + hairline
    const auto = css.match(/\.mds-button--secondary:not\(\.mds-button--on-canvas\)[^{]*\{[^}]*\}/)?.[0] ?? '';
    expect(auto).toContain(':not(:where(.mds-surface, .mds-sheet-panel');
    expect(auto).toContain('background-color: var(--mds-color-surface)');
    expect(auto).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    // an explicit mode still wins: surface forces the fill
    const forced = render(<Button variant="secondary" mode="surface">{LABEL}</Button>);
    expect(forced.container.querySelector('.mds-button--on-surface')).not.toBeNull();
  });

  it('DIAGNOSIS 272: mode="canvas" outlines a DANGER button; tone="anchor" inks a TEXT button on the anchor', () => {
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toMatch(/\.mds-button--danger\.mds-button--on-canvas\s*\{[^}]*border: var\(--mds-border-hairline\) solid var\(--mds-color-surface-edge\)/);
    expect(css).toMatch(/\.mds-button--text\.mds-button--tone-anchor\s*\{[^}]*color: var\(--mds-color-on-anchor\)/);
  });

  it('DIAGNOSIS 276/1: stretch fills the container width; the icon slot keeps a caller-sized icon', () => {
    const { container } = render(<Button variant="primary" stretch>{LABEL}</Button>);
    expect(container.querySelector('.mds-button--stretch')).not.toBeNull();
    const plain = render(<Button variant="primary">{LABEL}</Button>);
    expect(plain.container.querySelector('.mds-button--stretch')).toBeNull();
    const css = readFileSync(join(__dirname, 'Button.css'), 'utf8');
    expect(css).toMatch(/\.mds-button--stretch\s*\{[^}]*inline-size: 100%/);
    // the slot sizes only an icon that carries no size of its own
    expect(css).toMatch(/\.mds-button-icon svg:not\(\[width\]\):not\(\[height\]\)\s*\{/);
  });
});

