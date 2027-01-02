/**
 * help.tsx — جناح صفحة المساعدة في مختبر الأجنحة (ONE-COPY P10، الأمر 1،
 * 2027-01-02). HelpPage من المكتبة بثلاث حالات حقيقية: كما تُفتح (الثالث
 * مفتوح، والضغط حي)، سؤال آخر مفتوح، وكلها مغلقة. العيّنة تستدعي المكوّن
 * ولا تضيف شكلاً من عندها: الكلمات والأسئلة بيانات هنا، كما في المحاكي.
 */
import { useState } from 'react';
import { HelpPage } from '@micro/ds';
import type { DomainSection } from './index';

/** أسئلة «يسألون كثيراً» — بكلمات النموذج (H01)، كما في المحاكي. */
const FAQ = [
  { q: 'كيف أسجّل بيعاً؟', a: 'من «مشروعي الآن» أو «المالية»، اضغط «بيع». اختر المنتج، واكتب المبلغ، ثم احفظ.' },
  { q: 'زبون لم يدفع بعد، ماذا أفعل؟', a: 'سجّل البيع كالعادة، واكتب ما دفعه الآن. الباقي يظهر في «لك» باسمه، وحين يدفع اضغط «تحصيل».' },
  { q: 'ما معي لا يساوي ما في مايكرو', a: 'اضغط «مطابقة الرصيد» وعدّ ما معك. مايكرو يريك الفرق، ويساعدك على تذكّر ما لم يُسجَّل.' },
  { q: 'سجّلت شيئاً بالخطأ', a: 'افتحه من «الحركات»، واضغط «عدّل» أو «ألغِ الحركة». ترى ما سيتغير قبل أن تحفظ.' },
  { q: 'كيف أجد سائقاً؟', a: 'من «التوصيل» افتح «دليل السائقين»، واختر من أين وإلى أين.' },
  { q: 'كيف أعلن في السوق؟', a: 'من «السوق» اضغط زر «+»، واكتب ما تبيعه وسعره.' },
];

function HelpPageGarden({ label, defaultOpen }: { label: string; defaultOpen: number | null }) {
  const [said, setSaid] = useState('');
  return (
    <div className="lab-garden">
      <span className="lab-label">{label}</span>
      <HelpPage
        askTitle="اسأل مايكرو"
        askCaption="اكتب سؤالك أو قله بصوتك"
        onAsk={() => setSaid('اسأل مايكرو')}
        questionsTitle="يسألون كثيراً"
        items={FAQ}
        defaultOpen={defaultOpen}
        contactTitle="لم تجد جوابك؟"
        contactLabel="تواصل معنا"
        contactCaption="على واتساب"
        onContact={() => setSaid('تواصل معنا')}
      />
      <span className="lab-label" role="status">{said || 'لم يُضغط شيء'}</span>
    </div>
  );
}

export const helpSections: DomainSection[] = [
  {
    id: 'help-page',
    name: 'صفحة المساعدة',
    content: (
      <div data-ds-check="help-page">
        <HelpPageGarden label="كما تُفتح: الثالث مفتوح" defaultOpen={2} />
        <HelpPageGarden label="سؤال آخر مفتوح" defaultOpen={0} />
        <HelpPageGarden label="كلها مغلقة" defaultOpen={null} />
      </div>
    ),
  },
];
