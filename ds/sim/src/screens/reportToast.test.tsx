/**
 * ج20 — ورقة «أبلغ عن العرض» (§5.5-5): الإرسال بسبب يغلق الورقة ويُظهر
 * Toast «أُرسل البلاغ» من التطبيق (عقد المكتبة — الـToast من المضيف)،
 * والبلاغ يهبط على العرض فعلاً (ر5.3 طابور المراجعة).
 * وإرسال بلا سبب لا يغلق: «اختر سبب البلاغ» (§5.5-4).
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { SharedSheets } from './Sheets';
import { SimProvider, useSim, useSimDispatch } from '../state/store';

function Probe() {
  const dispatch = useSimDispatch();
  const state = useSim();
  return (
    <div>
      <button type="button" onClick={() => dispatch({ type: 'ui/openSheet', id: 'report:ع1' })}>
        open-report
      </button>
      <output data-testid="reports">{state.listings.find((l) => l.id === 'ع1')?.reports?.length ?? 0}</output>
    </div>
  );
}

function renderSheet(onNotice: (label: string) => void) {
  const ui: ReactNode = (
    <SimProvider>
      <Probe />
      <SharedSheets onNotice={onNotice} />
    </SimProvider>
  );
  return render(ui);
}

describe('ج20 · ورقة «أبلغ عن العرض» — الإرسال يغلق ويُشعر بالتوست', () => {
  it('الإرسال بسبب: الورقة تُغلق + Toast «أُرسل البلاغ» + البلاغ على العرض', async () => {
    window.localStorage.clear();
    const notice = vi.fn();
    renderSheet(notice);
    await act(async () => {
      screen.getByText('open-report').click();
    });
    // الورقة بالأسباب الثلاثة وزر الإرسال
    expect(screen.getByText('أبلغ عن العرض')).toBeTruthy();
    expect(screen.getByText('معلومات مضللة')).toBeTruthy();
    // بلا سبب: لا إغلاق ولا توست — رسالة الخطأ تحت السطح (§5.5-4)
    // (زر الإرسال من ActionBar/مكتبة Button: ضغطة مؤشر لا نقرة)
    await act(async () => {
      const send = screen.getByText('أرسل البلاغ').closest('button')!;
      fireEvent.pointerDown(send, { pointerId: 1, pointerType: 'mouse', button: 0 });
      fireEvent.pointerUp(send, { pointerId: 1, pointerType: 'mouse' });
    });
    expect(notice).not.toHaveBeenCalled();
    expect(document.querySelector('.mds-sheet')).toBeTruthy();
    // السبب الأول ثم الإرسال (صف السبب onClick عادي، والإرسال ضغطة مؤشر)
    await act(async () => {
      fireEvent.click(screen.getByText('معلومات مضللة'));
    });
    await act(async () => {
      const send = screen.getByText('أرسل البلاغ').closest('button')!;
      fireEvent.pointerDown(send, { pointerId: 1, pointerType: 'mouse', button: 0 });
      fireEvent.pointerUp(send, { pointerId: 1, pointerType: 'mouse' });
    });
    // 1) الورقة أُغلقت (المسار ui/openSheet null)
    expect(document.querySelector('.mds-sheet')).toBeNull();
    // 2) Toast «أُرسل البلاغ» عبر onNotice إلى Shell
    expect(notice).toHaveBeenCalledTimes(1);
    expect(notice).toHaveBeenCalledWith('أُرسل البلاغ');
    // 3) البلاغ في بيانات العرض فعلاً (ر5.3)
    expect(screen.getByTestId('reports').textContent).toBe('1');
    window.localStorage.clear();
  });
});
