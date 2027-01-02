/**
 * اسأل — لم يفهم (المهمة 50): مايكرو لا يعرف الجواب — أزرار الرد
 * (لا ترسل / أرسل للتحسين) وأقرب سؤالين و«كل الأسئلة».
 */
import { useState } from 'react';
import { AskPanel, AskUserMessage, AskAnswer, AskReplies, ObjectRow, MicroLogo, ForwardIcon } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: لم يفهم';

export default function AskNotUnderstoodScreen() {
  const [key, setKey] = useState(0);
  return (
    <AskPanel
      key={key}
      label="ورشة الياسمين للخياطة"
      caption="من: المالية"
      onHistory={() => setKey((k) => k + 1)}
      onDismiss={() => setKey((k) => k + 1)}
    >
      <AskUserMessage label="كم خيطت هذا الأسبوع؟" />
      <AskAnswer mark={<MicroLogo size={24} motion="answer" />}>
        <p>لا أعرف الجواب. جرّب صياغة أخرى، أو اسأل مايكرو عن شيء في مشروعك.</p>
        <AskReplies
          options={['لا ترسل', 'أرسل السؤال للتحسين']}
          onPress={() => setKey((k) => k + 1)}
        />
        <ObjectRow label="أقرب ما أعرفه: كم بعت هذا الأسبوع؟" trailing={<ForwardIcon size={16} />} onPress={() => setKey((k) => k + 1)} />
        <ObjectRow label="كل الأسئلة" trailing={<ForwardIcon size={16} />} onPress={() => setKey((k) => k + 1)} />
      </AskAnswer>
    </AskPanel>
  );
}
