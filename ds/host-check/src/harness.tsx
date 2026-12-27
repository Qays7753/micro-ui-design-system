/* harness.tsx — عقد قياس التطبيق الفارغ.
 *
 * كل مكوّن يُعرض داخل `Case` واحدة: الصنف الجذري للمكوّن هو الابن الأول
 * (والوحيد) لحاوية `data-hc-root`، فتجده الأداة بمحدّد ثابت:
 *   [data-hc-case="<id>"] [data-hc-root] > *
 * زر التشغيل (إن وُجد) يحمل المعرف `hc-trigger-<id>` وزر الإغلاق
 * `hc-trigger-<id>-close` — الأداة تلمس التشغيل وتقيس الحركة إطاراً
 * بإطار ثم تغلق بطريقة المستخدم.
 */
import { type ReactNode, useCallback, useRef, useState } from 'react';

export function Case({
  id,
  title,
  trigger,
  closeTrigger,
  onTrigger,
  onClose,
  children,
}: {
  id: string;
  title: string;
  trigger?: string;
  closeTrigger?: string;
  onTrigger?: () => void;
  onClose?: () => void;
  children: ReactNode;
}) {
  return (
    <section data-hc-case={id} data-hc-title={title}>
      <div data-hc-label>{title}</div>
      <div data-hc-controls>
        {trigger ? (
          <button type="button" id={`hc-trigger-${id}`} onClick={onTrigger}>
            {trigger}
          </button>
        ) : null}
        {closeTrigger ? (
          <button type="button" id={`hc-trigger-${id}-close`} onClick={onClose}>
            {closeTrigger}
          </button>
        ) : null}
      </div>
      <div data-hc-root>{children}</div>
    </section>
  );
}

/** حالة «افتح/أغلق» لمكوّنات الطبقات — زر واحد يبدّل. */
export function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);
  const toggle = useCallback(() => setOpen((v) => !v), []);
  const set = useCallback((v: boolean) => setOpen(v), []);
  return { open, toggle, set };
}

/** مكوّن يظهر مؤقتاً بعد التشغيل (توست/حفظ) ثم يزيله زر الإغلاق. */
export function useTimedShow(ms?: number) {
  const [show, setShow] = useState(true);
  const timer = useRef<number | null>(null);
  const trigger = useCallback(() => {
    setShow(false);
    window.requestAnimationFrame(() => setShow(true));
    if (ms) {
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setShow(false), ms);
    }
  }, [ms]);
  const close = useCallback(() => setShow(false), []);
  return { show, trigger, close };
}
