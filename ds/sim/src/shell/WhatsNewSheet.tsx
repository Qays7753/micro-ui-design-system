/**
 * WhatsNewSheet — صفحة «ما الجديد» (طلب المالك، جولة 0.3.19): ورقة من زر
 * «ما الجديد» على شاشة الأدوار، تقرأ سجلّ التحديثات من whatsNew.ts وحده
 * (لا نص سجلّ داخل المكوّن) — الأحدث أولًا، ولكل نسخة: رقمها وتاريخها،
 * «ما الجديد»، «ما أُصلح»، «ما لم يكتمل بعد» (إن وُجد)، و«جرّبه هنا»:
 * أي دور وأي شاشة وأي زر. فتحها يسجّل آخر نسخة مقروءة على الجهاز —
 * فتنطفئ علامة «جديد» على الزر (حفظ على الجهاز، مسموح في المحاكاة).
 */
import { useEffect } from 'react';
import { Sheet } from '@micro/ds';
import {
  WHATS_NEW,
  markWhatsNewSeen,
  type WhatsNewEntry,
  type WhatsNewTryWhere,
} from '../whatsNew';

function TryRow({ where }: { where: WhatsNewTryWhere }) {
  return (
    <li className="sim-whatsnew__try-row">
      <span className="sim-whatsnew__role">{where.role}</span>
      <span className="sim-whatsnew__where">
        {where.screen} — {where.button}
      </span>
    </li>
  );
}

/** سطر العرض بلا لاحقة الوكيل (أمر ما-قبل-0.20.0 البند 4): سطور
 *  whatsNew.ts تحمل «— الوكيل …» توثيقاً داخلياً لمن كتب السطر — والشاشة
 *  تعرض على المالك النص وحده. whatsNew.ts نفسه لا يُعدّل: الإزالة هنا
 *  فقط، وتصيب آخر السطر حيث ترد اللائقة في السجلّ كله (98/98 سطراً
 *  يحملها تحملها آخراً، ولا سطر يذكر الوكيل في وسطه). */
function displayLine(line: string): string {
  return line.replace(/\s*—\s*الوكيل\s+[^]*$/, '').trimEnd();
}

function Entry({ entry, latest }: { entry: WhatsNewEntry; latest: boolean }) {
  return (
    <article className="sim-whatsnew__entry" data-sim-whatsnew-entry={entry.version}>
      <header className="sim-whatsnew__head">
        <h3 className="mds-type-title-section sim-whatsnew__version">
          النسخة {entry.version}
        </h3>
        {latest ? <span className="sim-whatsnew__chip">أحدث نسخة</span> : null}
        <span className="sim-whatsnew__date">
          <bdi dir="ltr">{entry.date}</bdi>
        </span>
      </header>

      <section className="sim-whatsnew__section">
        <h4 className="mds-type-label sim-whatsnew__section-title">ما الجديد</h4>
        <ul className="sim-whatsnew__list">
          {entry.added.map((line, i) => (
            <li key={i}>{displayLine(line)}</li>
          ))}
        </ul>
      </section>

      {entry.fixed.length > 0 ? (
        <section className="sim-whatsnew__section">
          <h4 className="mds-type-label sim-whatsnew__section-title">ما أُصلح</h4>
          <ul className="sim-whatsnew__list">
            {entry.fixed.map((line, i) => (
              <li key={i}>{displayLine(line)}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {entry.incomplete && entry.incomplete.length > 0 ? (
        <section className="sim-whatsnew__section">
          <h4 className="mds-type-label sim-whatsnew__section-title">
            ما لم يكتمل بعد
          </h4>
          <ul className="sim-whatsnew__list">
            {entry.incomplete.map((line, i) => (
              <li key={i}>{displayLine(line)}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="sim-whatsnew__section">
        <h4 className="mds-type-label sim-whatsnew__section-title">جرّبه هنا</h4>
        <ul className="sim-whatsnew__try">
          {entry.tryHere.map((where, i) => (
            <TryRow key={i} where={where} />
          ))}
        </ul>
      </section>
    </article>
  );
}

export function WhatsNewSheet({ onDismiss }: { onDismiss: () => void }) {
  // فتح الصفحة = آخر نسخة في السجلّ صارت مقروءة على هذا الجهاز.
  useEffect(() => {
    markWhatsNewSeen();
  }, []);

  return (
    <Sheet label="ما الجديد" onDismiss={onDismiss}>
      <div className="sim-whatsnew" data-sim-whatsnew="">
        {WHATS_NEW.map((entry, i) => (
          <Entry key={entry.version} entry={entry} latest={i === 0} />
        ))}
      </div>
    </Sheet>
  );
}
