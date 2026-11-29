/**
 * motion/askWatcher.tsx — ت17 «Ask» (الملحق قسم 9، دليل التطبيق المضيف):
 * طلب Ask يعيش خارج ورقة اللوحة — يُقدَّم في المخزن (ui.askPending) ويحسمه
 * هذا المراقب بعد ASK_DELAY_MS من محرك SA4 الحي — فإغلاق اللوحة أثناء
 * التفكير **لا يُلغي الطلب**: AskButton (جسر data-sim-ask-loading في
 * motion.css) يواصل إظهار أن التفكير جارٍ (ت17: state=loading على
 * AskButton حين اللوحة مغلقة)، وعند وصول الجواب يُسجَّل في المخزن فتظهر
 * نقطة غير المقروء على الزر (4.2) إن كانت اللوحة مغلقة لحظة وصوله.
 */

import { useEffect, useRef, useState } from 'react';
import { answerQuestion } from '../ask/ask';
import { ASK_DELAY_MS, type AskResult } from '../ask/types';
import { useSim, useSimDispatch } from '../state/store';

export function AskWatcher() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [pending, setPending] = useState<string | null>(null);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  });
  // تتبّع السؤال المعلّق فقط — أي تغيير آخر في الحالة لا يعيد المؤقت.
  useEffect(() => {
    setPending(state.ui.askPending);
  }, [state.ui.askPending]);
  useEffect(() => {
    if (!pending) return undefined;
    const t = window.setTimeout(() => {
      const s = stateRef.current;
      const result: AskResult = answerQuestion(
        s,
        pending,
        new Date().getHours() * 60 + new Date().getMinutes(),
      );
      dispatch({ type: 'ui/askAnswered', result });
    }, ASK_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [pending, dispatch]);
  return null;
}
