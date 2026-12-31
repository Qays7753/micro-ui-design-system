import { fireEvent, render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DebtIcon, NavDeliveryIcon, OrderIcon } from '../../icons';
import { Money } from '../Money/index';
import { StatusBadge } from '../StatusBadge/index';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { MoneyInIcon, MoneyOutIcon } from '../../icons';
import { LinkedObjects } from './LinkedObjects';
import { LinkedObjectsStates } from './LinkedObjects.states';
import type { LinkedObject } from './LinkedObjects.types';

const LINKED: LinkedObject[] = [
  {
    value: 'd1',
    mode: 'delivery',
    leading: <NavDeliveryIcon size={16} />,
    label: 'توصيل · عرض سعر وصل',
    trailing: <StatusBadge tone="waiting" label="بانتظارك" />,
  },
  {
    value: 'debt1',
    mode: 'debt',
    leading: <DebtIcon size={16} />,
    label: <>دين · لك <Money value="45" /></>,
    trailing: <StatusBadge tone="info" label="مؤكد" />,
  },
];

const TYPES = [
  { value: 'movement', label: 'حركة' },
  { value: 'debt', label: 'دين' },
  { value: 'delivery', label: 'توصيل' },
];

const CANDIDATES: LinkedObject[] = [
  { value: 'm1', mode: 'movement', leading: <OrderIcon size={16} />, label: 'حركة · دفعة نقدية' },
  { value: 'm2', mode: 'movement', leading: <OrderIcon size={16} />, label: 'حركة · تحويل للصندوق' },
  { value: 'debt2', mode: 'debt', leading: <DebtIcon size={16} />, label: 'دين · عليك 20' },
  { value: 'd2', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · طلب مسار' },
  { value: 'd3', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · مهمة ثانية' },
  { value: 'd4', mode: 'delivery', leading: <NavDeliveryIcon size={16} />, label: 'توصيل · مهمة ثالثة' },
];

function pointerDown(el: Element) {
  fireEvent.pointerDown(el, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
}
function pointerUp(el: Element) {
  fireEvent.pointerUp(el, { pointerId: 1, clientX: 10, clientY: 10 });
}

describe('LinkedObjects (BATCH2-SPECS-ADDENDUM §3.6)', () => {
  afterEach(() => cleanup());

  it('sm: the chips row — role=list named «مرتبط بـ», chips role=link (§3.6-2/7)', () => {
    const { container } = render(<LinkedObjects items={LINKED} />);
    const list = container.querySelector('.mds-linked-scroll');
    expect(list?.getAttribute('role')).toBe('list');
    expect(list?.getAttribute('aria-label')).toBe('مرتبط بـ');
    const chips = container.querySelectorAll('.mds-linked-chip');
    expect(chips.length).toBe(2);
    expect(chips[0].getAttribute('role')).toBe('link');
    expect(chips[0].getAttribute('aria-label')).toBe('توصيل · عرض سعر وصل');
    expect(chips[0].querySelector('.mds-linked-chip-icon svg')).not.toBeNull();
    expect(LinkedObjectsStates).toContain('default');
  });

  it('sm: NO links — nothing renders at all (§3.6-4)', () => {
    const { container } = render(<LinkedObjects items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('every chip OPENS its object — onPress with the item (criterion 2)', () => {
    const onPress = vi.fn();
    const { container } = render(<LinkedObjects items={LINKED} onPress={onPress} />);
    const chip = container.querySelectorAll('.mds-linked-chip')[1];
    pointerDown(chip);
    pointerUp(chip);
    expect(onPress).toHaveBeenCalledWith(LINKED[1]);
  });

  it('md: the «مرتبط بـ» Section with row-plain rows and the StatusBadge at the end (§3.6-2)', () => {
    const { container } = render(<LinkedObjects items={LINKED} size="md" />);
    expect(container.querySelector('.mds-section')?.textContent).toContain('مرتبط بـ');
    const rows = container.querySelectorAll('.mds-linked-row');
    expect(rows.length).toBe(2);
    expect(rows[0].querySelector('.mds-linked-row-status .mds-status-badge')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'LinkedObjects.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-row-plain)');
  });

  it('md: NO links — the button rides ALONE (§3.6-4)', () => {
    const { container } = render(<LinkedObjects items={[]} size="md" />);
    expect(container.querySelector('.mds-section')).toBeNull();
    expect(container.querySelectorAll('.mds-linked-row').length).toBe(0);
    const button = container.querySelector('button.mds-button');
    expect(button).not.toBeNull();
    expect(button?.textContent).toContain('إضافة ارتباط');
  });

  it('the link button is secondary with the link icon and NO «+» (§3.6-2, criterion 1)', () => {
    const { container } = render(<LinkedObjects items={LINKED} size="md" />);
    const button = container.querySelector('button.mds-button')!;
    expect(button.textContent).not.toContain('+');
    expect(button.querySelector('svg')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'LinkedObjects.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-chip)');
    expect(css).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(css).toContain('border-radius: var(--mds-radius-full)');
  });

  it('the link sheet: types + candidates; a choice LINKS and closes (§3.6-2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <LinkedObjects items={LINKED} size="md" types={TYPES} linkable={CANDIDATES} onChange={onChange} />,
    );
    const button = container.querySelector('button.mds-button')!;
    pointerDown(button);
    pointerUp(button);
    const sheet = container.querySelector('.mds-linked-sheet');
    expect(sheet).not.toBeNull();
    // The segments of the allowed types ride the SegmentedControl.
    expect(sheet?.querySelectorAll('.mds-segmented-segment').length).toBe(3);
    // The candidates list under the DEFAULT segment (movement — the first
    // type): its two rows; the already-linked ones marked.
    const candidates = sheet?.querySelectorAll('.mds-linked-candidate');
    expect(candidates?.length).toBe(2);
    // Choosing links: onChange with the appended item, the sheet closes.
    pointerDown(candidates![1]);
    pointerUp(candidates![1]);
    expect(onChange).toHaveBeenCalledTimes(1);
    const next = onChange.mock.calls[0][0] as LinkedObject[];
    expect(next.length).toBe(3);
    expect(next[2].value).toBe('m2');
    expect(container.querySelector('.mds-linked-sheet')).toBeNull();
  });

  it('the segment filters the candidates by mode; the search by text (§3.6-2)', () => {
    const { container } = render(
      <LinkedObjects items={LINKED} size="md" types={TYPES} linkable={CANDIDATES} />,
    );
    const button = container.querySelector('button.mds-button')!;
    pointerDown(button);
    pointerUp(button);
    // Default segment = the first type (movement): 2 rows.
    let rows = container.querySelectorAll('.mds-linked-candidate');
    expect(rows.length).toBe(2);
    // Switch to debt: 1 row.
    const segments = container.querySelectorAll('.mds-segmented-segment');
    pointerDown(segments[1]);
    pointerUp(segments[1]);
    rows = container.querySelectorAll('.mds-linked-candidate');
    expect(rows.length).toBe(1);
    expect(rows[0].textContent).toContain('دين');
  });

  it('a LONG PRESS on a linked row opens the actions menu; «افصل الربط» unlinks (§3.6-2)', () => {
    vi.useFakeTimers();
    try {
      const onChange = vi.fn();
      const { container } = render(
        <LinkedObjects items={LINKED} size="md" onChange={onChange} />,
      );
      const row = container.querySelectorAll('.mds-linked-row')[0];
      fireEvent.pointerDown(row, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
      vi.advanceTimersByTime(520);
      fireEvent.pointerUp(row, { pointerId: 1, clientX: 10, clientY: 10 });
      const menuRow = container.querySelector('.mds-linked-menu-row');
      expect(menuRow).not.toBeNull();
      expect(menuRow?.textContent).toBe('إلغاء الارتباط');
      const css = readFileSync(join(__dirname, 'LinkedObjects.css'), 'utf8');
      expect(css).toContain('color: var(--mds-color-status-problem-fg)');
      fireEvent.click(menuRow!);
      expect(onChange).toHaveBeenCalledTimes(1);
      const next = onChange.mock.calls[0][0] as LinkedObject[];
      expect(next.length).toBe(1);
      expect(next[0].value).toBe('debt1');
    } finally {
      vi.useRealTimers();
    }
  });

  it('amounts ride Money nodes inside the titles (§3.6-6)', () => {
    const { container } = render(<LinkedObjects items={LINKED} />);
    expect(container.querySelector('.mds-money')).not.toBeNull();
  });

  it('DIAGNOSIS 325 (D10): the chip never clips an amount — no fixed cap, the words wrap, no «…»', () => {
    // The defect (lab, 360): the 200 cap with a nowrap «…» label cut
    // «حركة · تحصيل 35.000 د» (144px of label in 138px) at 100%, and by
    // 86px at 200%. The label is the host's (D11): the chip gives way.
    const css = readFileSync(join(__dirname, 'LinkedObjects.css'), 'utf8');
    const chip = css.split('.mds-linked-chip {')[1]?.split('}')[0] ?? '';
    const label = css.split('.mds-linked-chip-label {')[1]?.split('}')[0] ?? '';
    expect(chip).not.toContain('size-chip-max-width');
    expect(chip).toContain('max-width: 100%');
    expect(label).toContain('white-space: normal');
    expect(label).not.toContain('text-overflow: ellipsis');
    expect(label).not.toContain('white-space: nowrap');
    // the amount node rides the chip whole, after its title
    const { container } = render(<LinkedObjects items={LINKED} />);
    const chipLabel = container.querySelector('.mds-linked-chip-label .mds-money');
    expect(chipLabel).not.toBeNull();
    const labelText = chipLabel?.closest('.mds-linked-chip-label')?.textContent ?? '';
    expect(labelText).toContain('دين · لك');
    expect(labelText).toContain('45');
  });

  it('a new link appears with duration.sm; reduced motion stops it (§3.6-5, 23.14, A8/F5.6)', () => {
    const css = readFileSync(join(__dirname, 'LinkedObjects.css'), 'utf8');
    expect(css).toContain('mds-linked-fade');
    expect(css).toContain('var(--mds-motion-duration-sm)');
    expect(css).toContain('prefers-reduced-motion: reduce');
  });
});


describe('LinkedObjects القرار 85 (§3/§6)', () => {
  it('a linked movement rides its circle at 20 in the meaning color — gray shape when hidden', () => {
    const items = [
      { value: 'm1', leading: <MoneyInIcon size={20} />, direction: 'in' as const, label: 'حركة · تحصيل' },
      { value: 'm2', leading: <MoneyOutIcon size={20} />, direction: 'out' as const, label: 'حركة · سداد' },
    ];
    const { container } = render(<LinkedObjects items={items} />);
    expect(container.querySelector('.mds-linked-chip--in')).not.toBeNull();
    expect(container.querySelector('.mds-linked-chip--out')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'LinkedObjects.css'), 'utf8');
    expect(css).toMatch(/--in \.mds-linked-chip-icon,\n\.mds-linked-row--in \.mds-linked-row-icon\s*\{[^}]*--mds-role-money-in/s);
    // §6: with the amounts hidden the circles keep their gray shape
    const { container: hidden } = render(
      <AmountVisibilityProvider hidden>
        <LinkedObjects items={items} />
      </AmountVisibilityProvider>,
    );
    expect(hidden.querySelector('.mds-linked-chip--in')).toBeNull();
  });
});
