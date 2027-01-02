/**
 * اسأل — محادثة (المهمة 50): سؤال وجوابه برقم ومصدره ثم سؤال ثانٍ
 * في انتظار الجواب — الرأس بسطرين والمربع للكتابة.
 */
import { useState } from 'react';
import { AskPanel, AskUserMessage, AskAnswer, AskComputedResult, Money, MicroLogo, MovementRow } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: محادثة';

const SOURCE = {
  caption: 'مجموع حركات «داخل» من 23/11 إلى 29/11',
  rows: [
    <MovementRow label="قماش ساتان" caption="مبيعات" direction="in" value="960" />,
    <MovementRow label="خدمة كيّ" caption="مبيعات" direction="in" value="320" />,
  ],
};

export default function AskConversationScreen() {
  const [key, setKey] = useState(0);
  return (
    <AskPanel
      key={key}
      label="ورشة الياسمين للخياطة"
      caption="من: المالية"
      onHistory={() => setKey((k) => k + 1)}
      onDismiss={() => setKey((k) => k + 1)}
    >
      <AskUserMessage label="كم بعت هذا الأسبوع؟" />
      <AskAnswer
        mark={<MicroLogo size={24} motion="answer" />}
        suggestions={['كم صافي الشهر؟', 'أعلى يوم مبيعًا؟', 'كم في الصناديق الآن؟']}
        onSuggestion={() => setKey((k) => k + 1)}
      >
        <p>بعت هذا الأسبوع <Money value={1280} /> من 32 حركة. أعلى يوم كان الخميس.</p>
        <AskComputedResult label="مبيعات الأسبوع" value="1,280" trailing="د" items={SOURCE} />
      </AskAnswer>
      <AskUserMessage label="وكم صافي الشهر؟" />
    </AskPanel>
  );
}
