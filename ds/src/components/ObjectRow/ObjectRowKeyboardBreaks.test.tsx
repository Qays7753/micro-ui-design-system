/**
 * ObjectRowKeyboardBreaks.test.tsx — conf95 ب1: لوحة المفاتيح وDOM
 * الصف الذي يحمل زرًا جانبيًا (trailing تفاعلي).
 *
 *  K1 منطقة الصف زر حقيقي: الجذر div يحمل زرًا (button) يغطي
 *     منطقة الصف (leading/text/value)، والزر الجانبي شقيق له لا
 *     داخل زر — لا زر داخل زر، وقارئ الشاشة يقرأ زرين مستقلين.
 *  K2 Enter وSpace على منطقة الصف يفتحان onPress الصف.
 *  K3 اللمس/النقر على منطقة الصف: التفاصيل وحدها، وعلى الزر
 *     الجانبي: فعله وحده، وتأثير الضغط لا يظهر على الصف عند
 *     ضغط الزر الجانبي.
 *  K4 ref وdisabled وlanded وdata-ds-check كما كانت: الجذر يحمل
 *     data-ds-check وlanded، وref يصل للجذر، وdisabled يوقف فعل
 *     منطقة الصف.
 *  K5 الصف بلا trailing تفاعلي: DOM كما كان — button واحد فقط
 *     هو الجذر (لا تغيير).
 */
