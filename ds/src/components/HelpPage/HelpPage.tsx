/**
 * HelpPage — صفحة «المساعدة» (MICRO-HELP-PHOTO-INSTALL-1.0 §1 — H01/H02):
 * «اسأل مايكرو» أولاً، ثم عنوان «يسألون كثيراً» وبطاقة الأسئلة بسهمها
 * وفتحها، ثم «لم تجد جوابك؟» وصف «تواصل معنا».
 *
 * منقول حرفاً من شاشة «المساعدة» في المحاكي (ONE-COPY P10، الأمر 1،
 * 2027-01-02): العناصر وترتيبها وقيم CSS كما كانت، والأسماء وحدها تغيّرت
 * (sim-help- صار mds-help-). فجوة الجسم الصفرية (sim-screen__body--flow)
 * صارت على الجذر هنا. الكلمات والأسئلة والأجوبة والوجهات من المضيف: لا رابط
 * واتساب ولا متجر ولا تنقّل في المكوّن.
 *
 * واحد مفتوح في المرة (H02: الثالث مفتوح أولاً)، وفتح واحد يغلق الآخر،
 * والضغط الثاني على المفتوح يغلقه. الرسمان (السهم وفقاعة الدردشة) ببيانات
 * مسارها كما هي من النموذج.
 */
import { useState } from 'react';
import { BackIcon } from '../../icons';
import { MicroLogo } from '../MicroLogo/index';
import { ObjectRow } from '../ObjectRow/index';
import type { HelpPageProps } from './HelpPage.types';
import './HelpPage.css';

export function HelpPage({
  askTitle,
  askCaption,
  onAsk,
  questionsTitle,
  items,
  defaultOpen = 2,
  contactTitle,
  contactLabel,
  contactCaption,
  onContact,
  className,
  ...rest
}: HelpPageProps) {
  /* §1: واحد مفتوح في المرة — H02 يعرض الثالث مفتوحاً. */
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className={['mds-help', className].filter(Boolean).join(' ')} {...rest}>
      {/* §1: «اسأل مايكرو» أولاً — لأنه يجيب فوراً */}
      <button type="button" className="mds-help-ask" onClick={onAsk}>
        <span className="mds-help-ask__mark" aria-hidden="true">
          <MicroLogo size={40} />
        </span>
        <span className="mds-help-ask__text">
          <b>{askTitle}</b>
          <small>{askCaption}</small>
        </span>
        <BackIcon size={16} />
      </button>

      <h2 className="mds-help-heading">{questionsTitle}</h2>
      <div className="mds-help-faq">
        {items.map((item, i) => (
          <div key={item.q} className="mds-help-faq__item">
            <button
              type="button"
              className="mds-help-faq__q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <svg
                className={open === i ? 'mds-help-faq__chev mds-help-faq__chev--open' : 'mds-help-faq__chev'}
                width="18"
                height="18"
                viewBox="0 0 256 256"
                fill="var(--mds-color-text-secondary)"
                aria-hidden="true"
              >
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.34,90.34L128,165,202.66,90.34a8,8,0,0,1,11,11.32Z" />
              </svg>
            </button>
            {open === i ? <p className="mds-help-faq__a">{item.a}</p> : null}
          </div>
        ))}
      </div>

      <h2 className="mds-help-heading">{contactTitle}</h2>
      {/* H01: «تواصل معنا، على واتساب» — فقاعة الدردشة وثلاث نقاط (رسم
          النموذج) وسهم النهاية؛ الضغط يبلّغ المضيف. */}
      <div className="mds-help-contact">
        <ObjectRow
          label={contactLabel}
          caption={contactCaption}
          leading={
            <svg width="22" height="22" viewBox="0 0 256 256" fill="var(--mds-color-text-secondary)" aria-hidden="true">
              <path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM84,116a12,12,0,1,0,12,12A12,12,0,0,0,84,116Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,172,116Zm60,12A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z" />
            </svg>
          }
          trailing={<BackIcon size={16} />}
          onPress={onContact}
        />
      </div>
    </div>
  );
}
