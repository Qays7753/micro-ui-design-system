/**
 * HelpScreen — «المساعدة» (MICRO-HELP-PHOTO-INSTALL-1.0 §1 — H01/H02،
 * خلف PANEL_NEXT_READY): «اسأل مايكرو» أولاً (يفتح المحادثة)، ثم
 * «يسألون كثيراً» — ستة أسئلة بكلمات الناس، الضغط يفتح الجواب في
 * مكانه سطرين أو ثلاثة، وواحد مفتوح في المرة. «لم تجد جوابك؟» بلا
 * رقم تواصل لا يظهر القسم كله أصلاً (§1: «لا يظهر القسم كله بلا
 * رقم») — والمحاكاة بلا رقم.
 *
 * الأشكال من النموذج حرفياً: بطاقة «اسأل مايكرو» (72 ارتفاعاً،
 * استدارة 20، شعار رمز المكتبة)، وعنوانا القسم (14/20/600 ثانوي)،
 * والأسئلة أسطر 56 بفاصل شعري والسهم يدور عند الفتح، والجواب
 * secondary بإزاحة الحاشية.
 */
import { BackIcon, MicroLogo } from '@micro/ds';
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
  { q: 'ما معي لا يساوي ما في مايكرو', a: 'اضغط «راجع فلوسك» وعدّ ما معك. مايكرو يريك الفرق، ويساعدك على تذكّر ما لم يُسجَّل.' },
  { q: 'سجّلت شيئاً بالخطأ', a: 'افتحه من «الحركات»، واضغط «عدّل» أو «ألغِ الحركة». ترى ما سيتغير قبل أن تحفظ.' },
  { q: 'كيف أجد سائقاً؟', a: 'من «التوصيل» افتح «دليل السائقين»، واختر من أين وإلى أين.' },
  { q: 'كيف أعلن في السوق؟', a: 'من «السوق» اضغط زر «+»، واكتب ما تبيعه وسعره.' },
];


export function HelpScreen() {
  const dispatch = useSimDispatch();
  /* §1: واحد مفتوح في المرة — H02 يعرض الثالث مفتوحاً. */
  const [open, setOpen] = useState<number | null>(2);

  return (
    <SimEdgeBack>
      <div className="sim-screen" data-sim-screen-body="help">
        <ContextBarShell backTo="القائمة" title="المساعدة" />
        <div className="sim-screen__body">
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

          {/* §1: «لم تجد جوابك؟» — «لا يظهر القسم كله بلا رقم»،
              والمحاكاة بلا رقم تواصل فالقسم مخفي أصلاً. */}
        </div>
      </div>
    </SimEdgeBack>
  );
}
