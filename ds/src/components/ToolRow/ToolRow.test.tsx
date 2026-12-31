import { render, cleanup } from '@testing-library/react';
import { describe, expect, it, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ToolRow } from './ToolRow';
import { ToolRowStates } from './ToolRow.states';

afterEach(cleanup);

describe('ToolRow (MICRO-ORDERS-TOOLS-1.0 §1 + MICRO-MARKET-2.0 §1.3)', () => {
  it('renders the start tool, the tools group and the end group in order', () => {
    const { container } = render(
      <ToolRow
        aria-label="أدوات الطلبات"
        start={<span data-testid="month">ديسمبر</span>}
        tools={[<button key="add" type="button">+</button>, <button key="cat" type="button">المنتجات</button>]}
        end={[<button key="toggle" type="button">اعرض كقائمة</button>]}
      />,
    );
    const row = container.querySelector('.mds-tool-row') as HTMLElement;
    expect(row).not.toBeNull();
    // DOM order: the start tool, then the tools group, then the end group
    // (RTL paints them right → left — the same order the spec's table
    // walks: السهمان والشهر، ثم الأزرار، والتبديل آخر اليسار).
    const order = [
      ...row.querySelectorAll('.mds-tool-row > *'),
    ].map((el) => el.getAttribute('data-testid') ?? el.className);
    // the start tool rides its own shrinking span (§1: the label inside
    // ellipsizes, the row keeps one line where it can)
    expect(order[0]).toContain('mds-tool-row-start');
    expect(order[1]).toContain('mds-tool-row-group--tools');
    expect(order[2]).toContain('mds-tool-row-group--end');
    expect((row.querySelector('.mds-tool-row-start') as HTMLElement).textContent).toContain('ديسمبر');
    // the tools and the end group hold their own children
    const toolsGroup = row.querySelector('.mds-tool-row-group--tools') as HTMLElement;
    expect(toolsGroup.querySelectorAll('.mds-tool-row-slot')).toHaveLength(2);
    const endGroup = row.querySelector('.mds-tool-row-group--end') as HTMLElement;
    expect(endGroup.querySelectorAll('.mds-tool-row-slot')).toHaveLength(1);
    expect(ToolRowStates).toContain('default');
  });

  it('keeps the row on ONE line at the normal font: no scroll box ever (design-kit/6-orders)', () => {
    const css = readFileSync(join(__dirname, 'ToolRow.css'), 'utf8');
    // The row's own touch floor (48) with its 4px block padding = 56
    expect(css).toContain('min-height: var(--mds-size-touch-min)');
    expect(css).toContain('padding-block: var(--mds-space-4)');
    // ONE line at the normal font — the whole row fits on 320 (the
    // coordinator's ruling on the lab defect) — and NEVER a scroll box.
    // R2/15 (جولة الإصلاح 31/12/2026): the only wrap is the rem threshold
    // (the font outgrew the row): the month group takes its own line then.
    expect(css).not.toContain('overflow-x: auto');
    expect(css).not.toMatch(/\.mds-tool-row-group \{[^}]*flex-wrap: wrap/);
    expect(css).not.toMatch(/\.mds-tool-row-start \{[^}]*flex-wrap: wrap/);
  });

  it('the end group hugs the row end edge (التبديل آخر اليسار)', () => {
    const css = readFileSync(join(__dirname, 'ToolRow.css'), 'utf8');
    expect(css).toContain('.mds-tool-row-group--end');
    expect(css).toContain('margin-inline-start: auto');
  });

  it('a row without tools or end renders the start alone', () => {
    const { container } = render(
      <ToolRow start={<button type="button">كل الأردن</button>} />,
    );
    const row = container.querySelector('.mds-tool-row') as HTMLElement;
    expect(row.querySelector('.mds-tool-row-group')).toBeNull();
    expect((row.querySelector('.mds-tool-row-start') as HTMLElement).textContent).toContain('كل الأردن');
  });

  it('carries the gate marker and the standard pass-throughs', () => {
    const { container } = render(
      <ToolRow
        aria-label="أدوات"
        start={<span />}
        id="orders-tools"
        className="extra"
        data-ds-check="tool-row"
      />,
    );
    const row = container.querySelector('.mds-tool-row') as HTMLElement;
    expect(row.getAttribute('data-ds-check')).toBe('tool-row');
    expect(row.id).toBe('orders-tools');
    expect(row.className).toContain('extra');
    expect(row.getAttribute('aria-label')).toBe('أدوات');
  });
});

describe('R2/15 (جولة الإصلاح 31/12/2026): الصف يلتف حين يكبر الخط عنه فلا يخرج زر التبديل من الشاشة', () => {
  it('the row wraps only under the rem threshold, and the month group then takes its own line', async () => {
    const { readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const css = readFileSync(join(__dirname, 'ToolRow.css'), 'utf8');
    const row = css.split('\n.mds-tool-row {')[1]?.split('}')[0] ?? '';
    expect(row).toContain('flex-wrap: wrap');
    expect(row).toContain('container-type: inline-size');
    expect(css).toMatch(/@container \(max-width: 13rem\) \{\s*\.mds-tool-row-start \{\s*flex: 1 0 100%;/);
  });
});
