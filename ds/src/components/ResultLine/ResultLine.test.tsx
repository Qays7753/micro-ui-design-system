import { cleanup, fireEvent, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ar, pluralNouns } from '../../i18n/ar';
import { Button } from '../Button/index';
import { ResultLine } from './ResultLine';
import { ResultLineStates } from './ResultLine.states';

afterEach(cleanup);

describe('ResultLine (MICRO-R7 3/10-search §2, MICRO-MARKET-2.0 §2.4)', () => {
  it('the count alone: one status row with the app\'s sentence, no sort choice', () => {
    const { container } = render(<ResultLine count="5 إعلانات" />);
    const row = container.querySelector('.mds-result-line') as HTMLElement;
    expect(row.getAttribute('role')).toBe('status');
    expect(row.getAttribute('aria-live')).toBe('polite');
    expect(row.querySelector('b')!.textContent).toBe('5 إعلانات');
    expect(row.querySelector('.mds-result-sort')).toBeNull();
    // no card when nothing was passed
    expect(container.querySelector('.mds-result-none')).toBeNull();
    expect(ResultLineStates).toContain('none');
  });

  it('«لا نتائج» is a count like any other — the app words it', () => {
    render(<ResultLine count="لا نتائج" />);
    expect(document.querySelector('.mds-result-line b')!.textContent).toBe('لا نتائج');
    // the dictionary's own zero form for results is the word the app passes
    expect(pluralNouns.results.zero).toBe('لا نتائج');
  });

  it('with a sort: the choice rides the row\'s end with its chevron, and its press routes once', () => {
    const onSort = vi.fn();
    const { container } = render(<ResultLine count="5 إعلانات" sort="الأحدث" onSort={onSort} />);
    const sort = container.querySelector('button.mds-result-sort') as HTMLElement;
    expect(sort).not.toBeNull();
    expect(sort.textContent).toBe('الأحدث');
    expect(sort.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true');
    // the choice follows the count in the row
    expect(row(container).lastElementChild).toBe(sort);
    fireEvent.pointerDown(sort, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(sort.className).toContain('mds-result-sort--pressed');
    fireEvent.pointerUp(sort, { pointerId: 1, clientX: 10, clientY: 10 });
    expect(onSort).toHaveBeenCalledTimes(1);
    fireEvent.click(sort);
    expect(onSort).toHaveBeenCalledTimes(1);
    // the keyboard / screen-reader path: a click with no pointer behind it
    cleanup();
    const kb = render(<ResultLine count="5 إعلانات" sort="الأحدث" onSort={onSort} />);
    fireEvent.click(kb.container.querySelector('button.mds-result-sort')!, { detail: 0 });
    expect(onSort).toHaveBeenCalledTimes(2);
  });

  it('the «لا نتائج» card: the title, the sentence and ONE action — the row\'s next sibling', () => {
    const clear = vi.fn();
    const { container } = render(
      <ResultLine
        count="لا نتائج"
        none={{ heading: 'لا سائق بهذا التحديد', label: 'السبب: التقييم.', trailing: <Button variant="primary" onPress={clear}>{ar['searchFilters.clearAll'].text}</Button> }}
      />,
    );
    const card = container.querySelector('.mds-result-none') as HTMLElement;
    expect(card).not.toBeNull();
    expect(card.querySelector('h2')!.textContent).toBe('لا سائق بهذا التحديد');
    expect(card.querySelector('p')!.textContent).toBe('السبب: التقييم.');
    expect(card.querySelectorAll('button')).toHaveLength(1);
    expect(card.querySelector('button')!.textContent).toBe('امسح الكل');
    // the card sits right after the row — the order the screens drew
    expect(card.previousElementSibling!.className).toBe('mds-result-line');
    fireEvent.click(card.querySelector('button')!);
    expect(clear).toHaveBeenCalledTimes(1);
  });

  it('the card without a sentence has no empty line', () => {
    const { container } = render(<ResultLine count="لا نتائج" none={{ heading: 'لا نتائج' }} />);
    expect(container.querySelector('.mds-result-none p')).toBeNull();
  });

  it('the approved shapes ride the package CSS verbatim, bound to tokens (10-search component.css)', () => {
    const css = readFileSync(join(__dirname, 'ResultLine.css'), 'utf8');
    const line = css.split('.mds-result-line {')[1]?.split('}')[0] ?? '';
    // FIX-LIBRARY 45 (market §2.4, S05 .rs): the row is 56 with a 16 gap
    expect(line).toContain('gap: var(--mds-space-16)');
    expect(line).toContain('min-block-size: var(--mds-size-context-bar)');
    const sort = css.split('.mds-result-sort,\n.mds-result-clear {')[1]?.split('}')[0] ?? '';
    expect(sort).toContain('color: var(--mds-color-brand-text)');
    expect(sort).toContain('font-weight: var(--mds-type-label-strong-weight)');
    expect(sort).toContain('gap: var(--mds-layout-badge-icon-gap)');
    const none = css.split('.mds-result-none {')[1]?.split('}')[0] ?? '';
    expect(none).toContain('padding: var(--mds-space-20) var(--mds-space-16) var(--mds-space-16)');
    expect(none).toContain('border-radius: var(--mds-radius-lg)');
    expect(none).toContain('text-align: center');
    expect(css).toContain('background-color: var(--mds-color-surface-pressed)');
  });
});

function row(container: HTMLElement): HTMLElement {
  return container.querySelector('.mds-result-line') as HTMLElement;
}

/* 23.2: a disabled sort button must look disabled — the sheet carries the
   rule (ds-states probes the computed change in the browser). */
it('زر الترتيب المعطّل: القاعدة :disabled موجودة في ملف المكوّن', () => {
  const css = readFileSync(join(__dirname, 'ResultLine.css'), 'utf8');
  expect(css).toMatch(/\.mds-result-sort:disabled\s*\{[^}]*--mds-color-disabled-fg/);
});
