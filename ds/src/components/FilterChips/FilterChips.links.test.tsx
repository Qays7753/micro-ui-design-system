import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { FilterChips } from './FilterChips';

const GROUP = 'فلاتر سريعة';
const LINKS = [
  { value: 'city', label: 'الموقع' },
  { value: 'delivers', label: 'يوصّل لمحلتي' },
  { value: 'verified', label: 'موثّق' },
  { value: 'credit', label: 'دفع آجل' },
  { value: 'jordan', label: 'صناعة أردنية' },
];

describe('FilterChips layout="links" (decision 75و — the quick-links strip)', () => {
  const css = readFileSync(join(__dirname, 'FilterChips.css'), 'utf8');

  it('renders the same chips with the links modifier class', () => {
    const { container } = render(
      <FilterChips layout="links" leading={LINKS} value={[]} onChange={() => {}} label={GROUP} />,
    );
    const row = container.querySelector('.mds-filter-chips') as HTMLElement;
    expect(row).not.toBeNull();
    // the variant marker — check 44's one scoped exception to 65
    expect(row.classList.contains('mds-filter-chips--links')).toBe(true);
    // all five links ride the SAME row (the strip)
    expect(row.querySelectorAll('.mds-filter-chip').length).toBe(5);
    expect(screen.getByRole('group', { name: GROUP })).toBe(row);
    cleanup();
  });

  it('the default (stateful) row NEVER carries the links modifier', () => {
    const { container } = render(
      <FilterChips leading={LINKS} value={[]} onChange={() => {}} label={GROUP} />,
    );
    const row = container.querySelector('.mds-filter-chips') as HTMLElement;
    expect(row.classList.contains('mds-filter-chips--links')).toBe(false);
  });

  it('throws past 6 links — the owner granted the exception for up to 6', () => {
    const seven = [
      ...LINKS,
      { value: 'six', label: 'سادس' },
      { value: 'seventh', label: 'سابع' },
    ];
    expect(() =>
      render(<FilterChips layout="links" leading={seven} value={[]} onChange={() => {}} label={GROUP} />),
    ).toThrow(/up to 6 quick links/);
  });

  it('CSS: the strip is ONE row (no wrap) that scrolls, with no snap rule', () => {
    // the exception to 65's wrap — nowrap + horizontal scroll, on the
    // scoped modifier alone (the base row keeps flex-wrap: wrap)
    expect(css).toMatch(
      /\.mds-filter-chips--links\s*\{[^}]*flex-wrap:\s*nowrap[^}]*overflow-x:\s*auto/s,
    );
    // L9: chips never snap — the variant adds NO snap declaration
    const block = css.match(/\.mds-filter-chips--links\s*\{[^}]*\}/s)?.[0] ?? '';
    expect(block).not.toMatch(/scroll-snap/);
    // 79(…) / القسم 3 + ف20: the ONE-LINE rule moved to the base — every
    // filter strip is now one scrolling line (the links strip's old
    // exception became the strip contract itself; the 65 wrap is repealed
    // for the strip, the cells layout keeps its own contract).
    const base = css.match(/\n\.mds-filter-chips \{[^}]*\}/s)?.[0] ?? '';
    expect(base).toMatch(/flex-wrap:\s*nowrap/);
    expect(base).toMatch(/overflow-x:\s*auto/);
  });
});
