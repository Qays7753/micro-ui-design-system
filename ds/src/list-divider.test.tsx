import { render, cleanup } from '@testing-library/react';
import { describe, expect, it, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AgendaList } from './components/AgendaList/index';
import { BalanceRow } from './components/BalanceRow/index';
import { LedgerRow } from './components/LedgerRow/index';
import { LineItemRow } from './components/LineItemRow/index';
import { MovementRow } from './components/MovementRow/index';
import { ObjectRow } from './components/ObjectRow/index';
import { OrderRow } from './components/OrderRow/index';
import { TransferRow } from './components/TransferRow/index';

afterEach(cleanup);

/** Lazy stylesheet reads — a missing rule FAILS the test that pins it
 * (never a collection error that hides which contract broke). */
const dividerCss = () => readFileSync(join(__dirname, 'list-divider.css'), 'utf8');
const cssOf = (rel: string) => readFileSync(join(__dirname, 'components', rel), 'utf8');

/**
 * list-divider.test.tsx — القرار 78(ج) (19/12/2026، بعد مراجعة 0.17.5 على
 * هاتف المالك): the thin inner line between the rows of EVERY list
 * component in the library — «لا في Surface density="list" وحده».
 *
 * The shared rule lives in list-divider.css (the styles.css entry beside
 * isolate/card-shell): `[data-ds-row] + [data-ds-row]::before` — the
 * SAME 75أ contract (border.hairline in color.line-table, after the
 * row's lead via --mds-row-divider-lead, nothing after the last row).
 * Each list row component carries the marker and its OWN lead; this
 * suite pins BOTH per component — the breaking evidence of the round
 * (before 78ج the rule existed ONLY under `.mds-surface--list`).
 */
