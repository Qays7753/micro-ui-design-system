import { render, cleanup, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GoogleSignInSlot } from './GoogleSignInSlot';
import { GoogleSignInSlotStates } from './GoogleSignInSlot.states';

describe('GoogleSignInSlot (BATCH2-SPECS §1.25)', () => {
  afterEach(() => cleanup());

  it('renders the CONTAINER only — nothing visual inside beyond the skeleton (criterion 1)', () => {
    const { container } = render(<GoogleSignInSlot />);
    const root = container.querySelector('.mds-google-slot');
    expect(root).not.toBeNull();
    // The container Google renders into carries ONLY the skeleton.
    const inner = container.querySelector('.mds-google-slot-container');
    expect(inner?.children.length).toBe(1);
    expect(inner?.querySelector('.mds-google-slot-skeleton')).not.toBeNull();
    // No hand-drawn button: no mds-button, no svg logo, no text of ours.
    expect(container.querySelector('.mds-button')).toBeNull();
    expect(inner?.querySelector('svg')).toBeNull();
    expect(inner?.textContent).toBe('');
    expect(GoogleSignInSlotStates).toContain('default');
  });

  it('loading: the skeleton at size.google-button, full radius, pulsing (§1.25-4)', () => {
    const { container } = render(<GoogleSignInSlot state="loading" />);
    const sk = container.querySelector('.mds-google-slot-skeleton');
    expect(sk).not.toBeNull();
    const css = readFileSync(join(__dirname, 'GoogleSignInSlot.css'), 'utf8');
    expect(css).toContain('height: var(--mds-size-google-button)');
    expect(css).toContain('border-radius: var(--mds-radius-full)');
    expect(css).toContain('var(--mds-motion-skeleton-pulse)');
    expect(css).toContain('prefers-reduced-motion: reduce');
    expect(container.querySelector('.mds-google-slot')?.getAttribute('aria-busy')).toBe('true');
  });

  it('idle: no skeleton, no guard — Google owns the button', () => {
    const { container } = render(<GoogleSignInSlot state="idle" />);
    expect(container.querySelector('.mds-google-slot-skeleton')).toBeNull();
    expect(container.querySelector('.mds-google-slot-guard')).toBeNull();
    expect(container.querySelector('.mds-google-slot')?.getAttribute('aria-busy')).toBeNull();
  });

  it('busy: aria-busy + the transparent guard blocks the second press (criterion 3)', () => {
    const { container } = render(<GoogleSignInSlot state="busy" />);
    expect(container.querySelector('.mds-google-slot')?.getAttribute('aria-busy')).toBe('true');
    const guard = container.querySelector('.mds-google-slot-guard');
    expect(guard).not.toBeNull();
    const css = readFileSync(join(__dirname, 'GoogleSignInSlot.css'), 'utf8');
    const guardBlock = css.split('.mds-google-slot-guard')[1]?.split('}')[0] ?? '';
    expect(guardBlock).toContain('position: absolute');
    expect(guardBlock).toContain('inset: 0');
    // The skeleton is gone — Google's button is under the guard.
    expect(container.querySelector('.mds-google-slot-skeleton')).toBeNull();
  });

  it('error: the line under the container at field-to-help, problem color, announced (§1.25-4/7)', () => {
    const { container } = render(<GoogleSignInSlot state="error" />);
    const line = container.querySelector('.mds-google-slot-error');
    expect(line).not.toBeNull();
    expect(line?.getAttribute('role')).toBe('alert');
    expect(line?.textContent).toContain('تعذّر تسجيل الدخول. حاول مرة أخرى.');
    expect(container.querySelector('.mds-google-slot-error svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'GoogleSignInSlot.css'), 'utf8');
    expect(css).toContain('margin-top: var(--mds-layout-field-to-help)');
    expect(css).toContain('var(--mds-color-status-problem-fg)');
  });

  it('error with onRetry: the line itself carries the retry', () => {
    const onRetry = vi.fn();
    const { container } = render(<GoogleSignInSlot state="error" onRetry={onRetry} />);
    const line = container.querySelector('button.mds-google-slot-error');
    expect(line).not.toBeNull();
    fireEvent.click(line!);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('the container row is size.touch-min with the md width capped at Google\'s 400 (§1.25-2)', () => {
    const css = readFileSync(join(__dirname, 'GoogleSignInSlot.css'), 'utf8');
    expect(css).toContain('height: var(--mds-size-touch-min)');
    expect(css).toContain('max-width: var(--mds-size-google-button-max)');
  });

  it('sm: the skeleton approximates the standard button\'s own width (§1.25-2)', () => {
    const { container } = render(<GoogleSignInSlot size="sm" />);
    expect(container.querySelector('.mds-google-slot--sm')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'GoogleSignInSlot.css'), 'utf8');
    expect(css).toContain('width: calc(var(--mds-size-google-button) * 5)');
  });

  it('the ref lands on the root — the GIS container rides inside it (the renderButton target)', () => {
    let node: HTMLDivElement | null = null;
    render(
      <GoogleSignInSlot
        ref={(n) => {
          node = n;
        }}
      />,
    );
    expect(node).not.toBeNull();
    const root = node as unknown as HTMLElement;
    expect(root.className).toBe('mds-google-slot mds-google-slot--md');
    // The app reaches Google's container through the root:
    expect(root.querySelector('.mds-google-slot-container')).not.toBeNull();
  });
});
