/**
 * Surface.divider.test.tsx — القرار 75(أ): the internal hairline between
 * the rows of a LIST surface alone.
 *
 * jsdom applies no stylesheets, so the contract is asserted at its three
 * honest layers:
 * 1. DOM — every list row component carries data-ds-row and its lead
 *    variant class (the attribute the Surface rule pairs on, and the
 *    class its lead custom property rides).
 * 2. CSS — the Surface rule draws the line ONLY for consecutive rows of a
 *    list surface (the `+` pair), from the token pair 44/20 + row-gap, in
 *    border.hairline + color.line-table; each row composes its own lead.
 * 3. Semantics — no line above the first row or after the last (the pair
 *    selector cannot match either), nothing around a non-row child, and
 *    nothing in a regular surface or a card (the rule's scope).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { BalanceRow } from '../BalanceRow/index';
import { LedgerRow } from '../LedgerRow/index';
import { LineItemRow } from '../LineItemRow/index';
import { MovementRow } from '../MovementRow/index';
import { ObjectRow } from '../ObjectRow/index';
import { OrderRow } from '../OrderRow/index';
import { Surface } from '../Surface';
import { TransferRow } from '../TransferRow/index';

const css = (rel: string) =>
  readFileSync(join(__dirname, rel), { encoding: 'utf-8' });

const surfaceCss = css('Surface.css');

describe('Surface list divider (القرار 75أ)', () => {
  it('draws ONLY between consecutive rows of a list surface: the rule pairs rows and nothing else', () => {
    // The line lives on the second row of a consecutive ROW pair inside a
    // list surface — nothing above the first row, nothing after the last.
    expect(surfaceCss).toContain('.mds-surface--list > [data-ds-row] + [data-ds-row]::before');
    // And it is scoped to the list density alone: the rule's selector
    // prefix is the list surface; regular surfaces and cards never match.
    expect(surfaceCss).not.toContain('.mds-surface > [data-ds-row]');
  });

  it('rides border.hairline in color.line-table (75أ letter)', () => {
    const block = surfaceCss.slice(
      surfaceCss.indexOf('.mds-surface--list > [data-ds-row] + [data-ds-row]::before'),
    );
    expect(block).toContain('var(--mds-border-hairline) solid var(--mds-color-line-table)');
  });

  it('starts after the row lead — padding + the lead custom property, and ends one row padding short', () => {
    const block = surfaceCss.slice(
      surfaceCss.indexOf('.mds-surface--list > [data-ds-row] + [data-ds-row]::before'),
    );
    // The lead is the ROW's own knowledge (mark 44 / icon 20 / bare 0),
    // composed by each row below; the surface adds the row padding.
    expect(block).toContain('calc(\n    var(--mds-layout-row-padding-inline) + var(--mds-row-divider-lead, 0px)\n  )');
    // Content to content: the line stops one row-padding-inline short of
    // the row's end — it never touches the surface's edge.
    expect(block).toContain(
      'calc(\n    100% - 2 * var(--mds-layout-row-padding-inline) - var(--mds-row-divider-lead, 0px)\n  )',
    );
  });

  it('every list row component carries the data-ds-row marker', () => {
    const rows = [
      render(<ObjectRow label="سلمى" />).container.querySelector('[data-ds-check="object-row"]'),
      render(<MovementRow label="بيع" direction="in" value="25.000" />).container.querySelector('[data-ds-check="movement-row"]'),
      render(<BalanceRow label="سلمى" amount={15} />).container.querySelector('[data-ds-check="balance-row"]'),
      render(<BalanceRow label="سلمى" amount={15} layout="sentence" />).container.querySelector('[data-ds-check="balance-row"]'),
      render(<OrderRow label="طلب 20931" caption={[]} />).container.querySelector('[data-ds-check="order-row"]'),
      render(<LedgerRow label="حركة" caption={[]} amount={{ value: 12, direction: "in" }} />).container.querySelector('[data-ds-check="ledger-row"]'),
      render(<LineItemRow label="بضاعة" quantity={2} />).container.querySelector('[data-ds-check="line-item-row"]'),
      render(<TransferRow from="درج الكاش" to="الحساب البنكي" value={12} time="أمس 9:15" />).container.querySelector('[data-ds-check="transfer-row"]'),
    ];
    for (const row of rows) {
      expect(row?.hasAttribute('data-ds-row')).toBe(true);
    }
  });

  it('each row composes its own divider lead from the 44/20 token pair + row-gap', () => {
    // ObjectRow: the mark lead (44) and the icon lead (20).
    const objectCss = css('../ObjectRow/ObjectRow.css');
    expect(objectCss).toContain(
      '.mds-object-row--mark {\n  --mds-row-divider-lead: calc(\n    var(--mds-layout-row-divider-inset-44) + var(--mds-layout-row-gap)\n  );\n}',
    );
    expect(objectCss).toContain(
      '--mds-row-divider-lead: calc(\n    var(--mds-layout-row-divider-inset-20) + var(--mds-layout-row-gap)\n  );',
    );
    // MovementRow / TransferRow / BalanceRow (MICRO-R7 06-rows §1/§3): the
    // circle 40 lead rides the shared --circle class and the A7 mark the
    // shared --mark class in ObjectRow.css — the ONE owner; the money
    // rows' own CSS carries no lead twin.
    expect(objectCss).toContain(
      '.mds-object-row--circle {\n  --mds-row-divider-lead: calc(var(--mds-layout-row-divider-inset-40) + var(--mds-layout-row-gap));\n}',
    );
    for (const rel of ['../MovementRow/MovementRow.css', '../TransferRow/TransferRow.css', '../BalanceRow/BalanceRow.css']) {
      expect(css(rel)).not.toContain('mds-row-divider-lead');
    }
    // LedgerRow: the with-mark variant carries the 44 lead.
    expect(css('../LedgerRow/LedgerRow.css')).toContain(
      '--mds-row-divider-lead: calc(\n    var(--mds-layout-row-divider-inset-44) + var(--mds-layout-row-gap)\n  );',
    );
    // OrderRow: the cover lead (64 EntityMark + row-gap); the bare row
    // hands 0 (the Surface rule's fallback).
    expect(css('../OrderRow/OrderRow.css')).toContain(
      '--mds-row-divider-lead: calc(var(--mds-size-entity-64) + var(--mds-layout-row-gap));',
    );
  });

  it('lead variant classes ride the row roots so CSS can follow each lead', () => {
    // The mark-lead ObjectRow.
    const mark = render(<ObjectRow leading="س" label="سلمى" />).container.querySelector('[data-ds-check="object-row"]');
    expect(mark?.className).toContain('mds-object-row--mark');
    // The icon-lead ObjectRow keeps its own variant.
    const icon = render(<ObjectRow leading={<span />} label="الإشعارات" />).container.querySelector('[data-ds-check="object-row"]');
    expect(icon?.className).toContain('mds-object-row--icon');
    expect(icon?.className).not.toContain('mds-object-row--mark');
    // The mark-lead / circle-lead money rows (MICRO-R7 06-rows): the
    // shared classes carry each lead — the circle 40 by default, the A7
    // mark in its place.
    const movement = render(<MovementRow label="بيع" direction="in" value="25.000" mark="س" />).container.querySelector('[data-ds-check="movement-row"]');
    expect(movement?.className).toContain('mds-object-row--mark');
    const movementBare = render(<MovementRow label="بيع" direction="in" value="25.000" />).container.querySelector('[data-ds-check="movement-row"]');
    expect(movementBare?.className).toContain('mds-object-row--circle');
    expect(movementBare?.className).not.toContain('mds-object-row--mark');
    const transfer = render(<TransferRow from="درج الكاش" to="الحساب البنكي" value={12} time="أمس 9:15" mark="س" />).container.querySelector('[data-ds-check="transfer-row"]');
    expect(transfer?.className).toContain('mds-object-row--mark');
    const balance = render(<BalanceRow label="سلمى" amount={15} direction="in" />).container.querySelector('[data-ds-check="balance-row"]');
    expect(balance?.className).toContain('mds-object-row--circle');
    // The cover-lead OrderRow.
    const cover = render(<OrderRow label="طلب 20931" caption={[]} leading={<span />} />).container.querySelector('[data-ds-check="order-row"]');
    expect(cover?.className).toContain('mds-order-row--cover');
    const bare = render(<OrderRow label="طلب 20931" caption={[]} />).container.querySelector('[data-ds-check="order-row"]');
    expect(bare?.className).not.toContain('mds-order-row--cover');
  });

  it('rows inside a list surface render as siblings the pair rule can reach', () => {
    const { container } = render(
      <Surface density="list">
        <ObjectRow leading="س" label={ar['title.needsYou'].text} value="45.000 د" />
        <ObjectRow leading="أ" label="أبو محمد" value="12.500 د" />
        <p>غداً</p>
        <ObjectRow leading="ر" label="ريم" value="جلسة قياس" />
      </Surface>,
    );
    const list = container.querySelector('.mds-surface--list');
    expect(list).not.toBeNull();
    // The direct-children contract: rows are the surface's own children.
    const rows = list!.querySelectorAll(':scope > [data-ds-row]');
    expect(rows.length).toBe(3);
    // A non-row child between rows breaks the pair: the row after the
    // header has NO row sibling right before it (no line above it).
    const header = list!.querySelector('p');
    expect(header?.previousElementSibling?.hasAttribute('data-ds-row')).toBe(true);
    expect(header?.nextElementSibling?.hasAttribute('data-ds-row')).toBe(true);
  });
});
