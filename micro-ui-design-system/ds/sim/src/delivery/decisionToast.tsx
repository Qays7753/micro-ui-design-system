/**
 * decisionToast.tsx — قرار 34 (U3 «يؤكد ما حدث فعلاً»): «كل شيء سليم»
 * و«استلمت» فوريتان بلا سؤال، وبعد كل منهما Toast «تراجع» (5000 كما في
 * 23.12) يعيد كل شيء كما كان، في مكانه نفسه — أفعال التراجع في طبقة
 * البيانات (booking/undoConfirmArrival وbooking/undoReceivedMoney).
 *
 * النموذج: سطر تراجع «حُذف من المتتبّع» في «الطلبات» نفسه (useToastExit
 * + sim-toast-undo + sim-toast--closing).
 */
import { useState } from 'react';
import { Toast } from '@micro/ds';
import { useSimDispatch } from '../state/store';
import { useToastExit } from '../motion/toastMotion';
import type { Booking } from '../data/bookings';

/** Toast قرار فوري واحد: نصه وأثر التراجع فيه. */
interface DecisionToastState {
  label: string;
  undo: () => void;
}

/**
 * قرار 34 — إطلاق Toast «تراجع» بعد فعل فوري، وإعادته بضغط «تراجع».
 * تُركَّب العقدة (node) مرة في الشاشة، وfire من أي زر مباشر فيها.
 */
export function useDecisionToast() {
  const dispatch = useSimDispatch();
  const [toast, setToast] = useState<DecisionToastState | null>(null);
  const toastExit = useToastExit(toast !== null ? 5000 : Infinity);

  /** «كل شيء سليم» (ص11): يُنفَّذ فورًا، والتراجع يعيد الحجز كما كان. */
  const fireAllFine = (snapshot: Booking) => {
    dispatch({ type: 'booking/ownerConfirmArrival', bookingId: snapshot.id });
    setToast({
      label: 'تأكّد وصول الغرض.',
      undo: () => dispatch({ type: 'booking/undoConfirmArrival', snapshot }),
    });
  };

  /** «استلمت» (استلام المبالغ): يُنفَّذ فورًا، والتراجع يعيد الرصيد. */
  const fireReceived = (bookingId: string) => {
    dispatch({ type: 'booking/ownerReceivedMoney', bookingIds: [bookingId] });
    setToast({
      label: 'سُجّل استلام المبلغ.',
      undo: () => dispatch({ type: 'booking/undoReceivedMoney', bookingIds: [bookingId] }),
    });
  };

  const node =
    toast !== null && toastExit.visible ? (
      <Toast
        label={toast.label}
        onDismiss={toastExit.dismiss}
        trailing={
          <button
            type="button"
            className="sim-toast-undo"
            onClick={() => {
              toast.undo();
              setToast(null);
            }}
          >
            تراجع
          </button>
        }
        className={toastExit.closing ? 'sim-toast--closing' : undefined}
      />
    ) : null;

  return { fireAllFine, fireReceived, node };
}
