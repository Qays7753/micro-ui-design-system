/**
 * اختبارات ح40 — الحفظ داخل الزر (SaveButton، §6.1 مانج):
 *  - الانتقال المبكر (ح24): حفظٌ يعود قبل 300 لا يظهر «يُرسل…» أصلًا،
 *    و✓ تُكشف وonSaveShown عند 500 من saved (ق1).
 *  - الحفظ البطيء: «يُرسل…»/الدوّار عند 300 (data-sim-send-shown)،
 *    وonSaveShown عند 500 من saved لا من الضغط.
 *  - الفشل: التسمية تعود فورًا (ح29) وonFailed يُستدعى.
 *  - ق3: «حُفظ» في منطقة aria-live بأدب — وبلا نص ظاهر (§6.2-4).
 *  - ✓ مطلقة داخل الزر (العرض لا يحركها) والتسمية تخفت بـopacity.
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

describe('ح40 — SaveButton', () => {
  it('الانتقال المبكر: حفظ لحظي لا يظهر «يُرسل…» وonSaveShown عند 500 من saved', async () => {
    const { getByRole, getByTestId } = render(<Harness save={() => Promise.resolve()} />);
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    const bar = button.closest('.sim-save-bar') as HTMLElement;
    expect(bar.getAttribute('data-sim-save')).toBe('sending');
    expect(bar.getAttribute('data-sim-send-shown')).toBe('false');
    // saved وصل في microtask فورًا — المؤقت الملغى لا يظهر «يُرسل…» بعده.
    await act(async () => {
      await Promise.resolve();
    });
    expect(bar.getAttribute('data-sim-save')).toBe('saved');
    expect(bar.getAttribute('data-sim-send-shown')).toBe('false');
    // ✓ داخل الزر، والإعلان بأدب في منطقة الحالة المخفية.
    expect(bar.querySelector('.sim-save-check')).not.toBeNull();
    expect(bar.querySelector('.mds-button-spinner')).toBeNull();
    expect(bar.querySelector('[role="status"]')?.textContent).toBe('حُفظ');
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(getByTestId('log').textContent).toBe('shown;');
    // يبقى في saved حتى يزيله التطبيق عند الإغلاق — لا عودة تُوَمّض.
    expect(bar.getAttribute('data-sim-save')).toBe('saved');
  });

  it('الحفظ البطيء: «يُرسل…» عند 300 فقط، وonSaveShown عند 500 من saved', async () => {
    let resolveSave: () => void = () => undefined;
    const { getByRole, getByTestId } = render(
      <Harness
        save={() =>
          new Promise<void>((resolve) => {
            resolveSave = resolve;
          })
        }
      />,
    );
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    const bar = button.closest('.sim-save-bar') as HTMLElement;
    // قبل المهلة: لا شيء مرئي (ق2 ح24).
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(bar.getAttribute('data-sim-send-shown')).toBe('false');
    // عند 300: ظهرت، والزر busy فوريًا من المكتبة (aria-busy).
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(bar.getAttribute('data-sim-send-shown')).toBe('true');
    expect(button.getAttribute('aria-busy')).toBe('true');
    resolveSave();
    await act(async () => {
      await Promise.resolve();
    });
    expect(bar.getAttribute('data-sim-save')).toBe('saved');
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(getByTestId('log').textContent).toBe('shown;');
  });

  it('الفشل: التسمية تعود فورًا (ح29) وonFailed يُستدعى والزر يتوقف', async () => {
    const failed: unknown[] = [];
    const { getByRole } = render(
      <Harness save={() => Promise.reject(new Error('انقطع الاتصال'))} onFailed={(e) => failed.push(e)} />,
    );
    const button = getByRole('button', { name: 'احفظ' });
    pressSave(getByRole);
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    const bar = button.closest('.sim-save-bar') as HTMLElement;
    expect(bar.getAttribute('data-sim-save')).toBe('failed');
    expect(bar.getAttribute('data-sim-send-shown')).toBe('false');
    expect(failed).toHaveLength(1);
    expect((button as HTMLButtonElement).disabled).toBe(false);
  });

  it('الخطأ المتزامن في save يُمسك ولا يكسر المكوّن', () => {
    const failed: unknown[] = [];
    const { getByRole } = render(
      <Harness save={() => { throw new Error('فورًا'); }} onFailed={(e) => failed.push(e)} />,
    );
    pressSave(getByRole);
    const bar = getByRole('button', { name: 'احفظ' }).closest('.sim-save-bar') as HTMLElement;
    expect(bar.getAttribute('data-sim-save')).toBe('failed');
    expect(failed).toHaveLength(1);
  });

  it('معطّل مسبقًا لا يبدأ الحفظ', () => {
    const save = vi.fn();
    const { getByRole } = render(<SaveButton label="احفظ" disabled save={save} onSaveShown={() => undefined} />);
    pressSave(getByRole);
    expect(save).not.toHaveBeenCalled();
  });
});
