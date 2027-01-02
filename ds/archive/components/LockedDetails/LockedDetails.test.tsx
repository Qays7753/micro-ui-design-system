import { render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LockedDetails } from './LockedDetails';
import { LockedDetailsStates } from './LockedDetails.states';

describe('LockedDetails (BATCH2-SPECS §1.20)', () => {
  afterEach(() => cleanup());

  it('the full form: the notice over the ghost shapes (§1.20-2)', () => {
    const { container } = render(<LockedDetails />);
    const root = container.querySelector('.mds-locked--md');
    expect(root).not.toBeNull();
    // The notice: the locked icon 20, the sentence, the slot.
    expect(container.querySelector('svg.mds-locked-icon')).not.toBeNull();
    expect(container.querySelector('.mds-locked-sentence')?.textContent).toBe(
      'سجّل الدخول لرؤية السعر وطرق التواصل.',
    );
    expect(container.querySelector('.mds-google-slot')).not.toBeNull();
    // The ghosts: the price line, the three rows, the two buttons.
    expect(container.querySelectorAll('.mds-locked-shape--price').length).toBe(1);
    expect(container.querySelectorAll('.mds-locked-shape--row').length).toBe(3);
    expect(container.querySelectorAll('.mds-locked-shape--button').length).toBe(2);
    expect(LockedDetailsStates).toContain('default');
  });

  it('the ghosts are STATIC — no pulse anywhere (criterion 2)', () => {
    const css = readFileSync(join(__dirname, 'LockedDetails.css'), 'utf8');
    expect(css).not.toContain('animation');
    expect(css).not.toContain('@keyframes');
    // The skeleton color rides the shapes.
    expect(css).toContain('var(--mds-color-skeleton)');
  });

  it('the compact form: the price-line shape and the icon 16 ONLY (§1.20-2)', () => {
    const { container } = render(<LockedDetails size="sm" />);
    const root = container.querySelector('.mds-locked--sm');
    expect(root).not.toBeNull();
    expect(container.querySelectorAll('.mds-locked-shape').length).toBe(1);
    expect(container.querySelector('.mds-locked-shape--price')).not.toBeNull();
    expect(container.querySelector('svg.mds-locked-icon')).not.toBeNull();
    // No sentence, no button, no rows, no slot.
    expect(container.querySelector('.mds-locked-sentence')).toBeNull();
    expect(container.querySelector('.mds-google-slot')).toBeNull();
    expect(container.querySelector('.mds-locked-shape--row')).toBeNull();
  });

  it('criterion 1: the price shape and the phone are NOWHERE in the page', () => {
    // The component renders no digits and no tel content — the real
    // values never reach the page for the visitor (the app's own
    // responsibility, asserted by the gate on the lab).
    const { container } = render(<LockedDetails />);
    expect(container.textContent).not.toMatch(/\d/);
    expect(container.querySelector('a[href^="tel"]')).toBeNull();
  });

  it('the screen reader carries its own sentences (§1.20-7)', () => {
    const { container } = render(<LockedDetails />);
    expect(container.querySelector('.mds-visually-hidden')?.textContent).toBe(
      'السعر وطرق التواصل تظهر بعد تسجيل الدخول',
    );
    const { container: sm } = render(<LockedDetails size="sm" />);
    expect(sm.querySelector('.mds-locked--sm')?.getAttribute('aria-label')).toBe(
      'السعر يظهر بعد تسجيل الدخول',
    );
  });

  it('the icon 20 rides text-secondary and the sentence text-primary (§1.20-2)', () => {
    const css = readFileSync(join(__dirname, 'LockedDetails.css'), 'utf8');
    const iconBlock = css.split('.mds-locked-icon')[1]?.split('}')[0] ?? '';
    expect(iconBlock).toContain('var(--mds-color-text-secondary)');
    const sentenceBlock = css.split('.mds-locked-sentence')[1]?.split('}')[0] ?? '';
    expect(sentenceBlock).toContain('var(--mds-color-text-primary)');
  });

  it('the notice rhythm: 8 after the icon, the empty-state gap before the slot (§1.20-2)', () => {
    const css = readFileSync(join(__dirname, 'LockedDetails.css'), 'utf8');
    expect(css).toContain('gap: var(--mds-space-8)');
    expect(css).toContain('var(--mds-layout-empty-state-gap)');
  });

  it('the price line is the spec\'s own 160×32 through the hero tokens (§1.20-2)', () => {
    const css = readFileSync(join(__dirname, 'LockedDetails.css'), 'utf8');
    expect(css).toContain('width: var(--mds-size-skeleton-hero-160)');
    expect(css).toContain('height: var(--mds-size-skeleton-hero-32)');
  });

  it('the sentence breaks at 200% instead of overflowing (§1.20-6)', () => {
    const css = readFileSync(join(__dirname, 'LockedDetails.css'), 'utf8');
    expect(css).toContain('overflow-wrap: break-word');
  });

  it('the component itself is static — the app swaps it for the content at duration.sm (§1.20-5, A8/F5.6)', () => {
    const css = readFileSync(join(__dirname, 'LockedDetails.css'), 'utf8');
    expect(css).not.toContain('transition');
  });
});
