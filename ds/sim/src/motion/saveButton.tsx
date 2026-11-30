/**
 * motion/saveButton.tsx — ح40 «الحفظ داخل الزر» (§6.1 من مواصفة مانج).
 *
 * **المرحلة 3 — الالتفاف استُبدل بحفظ Button الحقيقي (MA3.4 ن-خ19):**
 * مكتبة Button تحمل saveState (sending/saved/failed) وonSaveShown بنفس
 * رموز ح24/ح40 (مهلة pending-delay 300، قصّ check-draw 300، ثبات
 * save-hold 200، وإعلان «حُفظ» بأدب)، فما بقي من هذا الغلاف آلة الحالة
 * الصغيرة فقط: الضغط → sending → نتيجة الحفظ → saved/failed — بلا شيم
 * CSS ولا ActionBar معدّل (شيمات .sim-save-bar في motion.css حُذفت).
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@micro/ds';

export type SavePhase = 'idle' | 'sending' | 'saved' | 'failed';

export interface SaveButtonProps {
  /** التسمية الثابتة للزر الأساسي (23.20). */
  label: string;
  /** يُعطَّل مع بقية الأسباب (النموذج ناقص مثلًا) — الحالة نفسها تعطّل الضغط. */
  disabled?: boolean;
  /**
   * الحفظ نفسه — يُستدعى لحظة الضغط (بلا حفظ متفائل: القائمة لا تُدرج
   * شيئًا قبل تأكيده — §6.2-1). ما يعود منه (متزامن أو Promise) هو تأكيد
   * الخادم: وعوده فورًا يعني حفظًا لحظيًا فيمر الانتقال المبكر إلى ✓.
   */
  save: () => void | Promise<void>;
  /** يُطلق بعد ✓ كاملة وثبات save-hold — Button الحقيقي يطلقه بعد الحفظ. */
  onSaveShown: () => void;
  /** الفشل: التسمية تعود فورًا والخطأ في مكانه (4.7 يعرضه التطبيق). */
  onFailed?: (error: unknown) => void;
  /** عودة إلى idle بعد onSaveShown (للمختبر والجولات المتكررة). */
  resetOnShown?: boolean;
  className?: string;
}

export function SaveButton({
  label,
  disabled = false,
  save,
  onSaveShown,
  onFailed,
  resetOnShown = false,
  className,
}: SaveButtonProps) {
  const [phase, setPhase] = useState<SavePhase>('idle');
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const press = useCallback(() => {
    if (phase !== 'idle' || disabled) return;
    setPhase('sending');
    try {
      const result = save();
      if (result && typeof (result as Promise<void>).then === 'function') {
        (result as Promise<void>).then(
          () => {
            if (alive.current) setPhase('saved');
          },
          (error: unknown) => {
            if (alive.current) setPhase('failed');
            onFailed?.(error);
          },
        );
      } else {
        setPhase('saved');
      }
    } catch (error) {
      setPhase('failed');
      onFailed?.(error);
    }
  }, [phase, disabled, save, onFailed]);

  return (
    <Button
      variant="primary"
      size="md"
      className={className ? `sim-save-btn ${className}` : 'sim-save-btn'}
      disabled={disabled || phase === 'sending' || phase === 'saved'}
      saveState={phase === 'idle' ? 'idle' : phase}
      onPress={press}
      onSaveShown={() => {
        onSaveShown();
        if (resetOnShown) setPhase('idle');
      }}
    >
      {label}
    </Button>
  );
}
