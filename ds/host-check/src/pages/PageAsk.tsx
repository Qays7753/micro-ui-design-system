/* PageAsk — عائلة اسأل. */
import { useState } from 'react';
import {
  AskAboutThis,
  AskAnswer,
  AskButton,
  AskComputedResult,
  AskContextChip,
  AskDraftCard,
  AskLimit,
  AskNavResult,
  AskPanel,
  AskReplies,
  AskThinking,
  AskUserMessage,
} from '@micro/ds';
import { Case } from '../harness';

export function PageAsk() {
  const [ask, setAsk] = useState('');
  const [draft, setDraft] = useState<'pending' | 'saved'>('pending');

  return (
    <>
      <Case
        id="AskPanel"
        title="لوحة اسأل"
        trigger="افتح اللوحة"
        closeTrigger="أغلق"
        onTrigger={() => setAsk('افتح')}
        onClose={() => setAsk('')}
      >
        {ask ? (
          <AskPanel label="اسأل" value="" onDismiss={() => setAsk('')} onSend={() => setAsk('')}>
            <AskAnswer state="idle">
              <p>جواب المساعد</p>
            </AskAnswer>
          </AskPanel>
        ) : (
          <span data-hc-empty-ask="hidden" />
        )}
      </Case>
      <Case id="AskButtonInline" title="زر اسأل — بالاسم">
        <AskButton selected showLabel onPress={() => undefined} />
      </Case>
      <Case id="AskAboutThis" title="اسأل عن هذا">
        <AskAboutThis label="اسأل عن هذا الطلب" onPress={() => undefined} />
      </Case>
      <Case id="AskAnswer" title="جواب اسأل">
        <AskAnswer state="idle">
          <p>مبيعات الأسبوع 1,240 ديناراً</p>
        </AskAnswer>
      </Case>
      <Case id="AskThinking" title="تفكير اسأل">
        <AskThinking />
      </Case>
      <Case id="AskUserMessage" title="رسالة المستخدم">
        <AskUserMessage label="كم مبيعات الأسبوع؟" />
      </Case>
      <Case id="AskReplies" title="ردود اسأل">
        <AskReplies
          options={[
            { label: 'هذا الأسبوع', caption: 'آخر 7 أيام' },
            { label: 'الأسبوع الماضي' },
          ]}
          onPress={() => undefined}
        />
      </Case>
      <Case
        id="AskDraftCard"
        title="بطاقة مسودة اسأل"
        trigger="نفّذ"
        onTrigger={() => setDraft(draft === 'pending' ? 'saved' : 'pending')}
      >
        <AskDraftCard
          title="بيع نقدي"
          value={1250.5}
          direction="in"
          items={[
            { value: 'cash', label: 'الصندوق' },
          ]}
          state={draft}
        />
      </Case>
      <Case id="AskContextChip" title="رقيمة سياق اسأل">
        <AskContextChip label="الطلبات" />
      </Case>
      <Case id="AskComputedResult" title="نتيجة محسوبة">
        <AskComputedResult label="صافي اليوم" value="870.000" items={{ caption: "مجموع حركات اليوم", rows: [] }} />
      </Case>
      <Case id="AskNavResult" title="نتيجة تنقل">
        <AskNavResult label="افتح حركات اليوم" onPress={() => undefined}>
          <span>12 حركة</span>
        </AskNavResult>
      </Case>
      <Case id="AskLimit" title="حدّ اسأل">
        <AskLimit tone="neutral" label="بقيت 3 أسئلة اليوم" />
      </Case>
    </>
  );
}
