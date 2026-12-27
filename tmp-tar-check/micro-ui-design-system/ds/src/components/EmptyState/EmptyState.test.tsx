import { render, cleanup } from '@testing-library/react';
import { describe, expect, it, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { EmptyState } from './EmptyState';
import { EmptyStateStates } from './EmptyState.states';

afterEach(cleanup);

describe('EmptyState (BRIEF 23.7 + 1.7 ت9)', () => {
  it('NO ghost rows — the skeleton preview is gone (ت9: it read as a frozen loading)', () => {
    const { container } = render(<EmptyState label={ar['empty.movements'].text} />);
    expect(container.querySelector('.mds-empty-state-ghosts')).toBeNull();
    expect(container.querySelector('.mds-empty-state-ghost')).toBeNull();
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).not.toContain('mds-empty-state-ghost');
    expect(css).not.toContain('var(--mds-color-skeleton)');
    expect(css).not.toContain('animation');
    expect(EmptyStateStates).toContain('default');
  });

  it('r-lg symmetric surface with content aligned from the START (ت9, out of the 23.1(4) centering list)', () => {
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('border-radius: var(--mds-radius-lg)');
    const rootBlock = css.slice(css.indexOf('.mds-empty-state {'), css.indexOf('.mds-empty-state-mark'));
    expect(rootBlock).toContain('align-items: flex-start');
    expect(rootBlock).toContain('gap: var(--mds-layout-empty-state-gap)');
    expect(css).toContain('text-align: start');
    expect(css).not.toContain('text-align: center');
    /* توسيط الأيقونة داخل دائرة العلامة نفسها (K6) ليس توسيط المحتوى */
  });

  it('the ONE sentence rides text-primary (ت9: it is the content, not a caption)', () => {
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('color: var(--mds-color-text-primary)');
  });

  it('content ≤ 280 (size.empty-state-content-max — ش7: انتقل الاسم إلى size)', () => {
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('var(--mds-size-empty-state-content-max)');
  });

  it('ONE sentence + ONE optional secondary action', () => {
    const first = render(<EmptyState label={ar['empty.movements'].text} />);
    expect(first.container.querySelectorAll('.mds-empty-state-sentence').length).toBe(1);
    expect(first.container.querySelector('.mds-empty-state-action')).toBeNull();
    first.unmount();
    const second = render(
      <EmptyState label={ar['empty.movements'].text} trailing={<button type="button">A</button>} />,
    );
    expect(second.container.querySelector('.mds-empty-state-action')).not.toBeNull();
    expect(EmptyStateStates).toContain('withAction');
  });

  it('K6 (Decision 48/ت6): the mark — size.empty-mark circle in brand-signal-tint, first element, aria-hidden, icon enforced 24', () => {
    // القرار 48 يحل محل منع «أيقونة في دائرة» (ت9) — العلامة الآن واجبة.
    // ds-dup: تشريح الدائرة نفسه مرة واحدة في base.css (.mds-mark-circle —
    // دائرة القرار 55 نفسها للأقسام)، والعلامة تركبها من صنفيها معًا.
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    const circle = baseCss.slice(baseCss.indexOf('.mds-mark-circle {'));
    expect(circle).toContain('border-radius: var(--mds-radius-full)');
    expect(circle).toContain('background-color: var(--mds-color-brand-signal-tint)');
    expect(circle).toContain('width: var(--mds-size-empty-mark)');
    expect(circle).toContain('height: var(--mds-size-empty-mark)');
    expect(circle).toContain('color: var(--mds-color-brand-signal-text)');
    const css = readFileSync(join(__dirname, 'EmptyState.css'), 'utf8');
    expect(css).toContain('.mds-empty-state-mark svg');
    expect(css).toContain('var(--mds-size-icon-24)');
    const { container } = render(
      <EmptyState label={ar['empty.movements'].text} icon={<span className="fake-icon" />} />,
    );
    const mark = container.querySelector('.mds-empty-state-mark');
    expect(mark).not.toBeNull();
    expect(mark?.classList.contains('mds-mark-circle')).toBe(true);
    expect(mark?.getAttribute('aria-hidden')).toBe('true');
    const first = container.querySelector('.mds-empty-state > *');
    expect(first).toBe(mark);
    expect(container.querySelector('.mds-empty-state-sentence')).toBeTruthy();
    expect(EmptyStateStates).toContain('withIcon');
  });

  it('K6: بلا icon لا علامة (السطر داخل قسم فيه غيره — W5)', () => {
    const { container } = render(<EmptyState label={ar['empty.movements'].text} />);
    expect(container.querySelector('.mds-empty-state-mark')).toBeNull();
  });
});
