import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { PageSearch } from './PageSearch';

const cancelled = vi.fn();
const submitted = vi.fn();

function Page() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  return (
    <PageSearch
      title="السوق" prefix="ابحث في" openLabel="السوق. اضغط للبحث في السوق" inputLabel="ابحث في السوق"
      cancelText="إلغاء" clearLabel="امسح" open={open} value={value} results={<p>النتائج</p>}
      onOpen={() => setOpen(true)}
      onCancel={() => { cancelled(); setOpen(false); }}
      onValueChange={setValue}
      onSubmit={submitted}
    >
      <p>الصفحة</p>
    </PageSearch>
  );
}

describe('PageSearch', () => {
  it('الحقل يأخذ التركيز في الضغطة نفسها، ويرجع إلى المربع عند الإلغاء', () => {
    render(<Page />);
    const opener = screen.getByRole('button', { name: /^السوق/ });
    fireEvent.click(opener);
    const input = screen.getByLabelText('ابحث في السوق', { selector: 'input' });
    expect(document.activeElement).toBe(input);
    fireEvent.change(input, { target: { value: ' كرا ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(submitted).toHaveBeenCalledWith('كرا');
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(cancelled).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(opener);
  });

  it('نافذة الخروج (عيب المنسق 28/12): نقرة على منطقة النتائج بعد الإغلاق تموت في الالتقاط — لا تصل إلى صفوفها، والمنطقة تعود مطوية بعد النافذة', async () => {
    const rowPress = vi.fn();
    function PageWithRow() {
      const [open, setOpen] = useState(true);
      return (
        <PageSearch
          title="المالية" prefix="ابحث في" openLabel="المالية. اضغط للبحث في المالية" inputLabel="ابحث في المالية"
          cancelText="إلغاء" clearLabel="امسح" open={open} value=""
          results={<button type="button" onClick={rowPress}>صف نتيجة</button>}
          onOpen={() => setOpen(true)}
          onCancel={() => setOpen(false)}
          onValueChange={() => {}}
          onSubmit={() => {}}
        >
          <p>الصفحة</p>
        </PageSearch>
      );
    }
    render(<PageWithRow />);
    const root = document.querySelector('.mds-page-search') as HTMLElement;
    const row = screen.getByText('صف نتيجة');
    // الإغلاق من الواجهة يفتح نافذة الخروج: صنفها على الجذر
    fireEvent.click(screen.getByRole('button', { name: 'إلغاء' }));
    expect(root.className).toContain('mds-page-search--exiting');
    // النقرة المصنّعة تصل في أثناء النافذة — تموت في الالتقاط قبل معالج الصف
    fireEvent.click(row);
    expect(rowPress).not.toHaveBeenCalled();
    // بعد النافذة (~200ms) الجذر يعود بلا صنفها والمنطقة مطوية (inert)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 260));
    });
    expect(root.className).not.toContain('mds-page-search--exiting');
  });
  it('guestBar (جولة المكوّنات): الصنف mds-page-search--guest على الجذر مع guestBar وحده — صفحة النتائج تُفسح للمربع المغلق', () => {
    const { container, rerender } = render(<Page />);
    expect(container.querySelector('.mds-page-search')?.className ?? '').not.toContain('mds-page-search--guest');
    rerender(<PageSearch title="السوق" prefix="ابحث في" openLabel="السوق" inputLabel="ابحث في السوق" cancelText="إلغاء" clearLabel="امسح" open={false} value="" results={<p>النتائج</p>} onOpen={() => undefined} onCancel={() => undefined} onValueChange={() => undefined} onSubmit={() => undefined} guestBar={<p>شريط الزائر</p>}><p>الصفحة</p></PageSearch>);
    expect(container.querySelector('.mds-page-search')?.className).toContain('mds-page-search--guest');
  });
});
