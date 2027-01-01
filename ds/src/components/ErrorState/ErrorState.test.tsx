import { render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DangerIcon, LockedIcon, OfflineIcon } from '../../icons';
import { ErrorState } from './ErrorState';
import { ErrorStatesStates } from './ErrorState.states';

describe('ErrorState (BATCH2-SPECS §1.21)', () => {
  afterEach(() => cleanup());

  it('standalone: icon 24 + the sentence + the secondary retry button (§1.21-2)', () => {
    const { container } = render(<ErrorState label="لم تُحمَّل الصفحة. الاتصال انقطع." onRetry={() => {}} />);
    expect(container.querySelector('.mds-error-icon svg')).not.toBeNull();
    expect(container.querySelector('.mds-error-sentence')?.textContent).toBe(
      'لم تُحمَّل الصفحة. الاتصال انقطع.',
    );
    const button = container.querySelector('button.mds-button');
    expect(button?.textContent).toContain('أعد المحاولة');
    expect(button?.className).toContain('mds-button--secondary');
    expect(ErrorStatesStates).toContain('default');
  });

  it('the default sentence comes from the dictionary (§1.21-8)', () => {
    const { container } = render(<ErrorState />);
    expect(container.querySelector('.mds-error-sentence')?.textContent).toBe(
      'تعذّر تحميل الصفحة. انقطع الاتصال بالإنترنت.',
    );
  });

  it('NO danger color anywhere in the standalone mode (criterion 2)', () => {
    const css = readFileSync(join(__dirname, 'ErrorState.css'), 'utf8');
    expect(css).not.toContain('status-problem');
    expect(css).toContain('color: var(--mds-color-text-secondary)');
  });

  it('the danger icon rides `leading` when the app passes it (§1.21-2)', () => {
    const { container } = render(<ErrorState leading={<DangerIcon size={24} />} />);
    expect(container.querySelector('.mds-error-icon svg')).not.toBeNull();
  });

  it('WITH previous data: ONLY the neutral InlineBanner — the data stays (criterion 1)', () => {
    const { container } = render(
      <ErrorState caption="آخر تحديث 10:42 ص" onRetry={() => {}} />,
    );
    expect(container.querySelector('.mds-inline-banner')).not.toBeNull();
    expect(container.querySelector('.mds-inline-banner')?.getAttribute('role')).toBe('status');
    expect(container.querySelector('.mds-inline-banner')?.textContent).toContain('تعذّر التحديث');
    expect(container.querySelector('.mds-inline-banner')?.textContent).toContain('آخر تحديث 10:42 ص');
    // The standalone block does NOT render — the app keeps its data above
    // the banner.
    expect(container.querySelector('.mds-error-sentence')).toBeNull();
    expect(container.querySelector('.mds-error-icon')).toBeNull();
    // The banner's own action carries the retry.
    expect(container.querySelector('button.mds-button')?.textContent).toContain('أعد المحاولة');
  });

  it('R1/14 (البند 349): over previous data the banner shows the CONNECTION icon, not the lock, and keeps the neutral pair', () => {
    const { container } = render(
      <ErrorState caption="آخر تحديث 10:42 ص" onRetry={() => {}} />,
    );
    const banner = container.querySelector('.mds-inline-banner');
    // The neutral colour pair still comes from the locked tone…
    expect(banner?.className).toContain('mds-inline-banner--locked');
    // …but the icon is the same connection icon as the standalone block.
    const { container: ref } = render(<OfflineIcon />);
    expect(banner?.querySelector('svg.mds-icon')?.innerHTML).toBe(ref.querySelector('svg.mds-icon')?.innerHTML);
    const { container: lock } = render(<LockedIcon />);
    expect(banner?.querySelector('svg.mds-icon')?.innerHTML).not.toBe(lock.querySelector('svg.mds-icon')?.innerHTML);
  });

  it('the retry button spins while state=loading (§1.21-4)', () => {
    const onRetry = vi.fn();
    const { container } = render(<ErrorState onRetry={onRetry} state="loading" />);
    expect(container.querySelector('button.mds-button')?.getAttribute('aria-busy')).toBe('true');
  });

  it('no onRetry: no button at all (the app owns the presence)', () => {
    const { container } = render(<ErrorState />);
    expect(container.querySelector('button')).toBeNull();
  });

  it('the sentence announces politely; the block fades in (§1.21-5/7)', () => {
    const { container } = render(<ErrorState />);
    const root = container.querySelector('.mds-error')!;
    expect(root.getAttribute('aria-live')).toBe('polite');
    expect(root.getAttribute('role')).toBe('status');
    const css = readFileSync(join(__dirname, 'ErrorState.css'), 'utf8');
    expect(css).toContain('mds-error-fade');
    expect(css).toContain('var(--mds-motion-duration-sm)');
    expect(css).toContain('prefers-reduced-motion: reduce');
  });

  it('320: the content max rides the empty-state token (§1.21-6)', () => {
    const css = readFileSync(join(__dirname, 'ErrorState.css'), 'utf8');
    expect(css).toContain('max-width: var(--mds-size-empty-state-content-max)');
  });
});