describe('الخط الرفيع بين الصفوف — القرار 78ج (كل مكوّن قائمة، لا السطح وحده)', () => {
  it('the shared rule: hairline line-table between every consecutive data-ds-row pair — the whole library, any host', () => {
    const divider = dividerCss();
    // the contract's own node, verbatim — no Surface selector in sight
    expect(divider).toContain('[data-ds-row] + [data-ds-row]::before');
    expect(divider).toContain('var(--mds-border-hairline) solid var(--mds-color-line-table)');
    expect(divider).toContain('var(--mds-layout-row-padding-inline) + var(--mds-row-divider-lead, 0px)');
    // nothing above the first row and nothing after the last: the line
    // rides the SECOND row of each pair alone
    expect(divider).not.toContain('.mds-surface--list');
    // the styles.css entry ships it to every app
    const entry = readFileSync(join(__dirname, 'styles.css'), 'utf8');
    expect(entry).toContain("@import './list-divider.css'");
    // the marker's own position rule (the ::before's containing block)
    expect(divider).toContain('[data-ds-row] + [data-ds-row] {');
    expect(divider).toContain('position: relative');
  });

  it('ObjectRow: the bare-list rows carry the marker and the mark/icon lead composition', () => {
    const { container } = render(
      <div>
        <ObjectRow label="سلمى الحوراني" caption="فستان سهرة" leading={<span />} value="10:00" />
        <ObjectRow label="ورشة الياسمين" caption="تنقيح" leading={<span />} value="11:00" />
      </div>,
    );
    const rows = [...container.querySelectorAll('[data-ds-row]')];
    expect(rows).toHaveLength(2);
    const css = cssOf('ObjectRow/ObjectRow.css');
    expect(css).toContain('var(--mds-layout-row-divider-inset-44) + var(--mds-layout-row-gap)');
    expect(css).toContain('var(--mds-layout-row-divider-inset-20) + var(--mds-layout-row-gap)');
  });

  it('OrderRow: the rows carry the marker and the entity-64 lead composition', () => {
    const { container } = render(
      <div>
        <OrderRow label="سلمى الحوراني" caption={['فستان سهرة', { label: 'المدفوع', money: 10 }]} />
        <OrderRow label="أبو خالد" caption={['طلب ثانٍ', { label: 'المدفوع', money: 5 }]} />
      </div>,
    );
    expect(container.querySelectorAll('[data-ds-row]')).toHaveLength(2);
    const css = cssOf('OrderRow/OrderRow.css');
    expect(css).toContain('calc(var(--mds-size-entity-64) + var(--mds-layout-row-gap))');
  });

  it('MovementRow: the rows carry the marker and the circle-40/mark lead pair (MICRO-R7 06-rows §1)', () => {
    const { container } = render(
      <div>
        <MovementRow label="أبو محمد" value="2500" direction="in" time="10:42" />
        <MovementRow label="ورشة الياسمين" value="1200" direction="out" time="11:05" />
      </div>,
    );
    expect(container.querySelectorAll('[data-ds-row]')).toHaveLength(2);
    // MICRO-R7 (06-rows): the leads moved to their ONE owner ObjectRow.css
    // — the circle 40 (mds-object-row--circle) and the A7 mark
    // (mds-object-row--mark); the row's own CSS carries neither twin.
    const css = cssOf('ObjectRow/ObjectRow.css');
    expect(css).toContain('var(--mds-layout-row-divider-inset-40) + var(--mds-layout-row-gap)');
    expect(css).toContain('var(--mds-layout-row-divider-inset-44) + var(--mds-layout-row-gap)');
    const rowCss = cssOf('MovementRow/MovementRow.css');
    expect(rowCss).not.toContain('mds-row-divider-lead');
  });

  it('BalanceRow: the rows carry the marker and the 44 lead (MICRO-R7 06-rows §3)', () => {
    const { container } = render(
      <div>
        <BalanceRow label="سلمى الحوراني" amount="2500" mark="س" />
        <BalanceRow label="أبو خالد" amount="1200" mark="خ" />
      </div>,
    );
    expect(container.querySelectorAll('[data-ds-row]')).toHaveLength(2);
    // MICRO-R7 (06-rows): the mark lead rides the shared --mark class in
    // ObjectRow.css (the one owner); the row's own CSS carries no twin.
    const css = cssOf('ObjectRow/ObjectRow.css');
    expect(css).toContain('var(--mds-layout-row-divider-inset-44) + var(--mds-layout-row-gap)');
    expect(cssOf('BalanceRow/BalanceRow.css')).not.toContain('mds-row-divider-lead');
  });

  it('LedgerRow: the rows carry the marker and the lead composition', () => {
    const { container } = render(
      <div>
        <LedgerRow label="بيع" caption={['ن']} amount={{ value: 25, direction: 'in' }} />
        <LedgerRow label="طلب" caption={['ن']} amount={{ value: 12, direction: 'out' }} />
      </div>,
    );
    expect(container.querySelectorAll('[data-ds-row]')).toHaveLength(2);
    expect(cssOf('LedgerRow/LedgerRow.css')).toContain('mds-row-divider-lead');
  });

  it('TransferRow: the rows carry the marker and the circle-40/mark lead pair (MICRO-R7 06-rows §1)', () => {
    const { container } = render(
      <div>
        <TransferRow from="درج الكاش" to="الحساب" value="1200" caption="توريد" time="10:00" />
        <TransferRow from="المحفظة" to="درج الكاش" value="500" caption="سحب" time="11:00" />
      </div>,
    );
    expect(container.querySelectorAll('[data-ds-row]')).toHaveLength(2);
    // MICRO-R7 (06-rows): the leads live in ObjectRow.css alone — the
    // circle 40 and the A7 mark; the row's own CSS carries neither twin.
    const css = cssOf('ObjectRow/ObjectRow.css');
    expect(css).toContain('var(--mds-layout-row-divider-inset-40) + var(--mds-layout-row-gap)');
    const rowCss = cssOf('TransferRow/TransferRow.css');
    expect(rowCss).not.toContain('mds-row-divider-lead');
  });

  it('LineItemRow: the rows carry the marker (a bare row — the 0 lead rides the fallback)', () => {
    const { container } = render(
      <div>
        <LineItemRow label="طحين 50 كغ" quantity={2} unit="كيس" />
        <LineItemRow label="سكر 25 كغ" quantity={1} unit="كيس" />
      </div>,
    );
    expect(container.querySelectorAll('[data-ds-row]')).toHaveLength(2);
    // the fallback in the shared rule carries the bare row (0 lead):
    // the line starts at the row's own text
    expect(dividerCss()).toContain('var(--mds-row-divider-lead, 0px)');
  });

  it('AgendaList («القادمة»): the rows ride ObjectRow inside a density="list" Surface (padding once — owner, components round item 2) — the divider reaches them', () => {
    const { container } = render(
      <AgendaList
        items={[
          {
            label: 'اليوم',
            rows: [
              { label: 'سلمى الحوراني', caption: 'فستان سهرة', time: '4:00 م' },
              { label: 'ورشة الياسمين', caption: 'تنقيح', time: '5:30 م' },
            ],
          },
        ]}
      />,
    );
    // The rows are ObjectRow markers, consecutive inside the Surface.
    // جولة المكوّنات (أمر المالك، البند 2ب): الهامش مرة واحدة — حشوة
    // الصف وحدها، فالسطح density="list" (بلا حشوة جانبية) لا سطحاً
    // عادياً يضيف 16 ثانية؛ والفاصل يصل الصفوف كما كان.
    const rows = [...container.querySelectorAll('[data-ds-row]')];
    expect(rows).toHaveLength(2);
    expect(container.querySelector('.mds-surface--list')).not.toBeNull();
  });
});
