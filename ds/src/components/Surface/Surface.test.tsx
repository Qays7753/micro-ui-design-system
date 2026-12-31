import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { Surface } from './Surface';
import { SurfaceStates } from './Surface.states';

// Labels come from the dictionary (no Arabic literals here — ds-copy).
const TITLE = ar['title.needsYou'].text;

describe('Surface (BRIEF 9.2, 23.1(5), 23.21)', () => {
  it('renders a plain container with the surface classes', () => {
    const { container } = render(<Surface>{TITLE}</Surface>);
    expect(container.querySelector('.mds-surface')).not.toBeNull();
    expect(container.querySelector('.mds-surface--list')).toBeNull();
    expect(SurfaceStates).toContain('default');
  });

  it('renders the optional header with a title-card title (9.2)', () => {
    const { container } = render(<Surface label={TITLE}>{TITLE}</Surface>);
    const title = container.querySelector('.mds-surface-title');
    expect(title?.textContent).toBe(TITLE);
    expect(title?.tagName).toBe('H3');
    expect(SurfaceStates).toContain('withHeader');
  });

  it('renders one trailing action in the header (23.21)', () => {
    const { container } = render(
      <Surface label={TITLE} trailing={<button type="button">{ar['button.all'].text}</button>}>
        {TITLE}
      </Surface>,
    );
    expect(container.querySelector('.mds-surface-action button')).not.toBeNull();
    expect(SurfaceStates).toContain('withAction');
  });

  it('switches to list density: 8 block padding, 0 inline (23.1(5))', () => {
    const { container } = render(<Surface density="list">{TITLE}</Surface>);
    expect(container.querySelector('.mds-surface--list')).not.toBeNull();
    expect(SurfaceStates).toContain('list');
  });

  it('passes data attributes through to the container (lab hooks)', () => {
    const { container } = render(<Surface data-ds-check="surface">{TITLE}</Surface>);
    expect(container.querySelector('[data-ds-check="surface"]')).not.toBeNull();
  });

  it('focus=false by default — the neutral surface stays neutral (أ14, ق1)', () => {
    const { container } = render(<Surface>{TITLE}</Surface>);
    expect(container.querySelector('.mds-surface--focus')).toBeNull();
  });

  it('focus=true rides the focus pair: role.surface-focus background + surface-focus-edge border (أ14, ق1/ج2)', () => {
    const { container } = render(<Surface focus>{TITLE}</Surface>);
    expect(container.querySelector('.mds-surface--focus')).not.toBeNull();
    expect(SurfaceStates).toContain('focus');
    const css = readFileSync(join(__dirname, 'Surface.css'), 'utf8');
    const focusRule = css.match(/\.mds-surface--focus\s*\{[^}]*\}/)?.[0] ?? '';
    expect(focusRule).toContain('background-color: var(--mds-role-surface-focus)');
    expect(focusRule).toContain('border-color: var(--mds-color-surface-focus-edge)');
    // a pressable focus surface presses to the focus-pressed role, not surface-pressed
    expect(css).toMatch(/\.mds-surface--focus\.mds-surface--pressable:active\s*\{[^}]*--mds-role-surface-focus-pressed/);
  });

  it('radius="xl" (MICRO-PANEL-2.0 §8, decision 6): the panel/settings card class — radius.xl and no border; lg by default', () => {
    const { container } = render(<Surface radius="xl">{TITLE}</Surface>);
    const xl = container.querySelector('.mds-surface') as HTMLElement;
    expect(xl.classList.contains('mds-surface--radius-xl')).toBe(true);
    expect(SurfaceStates).toContain('radiusXl');
    // the default keeps the lg card untouched
    const plain = render(<Surface>{TITLE}</Surface>).container.querySelector('.mds-surface') as HTMLElement;
    expect(plain.classList.contains('mds-surface--radius-xl')).toBe(false);
    // the approved shape is ONE row of the spec's table: «البطاقة: surface،
    // واستدارة radius.xl (24)، بلا حد» — both halves live in the one rule
    const css = readFileSync(join(__dirname, 'Surface.css'), 'utf8');
    const rule = css.match(/\.mds-surface--radius-xl\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('border-radius: var(--mds-radius-xl)');
    expect(rule).toContain('border: none');
    // the base card is the lg + hairline pair
    const base = css.match(/\n\.mds-surface\s*\{[^}]*\}/)?.[0] ?? '';
    expect(base).toContain('border-radius: var(--mds-radius-lg)');
    expect(base).toContain('solid var(--mds-color-surface-edge)');
  });
});

