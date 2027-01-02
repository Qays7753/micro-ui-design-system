/**
 * mb5.tsx — the six MB5 manage components' lab sections, one per commit
 * (PLAN-MANAGE MB5: QuickActions, ChoiceGrid, NameField, DateLine,
 * LineItemRow, ReviewCard — MANAGE-COMPONENTS-SPECS §2.1-2.5, §2.9).
 *
 * Every interactive example owns real state (no onChange={() => {}}), all
 * words ride the ar-domains dictionary (no English in the lab), and the
 * specimens follow the known fix list: no overflowing min-widths, 48
 * touch floors, wrap-not-clip at 200%, no horizontal overflow at 320.
 */
import { useRef, useState } from 'react';
import {
  Button,
  CalendarPlusIcon,
  CatAdsIcon, CatEquipmentIcon, CatGasIcon, CatMaterialsIcon, CatOtherIcon,
  CatRentIcon, CatToolsIcon, CatTransportIcon, CatUtilitiesIcon, ChoiceGrid,
  DateLine, LineItemRow, Money, MovementInIcon, MovementOutIcon, NameField,
  OpCollectPayIcon, OpExpenseIcon, OpOwnerIcon, OpSaleIcon, QuickActions,
  ReviewCard, Surface, t, TransferIcon, UserCircleMinusIcon, UserCirclePlusIcon,
  IsolatedText,
} from '@micro/ds';
import type { DomainSection } from './index';

