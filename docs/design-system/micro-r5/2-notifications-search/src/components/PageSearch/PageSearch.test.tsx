import { fireEvent, render, screen } from '@testing-library/react';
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
});
