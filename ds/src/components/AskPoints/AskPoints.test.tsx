import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { Money } from '../Money/index';
import { AskPoints } from './AskPoints';

describe('AskPoints (ASK-2، البند 3)', () => {
  it('قائمة باسمها، وكل نقطة: عنوان ورقم وجملة', () => {
    render(<AskPoints label="أسباب النقص" items={[{ label: 'المواد', value: <Money value="61.000" />, caption: 'زادت هذا الشهر.' }]} />);
    const list = screen.getByRole('list', { name: 'أسباب النقص' });
    expect(list.querySelectorAll('li').length).toBe(1);
    expect(list.querySelector('.mds-ask-point-value .mds-money')).not.toBeNull();
    expect(screen.getByText('زادت هذا الشهر.')).not.toBeNull();
  });

  it('ثلاث نقاط على الأكثر، بترتيبها', () => {
    const { container } = render(<AskPoints label="أفكار" items={['أ', 'ب', 'ج', 'د'].map((label) => ({ label }))} />);
    expect([...container.querySelectorAll('.mds-ask-point-label')].map((e) => e.textContent)).toEqual(['أ', 'ب', 'ج']);
  });

  it('الزر يبلّغ التطبيق مرة واحدة، وبلا زر لا يوجد شيء يُضغط', () => {
    const onPress = vi.fn();
    const { rerender } = render(<AskPoints label="أفكار" items={[{ label: 'ارفع السعر', action: { label: 'تجربة السعر', onPress } }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'تجربة السعر' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    rerender(<AskPoints label="أفكار" items={[{ label: 'ارفع السعر' }]} />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('المبالغ مخفية: لا رقم في القيمة ولا في الجملة', () => {
    const { container } = render(
      <AmountVisibilityProvider hidden>
        <AskPoints label="أسباب" items={[{ label: 'المواد', value: <Money value="61.000" />, caption: <>من <Money value="40.000" /></> }]} />
      </AmountVisibilityProvider>,
    );
    expect(container.textContent).not.toMatch(/61|40/);
  });

  it('بلا نقاط لا يُرسم شيء', () => {
    const { container } = render(<AskPoints label="أسباب" items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});

describe('AskPoints — layout="list" (ASK-2، البند 16)', () => {
  it('كل السطور تظهر، ولكل «حذف» اسم سطره لقارئ الشاشة', () => {
    const items = ['أ', 'ب', 'ج', 'د', 'هـ'].map((label) => ({ label, action: { label: 'حذف', onPress: () => {} } }));
    render(<AskPoints label="ما يتذكّره المساعد" layout="list" items={items} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByRole('button', { name: /حذف\s+هـ/ })).toBeTruthy();
  });
});
