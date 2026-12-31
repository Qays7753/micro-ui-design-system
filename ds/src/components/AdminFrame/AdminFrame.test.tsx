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
