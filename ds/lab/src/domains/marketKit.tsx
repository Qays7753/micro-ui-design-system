/**
 * domains/marketKit.tsx — صفحات مختبر «تفاصيل الإعلان» حرفياً من نماذج
 * design-kit/13-market (أمر المالك 26/12/2026، الجزء 2 بند 1: مكوّنات
 * الشاشة الناقصة في المكتبة أولاً، بصفحاتها في المختبر):
 *
 * - S12 .ts/.ti: أسعار الكمية ببطاقات — الشرائح الثلاث جنباً إلى جنب
 *   (grid وgap-8) والشريحة المطابقة للعدّاد تملأ brand-anchor («الشريحة
 *   المختارة تتبدّل مع العدد») — العدّاد حيّ فالتبدّل مقيس باللمس.
 * - S12 .qt: عدّاد الكمية بوجوه النموذج (منطقة 48 بوجه 40 radius-md أبيض
 *   محدود الشعر) ومعه «المجموع تقريباً» في طرف الصف (العدّاد يزيد
 *   بالمضاعف 2 من أقل طلب 2 كما في النموذج، والمجموع يتبع الشريحة).
 * - S14: زرّا «اتصل» و«واتساب» بكل حالاتهما الأربع: عادي (اتصل بترولي
 *   وواتساب بأخضر واتساب)، وأثناء الضغط (الأخضر يغمق — يُرى باللمس
 *   المطوّل على زر واتساب في أي عيّنة)، وواتساب المفضّل عند المورّد
 *   (يتبدّل المكان لا اللون)، وبلا إنترنت (الزران محايدان بلا روابط).
 *
 * كل عيّنة حيّة: العدّادات تملك حالتها، وروابط الاتصال روابط حقيقية
 * (tel:/wa.me — تسليم الضغطة لمعالج خارج الصفحة هو أثرها كما في عيّنات
 * التوصيل)، ولا معالجاً فارغاً في أي عنصر (قاعدة المختبر 2.1).
 */
import { useState } from 'react';
import {
  ContactBar,
  Money,
  PriceTierTable,
  QuantityStepper,
  t,
} from '@micro/ds';
import type { PriceTier } from '@micro/ds';

/* شرائح النموذج حرفياً (S12): من 2 رول ‏8.500، من 10 ‏7.500، من 50 ‏6.300
   (بكسل PriceTier كما في حدائق السوق — قيمة "kit-n" للتعريف). */
const KIT_TIERS: readonly PriceTier[] = [
  { value: 'kit-2', from: 2, price: 8500 },
  { value: 'kit-10', from: 10, price: 7500 },
  { value: 'kit-50', from: 50, price: 6300 },
];

/** الشريحة المطابقة لعددٍ ما: آخر شريحة يبلغها العدد (كما تحسب الشاشة). */
function tierIndexFor(qty: number, tiers: readonly PriceTier[]): number {
  let idx = 0;
  for (let i = 0; i < tiers.length; i += 1) {
    if (qty >= tiers[i].from) idx = i;
  }
  return idx;
}

/** S12 .ts/.ti + .qt معاً: البطاقات تتبدّل مع العدّاد والمجموع يتبع
 *  الشريحة — عيّنة واحدة تثبت عقدَي المكوّنين باللمس الحقيقي. */
