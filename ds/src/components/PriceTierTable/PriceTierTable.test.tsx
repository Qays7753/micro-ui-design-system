import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { PriceTierTable } from './PriceTierTable';

const TIERS = [
  { from: 1, to: 10, price: 2.5 },
  { from: 11, to: 50, price: 2.25 },
  { from: 51, price: 2 },
];

describe('PriceTierTable (BATCH2-SPECS §5.3)', () => {
  it('renders the three column headers and every tier row', () => {
    render(<PriceTierTable items={TIERS} />);
    expect(screen.getByRole('columnheader', { name: ar['tier.from'].text })).not.toBeNull();
    expect(screen.getByRole('columnheader', { name: ar['tier.to'].text })).not.toBeNull();
    expect(screen.getByRole('columnheader', { name: ar['tier.unitPrice'].text })).not.toBeNull();
    expect(screen.getAllByRole('row').length).toBe(4); // header + 3 tiers
  });

  it('FIX-LIBRARY 83: the price column names the real unit of the listing, never a fixed «للعبوة»', () => {
    const { container, unmount } = render(<PriceTierTable items={TIERS} unit="ربطة" unitForms={{ singular: 'ربطة', plural: 'ربطات', defined: 'الربطة' }} />);
    expect(screen.getByRole('columnheader', { name: 'سعر الربطة' })).not.toBeNull();
    expect(container.textContent).not.toContain('للعبوة');
    unmount();
    const bare = render(<PriceTierTable items={TIERS} />);
    expect(bare.container.textContent).not.toContain('للعبوة');
    expect(screen.getByRole('columnheader', { name: 'سعر الوحدة' })).not.toBeNull();
    bare.unmount();
    // without the catalog forms the unit word gets its article
    render(<PriceTierTable items={TIERS} unit="كرتونة" />);
    expect(screen.getByRole('columnheader', { name: 'سعر الكرتونة' })).not.toBeNull();
  });

  it('the LAST tier reads «فما فوق» in the إلى column', () => {
    render(<PriceTierTable items={TIERS} />);
    expect(screen.getByText(ar['tier.andAbove'].text)).not.toBeNull();
  });

  it('the table is named «شرائح السعر» (§5.3 item 7)', () => {
    render(<PriceTierTable items={TIERS} />);
    expect(screen.getByRole('table', { name: ar['tier.tableName'].text })).not.toBeNull();
  });

  it('locked: three well rows, NO number in the page (ق1)', () => {
    const { container } = render(<PriceTierTable items={TIERS} locked />);
    expect(container.querySelectorAll('.mds-price-tier-table-locked-row').length).toBe(3);
    expect(container.textContent).not.toContain('2.5');
    expect(container.textContent).not.toContain('51');
  });
});

describe('PriceTierTable market options (A9 — السوق 2.1.4 + القرار 23/ت10)', () => {
  const TIERS = [
    { from: 10, price: 2.5 },
    { from: 50, price: 2.25 },
    { from: 100, price: 2 },
  ];

  it('columns="from": عمودان «الكمية» و«سعر الوحدة» وخانة «من {n} {unit}»', () => {
    const { container } = render(
      <PriceTierTable items={TIERS} columns="from" unit="كراتين" />,
    );
    const heads = [...container.querySelectorAll('th')].map((th) => th.textContent);
    expect(heads).toEqual([ar['tier.quantity'].text, 'سعر الكراتين']);
    const firstQty = container.querySelector('tbody tr td')?.textContent ?? '';
    expect(firstQty).toContain(ar['tier.fromQty'].text.replace('{n}', '10').replace('{unit}', 'كراتين'));
    expect(container.querySelectorAll('tbody tr td')).toHaveLength(6);
  });

  it('highlight: صف واحد بخلفية brand-signal-tint وكلمة «كميتك» مكان ✓ (ت10)', () => {
    const { container } = render(<PriceTierTable items={TIERS} highlight={1} />);
    const rows = [...container.querySelectorAll('tbody tr')];
    expect(rows.filter((r) => r.className.includes('--yours'))).toHaveLength(1);
    expect(rows[1]?.className).toContain('mds-price-tier-table-row--yours');
    expect(rows[1]?.textContent).toContain(ar['tier.yours'].text);
    expect(rows[1]?.textContent).not.toContain('✓');
    expect(rows[1]?.getAttribute('aria-label')).toBe(ar['tier.highlightSr'].text);
  });

  it('highlight خارج النطاق: لا صف مبرز (صف مبرز واحد كحد أقصى)', () => {
    const { container } = render(<PriceTierTable items={TIERS} highlight={9} />);
    expect(container.querySelector('.mds-price-tier-table-row--yours')).toBeNull();
  });

  it('القيم التفصيلية بأسعار السوق (القرار 26) في وضع from', () => {
    const css = readFileSync(join(__dirname, 'PriceTierTable.css'), 'utf8');
    expect(css).toContain('background-color: var(--mds-color-brand-signal-tint)');
    expect(css).toContain('opacity var(--mds-motion-duration-xs)');
    const { container } = render(<PriceTierTable items={TIERS} columns="from" unit="كرتونة" />);
    expect(container.querySelector('.mds-money')).toBeTruthy();
  });
});

