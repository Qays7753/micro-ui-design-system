/**
 * اختبارات M11-أ — بنود دليل التطبيق المضيف (الملحق قسم 9):
 *  - ت9 useScrollRestore: الموضع في الذاكرة لكل مفتاح، ويعاد في
 *    useLayoutEffect قبل أول رسم بـappear=false — مسار النافذة ومسار
 *    العنصر (المختبر)، والشاشة بلا موضع محفوظ تبدأ من الصفر.
 *  - ت20 focusNextInList: التركيز على الصف التالي بعد المحسوم (أو
 *    السابق عند آخر القائمة) عبر data-flip-key.
 *  - usePresence(opts.onLeaveEnd): يُطلق مرة واحدة لكل خارج (الحدث أو
 *    احتياط المؤقت) — لا تكرار عند اجتياز المسارين.
 */
import { act, render } from '@testing-library/react';
import { useRef, useState, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useScrollRestore, scrollPositionOf } from './scrollRestore';
import { focusNextInList } from './focusNext';
import { usePresence } from './usePresence';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function Probe({ which }: { which: string }) {
  useScrollRestore(which);
  return <div data-testid="probe">{which}</div>;
}

describe('ت9 — useScrollRestore', () => {
  it('يعيد موضع النافذة قبل الرسم عند العودة إلى المفتاح نفسه', () => {
    document.documentElement.scrollTop = 0;
    const a = render(<Probe which="finance" />);
    // المستخدم ينزل على المالية ثم يغادرها إلى الطلبات.
    act(() => {
      document.documentElement.scrollTop = 180;
    });
    act(() => {
      a.rerender(<Probe which="orders" />);
    });
    // المغادرة حفظت 180 في الذاكرة (وحدة جلسة).
    expect(scrollPositionOf('finance')).toBe(180);
    // العودة: الموضع يعاد قبل أول رسم — القيمة على العنصر نفسها فورًا.
    act(() => {
      a.rerender(<Probe which="finance" />);
    });
    expect(document.documentElement.scrollTop).toBe(180);
    a.unmount();
  });

  it('كل مفتاح بذاكرته — الشاشة الجديدة تبدأ من صفر', () => {
    document.documentElement.scrollTop = 0;
    const a = render(<Probe which="one" />);
    act(() => {
      document.documentElement.scrollTop = 240;
    });
    act(() => {
      a.rerender(<Probe which="two" />);
    });
    expect(scrollPositionOf('one')).toBe(240);
    // ف-ح9/ر-17 (المراجعة البصرية 1.0): الشاشة الجديدة تبدأ من صفر —
    // لا ترث موضع الشاشة السابقة من حاوي التمرير نفسه.
    expect(document.documentElement.scrollTop).toBe(0);
    expect(scrollPositionOf('two')).toBeUndefined();
    a.unmount();
  });

  it('مسار العنصر (المختبر): الموضع يعاد على الحاوي المحلي', () => {
    let box: HTMLDivElement | null = null;
    function Box({ gen }: { gen: string }) {
      const ref = useRef<HTMLDivElement | null>(null);
      useScrollRestore(`lab-${gen}`, { element: () => ref.current });
      return (
        <div ref={ref} data-testid="box">
          <div style={{ height: 400 }} />
        </div>
      );
    }
    const a = render(<Box gen="a" />);
    box = a.getByTestId('box') as HTMLDivElement;
    act(() => {
      box!.scrollTop = 120;
    });
    act(() => {
      a.rerender(<Box gen="b" />);
    });
    expect(scrollPositionOf('lab-a')).toBe(120);
    act(() => {
      a.rerender(<Box gen="a" />);
    });
    expect(box!.scrollTop).toBe(120);
    a.unmount();
  });

  it('الشاشة بلا موضع محفوظ تبدأ من صفر ولا تكتب شيئًا عند أول زيارة', () => {
    document.documentElement.scrollTop = 0;
    const a = render(<Probe which="fresh" />);
    expect(document.documentElement.scrollTop).toBe(0);
    expect(scrollPositionOf('fresh')).toBeUndefined();
    a.unmount();
    // المغادرة حفظت آخر موضع (صفر هنا).
    expect(scrollPositionOf('fresh')).toBe(0);
  });
});

const LIST_ITEMS = [{ id: 'w1' }, { id: 'w2' }, { id: 'w3' }];

