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
  Surface,
  t,
} from '@micro/ds';
import type { PriceTier } from '@micro/ds';

/* شرائح النموذج حرفياً (S12): من 2 رول ‏8.500، من 10 ‏7.500، من 50 ‏6.300
   — المبلغ بالدينار (FIX-LIBRARY 47: كانت 8500 فظهرت «8,500.000 د»). */
const KIT_TIERS: readonly PriceTier[] = [
  { value: 'kit-2', from: 2, price: 8.5 },
  { value: 'kit-10', from: 10, price: 7.5 },
  { value: 'kit-50', from: 50, price: 6.3 },
];

/** الشريحة المطابقة لعددٍ ما: آخر شريحة يبلغها العدد (كما تحسب الشاشة). */
function tierIndexFor(qty: number, tiers: readonly PriceTier[]): number {
  let idx = 0;
  for (let i = 0; i < tiers.length; i += 1) {
    if (qty >= tiers[i].from) idx = i;
  }
  return idx;
}

/** S12 .pc كلها (FIX-LIBRARY 41): بطاقة السعر المعتمدة — Surface بيضاء
 *  ‏328، استدارة 16، حشوة 12 — وفيها بطاقات الشرائح (الشريحة الداكنة تتبدّل
 *  مع العدّاد) والعدّاد بوجهَي النموذج و«المجموع تقريباً» في طرف الصف.
 *  عيّنة واحدة تثبت عقدَي المكوّنين باللمس الحقيقي. */
function KitTierCardsGarden() {
  const [qty, setQty] = useState(2);
  const tierIndex = tierIndexFor(qty, KIT_TIERS);
  const estimate = qty * Number(KIT_TIERS[tierIndex].price);
  return (
    <div className="lab-garden" data-ds-check="market-kit-tiers">
      <div className="lab-row lab-row--full">
        <span className="lab-label">
          {`السعر حسب الكمية — البطاقة الداكنة هي شريحة الكمية (${qty})`}
        </span>
        <Surface className="lab-market-price-card">
          <PriceTierTable
            variant="cards"
            unit="رول"
            unitForms={{ singular: 'رول', plural: 'رولات', defined: 'الرول' }}
            items={KIT_TIERS}
            highlight={tierIndex}
            size="sm"
          />
          <div className="lab-market-kit-qt">
            <QuantityStepper
              label={t('market.quantityLabel', { unit: 'رول' })}
              value={qty}
              min={2}
              step={2}
              variant="face"
              size="lg"
              total={<Money size="inherit" value={estimate} />}
              totalLabel="المجموع تقريباً"
              onChange={setQty}
            />
          </div>
        </Surface>
      </div>
    </div>
  );
}

/** S12 .qt وحدها: عدّاد الوجوه مع «المجموع تقريباً» — بأقل طلب 2
 *  ومضاعف 2 كما في النموذج، و«−» تقف عند الحد. */
function KitStepperTotalGarden() {
  const [qty, setQty] = useState(2);
  return (
    <div className="lab-garden" data-ds-check="market-kit-stepper">
      <div className="lab-row lab-row--full">
        <span className="lab-label">
          {`عداد الكمية بالمضاعف 2 من أقل طلب 2 (العدد ${qty})`}
        </span>
        <div className="lab-market-kit-qt">
          <QuantityStepper
            label={t('market.quantityLabel', { unit: 'رول' })}
            value={qty}
            min={2}
            step={2}
            variant="face"
            size="lg"
            total={<Money size="inherit" value={qty * 8.5} />}
            totalLabel="المجموع تقريباً"
            onChange={setQty}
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
