/**
 * motion/askWatcher.tsx — ت17 «Ask» (الملحق قسم 9، دليل التطبيق المضيف):
 * طلب Ask يعيش خارج ورقة اللوحة — يُقدَّم في المخزن (ui.askPending) ويحسمه
 * هذا المراقب بعد ASK_DELAY_MS من محرك SA4 الحي — فإغلاق اللوحة أثناء
 * التفكير **لا يُلغي الطلب**: AskButton (جسر data-sim-ask-loading في
 * motion.css) يواصل إظهار أن التفكير جارٍ (ت17)، وعند وصول الجواب يُسجَّل
 * في المخزن فتظهر نقطة غير المقروء (4.2) إن كانت اللوحة مغلقة لحظة وصوله.
 */

import { useEffect, useRef } from 'react';
import { answerQuestion } from '../ask/ask';
import { lastAnsweredQuestion } from '../ask/AskScreen';
import { ASK_DELAY_MS, type AskResult } from '../ask/types';
import { useSim, useSimDispatch } from '../state/store';

export function AskWatcher() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  });
  // المؤقت مرتبط بالسؤال المعلّق فقط — أي تغيير آخر في الحالة لا يعيده،
  // وإرسال جديد يستبدل المعلّق فيعيد المؤقت (السؤال الأحدث يفوز).
  const pending = state.ui.askPending;
  useEffect(() => {
    if (!pending) return undefined;
    const t = window.setTimeout(() => {
      // البند 4: سؤال المتابعة بالفترة يُفهم على آخر سؤال جاء جوابه
      const result: AskResult = answerQuestion(
        stateRef.current,
        pending,
        new Date().getHours() * 60 + new Date().getMinutes(),
        lastAnsweredQuestion(),
      );
      dispatch({ type: 'ui/askAnswered', result });
    }, ASK_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [pending, dispatch]);
  return null;
}
