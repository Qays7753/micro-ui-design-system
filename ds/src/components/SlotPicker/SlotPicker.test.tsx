import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ar } from '../../i18n/ar';
import { SlotPicker } from './SlotPicker';

const GROUPS = [
  { label: 'صباحاً', slots: ['9:00 ص', '10:30 ص', '11:00 ص'], disabled: ['10:30 ص'] },
  { label: 'مساءً', slots: ['4:00 م', '5:30 م', '6:00 م'] },
];

describe('SlotPicker (BATCH2-SPECS §3.6)', () => {
  it('renders the labelled groups as radiogroups', () => {
    render(<SlotPicker items={GROUPS} value="" onChange={() => {}} />);
    expect(screen.getByRole('radiogroup', { name: 'صباحاً' })).not.toBeNull();
    expect(screen.getByRole('radiogroup', { name: 'مساءً' })).not.toBeNull();
    expect(screen.getAllByRole('radio').length).toBe(6);
  });

  it('ع4: the slot digits ride the isolation alone and the ص/م letter stays OUTSIDE it', () => {
    render(<SlotPicker items={GROUPS} value="" onChange={() => {}} />);
    const chip = screen.getByRole('radio', { name: '9:00 ص' }) as HTMLElement;
    // the chip still reads «9:00 ص» but only «9:00» sits inside the bdi
    const bdi = chip.querySelector('bdi[dir="ltr"]') as HTMLElement;
    expect(bdi).not.toBeNull();
    expect(bdi.textContent).toBe('9:00');
    expect(chip.textContent).toBe('9:00 ص');
  });

  it('الفراغ الضائع: the whole label sits in ONE element inside the flex button', () => {
    render(<SlotPicker items={GROUPS} value="" onChange={() => {}} />);
    const chip = screen.getByRole('radio', { name: '9:00 ص' }) as HTMLElement;
    const bdi = chip.querySelector('bdi[dir="ltr"]') as HTMLElement;
    // the button is a flex container: a raw text node beside the bdi becomes
    // its own flex item and its leading space collapses («9:00ص»). The fix
    // wraps the whole text (bdi + letter) in ONE element so inline
    // whitespace processing survives. The live gap itself is measured in
    // scripts-local/a4r4-probe-time-gap.py on both engines at 360/320.
    const holder = bdi.parentElement as HTMLElement;
    expect(holder.tagName).toBe('SPAN');
    expect(holder.className).toBe('mds-slot-picker-slot-label');
    // the holder is a DIRECT child of the flex button — no raw text nodes
    // ride the button itself
    expect(holder.parentElement).toBe(chip);
    expect(holder.textContent).toBe('9:00 ص');
  });

  it('at most one selected slot (ق2)', () => {
    render(<SlotPicker items={GROUPS} value="4:00 م" onChange={() => {}} />);
    expect(document.querySelectorAll('[aria-checked="true"]').length).toBe(1);
  });

  it('unavailable slots are disabled with the aria note (§3.6 item 7)', () => {
    render(<SlotPicker items={GROUPS} value="" onChange={() => {}} />);
    const chip = screen.getByRole('radio', { name: `10:30 ص ${ar['sr.slotUnavailable'].text}` });
    expect((chip as HTMLButtonElement).disabled).toBe(true);
  });

  it('pressing a slot fires onChange once with its value', () => {
    let picked = '';
    render(<SlotPicker items={GROUPS} value="" onChange={(s) => { picked = s; }} />);
    fireEvent.click(screen.getByRole('radio', { name: '5:30 م' }));
    expect(picked).toBe('5:30 م');
  });

  it('no slots at all renders the EmptyState with no button (§3.6 item 4)', () => {
    const { container } = render(<SlotPicker items={[{ label: 'صباحاً', slots: [] }]} value="" onChange={() => {}} />);
    expect(screen.getByText(ar['slot.empty'].text)).not.toBeNull();
    expect(container.querySelector('button')).toBeNull();
  });

  it('loading keeps the group labels with skeleton chips', () => {
    const { container } = render(<SlotPicker items={GROUPS} value="" onChange={() => {}} state="loading" />);
    expect(screen.getByText('صباحاً')).not.toBeNull();
    expect(container.querySelectorAll('.mds-skeleton').length).toBeGreaterThanOrEqual(6);
    expect(container.querySelector('.mds-slot-picker-grid[role="radiogroup"]')).toBeNull();
  });
});

describe('R1/15 وR2/18: المحجوز خلفية رمادية بلا حد غامق', () => {
  it('the disabled slot carries the approved grey with its own border, not the dark one', () => {
    const css = readFileSync(join(__dirname, 'SlotPicker.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const i = css.lastIndexOf('.mds-slot-picker-slot:disabled {');
    const body = css.slice(css.indexOf('{', i) + 1, css.indexOf('}', i));
    expect(body).toContain('background-color: var(--mds-color-disabled-bg);');
    expect(body).toContain('border-color: var(--mds-color-disabled-bg);');
  });
});
