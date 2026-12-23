/**
 * ObjectRowTrailingBreaks.test.tsx — conf94 ب1-1: زر داخل صف قابل
 * للضغط (ObjectRow) — اللمسة تخدم الزر وحده لا الصف.
 *
 *  T1 لا زر داخل زر في HTML: الصف <button> والـtrailing زر فيه ⇒
 *     DOM غير صالح. الجذر يبقى عنصر النقر الوحيد، والزر الداخلي
 *     يظل <button> مستقلًا بلا توسيع (لا nested interactive).
 *  T2 الضغط على زر الـtrailing لا يطلق onPress الصف: ورقة واحدة
 *     (لمسة الزر لا تصل الصف — stopPropagation على المرحلتين).
 *  T3 ضغط باقي الصف يفتح onPress الصف كالمعتاد.
 *  T4 trailing نصي (وقت أو شارة) لا يزعج شيئًا: ضغط الصف يعمل.
 */
import { afterEach, describe, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ObjectRow } from './ObjectRow';
import { Button } from '../Button/Button';

afterEach(cleanup);

describe('conf94 ب1-1 — trailing تفاعلي داخل ObjectRow', () => {
  test('T1: لا زر داخل زر — الجذر الصف والزر الداخلي بلا تداخل عناصر تفاعلية', () => {
    render(
      <ObjectRow
        label="إيجار المحل"
        value="45.000"
        onPress={() => {}}
        trailing={<Button variant="secondary" size="sm" onPress={() => {}}>دفعت</Button>}
      />,
    );
    const row = screen.getByText('إيجار المحل').closest('[data-ds-check="object-row"]')!;
    expect(row).toBeTruthy();
    const inner = screen.getByText('دفعت').closest('button')!;
    expect(inner).toBeTruthy();
    // DOM صالح: الزر الداخلي ليس سليلًا مباشرًا لعنصر تفاعلي من نوع button
    // (الـwrapper الوسيط يعزل التداخل).
    const buttons = row.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThanOrEqual(1);
    /* conf95 ب1: الجذر div، ومنطقة الصف زر مستقل، والزر الجانبي
       شقيق خارج منطقة الصف — لا button داخل button أبدًا. */
    expect(row.tagName).toBe('DIV');
    const area = row.querySelector('button.mds-object-row-area')!;
    expect(area).toBeTruthy();
    expect(area.contains(inner)).toBe(false);
    expect(inner.closest('button')).toBe(inner);
  });

  test('T2: الضغط على زر الـtrailing لا يطلق onPress الصف', () => {
    const rowPress = vi.fn();
    const btnPress = vi.fn();
    render(
      <ObjectRow
        label="إيجار المحل"
        value="45.000"
        onPress={rowPress}
        trailing={<Button variant="secondary" size="sm" onPress={btnPress}>دفعت</Button>}
      />,
    );
    const btn = screen.getByText('دفعت').closest('button')!;
    fireEvent.pointerDown(btn, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(btn, { pointerId: 1, pointerType: 'touch' });
    expect(btnPress).toHaveBeenCalledTimes(1);
    expect(rowPress).not.toHaveBeenCalled();
  });

  test('T3: ضغط باقي الصف يفتح onPress الصف', () => {
    const rowPress = vi.fn();
    render(
      <ObjectRow
        label="إيجار المحل"
        value="45.000"
        onPress={rowPress}
        trailing={<Button variant="secondary" size="sm" onPress={() => {}}>دفعت</Button>}
      />,
    );
    /* conf95 ب1: منطقة الصف القابلة للضغط زر mds-object-row-area
       داخل الجذر (الزر الجانبي شقيق). */
    const row = screen.getByText('إيجار المحل')
      .closest('button.mds-object-row-area') as HTMLElement;
    expect(row).toBeTruthy();
    fireEvent.pointerDown(row, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(row, { pointerId: 1, pointerType: 'touch' });
    expect(rowPress).toHaveBeenCalledTimes(1);
  });

  test('T4: trailing نصي — ضغط الصف يعمل كالمعتاد', () => {
    const rowPress = vi.fn();
    render(
      <ObjectRow
        label="كهرباء"
        value="15.000"
        onPress={rowPress}
        trailing="10:24 ص"
      />,
    );
    const row = screen.getByText('كهرباء').closest('[data-ds-check="object-row"]')!;
    fireEvent.pointerDown(row, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(row, { pointerId: 1, pointerType: 'touch' });
    expect(rowPress).toHaveBeenCalledTimes(1);
  });
});
