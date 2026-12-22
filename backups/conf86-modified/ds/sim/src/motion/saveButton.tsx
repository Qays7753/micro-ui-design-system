/**
 * motion/saveButton.tsx — ح40 «الحفظ داخل الزر» (§6.1 من مواصفة مانج).
 *
 * **المرحلة 3 — الالتفاف استُبدل بحفظ Button الحقيقي (MA3.4 ن-خ19):**
 * مكتبة Button تحمل saveState (sending/saved/failed) وonSaveShown بنفس
 * رموز ح24/ح40 (مهلة pending-delay 300، قصّ check-draw 300، ثبات
 * save-hold 200، وإعلان «حُفظ» بأدب)، فما بقي من هذا الغلاف آلة الحالة
 * الصغيرة فقط: الضغط → sending → نتيجة الحفظ → saved/failed — بلا شيم
 * CSS ولا ActionBar معدّل (شيمات .sim-save-bar في motion.css حُذفت).
 *
 * **فحص المنسق (0.19.0) — البند 2:** `bar` يركّب الزر في `ActionBar`
 * المكتبة داخل الورقة (مواصفة التركيب §4.1-3: زر أساسي واحد «حفظ»
 * بحالة saveState): الشريط مثبّت في حافة لوحة الورقة السفلى (عقد Sheet
 * نفسه: `.mds-sheet-body:has(.mds-action-bar)` يحجز الجسم مساحته)، ويتبع
 * المنظر المرئي فيبقى فوق لوحة المفاتيح (ح12/27.4)، فلا ينزل زر الحفظ
 * تحت حد الشاشة مع نمو النموذج أو بخط 200%. بلا `bar` يبقى الزر داخل
 * الجسم كما كان (مواضع المعمل والإعدادات القائمة).
 *
 * **الدمج الأخير (bfb3b71a):** onSaveShown يقع عند 500 من هبوط saved
 * (قصّ 300 يكتمل أولًا ثم ثبات 200 — §6.1)، ومؤقّت الظهور يبقى حيًا حتى
 * لو فُكّ الزر (#12: التزام إغلاق الورقة لا يُيتم). لذا التزام الإغلاق
 * (`closeSheetOnShown`) يرسّي على **الورقة الحاضنة الملتقطة لحظة الضغط**
 * ويستدعي close() البرمجي عليها — لا على أي ورقة أخرى مفتوحة حين يُطلق
 * الظهور (النقر الصناعي على الستار القديم كان يفعل ذلك).
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ActionBar, Button } from '@micro/ds';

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
  /** يُطلق بعد ✓ كاملة وثبات save-hold — Button الحقيقي يطلقه بعد الحفظ
   *  (اختياري: مواضع الإغلاق الصرف تكفيها closeSheetOnShown). */
  onSaveShown?: () => void;
  /** الفشل: التسمية تعود فورًا والخطأ في مكانه (4.7 يعرضه التطبيق). */
  onFailed?: (error: unknown) => void;
  /** عودة إلى idle بعد onSaveShown (للمختبر والجولات المتكررة). */
  resetOnShown?: boolean;
  /** يُغلق الورقة الحاضنة عند onSaveShown عبر close() البرمجي للمكتبة
   *  (bfb3b71a) على عقدة الورقة **الملتقطة لحظة الضغط**: التزام الإغلاق
   *  يتبع الورقة التي جرى فيها الحفظ نفسها — ينجو من فكّ الزر (#12) ولا
   *  يمسّ ورقة أخرى فُتحت بعده. المزود بلا مكتبة/بلا ورقة: إزالة مباشرة
   *  عبر onDismiss العادي. */
  closeSheetOnShown?: boolean;
  /** §4.1-3 (فحص المنسق البند 2): يركّب الزر في ActionBar المكتبة داخل
   *  الورقة — شريط مثبّت في حافة اللوحة السفلى يبقى فوق لوحة المفاتيح
   *  (ح12) — بدل زر داخل الجسم المتحرّك. */
  bar?: boolean;
  /** الفعل النصي الثانوي في الشريط (بار mode وحده — §4.10: «أرشفة»
   *  بجانب «حفظ»)؛ بلا bar يُتجاهل. */
  secondary?: { label: string; onPress: () => void };
  className?: string;
}

export function SaveButton({
  label,
  disabled = false,
  save,
  onSaveShown,
  onFailed,
  resetOnShown = false,
  closeSheetOnShown = false,
  bar = false,
  secondary,
  className,
}: SaveButtonProps) {
  const [phase, setPhase] = useState<SavePhase>('idle');
  const alive = useRef(true);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  // مرساة التزام الإغلاق: الورقة الحاضنة لحظة الضغط (close() على عقدتها).
  const sheetAtPress = useRef<(HTMLElement & { close?: () => void }) | null>(null);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const press = useCallback(() => {
    if (phase !== 'idle' || disabled) return;
    sheetAtPress.current =
      ((bar ? barRef.current : btnRef.current)?.closest('.mds-sheet') as (HTMLElement & { close?: () => void }) | null) ?? null;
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
  }, [phase, disabled, save, onFailed, bar]);

  // ح40 + §4.1-3 (فحص المنسق البند 2): آلة الحالة نفسها فوق الحاملَين —
  // الزر المفرد داخل الجسم كما كان، أو ActionBar المكتبة الذي يحمل الزر
  // نفسه في شريط الورقة السفلي (ثابت فوق لوحة المفاتيح، وجسم الورقة يحجز
  // مساحته بعقد :has في المكتبة — فلا زر تحت حد الشاشة مهما طال النموذج).
  if (bar) {
    return (
      <ActionBar
        ref={barRef}
        label={label}
        className={className ? `sim-save-bar ${className}` : 'sim-save-bar'}
        disabled={disabled || phase === 'sending' || phase === 'saved'}
        saveState={phase === 'idle' ? undefined : phase}
        caption={secondary?.label}
        onRetry={secondary ? () => {
          if (phase === 'idle' && !disabled) secondary.onPress();
        } : undefined}
        onPress={press}
        onSaveShown={() => {
          onSaveShown?.();
          // التزام الإغلاق: الورقة الحاضنة نفسها (المرساة الملتقطة عند
          // الضغط) — close() البرمجي يشغّل خروج المكتبة نفسه.
          if (closeSheetOnShown) sheetAtPress.current?.close?.();
          if (resetOnShown) setPhase('idle');
        }}
      />
    );
  }

  return (
    <Button
      ref={btnRef}
      variant="primary"
      size="md"
      className={className ? `sim-save-btn ${className}` : 'sim-save-btn'}
      disabled={disabled || phase === 'sending' || phase === 'saved'}
      saveState={phase === 'idle' ? 'idle' : phase}
      onPress={press}
      onSaveShown={() => {
        onSaveShown?.();
        // التزام الإغلاق: الورقة الحاضنة نفسها (المرساة الملتقطة عند
        // الضغط) — close() البرمجي يشغّل خروج المكتبة نفسه (خروج 250 ثم
        // onDismiss+onClosed وضمان لا يتيمة داخليًا)؛ عقدة مفكوكة
        // (فُكّت الورقة قبل الظهور) فالاستدعاء أثره لا شيء.
        if (closeSheetOnShown) sheetAtPress.current?.close?.();
        if (resetOnShown) setPhase('idle');
      }}
    >
      {label}
    </Button>
  );
}