describe('143 (مراجعة الهاتف): the tier table is FIXED — two equal columns, never an edge escape', () => {
  it('the table rule carries table-layout: fixed', () => {
    const css = readFileSync(join(__dirname, 'PriceTierTable.css'), 'utf8');
    // at 320@200% the auto layout preferred a ONE-LINE header («سعر الوحدة»
    // unwrapped) and rendered the table 290 wide in a 288 line — 3px past
    // the edge on webkit; fixed layout keeps the honest 50/50 and wraps
    // the header at the big scale.
    expect(css).toMatch(/\.mds-price-tier-table\s*\{[^}]*table-layout:\s*fixed/s);
  });
});

describe('PriceTierTable variant="cards" (13-market S12)', () => {
  const KIT = [
    { from: 2, price: 8.5 },
    { from: 10, price: 7.5 },
    { from: 50, price: 6.3 },
  ];
  it('renders the chips as a NAMED list — no table element in the cards shape', () => {
    const { container } = render(<PriceTierTable variant="cards" unit="رول" items={KIT} />);
    expect(screen.getByRole('list', { name: ar['tier.tableName'].text })).not.toBeNull();
    expect(container.querySelector('table')).toBeNull();
    expect(screen.getAllByRole('listitem').length).toBe(3);
  });

  it('every chip reads «من {n} رول» and carries its unit price', () => {
    const { container } = render(<PriceTierTable variant="cards" unit="رول" items={KIT} />);
    expect(screen.getByText('من 2 رول')).not.toBeNull();
    expect(screen.getByText('من 10 رول')).not.toBeNull();
    expect(screen.getByText('من 50 رول')).not.toBeNull();
    const text = container.textContent ?? '';
    expect(text).toContain('8.500');
    expect(text).toContain('7.500');
    expect(text).toContain('6.300');
  });

  it('highlight fills exactly ONE chip and names it for screen readers (Decision 23)', () => {
    const { container } = render(<PriceTierTable variant="cards" unit="رول" items={KIT} highlight={1} />);
    const chips = container.querySelectorAll('.mds-price-tier-card');
    expect(chips.length).toBe(3);
    expect(chips[0].className).not.toContain('mds-price-tier-card--yours');
    expect(chips[1].className).toContain('mds-price-tier-card--yours');
    expect(chips[2].className).not.toContain('mds-price-tier-card--yours');
    expect(screen.getAllByRole('listitem')[1].getAttribute('aria-label')).toBe(ar['tier.highlightSr'].text);
  });
  it('size="sm" (جولة المكوّنات — S12): صنف على البطاقات وحدها، وبلا overlays على md', () => {
    const { container, rerender } = render(<PriceTierTable variant="cards" items={TIERS} size="sm" />);
    expect(container.querySelector('.mds-price-tier-cards')?.className).toContain('mds-price-tier-cards--price-sm');
    rerender(<PriceTierTable variant="cards" items={TIERS} />);
    expect(container.querySelector('.mds-price-tier-cards')?.className).not.toContain('price-sm');
    rerender(<PriceTierTable items={TIERS} size="sm" />);
    expect(container.querySelector('.mds-price-tier-cards')).toBeNull();
  });
  it('R5/1: the cards grid wraps — three per row, and under the fit boundary every card takes the whole row (the third card left the screen at 200%)', () => {
    // comments stripped first — the rule's own comment quotes «{n}»
    const css = readFileSync(join(__dirname, 'PriceTierTable.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const rule = css.match(/\.mds-price-tier-cards\s*\{([^}]*)\}/)?.[1] ?? '';
    // the model's three columns, and the grid is its own query container
    expect(rule).toMatch(/grid-template-columns:\s*repeat\(3,\s*1fr\)/);
    expect(rule).toMatch(/container-type:\s*inline-size/);
    // the old single forced row is gone
    expect(rule).not.toMatch(/grid-auto-flow:\s*column/);
    expect(rule).not.toMatch(/grid-auto-columns/);
    // under the boundary the cards stack: the query is asked from inside (a literal rem — var() does not resolve there)
    const stack = css.match(/@container\s*\(max-width:\s*15rem\)\s*\{\s*\.mds-price-tier-card\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(stack).toMatch(/grid-column:\s*1\s*\/\s*-1/);
  });
});
