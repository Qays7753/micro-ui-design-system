import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { keyPlace } from '../../lib/key-place';
import { AdminFrame } from './AdminFrame';
import type { AdminFrameProps } from './AdminFrame.types';

const groups = [
  [
    { value: 'home', label: 'نظرة عامة', icon: <i /> },
    { value: 'queue', label: 'بانتظارك', icon: <i />, count: '7' },
  ],
  [{ value: 'faults', label: 'الأعطال', icon: <i />, dot: true }],
];
const setup = (props: Partial<AdminFrameProps> = {}) => {
  const onChange = vi.fn();
  const onSearch = vi.fn();
  render(
    <AdminFrame label="إدارة مايكرو" brand="م" groups={groups} value="queue" onChange={onChange} title="بانتظارك" search={<input aria-label="بحث" />} onSearch={onSearch} searchLabel="ابحث في اللوحة" menuCount="7" {...props}>
      <textarea aria-label="سبب" />
    </AdminFrame>,
  );
  return { onChange, onSearch };
};

describe('AdminFrame (MICRO-ADMIN)', () => {
  it('marks the current page and reads its count', () => {
    setup();
    const current = document.querySelector('[aria-current="page"]')!;
    expect(current.textContent).toContain('بانتظارك');
    expect(current.textContent).toContain('7');
    expect(document.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
  });

  it('at a large font the page title starts after the part of the count badge that passes the menu button (D10)', () => {
    /* measured in the lab at 360 and 200%: the button [287, 335], the badge
       [271, 335], the title [75, 283] — 12px of the title ran under the badge */
    const boxes: Record<string, [number, number]> = {
      'mds-admin-frame-menu': [287, 335],
      'mds-admin-frame-count': [271, 335],
      'mds-admin-frame-title': [75, 283],
    };
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const key = Object.keys(boxes).find((name) => this.classList.contains(name)) ?? '';
      const [left, right] = boxes[key] ?? [0, 0];
      return { left, right, width: right - left, height: 0, top: 0, bottom: 0, x: left, y: 0, toJSON: () => ({}) } as DOMRect;
    });
    setup({ menuCount: '100+' });
    expect((document.querySelector('.mds-admin-frame-phone') as HTMLElement).style.getPropertyValue('--mds-admin-frame-badge-over')).toBe('16px');
  });

  it('at 100% the count badge stays inside the menu button and nothing is reserved', () => {
    /* measured at 360 and 100%: the badge [299, 335] inside the button [287, 335] */
    const boxes: Record<string, [number, number]> = {
      'mds-admin-frame-menu': [287, 335],
      'mds-admin-frame-count': [299, 335],
      'mds-admin-frame-title': [75, 283],
    };
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      const key = Object.keys(boxes).find((name) => this.classList.contains(name)) ?? '';
      const [left, right] = boxes[key] ?? [0, 0];
      return { left, right, width: right - left, height: 0, top: 0, bottom: 0, x: left, y: 0, toJSON: () => ({}) } as DOMRect;
    });
    setup({ menuCount: '100+' });
    expect((document.querySelector('.mds-admin-frame-phone') as HTMLElement).style.getPropertyValue('--mds-admin-frame-badge-over')).toBe('0px');
  });

  it('keeps «100+» in its own direction', () => {
    setup({ groups: [[{ value: 'queue', label: 'بانتظارك', icon: <i />, count: '100+' }]] });
    expect(screen.getByText('100+').getAttribute('dir')).toBe('ltr');
  });

  it('a new fault is told in words, not by the dot alone', () => {
    setup();
    expect(screen.getByRole('button', { name: /الأعطال.*فيه جديد/ })).not.toBeNull();
  });

  it('changes page by press', () => {
    const { onChange } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'نظرة عامة' }));
    expect(onChange).toHaveBeenCalledWith('home');
  });

  it('the phone menu tells the count, and `back` takes its place', () => {
    setup();
    expect(screen.getByRole('button', { name: 'القائمة، 7 بانتظارك' })).not.toBeNull();
    const onPress = vi.fn();
    setup({ back: { label: 'رجوع', onPress } });
    fireEvent.click(screen.getByRole('button', { name: 'رجوع' }), { detail: 0 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('the key at / focuses the search on an Arabic board, never while typing', () => {
    setup();
    fireEvent.keyDown(document.body, { code: 'Slash', key: 'ظ' });
    expect(document.activeElement).toBe(screen.getByLabelText('بحث'));
    const field = screen.getByLabelText('سبب');
    field.focus();
    fireEvent.keyDown(field, { code: 'Slash', key: '/' });
    expect(document.activeElement).toBe(field);
  });
});

describe('keyPlace', () => {
  const press = (init: KeyboardEventInit) => keyPlace(new KeyboardEvent('keydown', init));
  it('reads the place, not the letter', () => {
    expect(press({ code: 'KeyJ', key: 'ت' })).toBe('KeyJ');
    expect(press({ code: 'KeyM', key: 'j' })).toBe('KeyM');
  });
  it('is silent with a modifier and while a window is open', () => {
    expect(press({ code: 'KeyJ', ctrlKey: true })).toBe('');
    expect(press({ code: 'KeyJ', shiftKey: true })).toBe('');
    const sheet = document.createElement('div');
    sheet.setAttribute('aria-modal', 'true');
    document.body.append(sheet);
    expect(press({ code: 'KeyJ' })).toBe('');
    sheet.remove();
  });
});