function KitTierCardsGarden() {
  const [qty, setQty] = useState(2);
  const tierIndex = tierIndexFor(qty, KIT_TIERS);
  const estimate = qty * Number(KIT_TIERS[tierIndex].price);
  return (
    <div className="lab-garden" data-ds-check="market-kit-tiers">
      <div className="lab-row lab-row--full">
        <span className="lab-label">
          {`أسعار الكمية ببطاقات S12 — الشريحة المختارة تتبدّل مع العدد (العدد ${qty} والشريحة ${tierIndex + 1} من ${KIT_TIERS.length})`}
        </span>
        <div className="lab-sheet-stage">
          <PriceTierTable
            variant="cards"
            unit="رول"
            items={KIT_TIERS}
            highlight={tierIndex}
          />
          <div className="lab-market-kit-qt">
            <QuantityStepper
              label={t('market.quantityLabel', { unit: 'رول' })}
              value={qty}
              min={2}
              step={2}
              variant="face"
              total={<Money value={estimate} />}
              totalLabel="المجموع تقريباً"
              onChange={setQty}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** S12 .qt وحدها: عدّاد الوجوه مع «المجموع تقريباً» — بأقل طلب 2
 *  ومضاعف 2 كما في النموذج، و«−» تقف عند الحد. */
function KitStepperTotalGarden() {
  const [qty, setQty] = useState(2);
  const [hits, setHits] = useState(0);
  return (
    <div className="lab-garden" data-ds-check="market-kit-stepper">
      <div className="lab-row lab-row--full">
        <span className="lab-label">
          عدّاد الكمية مع «المجموع تقريباً» (S12) — من أقل طلب 2 وبمضاعف 2، والسعر 8.500 للرول في الشريحة الأولى (نُقر {hits} مرة — العدد {qty})
        </span>
        <div className="lab-sheet-stage">
          <QuantityStepper
            label={t('market.quantityLabel', { unit: 'رول' })}
            value={qty}
            min={2}
            step={2}
            variant="face"
            total={<Money value={qty * 8500} />}
            totalLabel="المجموع تقريباً"
            onChange={(v) => { setQty(v); setHits((n) => n + 1); }}
          />
        </div>
      </div>
    </div>
  );
}

/** S14: زرّا «اتصل» و«واتساب» بكل الحالات — أربع عيّنات كصفوف النموذج.
 *  «أثناء الضغط» عيّنة بذاتها: اضغط زر واتساب ضغطة مطوّلة فترى الأخضر
 *  يغمق. الروابط حقيقية (tel:/wa.me) كعيّنات التوصيل. */
function KitContactStatesGarden() {
  return (
    <div className="lab-garden" data-ds-check="market-kit-contact">
      <div className="lab-row lab-row--full">
        <span className="lab-label">S14 عادي: اتصل بترولي وواتساب بأخضر واتساب</span>
        <div className="lab-sheet-stage">
          <ContactBar value="079 123 4567" label="مؤسسة الخطيب للتغليف" pair="channel" />
        </div>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">S14 أثناء الضغط: اضغط زر واتساب ضغطة مطوّلة — الأخضر يغمق إلى لون الضغط</span>
        <div className="lab-sheet-stage">
          <ContactBar value="079 123 4567" label="مؤسسة الخطيب للتغليف" pair="channel" />
        </div>
      </div>
      {/* D1 (قرار المالك 31/12/2026): المكانان ثابتان دائماً، والتفضيل سطر فوق الزرين. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">يفضّل المورد واتساب: سطر فوق الزرين، و«اتصل» يمين و«واتساب» يسار كما هما</span>
        <div className="lab-sheet-stage">
          <ContactBar value="079 123 4567" label="مؤسسة الخطيب للتغليف" pair="channel" primaryChannel="whatsapp" />
        </div>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">يفضّل المورد الاتصال: السطر يتغير، والزران لا يتحركان</span>
        <div className="lab-sheet-stage">
          <ContactBar value="079 123 4567" label="مؤسسة الخطيب للتغليف" pair="channel" primaryChannel="call" />
        </div>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">S14 بلا اتصال بالإنترنت: الزران محايدان بلا روابط</span>
        <div className="lab-sheet-stage">
          <ContactBar value="079 123 4567" label="مؤسسة الخطيب للتغليف" pair="channel" offline />
        </div>
      </div>
    </div>
  );
}

export const marketKitSections = [
  { id: 'market-kit-tiers', name: t('lab.h.marketKitTiers'), content: <KitTierCardsGarden /> },
  { id: 'market-kit-stepper', name: t('lab.h.marketKitStepper'), content: <KitStepperTotalGarden /> },
  { id: 'market-kit-contact', name: t('lab.h.marketKitContact'), content: <KitContactStatesGarden /> },
];
