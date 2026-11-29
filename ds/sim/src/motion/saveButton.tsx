/**
 * motion/saveButton.tsx — ح40 «الحفظ داخل الزر» (§6.1 من مواصفة مانج،
 * أمر المالك 2026-11-29، جاء مع وحدة الحالات M7/MC1).
 *
 * تعارض 11 (مسجَّل في REPORT-MOTION): شريط المكتبة `ActionBar` لا يملك
 * `saveState` — الغلاف يركّب `ActionBar` نفسه (بلا نسخ CSS ولا تعديل
 * ds/src) ويدير الحالة من الطبقة:
 *  - `sending`: قبل `pending-delay` 300 لا تغيّر مرئيًا؛ بعده التسمية
 *    opacity 1→0 والـspinner 0→1 كلاهما `duration.xs` (الشيم على
 *    `.mds-button-label` و`.mds-button-spinner` داخل نطاق الحركة)،
 *    و`aria-busy` فوري من الزر نفسه.
 *  - `saved` (حتى لو وصل قبل 300 — انتقال مبكر ح24: بلا «يُرسل…»
 *    أصلًا): spinner (أو التسمية إن لم يظهر) opacity→0 في `exit.xs`،
 *    و✓ (`SelectedIcon` 20) تُكشف `clip-path: inset(0 100% 0 0) →
 *    inset(0)` في `check-draw` 300 بـease-out، ثم ثبات `save-hold` 200،
 *    ثم `onSaveShown` — الإجمالي 500 من `saved` (ق1 ±16). تقليل الحركة:
 *    ✓ كاملة فورًا + ثبات `save-hold-reduced` 500 — نفس الإجمالي.
 *  - `failed`: التسمية تعود فورًا (0 بلا حركة — ح29)، والخطأ في مكانه
 *    (الرسالة يعرضها التطبيق).
 *  - **بلا `Toast` وبلا نص «حُفظ» ظاهر** (§6.2-4): الإعلان لقارئ الشاشة
 *    فقط عبر منطقة aria-live مخفية (ق3: مرة واحدة بأدب).
 *
 * عرض الزر ثابت (ق2 ±0.5px): التسمية تخرج بـopacity (تحتفظ بمساحتها)
 * و✓ مطلقة فوق الزر كلّه فلا يحرك أي عنصر التخطيط.
 *
 * عند النقل: `saveState` يدخل `Button`/`ActionBar` في ds/src ويُحذف
 * هذا الغلاف مع حالته الآلية.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ActionBar, SelectedIcon } from '@micro/ds';
import { MOTION } from './tokens';

export type SavePhase = 'idle' | 'sending' | 'saved' | 'failed';

export interface SaveButtonProps {
  /** التسمية الثابتة للزر الأساسي (23.20). */
  label: string;
  /** يُعطَّل مع بقية الأسباب (النموذج ناقص مثلًا) — الحالة نفسها تعطّل الضغط. */
  disabled?: boolean;
  /** الثانوي النصي الاختياري (يُمرَّر إلى ActionBar كما هو). */
  caption?: string;
  onRetry?: () => void;
  /** إشارة التمرير لحد الشريط (23.16) — الورقة تملكها، والافتراضي true. */
  leading?: boolean;
  /**
   * الحفظ نفسه — يُستدعى لحظة الضغط (بلا حفظ متفائل: القائمة لا تُدرج
   * شيئًا قبل تأكيده — §6.2-1). ما يعود منه (متزامن أو Promise) هو تأكيد
   * الخادم: وعوده فورًا يعني حفظًا لحظيًا فيمر الانتقال المبكر إلى ✓.
   */
  save: () => void | Promise<void>;
  /** يُطلق بعد ✓ كاملة وثبات save-hold — التطبيق يغلق الورقة هنا (ح06). */
  onSaveShown: () => void;
  /** الفشل: التسمية تعود فورًا والخطأ في مكانه (4.7 يعرضه التطبيق). */
  onFailed?: (error: unknown) => void;
  className?: string;
}

