/**
 * اسأل — المحادثة الفاضية (المهمة 50): الشعار في وسط المحادثة
 * و«كيف أساعدك اليوم؟» ورأس بسطرين وثلاثة أسئلة أولها بسببه ثم
 * «كل الأسئلة» — كما في المحاكي.
 */
import { useState } from 'react';
import { AskPanel } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: محادثة فارغة';

export default function AskEmptyScreen() {
  const [key, setKey] = useState(0);
  return (
    <AskPanel
      key={key}
      label="ورشة الياسمين للخياطة"
      caption="من: المالية"
      empty
      welcome="كيف أساعدك اليوم؟"
      placeholder="اسأل أو اطلب…"
      suggestionsLayout="list"
      suggestions={[
        { text: 'ما يجب أن أدفعه هذا الأسبوع؟', line: '3 دفعات فات موعدها' },
        'من أحصّل منه أولًا؟',
        'كم ربحت هذا الشهر؟',
      ]}
      onAllSuggestions={() => setKey((k) => k + 1)}
      onSuggestion={() => setKey((k) => k + 1)}
      onHistory={() => setKey((k) => k + 1)}
      onDismiss={() => setKey((k) => k + 1)}
    />
  );
}
