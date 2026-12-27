import { render, screen, fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { DensityProvider } from '../../lib/density';
import { IconButton } from './IconButton';
import { IconButtonStates } from './IconButton.states';

describe('IconButton (BRIEF 23.2, 23.3)', () => {
  it('is a 48 circle that names itself for the screen reader (29.1-m4)', () => {
    const { container } = render(
      <IconButton label={LABEL}>
        <svg data-testid="icon" />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: LABEL });
    expect(button).toBe(container.querySelector('.mds-icon-button'));
    expect(container.querySelector('.mds-icon-button--large')).toBeNull();
    expect(container.querySelector('[data-testid="icon"]')).not.toBeNull();
  });

  it('fires onPress on release through pointer events (23.2)', () => {
    const onPress = vi.fn();
    render(
      <IconButton label={LABEL} onPress={onPress}>
        <svg />
      </IconButton>,
    );
    const button = screen.getByRole('button');
    fireEvent.pointerDown(button);
    fireEvent.pointerUp(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses while disabled or without a handler', () => {
    const onPress = vi.fn();
    render(
      <IconButton label={LABEL} disabled onPress={onPress}>
        <svg />
      </IconButton>,
    );
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    fireEvent.pointerDown(button);
    fireEvent.pointerUp(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('supports the driver density of 56 (23.18, BRIEF 7)', () => {
    const { container } = render(
      <IconButton label={LABEL} density="large">
        <svg />
      </IconButton>,
    );
    expect(container.querySelector('.mds-icon-button--large')).not.toBeNull();
    expect(IconButtonStates).toContain('large');
  });

  it('reads the DensityProvider; an explicit prop wins (أ2, 2.3.3)', () => {
    const fromContext = render(
      <DensityProvider density="large">
        <IconButton label={LABEL}>
          <svg />
        </IconButton>
      </DensityProvider>,
    );
    expect(fromContext.container.querySelector('.mds-icon-button--large')).not.toBeNull();
    const explicitWins = render(
      <DensityProvider density="large">
        <IconButton label={LABEL} density="regular">
          <svg />
        </IconButton>
      </DensityProvider>,
    );
    expect(explicitWins.container.querySelector('.mds-icon-button--large')).toBeNull();
  });

  it('passes data attributes through to the button (the lab check hooks)', () => {
    const { container } = render(
      <IconButton label={LABEL} data-ds-check="icon-button">
        <svg />
      </IconButton>,
    );
    expect(container.querySelector('[data-ds-check="icon-button"]')).not.toBeNull();
  });

  it('exposes its state list for the lab and the gates (BRIEF 9.0)', () => {
    expect(IconButtonStates).toContain('pressed');
    expect(IconButtonStates).toContain('disabled');
  });
});

import { ar } from '../../i18n/ar';
const LABEL = ar['button.back'].text;

describe('IconButton under flex-row pressure (DIAGNOSIS-PHONE #25 — أ17)', () => {
  it('the box holds its ground: flex none and the touch-min-derived floors', () => {
    const css = readFileSync(join(__dirname, 'IconButton.css'), 'utf8');
    expect(css).toContain('flex: none');
    expect(css).toContain('min-width: var(--mds-size-icon-button)');
    expect(css).toContain('min-height: var(--mds-size-icon-button)');
    expect(css).toContain('width: var(--mds-size-icon-button)');
    expect(css).toContain('height: var(--mds-size-icon-button)');
  });
});

describe('IconButton variant="secondary" (MAIN-SCREENS-1.1 §1.1 — ج2)', () => {
  it('default stays plain: no tile, no secondary class (no default change)', () => {
    const { container } = render(
      <IconButton label={LABEL}>
        <svg />
      </IconButton>,
    );
    expect(container.querySelector('.mds-icon-button--secondary')).toBeNull();
    expect(container.querySelector('.mds-icon-button-tile')).toBeNull();
  });

  it('secondary renders the 40 tile inside the SAME 48 touch button, icon after it', () => {
    const { container } = render(
      <IconButton label={LABEL} variant="secondary">
        <svg data-testid="icon" />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: LABEL });
    const tile = container.querySelector('.mds-icon-button-tile');
    expect(tile).not.toBeNull();
    // The tile is aria-hidden (decoration — the button itself names itself).
    expect(tile?.getAttribute('aria-hidden')).toBe('true');
    // The measure hook rides the tile (data-ds-check="icon-button-secondary").
    expect(tile?.getAttribute('data-ds-check')).toBe('icon-button-secondary');
    // The icon renders after the tile in DOM order (paints above it).
    expect(container.querySelector('[data-testid="icon"]')?.previousElementSibling).toBe(tile);
    // The touch box keeps the plain 48 discipline (not shrunk to 40).
    expect(button.className).not.toContain('mds-icon-button--large');
  });

  it('the tile geometry rides the tokens: bar-button 40 inside touch-min 48', () => {
    const css = readFileSync(join(__dirname, 'IconButton.css'), 'utf8');
    expect(css).toContain('width: var(--mds-size-bar-button)');
    expect(css).toContain('height: var(--mds-size-bar-button)');
    // Border INCLUDED — content-box would grow the tile to 42 (measured,
    // both engines, before the fix).
    expect(css).toContain('box-sizing: border-box');
    // The tile centers inside whatever box the button has (48 regular,
    // 56 driver) — margin: auto on an inset: 0 sized box.
    expect(css).toContain('inset: 0');
    expect(css).toContain('margin: auto');
    // The family treatment: surface fill, hairline edge, radius.md.
    expect(css).toContain('background-color: var(--mds-color-surface)');
    expect(css).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(css).toContain('border-radius: var(--mds-radius-md)');
    // Pressed: surface-pressed on the tile + the press scale ON THE BUTTON
    // (23.2 reads the interactive element's own computed style).
    expect(css).toContain('.mds-icon-button--secondary:active,');
    expect(css).toContain('transform: scale(var(--mds-motion-press-scale-button))');
    // The plain circle press no longer paints behind the secondary tile
    // — nor behind the primary's (MICRO-ORDERS-CALENDAR أ4: the same tile
    // family, its own press rules below).
    expect(css).toContain('.mds-icon-button:not(.mds-icon-button--secondary):not(.mds-icon-button--primary):active');
  });

  it('secondary still names itself and fires onPress through the same press hook', () => {
    const onPress = vi.fn();
    render(
      <IconButton label={LABEL} variant="secondary" onPress={onPress}>
        <svg />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: LABEL });
    fireEvent.pointerDown(button);
    fireEvent.pointerUp(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('secondary rides the driver density box too (56), the tile still centers', () => {
    const { container } = render(
      <IconButton label={LABEL} variant="secondary" density="large">
        <svg />
      </IconButton>,
    );
    expect(container.querySelector('.mds-icon-button--large')).not.toBeNull();
    expect(container.querySelector('.mds-icon-button-tile')).not.toBeNull();
  });
});

describe('IconButton variant="primary" (MICRO-ORDERS-CALENDAR أ4 — decision 5 «زر + ممتلئ»)', () => {
  it('the same 40 tile, FILLED brand-anchor, the icon on-anchor — pressed brand-anchor-pressed', () => {
    const onPress = vi.fn();
    const { container } = render(
      <IconButton label="أضف طلباً" variant="primary" onPress={onPress}>
        <svg />
      </IconButton>,
    );
    const button = container.querySelector('button');
    expect(button?.className).toContain('mds-icon-button--primary');
    const tile = container.querySelector('.mds-icon-button-tile');
    expect(tile).not.toBeNull();
    // the CSS contract: the filled tile family
    const css = readFileSync(join(__dirname, 'IconButton.css'), 'utf8');
    expect(css).toMatch(/\.mds-icon-button--primary \.mds-icon-button-tile \{[^}]*background-color: var\(--mds-color-brand-anchor\)/s);
    expect(css).toMatch(/\.mds-icon-button--primary \{[^}]*color: var\(--mds-color-on-anchor\)/s);
    expect(css).toMatch(/--primary\.mds-icon-button--pressed \.mds-icon-button-tile \{[^}]*var\(--mds-role-pressed-on-anchor\)/s);
    // presses through the same hook
    fireEvent.pointerDown(button!);
    fireEvent.pointerUp(button!);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
