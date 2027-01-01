import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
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

/* القرار D10 (خط 200%): الجملة «ابحث في» + الاسم أوسع من المربع المفتوح
   (قياس 360 بخط 200%: 104 + 81 = 185 في مربع 156) — الكلمة السابقة
   تتنحى وهو مفتوح. jsdom بلا تخطيط، فالمقيسات تُعطى بالصنف كما قِيست. */
describe('PageSearch — الجملة لا تتسع وهو مفتوح (D10)', () => {
  const widths: Record<string, number> = {};
  const origOffset = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');
  const origClient = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      get() {
        const el = this as HTMLElement;
        const key = ['mds-page-search-start', 'mds-page-search-end', 'mds-page-search-prefix', 'mds-page-search-name']
          .find((c) => el.classList.contains(c));
        return key ? (widths[key] ?? 0) : 0;
      },
    });
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return 326; } });
  });
  afterAll(() => {
    if (origOffset) Object.defineProperty(HTMLElement.prototype, 'offsetWidth', origOffset);
    if (origClient) Object.defineProperty(HTMLElement.prototype, 'clientWidth', origClient);
  });

  it('خط 200%: الجملة 185 في مربع 156 — الصنف mds-page-search--phrase-tight', async () => {
    Object.assign(widths, { 'mds-page-search-start': 48, 'mds-page-search-end': 100, 'mds-page-search-prefix': 104, 'mds-page-search-name': 81 });
    const { container, unmount } = render(<Page />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'السوق. اضغط للبحث في السوق' })); });
    expect(container.querySelector('.mds-page-search')!.className).toContain('mds-page-search--phrase-tight');
    unmount();
  });

  it('خط 100%: الجملة 95 في مربع 156 — بلا الصنف', async () => {
    Object.assign(widths, { 'mds-page-search-prefix': 54, 'mds-page-search-name': 41 });
    const { container } = render(<Page />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'السوق. اضغط للبحث في السوق' })); });
    expect(container.querySelector('.mds-page-search')!.className).not.toContain('mds-page-search--phrase-tight');
  });
});