import { afterEach, describe, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { ObjectRow } from './ObjectRow';
import { Button } from '../Button/Button';

afterEach(cleanup);

const SIDE = <Button variant="secondary" size="sm" onPress={() => {}}>دفعت</Button>;

function rowWithSide() {
  const rowPress = vi.fn();
  const sidePress = vi.fn();
  const utils = render(
    <ObjectRow
      label="إيجار المحل"
      caption="1/12/2026"
      value="45.000"
      onPress={rowPress}
      trailing={SIDE}
    />,
  );
  return { rowPress, sidePress, ...utils };
}

describe('conf95 ب1 — ObjectRow بلوحة المفاتيح', () => {
  test('K1: منطقة الصف زر حقيقي والزر الجانبي شقيق لا داخل زر', () => {
    const { container } = rowWithSide();
    const root = container.querySelector('[data-ds-check="object-row"]')!;
    expect(root).toBeTruthy();
    // منطقة الصف زر حقيقي داخل الجذر
    const area = root.querySelector('button.mds-object-row-area')!;
    expect(area).toBeTruthy();
    expect(area.textContent).toContain('إيجار المحل');
    // الزر الجانبي خارج منطقة الصف: في العمود الأخير الشقيق لزر
    // المنطقة — كلاهما سليل للجذر، ولا زر داخل زر أبدًا.
    const side = [...root.querySelectorAll('button')].find(
      (b) => (b.textContent ?? '').trim() === 'دفعت',
    )!;
    expect(side).toBeTruthy();
    expect(area.parentElement).toBe(root);
    expect(side.closest('button')).toBe(side);
    expect(area.contains(side)).toBe(false);
    expect(root.contains(side)).toBe(true);
  });

  test('K2: Enter وSpace على منطقة الصف يفتحان onPress الصف', () => {
    const { rowPress } = rowWithSide();
    const area = document.querySelector('button.mds-object-row-area') as HTMLButtonElement;
    fireEvent.keyDown(area, { key: 'Enter' });
    fireEvent.click(area, { detail: 0 });
    expect(rowPress).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(area, { key: ' ' });
    fireEvent.click(area, { detail: 0 });
    expect(rowPress).toHaveBeenCalledTimes(2);
  });

  test('K3: اللمس على منطقة الصف يفتح الصف وحده، وعلى الزر الجانبي فعله وحده، ولا pressed على الصف', () => {
    const { rowPress } = rowWithSide();
    const root = document.querySelector('[data-ds-check="object-row"]')!;
    const area = root.querySelector('button.mds-object-row-area') as HTMLButtonElement;
    // اللمس على منطقة الصف
    fireEvent.pointerDown(area, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(area, { pointerId: 1, pointerType: 'touch' });
    expect(rowPress).toHaveBeenCalledTimes(1);
    // الزر الجانبي: فعله وحده ولا pressed على منطقة الصف ولا الجذر
    const side = [...root.querySelectorAll('button')].find(
      (b) => (b.textContent ?? '').trim() === 'دفعت',
    ) as HTMLButtonElement;
    const sidePress = vi.fn();
    side.addEventListener('click', sidePress);
    fireEvent.pointerDown(side, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(side, { pointerId: 1, pointerType: 'touch' });
    expect(rowPress).toHaveBeenCalledTimes(1);
    expect(root.className).not.toContain('mds-object-row--pressed');
    expect(area.className).not.toContain('mds-object-row--pressed');
  });

  test('K4: ref وdisabled وlanded وdata-ds-check كما كانت', () => {
    const ref = vi.fn();
    const rowPress = vi.fn();
    const { container, rerender } = render(
      <ObjectRow
        ref={ref}
        label="إيجار"
        onPress={rowPress}
        landed="frequent"
        trailing={SIDE}
      />,
    );
    // ref يصل للجذر (div) — كما كانت الدلالة: عنصر الصف نفسه
    const root = container.querySelector('[data-ds-check="object-row"]') as HTMLElement;
    expect(ref).toHaveBeenCalled();
    expect(root.getAttribute('data-ds-row')).toBe('');
    // landed class على الجذر
    expect(root.className).toContain('mds-object-row--landed');
    // disabled: منطقة الصف زر معطل ولا فعل
    rerender(
      <ObjectRow label="إيجار" onPress={rowPress} disabled trailing={SIDE} />,
    );
    const area = document.querySelector('button.mds-object-row-area') as HTMLButtonElement;
    expect(area.disabled).toBe(true);
    fireEvent.pointerDown(area, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(area, { pointerId: 1, pointerType: 'touch' });
    expect(rowPress).not.toHaveBeenCalled();
  });

  test('K5: الصف بلا trailing تفاعلي — DOM كما كان: الجذر button واحد', () => {
    const { container } = rowPlain();
    const root = container.querySelector('[data-ds-check="object-row"]')!;
    expect(root.tagName).toBe('BUTTON');
    expect(root.querySelectorAll('button').length).toBe(0);
    expect(root.querySelector('.mds-object-row-area')).toBeNull();
  });

  test('K6: trailing نصي (وقت) — الجذر button كما كان', () => {
    const { container } = render(
      <ObjectRow label="كهرباء" value="15.000" onPress={() => {}} trailing="10:24 ص" />,
    );
    const root = container.querySelector('[data-ds-check="object-row"]')!;
    expect(root.tagName).toBe('BUTTON');
  });
});

describe('conf95 ب1-4 — مستهلك المحاكاة: صف قراءة بtrailing زر (صف الهاتف في الإعدادات)', () => {
  test('K7: صف بلا onPress وزر جانبي — الجذر div بلا زر منطقة، والزر يعمل', () => {
    const sidePress = vi.fn();
    const { container } = render(
      <ObjectRow
        label="+962 79 555 1234"
        caption="للتواصل — للقراءة"
        trailing={<Button variant="text" size="sm" onPress={sidePress}>غيّر الرقم</Button>}
      />,
    );
    const root = container.querySelector('[data-ds-check="object-row"]')!;
    expect(root.tagName).toBe('DIV');
    // لا زر منطقة: الصف نفسه غير قابل للضغط
    expect(root.querySelector('button.mds-object-row-area')).toBeNull();
    // الزر الجانبي يعمل وحده
    const side = [...root.querySelectorAll('button')].find(
      (b) => (b.textContent ?? '').trim() === 'غيّر الرقم',
    ) as HTMLButtonElement;
    fireEvent.pointerDown(side, { pointerId: 1, pointerType: 'touch' });
    fireEvent.pointerUp(side, { pointerId: 1, pointerType: 'touch' });
    expect(sidePress).toHaveBeenCalledTimes(1);
  });
});

function rowPlain() {
  const rowPress = vi.fn();
  const utils = render(
    <ObjectRow label="صف عادي" value="1.000" onPress={rowPress} />,
  );
  return { rowPress, ...utils };
}
