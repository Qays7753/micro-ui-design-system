import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { OrdersCalendar } from './index';
import type { OrdersCalendarProps } from './index';

afterEach(cleanup);

function setup(props: Partial<OrdersCalendarProps> = {}) {
  const on = { change: vi.fn(), add: vi.fn(), products: vi.fn(), view: vi.fn(), late: vi.fn() };
  const view = render(
    <OrdersCalendar
      value="2026-11-27" today="2026-11-27" max="31/12/2027" items={{ '27/11/2026': { count: 1, attention: false } }}
      countText="طلب واحد" rows={[{ id: '1226', row: { label: 'توزيعة عصارية', caption: ['طلب 1226'], value: '9:00 ص' } }]}
      onChange={on.change} onAdd={on.add} onProducts={on.products} onViewChange={on.view} onLatePress={on.late}
      {...props}
    >
      <p>القائمة هنا</p>
    </OrdersCalendar>,
  );
  return { ...view, on };
}

describe('OrdersCalendar', () => {
  test('اليوم: العنوان والعدد والصف، بلا «العودة إلى اليوم»', () => {
    const { container } = setup();
    expect(container.querySelector('.mds-ordcal-hd')?.textContent).toBe('اليومطلب واحد');
    expect(screen.getByText('توزيعة عصارية')).toBeTruthy();
    expect(container.querySelector('.mds-ordcal-back')).toBeNull();
    expect(container.querySelector('.mds-ordcal-late')).toBeNull();
  });

  test('يوم آخر بلا طلبات: اسمه وتاريخه، والرجوع لليوم', () => {
    const { container, on } = setup({ value: '2026-11-05', rows: [], countText: 'لا طلبات' });
    expect(container.querySelector('.mds-ordcal-hd')?.textContent).toContain('الخميس 05/11');
    expect(screen.getByText('لا توجد طلبات في هذا اليوم')).toBeTruthy();
    fireEvent.click(container.querySelector('.mds-ordcal-back') as HTMLElement);
    expect(on.change).toHaveBeenCalledWith('2026-11-27');
  });

  test('الأزرار تبلّغ المضيف، والقائمة تأخذ مكان الشهر تحت الشريط نفسه', () => {
    const { container, on, rerender } = setup({ lateCount: 2 });
    fireEvent.click(screen.getByRole('button', { name: 'أضف طلباً ليوم 27/11/2026' }));
    fireEvent.click(screen.getByRole('button', { name: 'المنتجات' }));
    fireEvent.click(screen.getByRole('button', { name: 'اعرض كقائمة' }));
    fireEvent.click(screen.getByRole('button', { name: '2 متأخرة' }));
    expect(on.add).toHaveBeenCalledOnce();
    expect(on.products).toHaveBeenCalledOnce();
    expect(on.view).toHaveBeenCalledWith('list');
    expect(on.late).toHaveBeenCalledOnce();
    rerender(
      <OrdersCalendar view="list" value="2026-11-27" today="2026-11-27" items={{}} countText="" rows={[]}
        onChange={on.change} onAdd={on.add} onProducts={on.products} onViewChange={on.view}>
        <p>القائمة هنا</p>
      </OrdersCalendar>,
    );
    expect(screen.getByText('القائمة هنا')).toBeTruthy();
    expect(container.querySelector('.mds-month-grid')).toBeNull();
    expect(container.querySelector('.mds-ordcal-tools')).toBeTruthy();
  });

  test('نسخة واحدة: شاشة المحاكي تستدعيه ولا ترسم أجزاءه', () => {
    const sim = join(__dirname, '../../../sim/src');
    const page = readFileSync(join(sim, 'screens/owner/OrdersScreen.tsx'), 'utf8');
    expect(page).toContain('<OrdersCalendar');
    expect(page).not.toMatch(/<(MonthGrid|PeriodSwitcher)\b/);
    expect(readFileSync(join(sim, 'sim.css'), 'utf8')).not.toMatch(/\.mds-ordcal-(tools|cal|day|hd|list)\b/);
  });
});
