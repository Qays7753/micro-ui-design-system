import { render, cleanup } from '@testing-library/react';
import { describe, expect, it, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { ContextBar } from './ContextBar';
import { ContextBarStates } from './ContextBar.states';

const NAME = ar['title.contextBar'].text;

afterEach(cleanup);

describe('ContextBar (BRIEF 9.1, 23.16)', () => {
  it('renders the two slots with role=banner', () => {
    const { container } = render(
      <ContextBar label={NAME} leading={<span>S</span>} trailing={<span>NA</span>} />,
    );
    const bar = container.querySelector('.mds-context-bar') as HTMLElement;
    expect(bar.getAttribute('role')).toBe('banner');
    expect(container.querySelector('.mds-context-bar-start')?.textContent).toBe('S');
    expect(container.querySelector('.mds-context-bar-end')?.textContent).toBe('NA');
    expect(ContextBarStates).toContain('default');
  });

  it('the bottom hairline binds to the scrolled modifier only (23.16)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('.mds-context-bar--scrolled');
    const baseBlock = css.slice(css.indexOf('.mds-context-bar {'), css.indexOf('/* 23.16'));
    expect(baseBlock.includes('border-bottom')).toBe(false);
    expect(ContextBarStates).toContain('scrolledHairline');
  });

  it('56 height from the token, canvas background, bars layer', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-context-bar)');
    expect(css).toContain('background-color: var(--mds-color-canvas)');
    expect(css).toContain('z-index: var(--mds-layer-bars)');
  });

  it('the end pair never shrinks; the start may (23.20)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('flex: 0 0 auto');
    expect(css).toContain('flex: 0 1 auto');
  });

  it('children fall into the start slot', () => {
    const { container } = render(<ContextBar label={NAME}><span>C</span></ContextBar>);
    expect(container.querySelector('.mds-context-bar-start')?.textContent).toBe('C');
  });
});

describe('ContextBar variant="main" (MAIN-SCREENS-1.1 §1.2/§7.1, unit ج4)', () => {
  it('renders the main modifier; the default stays a sub bar with NO modifier', () => {
    const { container, rerender } = render(
      <ContextBar label={NAME} variant="main" leading={<span>S</span>} trailing={<span>E</span>} />,
    );
    const bar = container.querySelector('.mds-context-bar') as HTMLElement;
    expect(bar.className).toContain('mds-context-bar--main');
    rerender(<ContextBar label={NAME} leading={<span>S</span>} trailing={<span>E</span>} />);
    expect((bar as HTMLElement).className).not.toContain('mds-context-bar--main');
    expect(ContextBarStates).toContain('mainVariant');
  });

  it('the start slot GROWS so the account box fills the remaining width (§1.2)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('.mds-context-bar--main .mds-context-bar-start');
    expect(css).toMatch(/\.mds-context-bar--main \.mds-context-bar-start \{[^}]*flex: 1 1 auto/s);
    expect(ContextBarStates).toContain('mainVariant');
  });

  it('the touch boxes sit FLUSH — the row and the pair carry no gap (§1.5: 192 + 48 + 48 = 288)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toMatch(/\.mds-context-bar--main \{[^}]*gap: 0;/s);
    expect(css).toMatch(/\.mds-context-bar--main \.mds-context-bar-end \{[^}]*gap: 0;/s);
    // the sub variant keeps its own gaps (the unchanged default)
    expect(css).toMatch(/\.mds-context-bar \{[^}]*gap: var\(--mds-space-8\);/s);
    expect(css).toMatch(/\.mds-context-bar-end \{[^}]*gap: var\(--mds-space-8\);/s);
    expect(ContextBarStates).toContain('mainFlushPair');
  });

  it('the tablet margin rides the main variant only (§1.2)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('@media (min-width: 46.5rem)');
    expect(css).toMatch(
      /\.mds-context-bar--main \{[^}]*padding-inline: var\(--mds-layout-screen-margin-tablet\);/s,
    );
    expect(css).toContain('var(--mds-layout-screen-margin-tablet)');
    expect(ContextBarStates).toContain('mainTabletMargin');
  });

  it('the scrolled hairline and the shared anatomy stay for the main variant (§1.2)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('.mds-context-bar--scrolled');
    expect(css).toContain('min-height: var(--mds-size-context-bar)');
    expect(css).toContain('env(safe-area-inset-top)');
  });
});