/** مهلة ظهور «يُرسل…» — نفس رمز ح24 الذي انتقل إلى الزر (§6.2-1). */
const PENDING_DELAY = MOTION['pending-delay'];
/**
 * من `saved` إلى `onSaveShown` (ق1: 500 ±16 في المستوى القياسي):
 * ✓ بقصّ check-draw 300 ثم ثبات save-hold 200. تقليل الحركة: ✓ كاملة
 * فورًا ثم ثبات save-hold-reduced 500 — نفس الإجمالي 500 (جدول §6.2-7)،
 * فمؤقت واحد يخدم المستويين والفرق البصري في CSS.
 */
const SHOWN_AT = MOTION['check-draw'] + MOTION['save-hold'];

export function SaveButton({
  label,
  disabled = false,
  caption,
  onRetry,
  leading = true,
  save,
  onSaveShown,
  onFailed,
  className,
}: SaveButtonProps) {
  const [phase, setPhase] = useState<SavePhase>('idle');
  const [sendShown, setSendShown] = useState(false);
  const sendTimer = useRef<number | null>(null);
  const shownTimer = useRef<number | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (sendTimer.current !== null) window.clearTimeout(sendTimer.current);
      if (shownTimer.current !== null) window.clearTimeout(shownTimer.current);
    };
  }, []);

  const clearSendTimer = () => {
    if (sendTimer.current !== null) {
      window.clearTimeout(sendTimer.current);
      sendTimer.current = null;
    }
  };

  const onDone = useCallback(() => {
    if (!alive.current) return;
    clearSendTimer();
    // الانتقال المبكر (ح24): وصل saved قبل 300 → لا «يُرسل…» في DOM أصلًا.
    setSendShown(false);
    setPhase('saved');
    if (shownTimer.current !== null) window.clearTimeout(shownTimer.current);
    shownTimer.current = window.setTimeout(() => {
      if (!alive.current) return;
      onSaveShown();
    }, SHOWN_AT);
  }, [onSaveShown]);

  const fail = useCallback(
    (error: unknown) => {
      if (!alive.current) return;
      clearSendTimer();
      setSendShown(false);
      setPhase('failed');
      onFailed?.(error);
    },
    [onFailed],
  );

  const press = useCallback(() => {
    if (phase !== 'idle' || disabled) return;
    setPhase('sending');
    setSendShown(false);
    // مهلة 300: إن ظهرت فتظهر «يُرسل…»/الدوّار والتسمية تخفت (ح40 sending).
    sendTimer.current = window.setTimeout(() => {
      if (alive.current) setSendShown(true);
    }, PENDING_DELAY);
    let p: Promise<void>;
    try {
      p = Promise.resolve(save());
    } catch (error) {
      fail(error);
      return;
    }
    p.then(onDone, fail);
  }, [phase, disabled, save, onDone, fail]);

  const busy = phase === 'sending' || phase === 'saved';

  return (
    <div
      className={className ? `sim-save-bar ${className}` : 'sim-save-bar'}
      data-sim-save={phase}
      data-sim-send-shown={sendShown ? 'true' : 'false'}
    >
      <ActionBar
        label={label}
        disabled={disabled || phase === 'failed'}
        loading={busy}
        onPress={press}
        caption={caption}
        onRetry={onRetry}
        leading={leading}
        trailing={
          <span className="sim-save-check" aria-hidden="true">
            <SelectedIcon size={20} />
          </span>
        }
      />
      {/* ق3 — الإعلان لقارئ الشاشة مرة واحدة بأدب، وبلا نص ظاهر (§6.2-4). */}
      <span role="status" aria-live="polite" className="sim-sr-only">
        {phase === 'saved' ? 'حُفظ' : ''}
      </span>
    </div>
  );
}
