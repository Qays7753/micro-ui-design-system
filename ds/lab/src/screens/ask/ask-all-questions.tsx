/**
 * اسأل — كل الأسئلة (المهمة 50): ورقة detail — بطاقة الاكتشاف ثم
 * المواضيع الأحد عشر تحت كل منها سؤاله كمثال، والبحث داخلها.
 */
import { useState } from 'react';
import { Sheet, TextField, Button, ObjectRow } from '@micro/ds';

export const SCREEN_NAME = 'اسأل: كل الأسئلة';

const TOPICS: ReadonlyArray<{ topic: string; example: string }> = [
  { topic: 'الفلوس الموجودة', example: 'كم معي الآن؟' },
  { topic: 'الربح', example: 'كم ربحت هذا الشهر؟' },
  { topic: 'المبيعات', example: 'كم بعت هذا الأسبوع؟' },
  { topic: 'المصاريف', example: 'كم مصروف هذا الشهر؟' },
  { topic: 'لي عند الناس', example: 'من عليه دين لي؟' },
  { topic: 'عليّ', example: 'كم عليّ من دين؟' },
  { topic: 'الطلبات', example: 'أين وصل طلب رنا؟' },
  { topic: 'المنتجات والأسعار', example: 'ما أكثر منتج يبيع؟' },
  { topic: 'الزبائن والموردون', example: 'من أكثر زبائني شراءً؟' },
  { topic: 'فلوسي والمشروع', example: 'ما أهم شيء أعمله اليوم؟' },
  { topic: 'صورة كاملة', example: 'كيف حال مشروعي؟' },
];

export default function AskAllQuestionsScreen() {
  const [needle, setNeedle] = useState('');
  const [topic, setTopic] = useState<string | null>(null);
  const hits = TOPICS.filter((t) => needle.trim().length >= 2 && (t.topic.includes(needle.trim()) || t.example.includes(needle.trim())));
  return (
    <Sheet variant="detail" label={topic ?? 'كل الأسئلة'} onDismiss={() => { setTopic(null); setNeedle(''); }}>
      <TextField label="ابحث في الأسئلة" placeholder="دين، ربح، طلب..." value={needle} onChange={setNeedle} dir="rtl" />
      {needle.trim().length >= 2 ? (
        hits.length > 0 ? (
          hits.map((t) => (
            <ObjectRow key={t.topic} label={t.example} caption={t.topic} onPress={() => { setTopic(t.topic); setNeedle(''); }} />
          ))
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--mds-space-12)', alignItems: 'flex-start' }}>
            <p className="mds-type-body" style={{ margin: 0, color: 'var(--mds-color-text-secondary)' }}>لا سؤال فيه «{needle.trim()}».</p>
            <Button variant="secondary" onPress={() => setNeedle('')}>اسأل مايكرو عنه</Button>
          </div>
        )
      ) : topic !== null ? (
        <>
          <Button variant="text" onPress={() => setTopic(null)}>كل الأسئلة</Button>
          {TOPICS.filter((t) => t.topic === topic).map((t) => (
            <ObjectRow key={t.example} label={t.example} onPress={() => undefined} />
          ))}
        </>
      ) : (
        <>
          <ObjectRow
            label="كم زائراً شاهد إعلاني؟"
            caption="هل تعرف أن مايكرو يجيب عن هذا؟"
            onPress={() => setTopic('صورة كاملة')}
          />
          {TOPICS.map((t) => (
            <ObjectRow
              key={t.topic}
              label={t.topic}
              caption={t.example}
              onPress={() => setTopic(t.topic)}
            />
          ))}
        </>
      )}
    </Sheet>
  );
}