function ListProbe({
  resolve,
  onLeaveEnd,
  onReady,
}: {
  resolve?: string | null;
  onLeaveEnd?: (id: string) => void;
  onReady?: (api: { onPresenceEnd: (id: string) => void }) => void;
}) {
  const { held, presenceOf, onPresenceEnd } = usePresence(
    LIST_ITEMS.filter((i) => i.id !== resolve),
    { onLeaveEnd },
  );
  onReady?.({ onPresenceEnd });
  return (
    <div>
      {held.map((i) => (
        <div key={i.id} data-flip-key={i.id} data-sim-presence={presenceOf(i.id)}>
          <button type="button">{i.id}</button>
        </div>
      ))}
    </div>
  );
}

describe('ت20 — focusNextInList وonLeaveEnd', () => {
  it('يركّز الصف التالي بعد المحسوم', () => {
    (document.activeElement as HTMLElement | null)?.blur?.();
    const div = document.createElement('div');
    div.innerHTML = `
      <div data-flip-key="w1"><button data-row="w1">w1</button></div>
      <div data-flip-key="w2"><button data-row="w2">w2</button></div>
      <div data-flip-key="w3"><button data-row="w3">w3</button></div>`;
    document.body.appendChild(div);
    expect(focusNextInList(div, 'w2')).toBe(true);
    expect(document.activeElement?.getAttribute('data-row')).toBe('w3');
    div.remove();
  });

  it('آخر القائمة يركّز الذي قبله', () => {
    (document.activeElement as HTMLElement | null)?.blur?.();
    const div = document.createElement('div');
    div.innerHTML = `
      <div data-flip-key="w1"><button data-row="w1">w1</button></div>
      <div data-flip-key="w2"><button data-row="w2">w2</button></div>`;
    document.body.appendChild(div);
    expect(focusNextInList(div, 'w2')).toBe(true);
    expect(document.activeElement?.getAttribute('data-row')).toBe('w1');
    div.remove();
  });

  it('معرّف غائب في القائمة لا يركّز شيئًا', () => {
    (document.activeElement as HTMLElement | null)?.blur?.();
    const div = document.createElement('div');
    div.innerHTML = `<div data-flip-key="w1"><button data-row="w1">w1</button></div>`;
    document.body.appendChild(div);
    expect(focusNextInList(div, 'ghost')).toBe(false);
    const el = document.activeElement as HTMLElement | null;
    expect(el?.hasAttribute?.('data-row') ?? false).toBe(false);
    div.remove();
  });

  it('onLeaveEnd يُطلق مرة واحدة رغم اجتياز المسارين (حدث + احتياط)', () => {
    const fired: string[] = [];
    let api: { onPresenceEnd: (id: string) => void } | null = null;
    const a = render(
      <ListProbe
        resolve={null}
        onLeaveEnd={(id) => fired.push(id)}
        onReady={(x) => {
          api = x;
        }}
      />,
    );
    act(() => {
      a.rerender(
        <ListProbe
          resolve="w1"
          onLeaveEnd={(id) => fired.push(id)}
          onReady={(x) => {
            api = x;
          }}
        />,
      );
    });
    expect(fired).toEqual([]);
    // المسار 1: الحدث (animationend يستدعي onPresenceEnd — نفس الاستدعاء).
    act(() => {
      api!.onPresenceEnd('w1');
    });
    expect(fired).toEqual(['w1']);
    // نداء ثانٍ للحادثة نفسها لا يكرر (الخارج سقط من اللقطة).
    act(() => {
      api!.onPresenceEnd('w1');
    });
    // المسار 2: احتياط المؤقت — لا يكرر الاستدعاء.
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(fired).toEqual(['w1']);
    a.unmount();
  });

  it('الاحتياط وحده (بلا حدث) يُطلق onLeaveEnd بعد leave+هامش', () => {
    const fired: string[] = [];
    function Solo() {
      const [items, setItems] = useState([{ id: 's1' }, { id: 's2' }]);
      const children: ReactNode = (
        <button
          type="button"
          onClick={() => setItems(items.filter((i) => i.id !== 's1'))}
        >
          احسم
        </button>
      );
      const ref = useRef<HTMLDivElement | null>(null);
      const { held, onPresenceEnd } = usePresence(items, { onLeaveEnd: (id) => fired.push(id) });
      void onPresenceEnd;
      return (
        <div ref={ref}>
          {children}
          {held.map((i) => (
            <div key={i.id} data-flip-key={i.id}>{i.id}</div>
          ))}
        </div>
      );
    }
    const a = render(<Solo />);
    act(() => {
      a.getByText('احسم').click();
    });
    expect(fired).toEqual([]);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(fired).toEqual(['s1']);
    a.unmount();
  });
});