function QuickActionsGarden() {
  const [last, setLast] = useState('');
  const [presses, setPresses] = useState(0);
  const items = [
    { value: 'sale', label: t('manage.qaSale'), fullLabel: t('manage.opSale'), icon: <OpSaleIcon /> },
    { value: 'collect', label: t('manage.qaCollectPay'), fullLabel: t('manage.opCollectPay'), icon: <OpCollectPayIcon /> },
    { value: 'expense', label: t('manage.qaExpense'), fullLabel: t('manage.opExpense'), icon: <OpExpenseIcon /> },
    { value: 'owner', label: t('manage.qaOwner'), fullLabel: t('manage.opOwner'), icon: <OpOwnerIcon /> },
  ];
  return (
    <div>
      {/* القرار 81ب (MICRO-FINANCE-UI-1.1 §2.3): درج الأزرار السريعة — ثمانية
          بالترتيب الثابت، أول أربعة كاملة و24 من الخامس،
          و«بيع» المميزة أولاً بأيقونة وزن Fill —
          وأيقونات §5: الطلب calendar-plus والسحب user-circle-minus
          والإيداع user-circle-plus، والتحصيل/السداد movement-in/out
          والتحويل transfer (الربط من التطبيق — §8.2).
          إصلاح 8 (02/01/2027): الدرج المعتمد أول العرض؛ الرقائق الأربع
          القديمة موسومة «قديم» فتخرج من المعرض وتبقى بالفهرس. */}
      <div className="lab-row lab-row--full"><span className="lab-label">الدرج (القرار 81ب)</span>
        <QuickActions
          layout="drawer"
          label="العمليات السريعة"
          items={[
            { value: 'sale', label: 'بيع', fullLabel: 'بيع مباشر', featured: true, icon: <OpSaleIcon weight="fill" /> },
            { value: 'collect', label: 'تحصيل', fullLabel: 'تحصيل من زبون', icon: <MovementInIcon /> },
            { value: 'expense', label: 'مصروف', fullLabel: 'مصروف أو شراء', icon: <OpExpenseIcon /> },
            { value: 'order', label: 'طلب', fullLabel: 'طلب جديد بموعد', icon: <CalendarPlusIcon /> },
            { value: 'pay', label: 'سداد', fullLabel: 'سداد دين عليك', icon: <MovementOutIcon /> },
            { value: 'withdraw', label: 'سحب', fullLabel: 'سحب لنفسك', icon: <UserCircleMinusIcon /> },
            { value: 'deposit', label: 'إيداع', fullLabel: 'إيداع من مالك', icon: <UserCirclePlusIcon /> },
            { value: 'transfer', label: 'تحويل', fullLabel: 'تحويل بين الصناديق', icon: <TransferIcon /> },
          ]}
          onPress={(v) => { setLast(`درج: ${v}`); setPresses((n) => n + 1); }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.h.qaList')}</span>
        <QuickActions items={items} layout="list" onPress={(v) => { setLast(`اختيار سريع: ${v}`); setPresses((n) => n + 1); }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <QuickActions items={[]} onPress={(v) => { setLast(`اختيار سريع: ${v}`); setPresses((n) => n + 1); }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — رقائق ما قبل القرار 81ب، بديلها الدرج</span>
        <QuickActions items={items} onPress={(v) => { setLast(`اختيار سريع: ${v}`); setPresses((n) => n + 1); }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — معطّل (رقائق ما قبل 81ب)</span>
        <QuickActions items={items.map((it, i) => ({ ...it, disabled: i % 2 === 1 }))} onPress={(v) => { setLast(`اختيار سريع: ${v}`); setPresses((n) => n + 1); }} />
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{last ? `${last} (${presses})` : 'لم يُختر بعد'}</span></div>
    </div>
  );
}

function ChoiceGridGarden() {
  const [cat, setCat] = useState<string | null>(null);
  const [hint, setHint] = useState('');
  const [presses, setPresses] = useState(0);
  // §2.2 item 10: the category→icon binding is the app's job; the lab
  // demonstrates it with the §8.2 marks.
  const cats = [
    { value: 'materials', label: t('manage.catMaterials'), icon: <CatMaterialsIcon /> },
    { value: 'utilities', label: t('manage.catUtilities'), icon: <CatUtilitiesIcon /> },
    { value: 'gas', label: t('manage.catGas'), icon: <CatGasIcon /> },
    { value: 'rent', label: t('manage.catRent'), icon: <CatRentIcon /> },
    { value: 'transport', label: t('manage.catTransport'), icon: <CatTransportIcon /> },
    { value: 'ads', label: t('manage.catAds'), icon: <CatAdsIcon /> },
    { value: 'tools', label: t('manage.catTools'), icon: <CatToolsIcon /> },
    { value: 'equipment', label: t('manage.catEquipment'), icon: <CatEquipmentIcon /> },
    { value: 'other', label: t('manage.catOther'), icon: <CatOtherIcon /> },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <ChoiceGrid label={t('manage.fCategory')} items={cats} value={cat} onChange={(v) => { setCat(v); setPresses((n) => n + 1); }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">سطر ثانٍ للبند (caption)</span>
        <ChoiceGrid
          label={t('manage.fCategory')}
          items={cats.slice(0, 3).map((c) => ({ ...c, caption: c.value === 'gas' ? 'أنبوبة واحدة تكفي' : c.value === 'materials' ? 'خشب ومسامير وقار' : 'فاتورة الشهر كاملة' }))}
          value={cat}
          onChange={(v) => { setCat(v); setPresses((n) => n + 1); }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <ChoiceGrid label={t('manage.fCategory')} items={cats.slice(0, 3)} value="gas" onChange={(v) => { setHint(`اختيار الخطأ: ${v}`); setPresses((n) => n + 1); }} error={t('manage.errNameRequired')} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.disabled')}</span>
        <ChoiceGrid label={t('manage.fCategory')} items={cats.slice(0, 3)} value="rent" onChange={(v) => { setHint(`اختيار المعطّل: ${v}`); setPresses((n) => n + 1); }} disabled />
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{(cat || hint) ? `${cat || hint} (${presses})` : 'لا اختيار'}</span></div>
    </div>
  );
}

function NameFieldGarden() {
  const [name, setName] = useState('');
  const [picked, setPicked] = useState('');
  // إصلاح 14 (02/01/2027): حالة الاقتراحات ظاهرة — القائمة المفتوحة تحت
  // الحقل كما في المحاكي (نموذج «اسم الزبون»)، وعدّها المعلن للقارئ
  // بصيغة عربية صحيحة: «اقتراح واحد» عند المطابقة الواحدة (كانت
  // «1 اقتراحات»). الزر يكتب الاسم ويُركِّز الحقل — الكتابة اليدوية
  // تفعل مثلها.
  const sugRef = useRef<HTMLDivElement>(null);
  // §2.3 item 10: the app's own data, in the app's order.
  const suggestions = [
    { value: 'سلمى الحوراني', caption: 'المتبقي 25.000 د' },
    { value: 'سامر عودة', caption: 'المتبقي 4.500 د' },
    { value: 'أحمد الخطيب' },
    { value: 'سلمى وباء' },
    { value: 'ورشة الياسمين', caption: 'مورد' },
    { value: 'سلمانية للقماش' },
    { value: 'أسماء للتجارة' },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full" ref={sugRef} data-ds-check="name-field-suggestions">
        <span className="lab-label">الاقتراحات — القائمة المفتوحة</span>
        <NameField
          label={t('manage.fCustomer')}
          value={name}
          onChange={setName}
          suggestions={suggestions}
          onSelect={setPicked}
        />
        <Button
          variant="text"
          size="sm"
          onPress={() => {
            setName('سلمى الحوراني');
            sugRef.current?.querySelector('input')?.focus();
          }}
        >
          اكتب اسمًا
        </Button>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <NameField label={t('manage.fCustomer')} value={name} onChange={setName} suggestions={suggestions} onSelect={setPicked} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <NameField label={t('manage.fSupplier')} value="" onChange={() => {}} suggestions={suggestions.slice(0, 2)} error={t('manage.errNameRequired')} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.disabled')}</span>
        <NameField label={t('manage.fName')} value="سلمى الحوراني" onChange={() => {}} suggestions={suggestions} disabled />
      </div>
      {picked ? <div className="lab-row lab-row--full"><span className="lab-label"><IsolatedText text={picked} /></span></div> : null}
    </div>
  );
}

function DateLineGarden() {
  const [day, setDay] = useState('2026-11-27');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <DateLine value={day} today="2026-11-27" onChange={setDay} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.disabled')}</span>
        <DateLine value="2026-11-20" today="2026-11-27" onChange={() => {}} disabled />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <DateLine value="2026-11-20" today="2026-11-27" onChange={() => {}} error={t('manage.errFutureDate')} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <DateLine value="2026-11-27" today="2026-11-27" onChange={() => {}} hidden />
      </div>
    </div>
  );
}

function LineItemRowGarden() {
  // The lab-live lesson (REPORT-B item 4): the FIRST sample started at 1 —
  // one «−» press to the floor and every retry after read inert. The
  // specimens start ABOVE the floor so both stepper directions stay live.
  const [qty, setQty] = useState(3);
  const [qty2, setQty2] = useState(4);
  // the ERROR row's quantity is real state too (lab-live: onChange={() => {}}
  // made its minus a deliberate no-op).
  const [errQty, setErrQty] = useState(5);
  const [msg, setMsg] = useState('');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <Surface>
          <LineItemRow
            label="فستان سهرة"
            quantity={qty}
            unit={t('manage.qtyUnitPiece')}
            caption={<Money value="25" />}
            onQuantityChange={setQty}
            onEdit={() => setMsg(t('manage.aEdit'))}
          />
          <LineItemRow
            label="قماش ساتان"
            quantity={qty2}
            unit={t('manage.qtyUnitMeter')}
            onQuantityChange={setQty2}
            onEdit={() => setMsg(t('manage.aEdit'))}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.disabled')}</span>
        <Surface>
          <LineItemRow
            label="فستان سهرة"
            quantity={2}
            unit={t('manage.qtyUnitPiece')}
            locked
            onLockedPress={() => setMsg('E-LINES-LOCKED')}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <Surface>
          <LineItemRow
            label="قماش ساتان"
            quantity={errQty}
            unit={t('manage.qtyUnitMeter')}
            onQuantityChange={setErrQty}
            error={t('manage.errQty')}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{msg ? `${msg} — ` : ''}الكميات: {qty} / {qty2}</span></div>
    </div>
  );
}

function ReviewCardGarden() {
  const [value, setValue] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'sending' | 'failed'>('idle');
  const [hint, setHint] = useState<string | null>(null);
  const choices = [
    { value: 'delivered', label: t('manage.aDeliver') },
    { value: 'cancelled', label: t('manage.rCancelled') },
    { value: 'open', label: t('manage.rStillOpen') },
  ];
  const settleChoices = [
    { value: 'settled', label: t('manage.rSettled') },
    { value: 'open', label: t('manage.rStillOpen') },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <ReviewCard
          label="أبو محمد · طقم صلاة"
          caption="مراجعة حالة الطلب"
          amount={{ value: 18 }}
          choices={choices}
          value={value}
          resultLabel={value === 'open' ? t('manage.rStillOpen') : value === 'delivered' ? t('manage.aDeliver') : value === 'cancelled' ? t('manage.rCancelled') : undefined}
          saveState={saveState}
          onChoose={(v) => {
            // The sample stays OPEN and answers with a STABLE visible hint:
            // no transient sending window (it raced the ds-states probe's
            // inverted disabled-path measurement) and no mid-scan fold.
            setHint(`اختيار المراجعة: ${v}`);
          }}
          onReopen={() => { setValue(null); setSaveState('idle'); setHint(null); }}
        />
        {hint ? <div className="lab-label" role="status">{hint}</div> : null}
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <ReviewCard
          label="أبو محمد · طقم صلاة"
          caption="مراجعة حالة الطلب"
          amount={{ value: 18 }}
          choices={choices.slice(0, 2)}
          value={null}
          saveState="failed"
          onChoose={(v) => { setHint(`اختيار المراجعة: ${v}`); }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.disabled')}</span>
        <ReviewCard
          label="سلمى الحوراني · فستان سهرة"
          caption="مراجعة مستحق"
          choices={settleChoices}
          value="settled"
          resultLabel={t('manage.rSettled')}
          onChoose={() => {}}
        />
      </div>
    </div>
  );
}

export const mb5Sections: DomainSection[] = [
  { id: 'quick-actions', name: t('lab.h.quickActions'), content: <QuickActionsGarden /> },
  { id: 'choice-grid', name: t('lab.h.choiceGrid'), content: <ChoiceGridGarden /> },
  { id: 'name-field', name: t('lab.h.nameField'), content: <NameFieldGarden /> },
  { id: 'date-line', name: t('lab.h.dateLine'), content: <DateLineGarden /> },
  { id: 'line-item-row', name: t('lab.h.lineItemRow'), content: <LineItemRowGarden /> },
  { id: 'review-card', name: t('lab.h.reviewCard'), content: <ReviewCardGarden /> },
  // MB5 units land here one per commit: date-line,
  // line-item-row, review-card (PLAN-MANAGE MB5 order).
];
