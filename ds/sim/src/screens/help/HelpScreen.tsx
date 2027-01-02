/**
 * HelpScreen — «المساعدة» (MICRO-HELP-PHOTO-INSTALL-1.0 §1 — H01/H02،
 * خلف PANEL_NEXT_READY): «اسأل مايكرو» أولاً (يفتح المحادثة)، ثم
 * «يسألون كثيراً» — ستة أسئلة بكلمات الناس، الضغط يفتح الجواب في
 * مكانه، وواحد مفتوح في المرة، ثم «لم تجد جوابك؟» — «تواصل معنا، على
 * واتساب» (الرقم 0777717753 — واتساب يفتح رابطه الخارجي، لا شيء داخل
 * التطبيق).
 *
 * الشكل كله من HelpPage في المكتبة (ONE-COPY P10، الأمر 1، 2027-01-02):
 * نسخة واحدة هناك، وهنا البيانات والكلمات والأحداث فقط.
 */
import { HelpPage } from '@micro/ds';
import { useSimDispatch } from '../../state/store';
import { SimEdgeBack } from '../../motion/edgeBack';
import { ContextBarShell } from '../parts';

/** أسئلة «يسألون كثيراً» — بكلمات النموذج حرفياً (H01). البائع
 *  والسائق لهما أسئلتهما بالشكل نفسه (§1) — مجموعاتهما عند صاحب
 *  الكلمات؛ البنية تقبل مجموعة لكل دور حين تصل. */
export const HELP_FAQ: ReadonlyArray<{ q: string; a: string }> = [
  { q: 'كيف أسجّل بيعاً؟', a: 'من «مشروعي الآن» أو «المالية»، اضغط «بيع». اختر المنتج، واكتب المبلغ، ثم احفظ.' },
  { q: 'زبون لم يدفع بعد، ماذا أفعل؟', a: 'سجّل البيع كالعادة، واكتب ما دفعه الآن. الباقي يظهر في «لك» باسمه، وحين يدفع اضغط «تحصيل».' },
  { q: 'ما معي لا يساوي ما في مايكرو', a: 'اضغط «مطابقة الرصيد» وعدّ ما معك. مايكرو يريك الفرق، ويساعدك على تذكّر ما لم يُسجَّل.' },
  { q: 'سجّلت شيئاً بالخطأ', a: 'افتحه من «الحركات»، واضغط «عدّل» أو «ألغِ الحركة». ترى ما سيتغير قبل أن تحفظ.' },
  { q: 'كيف أجد سائقاً؟', a: 'من «التوصيل» افتح «دليل السائقين»، واختر من أين وإلى أين.' },
  { q: 'كيف أعلن في السوق؟', a: 'من «السوق» اضغط زر «+»، واكتب ما تبيعه وسعره.' },
];

/** رقم التواصل (أمر المالك 27/12/2026): واتساب الدعم 0777717753 —
 *  الرابط الدولي بلا الصفر القائد. */
const CONTACT_WA_URL = 'https://wa.me/962777717753';

export function HelpScreen() {
  const dispatch = useSimDispatch();

  return (
    <SimEdgeBack>
      <div className="sim-screen" data-sim-screen-body="help">
        <ContextBarShell backTo="القائمة" title="المساعدة" />
        <div className="sim-screen__body">
          <HelpPage
            askTitle="اسأل مايكرو"
            askCaption="اكتب سؤالك أو قله بصوتك"
            onAsk={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
            questionsTitle="يسألون كثيراً"
            items={HELP_FAQ}
            contactTitle="لم تجد جوابك؟"
            contactLabel="تواصل معنا"
            contactCaption="على واتساب"
            onContact={() => {
              if (typeof window !== 'undefined') window.open(CONTACT_WA_URL, '_blank', 'noopener');
            }}
          />
        </div>
      </div>
    </SimEdgeBack>
  );
}
