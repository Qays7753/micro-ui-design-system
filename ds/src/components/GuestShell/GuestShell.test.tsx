import { render, cleanup, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GuestShell } from './GuestShell';
import { GuestShellStates } from './GuestShell.states';

const FAVICON = 'assets/brand/micro-logo/v2/platform-icons/favicon/favicon.svg';

describe('GuestShell (BATCH2-SPECS §1.24)', () => {
  afterEach(() => cleanup());

  it('criterion 1: no TabBar, no AskButton, no NotificationsButton (§1.24-9)', () => {
    const { container } = render(
      <GuestShell>
        <p>السوق للزائر</p>
      </GuestShell>,
    );
    expect(container.querySelector('.mds-tab-bar')).toBeNull();
    expect(container.querySelector('.mds-ask-button')).toBeNull();
    expect(container.querySelector('.mds-notifications-button')).toBeNull();
    expect(GuestShellStates).toContain('default');
  });

  it('the bar: the mark at the start, GoogleSignInSlot (bar form) at the end (§1.24-2)', () => {
    const { container } = render(
      <GuestShell>
        <p>السوق للزائر</p>
      </GuestShell>,
    );
    const bar = container.querySelector('.mds-guest-bar') as HTMLElement;
    expect(bar).not.toBeNull();
    // §1.24-7: the bar is a banner; the mark is the named img «Micro».
    expect(bar.getAttribute('role')).toBe('banner');
    const mark = bar.querySelector('.mds-guest-mark') as HTMLElement;
    expect(mark.getAttribute('role')).toBe('img');
    expect(mark.getAttribute('aria-label')).toBe('Micro');
    // The slot rides the END (the last child of the bar's flex row).
    const slot = bar.querySelector('.mds-google-slot--sm');
    expect(slot).not.toBeNull();
    expect(bar.lastElementChild?.classList.contains('mds-google-slot')).toBe(true);
  });

  it('criterion 2: the mark is the delivered favicon.svg geometry verbatim (§1.24-9)', () => {
    const { container } = render(
      <GuestShell>
        <p>السوق للزائر</p>
      </GuestShell>,
    );
    const svg = readFileSync(join(__dirname, '../../../../', FAVICON), 'utf8');
    // Every MODULE path of the delivered file, in order, inside our mark:
    // the four data-piece paths alone (MICRO-R6: the copy's own listen
    // ring is a fifth path that paints nothing at rest — the d= of the
    // piece elements is the comparison, never the ring's).
    const delivered = Array.from(svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)).map((m) => m[1]);
    expect(delivered.length).toBeGreaterThanOrEqual(4);
    const ours = Array.from(
      container.querySelectorAll<SVGPathElement>('.mds-guest-mark [data-piece]'),
    ).map((p) => p.getAttribute('d'));
    expect(ours.length).toBe(delivered.length);
    for (let i = 0; i < delivered.length; i += 1) {
      expect(ours[i]).toBe(delivered[i]);
    }
    // The three module colors ride the brand tokens (the delivered
    // file's own mapping — the AskSymbolIcon lineage).
    const css = readFileSync(join(__dirname, 'GuestShell.css'), 'utf8');
    expect(css).toContain('var(--mds-size-logo-lockup)');
  });

  it('the bar anatomy: context-bar height, canvas, the hairline only while scrolled (23.16)', () => {
    const css = readFileSync(join(__dirname, 'GuestShell.css'), 'utf8');
    expect(css).toContain('min-height: calc(var(--mds-size-context-bar) + var(--mds-safe-top))');
    expect(css).toContain('padding-block-start: var(--mds-safe-top);');
    expect(css).toContain('var(--mds-color-canvas)');
    expect(css).toContain('.mds-guest-bar--scrolled');
    // The hairline rides the SCROLLED modifier only.
    const scrolledBlock = css.split('.mds-guest-bar--scrolled')[1]?.split('}')[0] ?? '';
    expect(scrolledBlock).toContain('var(--mds-color-surface-edge)');
    const baseBlock = css.split('.mds-guest-bar {')[1]?.split('}')[0] ?? '';
    expect(baseBlock).not.toContain('border-bottom');
  });

  it('the scroll signal: the hairline appears when the content scrolls (23.16)', () => {
    const { container } = render(
      <GuestShell>
        <p>السوق للزائر</p>
      </GuestShell>,
    );
    const bar = container.querySelector('.mds-guest-bar') as HTMLElement;
    const content = container.querySelector('.mds-guest-content') as HTMLElement;
    expect(bar.className).not.toContain('--scrolled');
    // The listener reads the scroller's own scrollTop (jsdom keeps it
    // at 0 without a layout — simulate the scrolled element).
    Object.defineProperty(content, 'scrollTop', { value: 24, configurable: true });
    fireEvent.scroll(content);
    expect(bar.className).toContain('mds-guest-bar--scrolled');
    Object.defineProperty(content, 'scrollTop', { value: 0, configurable: true });
    fireEvent.scroll(content);
    expect(bar.className).not.toContain('--scrolled');
  });

  it('the content scrolls INSIDE the shell — the bar never rides away (§1.24-2)', () => {
    const css = readFileSync(join(__dirname, 'GuestShell.css'), 'utf8');
    expect(css).toContain('overflow-y: auto');
    expect(css).toContain('overscroll-behavior: contain');
    expect(css).toContain('block-size: 100%');
  });

  it('the symbol ALONE at 28 — the brand rule over the lockup (§1.24-2 + brand README)', () => {
    const css = readFileSync(join(__dirname, 'GuestShell.css'), 'utf8');
    // The mark rides the logo-lockup token (28) as its SIZE — the
    // full lockup is forbidden below 144 width (the recorded owner
    // decision; the spec's own 320 fallback names the symbol).
    expect(css).toContain('inline-size: var(--mds-size-logo-lockup)');
    expect(css).toContain('block-size: var(--mds-size-logo-lockup)');
    // No lockup text anywhere in the shell.
    const { container } = render(
      <GuestShell>
        <p>السوق للزائر</p>
      </GuestShell>,
    );
    expect(container.textContent).not.toMatch(/Micro|مايكرو/);
  });
});
