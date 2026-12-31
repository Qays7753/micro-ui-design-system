/**
 * HelpScreen — «المساعدة» (MICRO-HELP-PHOTO-INSTALL-1.0 §1 — H01/H02،
 * خلف PANEL_NEXT_READY): «اسأل مايكرو» أولاً (يفتح المحادثة)، ثم
 * «يسألون كثيراً» — ستة أسئلة بكلمات الناس، الضغط يفتح الجواب في
 * مكانه سطرين أو ثلاثة، وواحد مفتوح في المرة، ثم «لم تجد جوابك؟» —
 * «تواصل معنا، على واتساب» (الرقم 0777717753 — واتساب يفتح رابطه
 * الخارجي، لا شيء داخل التطبيق).
 *
 * الأشكال من النموذج حرفياً: بطاقة «اسأل مايكرو» (72 ارتفاعاً،
 * استدارة 20، رمز الشعار)، وعنوانا القسم (.ct2 ‏14/20/600 ثانوي
 * بهوامش النموذج 24/0/8)، والأسئلة أسطر 56 بفاصل شعري والسهم يدور
 * عند الفتح، والجواب secondary بإزاحة الحاشية، وصف التواصل بطاقة
 * بأيقونة فقاعة الدردشة وثلاث نقاط وسهم النهاية.
 */
import { BackIcon, MicroLogo, ObjectRow } from '@micro/ds';
import { useSimDispatch } from '../../state/store';
import { SimEdgeBack } from '../../motion/edgeBack';
import { ContextBarShell } from '../parts';
import { useState } from 'react';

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
  /* §1: واحد مفتوح في المرة — H02 يعرض الثالث مفتوحاً. */
  const [open, setOpen] = useState<number | null>(2);

  return (
    <SimEdgeBack>
      <div className="sim-screen" data-sim-screen-body="help">
        <ContextBarShell backTo="القائمة" title="المساعدة" />
        {/* هوامش النموذج نفسها تحكم الإيقاع (‎.ct2 ‏24/0/8 وبطاقاته) —
            فجوة الجسم العامة تُصفَّر هنا كي لا تتضاعف فوقها. */}
        <div className="sim-screen__body sim-screen__body--flow">
          {/* §1: «اسأل مايكرو» أولاً — لأنه يجيب فوراً (يفتح المحادثة) */}
          <button
            type="button"
            className="sim-help-ask"
            onClick={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
          >
            <span className="sim-help-ask__mark" aria-hidden="true">
              <MicroLogo size={40} />
            </span>
            <span className="sim-help-ask__text">
              <b>اسأل مايكرو</b>
              <small>اكتب سؤالك أو قله بصوتك</small>
            </span>
            <BackIcon size={16} />
          </button>

          <h2 className="sim-help-heading">يسألون كثيراً</h2>
          <div className="sim-help-faq">
            {HELP_FAQ.map((item, i) => (
              <div key={item.q} className="sim-help-faq__item">
                <button
                  type="button"
                  className="sim-help-faq__q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {item.q}
                  <svg
                    className={open === i ? 'sim-help-faq__chev sim-help-faq__chev--open' : 'sim-help-faq__chev'}
                    width="18"
                    height="18"
                    viewBox="0 0 256 256"
                    fill="var(--mds-color-text-secondary)"
                    aria-hidden="true"
                  >
                    <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.34,90.34L128,165,202.66,90.34a8,8,0,0,1,11,11.32Z" />
                  </svg>
                </button>
                {open === i ? <p className="sim-help-faq__a">{item.a}</p> : null}
              </div>
            ))}
          </div>

          <h2 className="sim-help-heading">لم تجد جوابك؟</h2>
          {/* H01: «تواصل معنا، على واتساب» — فقاعة الدردشة وثلاث نقاط
              (رسم النموذج) وسهم النهاية؛ الضغط يفتح واتساب خارج التطبيق. */}
          <div className="sim-help-contact">
            <ObjectRow
              label="تواصل معنا"
              caption="على واتساب"
              leading={
                <svg width="22" height="22" viewBox="0 0 256 256" fill="var(--mds-color-text-secondary)" aria-hidden="true">
                  <path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM84,116a12,12,0,1,0,12,12A12,12,0,0,0,84,116Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,172,116Zm60,12A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z" />
                </svg>
              }
              trailing={<BackIcon size={16} />}
              onPress={() => {
                if (typeof window !== 'undefined') window.open(CONTACT_WA_URL, '_blank', 'noopener');
              }}
            />
          </div>
        </div>
      </div>
    </SimEdgeBack>
  );
}
