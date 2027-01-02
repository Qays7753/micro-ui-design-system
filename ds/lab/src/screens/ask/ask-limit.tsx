/**
 * اسأل — حد الأسئلة (المهمة 50): بعد آخر سؤال في اليوم — جواب الحد
 * («تعود بعد منتصف الليل») وتاريخ اليوم والعدّاد.
 */
import { useState } from 'react';
import { AskPanel, AskUserMessage, AskAnswer, AskLimit, MicroLogo } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: حد الأسئلة';

export default function AskLimitScreen() {
  const [key, setKey] = useState(0);
  return (
    <AskPanel
      key={key}
      label="ورشة الياسمين للخياطة"
      caption="من: المالية"
      onHistory={() => setKey((k) => k + 1)}
      onDismiss={() => setKey((k) => k + 1)}
    >
      <AskUserMessage label="كم ربحت هذا الشهر؟" />
      <AskAnswer mark={<MicroLogo size={24} motion="answer" />}>
        <AskLimit label="انتهت أسئلة اليوم. تعود بعد منتصف الليل." />
      </AskAnswer>
    </AskPanel>
  );
}
