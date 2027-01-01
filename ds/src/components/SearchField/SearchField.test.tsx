import { render, fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { SearchField } from './SearchField';
import { SearchFieldStates } from './SearchField.states';

describe('SearchField (ADDENDUM §1.1)', () => {
  it('is a role=searchbox named by label with the section placeholder (§1.1-7,8)', () => {
    const { container } = render(
      <SearchField label="ابحث في الطلبات" placeholder="ابحث في الطلبات" />,
    );
    const box = container.querySelector('[role="searchbox"]') as HTMLElement;
    expect(box).not.toBeNull();
    expect(box.getAttribute('aria-label')).toBe('ابحث في الطلبات');
    expect((box as HTMLInputElement).placeholder).toBe('ابحث في الطلبات');
    expect(box.getAttribute('enterkeyhint')).toBe('search');
    expect(SearchFieldStates).toContain('default');
  });

  it('height size.search, r-full, the 16px input against iOS zoom (ق1, ق4, 27.5)', () => {
    const css = readFileSync(join(__dirname, 'SearchField.css'), 'utf8');
    expect(css).toContain('--mds-size-search');
    expect(css).toContain('--mds-radius-full');
    expect(css).toContain('--mds-type-body-size');
  });

  it('the clear button exists ONLY with text and carries «امسح البحث» (ق2, §1.1-7)', () => {
    const { container, rerender } = render(
      <SearchField label="ابحث في الطلبات" value="" onChange={() => {}} />,
    );
    expect(container.querySelector('.mds-search-field-clear')).toBeNull();
    rerender(<SearchField label="ابحث في الطلبات" value="سلمى" onChange={() => {}} />);
    const clear = container.querySelector('.mds-search-field-clear') as HTMLElement;
    expect(clear).not.toBeNull();
    expect(clear.getAttribute('aria-label')).toBe(ar['sr.clearSearch'].text);
  });

  it('clearing resets the query through onChange (§1.1-2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <SearchField label="ابحث في الطلبات" value="سلمى" onChange={onChange} />,
    );
    const clear = container.querySelector('.mds-search-field-clear') as HTMLElement;
    fireEvent.pointerDown(clear);
    fireEvent.pointerUp(clear);
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('no error state exists (§1.1-4) — the disabled form keeps text readable', () => {
    const { container } = render(<SearchField label="ابحث في الطلبات" disabled />);
    expect(container.querySelector('.mds-search-field--disabled')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'SearchField.css'), 'utf8');
    expect(css).toContain('--mds-color-disabled-fg');
  });
});

describe('MICRO-ADMIN: results under the field', () => {
  const groups = [
    { label: 'أشخاص', items: [{ value: 'p1', label: 'سامر' }] },
    { label: 'حجوزات', items: [{ value: 'b1', label: 'الحجز 20931' }, { value: 'b2', label: 'الحجز 20944' }] },
  ];
  const setup = (over = {}) => {
    const onSelect = vi.fn();
    const onDismiss = vi.fn();
    render(<SearchField label="ابحث" value="209" results={{ label: 'نتائج البحث', groups, onSelect, onDismiss, ...over }} />);
    return { input: screen.getByRole('combobox'), onSelect, onDismiss };
  };
  it('without results it stays a searchbox', () => {
    render(<SearchField label="ابحث" />);
    expect(screen.getByRole('searchbox').hasAttribute('aria-expanded')).toBe(false);
  });
  it('Enter takes the first; the arrows walk across the groups and wrap', () => {
    const { input, onSelect } = setup();
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelect).toHaveBeenLastCalledWith('p1');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input.getAttribute('aria-activedescendant')).toBe(screen.getAllByRole('option')[1]!.id);
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelect).toHaveBeenLastCalledWith('b1');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelect).toHaveBeenLastCalledWith('p1');
  });
  it('Escape and a press outside dismiss; a press inside does not', () => {
    const { input, onDismiss } = setup();
    fireEvent.pointerDown(screen.getAllByRole('option')[0]!);
    expect(onDismiss).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: 'Escape' });
    fireEvent.pointerDown(document.body);
    expect(onDismiss).toHaveBeenCalledTimes(2);
  });
  it('a message stands alone, and Enter opens nothing', () => {
    const { input, onSelect } = setup({ message: 'لا نتائج.' });
    expect(screen.getByRole('status').textContent).toBe('لا نتائج.');
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelect).not.toHaveBeenCalled();
  });
  it('inline results follow the field, never float inside it', () => {
    setup({ placement: 'inline' });
    const list = document.querySelector('.mds-search-results--inline')!;
    expect(list.closest('.mds-search-field')).toBeNull();
    expect(list.previousElementSibling!.className).toContain('mds-search-field');
  });
});

describe('SearchField clear button disabled (BRIEF 23.2 — ds-states sweep, agent 4)', () => {
  it('the clear button dims to disabled-fg with no press feedback when disabled', () => {
    const css = readFileSync(join(__dirname, 'SearchField.css'), 'utf8');
    const rule = css.match(/\.mds-search-field-clear:disabled\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('color: var(--mds-color-disabled-fg)');
    const feedback = css.match(/\.mds-search-field-clear:disabled:active,\s*\.mds-search-field-clear:disabled\.mds-search-field-clear--pressed\s*\{[^}]*\}/)?.[0] ?? '';
    expect(feedback).toContain('background: transparent');
  });
});

describe('SearchField disabled (lib-review R2/18 — one disabled look for the fields)', () => {
  it('the disabled pill takes the grey pair of TextField (disabled-bg fill and border), not a dimmed white pill', () => {
    const css = readFileSync(join(__dirname, 'SearchField.css'), 'utf8');
    const rule = css.match(/\.mds-search-field--disabled\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('background-color: var(--mds-color-disabled-bg)');
    expect(rule).toContain('border-color: var(--mds-color-disabled-bg)');
  });
});