describe('Surface pressable contract (البند 154 — 75ج.1 «رصيدك»)', () => {
  it('onPress turns the WHOLE surface into the press (role, focus, classes) — never a button that swallows the content', () => {
    const { container } = render(
      <Surface onPress={() => {}} aria-label={ar['nav.finance'].text}>
        <span>خليتا P3</span>
      </Surface>,
    );
    const surface = container.querySelector('.mds-surface') as HTMLElement;
    expect(surface.getAttribute('role')).toBe('button');
    expect(surface.getAttribute('tabindex')).toBe('0');
    expect(surface.getAttribute('aria-label')).toBe(ar['nav.finance'].text);
    expect(surface.classList.contains('mds-surface--pressable')).toBe(true);
    // the plain container stays plain without onPress (the default untouched)
    const plain = render(<Surface>خلايا</Surface>);
    const p = plain.container.querySelector('.mds-surface') as HTMLElement;
    expect(p.getAttribute('role')).toBeNull();
    expect(p.getAttribute('tabindex')).toBeNull();
    expect(p.classList.contains('mds-surface--pressable')).toBe(false);
  });

  it('the press fires from the body and from the keyboard (Enter/Space), and presses STARTING inside a nested interactive entry stop at it', () => {
    const onPress = vi.fn();
    const { container } = render(
      <Surface onPress={onPress} aria-label={ar['nav.finance'].text}>
        <button type="button">زر المصدر</button>
        <p>سطر عادي في الجسد</p>
      </Surface>,
    );
    const surface = container.querySelector('.mds-surface') as HTMLElement;
    const press = (el: Element) => {
      fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
      fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
    };
    press(surface);
    expect(onPress).toHaveBeenCalledTimes(1);
    // a plain child of the BODY (no nested interactive on its chain) also
    // opens — the surface's own role="button" never strangles the press
    const plain = container.querySelector('p') as HTMLElement;
    press(plain);
    expect(onPress).toHaveBeenCalledTimes(2);
    // keyboard: Enter and Space both activate (check 22's focus path)
    fireEvent.keyDown(surface, { key: 'Enter' });
    fireEvent.keyDown(surface, { key: ' ' });
    expect(onPress).toHaveBeenCalledTimes(4);
    // a press starting INSIDE the nested entry never arms the surface
    const inner = container.querySelector('button') as HTMLElement;
    press(inner);
    expect(onPress).toHaveBeenCalledTimes(4);
  });

  it('the neutral press visual + the focus ring live in the CSS (23.2 + check 22)', () => {
    const css = readFileSync(join(__dirname, 'Surface.css'), 'utf8');
    const pressable = css.match(/\.mds-surface--pressable\s*\{[^}]*\}/)?.[0] ?? '';
    expect(pressable).toContain('cursor: pointer');
    expect(pressable).toContain('transform var(--mds-motion-duration-press)');
    const pressed = css.match(/\.mds-surface--pressable:active,\s*\.mds-surface--pressable\.mds-surface--pressed\s*\{[^}]*\}/)?.[0] ?? '';
    // VALUES.csv (lib-review 1): the press scale rides its token, never a raw 0.98
    expect(pressed).toContain('transform: scale(var(--mds-motion-press-scale-surface))');
    expect(pressed).toContain('var(--mds-role-pressed-on-surface)');
    const ring = css.match(/\.mds-surface--pressable:focus-visible\s*\{[^}]*\}/)?.[0] ?? '';
    expect(ring).toContain('var(--mds-role-focus-ring)');
  });
});
