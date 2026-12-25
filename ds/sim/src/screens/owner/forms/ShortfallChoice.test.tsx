/**
 * ShortfallChoice.test.tsx — كاسر مكوّن التحصيل الناقص (P-71):
 * «يبقى مستحقاً» أو «لن يُحصَّل». المرجع: micro-final/manage/ux-final.md
 * P-71، وspec-final OP-COLLECT (السؤال فقط إذا التحصيل على خط واحد)،
 * والنصان f.short_remain وf.short_writeoff حرفياً من spec-final §النصوص.
 * مكوّن مستقل يستدعيه الوكيل الثالث من P-63، والربط هنا بورقة
 * التحصيل الموجودة (debt/pay).
 */
import { afterEach, describe, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ShortfallChoice } from './ShortfallChoice';

afterEach(cleanup);

function setup(onChoose: (choice: 'remain' | 'writeoff') => void, remaining = 30_000) {
  return render(<ShortfallChoice remaining={remaining} onChoose={onChoose} />);
}

describe('P-71 — تحصيل أقل من المتبقي', () => {
  test('يعرض «بقي {amount}» والخيارين بالنصين الحرفيين', () => {
    setup(() => {});
    expect(
      [...document.querySelectorAll('p, span, div')]
        .map((n) => (n.textContent || '').replace(/\u00A0/g, ' ').trim())
        .find((n) => n === 'بقي 30.000 د'),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'يبقى مستحقاً' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'لن يُحصَّل' })).toBeTruthy();
  });

  test('«يبقى مستحقاً» يبقي المتبقي ولا يخصم شيئاً', () => {
    const onChoose = vi.fn();
    setup(onChoose);
    // نموذج الضغط 23.2: pointer لا click.
    const b = screen.getByRole('button', { name: 'يبقى مستحقاً' });
    fireEvent.pointerDown(b);
    fireEvent.pointerUp(b);
    expect(onChoose).toHaveBeenCalledWith('remain');
  });

  test('«لن يُحصَّل» يشطب المتبقي كله (Q17 على الخط)', () => {
    const onChoose = vi.fn();
    setup(onChoose);
    const b = screen.getByRole('button', { name: 'لن يُحصَّل' });
    fireEvent.pointerDown(b);
    fireEvent.pointerUp(b);
    expect(onChoose).toHaveBeenCalledWith('writeoff');
  });

  test('لا يظهر الخياران إلا إذا كان التحصيل أقل من المتبقي — القيمة موجبة', () => {
    // المكوّن يُفتح فقط من سؤال النقص؛ القيمة صفر/سالبة = خطأ إدخال
    // لا خيارات (E-AMOUNT عند الطرف المستدعي).
    render(<ShortfallChoice remaining={0} onChoose={() => {}} />);
    expect(screen.queryByRole('button', { name: 'يبقى مستحقاً' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'لن يُحصَّل' })).toBeNull();
  });
});
