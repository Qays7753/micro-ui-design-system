/**
 * اختبارات ح40 — الحفظ داخل الزر (SaveButton بعد المرحلة 3): الغلاف آلة
 * حالة رفيعة فوق حفظ Button الحقيقي (MA3.4 ن-خ19) — سلوك الحالة نفسه
 * (مهلة 300، القصّ، الإعلان «حُفظ»، save-hold) في المكتبة وتُختبر هناك؛
 * هنا تُختبر التركيبة: الضغط → sending → النتيجة → onSaveShown/failed.
 */
import { act, fireEvent, render } from '@testing-library/react';
import { createRef, type RefObject } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SaveButton } from './saveButton';

/** ضغط حقيقي بأسلوب المكتبة (pointerdown ثم pointerup على الزر). */
function pressSave(getByRole: (role: string, opts?: { name?: string }) => HTMLElement): HTMLElement {
  const button = getByRole('button', { name: 'احفظ' });
  fireEvent.pointerDown(button);
  fireEvent.pointerUp(button);
  return button;
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function Harness({
  save,
  onFailed,
}: {
  save: () => void | Promise<void>;
  onFailed?: (e: unknown) => void;
}) {
  const log = createRef<HTMLDivElement>() as RefObject<HTMLDivElement | null>;
  return (
    <div>
      <SaveButton
        label="احفظ"
        save={save}
        onSaveShown={() => {
          if (log.current) log.current.textContent += 'shown;';
        }}
        onFailed={onFailed}
      />
      <div data-testid="log" ref={log} />
    </div>
  );
}

describe('ح40 — SaveButton على حفظ Button الحقيقي', () => {
  it('الانتقال المبكر: حفظٌ لحظي يمرّ إلى ✓ وonSaveShown عند 500 من saved (§6.1 الجديدة)', async () => {
    const { getByRole, getByTestId } = render(<Harness save={() => Promise.resolve()} />);
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    // الضغط يمنع فورًا (aria-busy من الزر نفسه) قبل وصول النتيجة.
    expect(button.getAttribute('aria-busy')).toBe('true');
    await act(async () => {
      await Promise.resolve();
    });
    // saved: ✓ داخل الزر والإعلان بأدب في منطقة الحالة المخفية.
    expect(button.querySelector('.mds-button-check')).not.toBeNull();
    expect(button.querySelector('[role="status"]')?.textContent).toBe('حُفظ');
    // عقد المكتبة الجديد (bfb3b71a — §6.1): القصّ 300 يكتمل أولًا، فالظهور
    // لا يقع قبله — عند 290 (داخل القصّ) لم يُطلق بعد.
    act(() => {
      vi.advanceTimersByTime(290);
    });
    expect(getByTestId('log').textContent).toBe('');
    // ثم ثبات save-hold 200 — الظهور عند 500 من هبوط saved.
    act(() => {
      vi.advanceTimersByTime(210);
    });
    expect(getByTestId('log').textContent).toBe('shown;');
  });

  it('الحفظ البطيء: يبقى sending حتى يحلّ الوعود ثم ✓ وonSaveShown', async () => {
    let resolve!: () => void;
    const { getByRole, getByTestId } = render(
      <Harness save={() => new Promise<void>((r) => { resolve = r; })} />,
    );
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.querySelector('.mds-button-check')).toBeNull();
    await act(async () => {
      resolve();
      await Promise.resolve();
    });
    expect(button.querySelector('.mds-button-check')).not.toBeNull();
    // 500 من هبوط saved (قصّ 300 + ثبات 200 — §6.1 كما نفذتها المكتبة).
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(getByTestId('log').textContent).toBe('shown;');
  });

  it('الفشل: التسمية تعود فورًا (ح29) وonFailed يُستدعى', async () => {
    const failed: unknown[] = [];
    const { getByRole } = render(
      <Harness save={() => Promise.reject(new Error('offline'))} onFailed={(e) => failed.push(e)} />,
    );
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    await act(async () => {
      await Promise.resolve();
    });
    expect(button.getAttribute('aria-busy')).toBeNull();
    expect(failed.length).toBe(1);
  });

  it('الخطأ المتزامن في save يُمسك ولا يكسر المكوّن', async () => {
    const failed: unknown[] = [];
    const { getByRole } = render(
      <Harness save={() => { throw new Error('boom'); }} onFailed={(e) => failed.push(e)} />,
    );
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    expect(button.getAttribute('aria-busy')).toBeNull();
    expect(failed.length).toBe(1);
  });

  it('فحص المنسق البند 2 — bar: الزر داخل ActionBar المكتبة (شريط الورقة السفلي) بنفس دورة ح40', async () => {
    const { getByRole, getByTestId } = render(
      <div>
        <SaveButton
          label="احفظ"
          bar
          save={() => Promise.resolve()}
          onSaveShown={() => {
            document.querySelector('[data-testid="log"]')!.textContent += 'shown;';
          }}
        />
        <div data-testid="log" />
      </div>,
    );
    // الشريط نفسه group باسم الزر، والزر الأساسي فيه بدوره واسمه.
    expect(document.querySelector('.mds-action-bar')).not.toBeNull();
    expect(document.querySelector('.mds-action-bar')?.getAttribute('aria-label')).toBe('احفظ');
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    await act(async () => {
      await Promise.resolve();
    });
    expect(button.querySelector('.mds-button-check')).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(getByTestId('log').textContent).toBe('shown;');
  });
});
