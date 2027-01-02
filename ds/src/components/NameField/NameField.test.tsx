/**
 * NameField tests — MANAGE-COMPONENTS-SPECS §2.3 item 9.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NameField } from './NameField';
import type { NameSuggestion } from './NameField.types';

const SUGGESTIONS: NameSuggestion[] = [
  { value: 'سلمى الحوراني', caption: 'بقي 25.000 د' },
  { value: 'سامر عودة', caption: 'بقي 4.500 د' },
  { value: 'أحمد الخطيب' },
  { value: 'سلمى وباء' },
  { value: 'ورشة الياسمين' },
  { value: 'سلمانية للقماش' },
];

function Harness(props: { suggestions?: NameSuggestion[]; onSelect?: (v: string) => void }) {
  const [value, setValue] = useState('');
  return (
    <NameField
      label="العميل"
      value={value}
      onChange={setValue}
      suggestions={props.suggestions ?? SUGGESTIONS}
      onSelect={props.onSelect}
    />
  );
}

afterEach(cleanup);

describe('NameField', () => {
  it('ق1: typing «احمد» surfaces «أحمد»', () => {
    render(<Harness />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'احمد' } });
    expect(screen.getByRole('option', { name: 'أحمد الخطيب' })).toBeTruthy();
  });

  it('ق1: typing «سلمي» surfaces «سلمى»', () => {
    render(<Harness />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'سلمي' } });
    const names = screen.getAllByRole('option').map((o) => o.textContent);
    expect(names.some((n) => n?.includes('سلمى الحوراني'))).toBe(true);
    expect(names.some((n) => n?.includes('سلمى وباء'))).toBe(true);
  });

  it('ق2: the list is in the flow — never absolute or fixed', () => {
    render(<Harness />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    const list = document.querySelector('.mds-name-field-list') as HTMLElement;
    expect(list).toBeTruthy();
    const st = getComputedStyle(list);
    expect(st.position === 'absolute' || st.position === 'fixed').toBe(false);
  });

  it('ق3: six matches show five rows', () => {
    const six = [...SUGGESTIONS, { value: 'سليمان للتجارة' }];
    render(<Harness suggestions={six} />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    expect(screen.getAllByRole('option').length).toBe(5);
  });

  it('the selection sets the value, closes the list, and reports onSelect', () => {
    const onSelect = vi.fn();
    render(<Harness onSelect={onSelect} />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    // The option's accessible name carries its caption too — match loosely.
    fireEvent.click(screen.getByRole('option', { name: /سامر عودة/ }));
    expect(onSelect).toHaveBeenCalledWith('سامر عودة');
    expect((input as HTMLInputElement).value).toBe('سامر عودة');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('no match renders no list; a free text is accepted (ق4)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <NameField label="العميل" value="ز" onChange={onChange} suggestions={SUGGESTIONS} />,
    );
    fireEvent.focus(screen.getByRole('combobox'));
    expect(container.querySelector('.mds-name-field-list')).toBeNull();
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'اسم غير موجود' } });
    expect(onChange).toHaveBeenLastCalledWith('اسم غير موجود');
  });

  it('an error closes the list', () => {
    const { container } = render(
      <NameField label="العميل" value="" onChange={() => {}} suggestions={SUGGESTIONS} error="الاسم مطلوب." />,
    );
    fireEvent.focus(screen.getByRole('combobox'));
    expect(container.querySelector('.mds-name-field-list')).toBeNull();
    expect(screen.getByRole('alert').textContent).toContain('الاسم مطلوب');
  });
});

describe('NameField border (lib-review R2/19 — one border for every field)', () => {
  it("the input's border is the TextField pair, not the lighter hairline", () => {
    const css = readFileSync(join(__dirname, 'NameField.css'), 'utf8');
    const rule = css.match(/\.mds-name-field-input\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('border: var(--mds-border-field) solid var(--mds-color-border-field)');
    expect(rule).not.toContain('solid var(--mds-color-surface-edge)');
  });
});

describe('NameField suggestions count (إصلاح 14 — correct Arabic plural, 24.8)', () => {
  it('the polite count is pluralAr with the suggestions noun — «اقتراح واحد» not «1 اقتراحات»', () => {
    const src = readFileSync(join(__dirname, 'NameField.tsx'), 'utf8');
    expect(src).toContain("pluralAr(rows.length, pluralNouns.suggestions)");
    expect(src).not.toContain("t('sr.suggestions'");
    // The dictionary carries the six plural forms.
    const ar = readFileSync(join(__dirname, '../../i18n/ar.ts'), 'utf8');
    expect(ar).toContain("suggestions: { zero: 'لا اقتراحات', one: 'اقتراح واحد', two: 'اقتراحان', few: 'اقتراحات', many: 'اقتراحًا' }");
  });
});
