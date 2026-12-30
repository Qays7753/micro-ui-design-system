/**
 * S-05/S-06 — محرر الإعلان (مواصفة السوق §7): عمق بثلاث خطوات ثم
 * المعاينة (القرار 10). الرأس: رجوع و«الخطوة N من 3» و«✕» وشريط تقدم
 * بأربعة أجزاء. الخطوة 1 «الإعلان»: الصور (PhotoUploader ستّة) والعنوان
 * والقسم وخصائصه والحالة وصنع في الأردن والوصف؛ الخطوة 2 «السعر»:
 * طريقة التسعير والوحدة وأقل طلب والمضاعف والسعر أو الشرائح
 * (PriceTierBuilder بـ«من كمية» وأولها من أقل طلب) والخيارات؛ الخطوة 3
 * «التعامل والتواصل»: ملخص معبأ من الإعلان السابق لمن له إعلان
 * (القرار 10) وإلا الحقول: الموقع والتوصيل والدفع والرقم والواتساب
 * والقناة المفضلة والساعات. S-06 المعاينة: البطاقة بحالة preview وزر
 * العرض الكامل والنشر بحسب الثقة (3.3). S-07 الخروج بتغييرات. «التالي»
 * يتحقق من حقول الخطوة الحالية فقط، و«احفظ كمسودة» بلا تحقق.
 */
import {
  AmountField,
  Button,
  Checkbox,
  Disclosure,
  IconButton,
  PhotoUploader,
  PriceTierBuilder,
  Radio,
  TextArea,
  TextField,
  Toggle,
  ActionBar,
  ListingCard,
  PageHeader,
  Surface,
} from '@micro/ds';
import type { PhotoItem } from '@micro/ds';
import { useEffect, useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { MK, isJordanianPhone, marketCardProps, parseArabicTimeMinutes, unitOfForm, unitSingular, unitWithCount } from './marketParts';
import { marketUnitById } from '../../data/marketData';
import { OWNER_CONTACT_PHONE } from '../../data/contact';
import { marketCategoryById } from '../../data/marketCategories';
import type { ListingDraft } from '../../state/types';
import { AddIcon, CloseIcon, InfoIcon, Money, ToneWaitingIcon } from '@micro/ds';

/** خطأ الحقل. */
interface FieldError {
  text: string;
}

/** التحقق من الخطوة (S-05: حقول الخطوة الحالية وحدها عند «التالي»). */
function step1Errors(d: ListingDraft): Record<string, FieldError> {
  const e: Record<string, FieldError> = {};
  if (d.photos < 1) e.photos = { text: MK.editor.photosError };
  if (d.title.trim().length < 8) e.title = { text: MK.editor.titleError };
  if (!d.categoryId) e.category = { text: MK.editor.categoryError };
  const cat = d.categoryId ? marketCategoryById(d.categoryId) : undefined;
  if (cat?.kind === 'both' && !d.otherKind) e.otherKind = { text: MK.editor.otherKindError };
  /* «كل <قسم>» في ورقة القسم اختيار صحيح (sub فارغ) — كان يُرفض هنا
   * والحقل يظهر اسم القسم، فرحلة النشر تقف بلا سبب ظاهر (جولة
   * المكوّنات، الرحلة باللمس): القسم لا يُثبت إلا من الورقة، والورقة
   * لا تغلق إلا باختيار قسم أو فرع أو «كل القسم». */

  const isProduct = cat ? (cat.kind === 'product' || (cat.kind === 'both' && d.otherKind === 'product')) : false;
  if (isProduct && !d.condition) e.condition = { text: MK.editor.conditionError };
  if (d.description.trim().length < 20) e.description = { text: MK.editor.descriptionError };
  return e;
}

function step2Errors(d: ListingDraft): Record<string, FieldError> {
  const e: Record<string, FieldError> = {};
  const cat = d.categoryId ? marketCategoryById(d.categoryId) : undefined;
  const isProduct = cat ? (cat.kind === 'product' || (cat.kind === 'both' && d.otherKind === 'product')) : true;
  if (!d.pricing) e.pricing = { text: MK.editor.pricingError };
  if (isProduct) {
    if (!d.unit) e.unit = { text: MK.editor.unitError };
    if (d.unit === 'other' && !d.unitOther.trim()) e.unit = { text: MK.editor.unitError };
    const min = Number(d.minOrderQty);
    if (!d.minOrderQty.trim() || !Number.isFinite(min) || min <= 0) e.minOrder = { text: MK.editor.minOrderError };
    const mult = Number(d.multiple || '1') || 1;
    if (Number.isFinite(min) && min % mult !== 0) e.minOrder = { text: MK.editor.multipleMustDivide(mult) };
    if (d.pricing === 'tiered' && d.tiers.length < 2) e.tiers = { text: MK.editor.tiersMin };
    if (d.pricing === 'fixed' && (!d.price.trim() || !(Number(d.price) > 0))) e.price = { text: MK.editor.priceError };
  } else if (d.pricing === 'startsAt' && (!d.price.trim() || !(Number(d.price) > 0))) {
    e.price = { text: MK.editor.priceError };
  }
  if (!d.availability) e.availability = { text: MK.editor.availabilityError };
  return e;
}

function step3Errors(d: ListingDraft): Record<string, FieldError> {
  const e: Record<string, FieldError> = {};
  if (!d.city || !d.area) e.location = { text: MK.editor.locationError };
  const cat = d.categoryId ? marketCategoryById(d.categoryId) : undefined;
  const isProduct = cat ? (cat.kind === 'product' || (cat.kind === 'both' && d.otherKind === 'product')) : true;
  if (isProduct) {
    if (!d.pickup) e.pickup = { text: MK.editor.pickupError };
    if (d.pickup === 'deliver' && d.deliverCities.length === 0) e.deliverCities = { text: MK.editor.deliverCitiesError };
  }
  if (d.payments.length === 0) e.payments = { text: MK.editor.paymentsError };
  if (!isJordanianPhone(d.phone)) e.phone = { text: MK.editor.phoneError };
  if (d.whatsappMode === 'other' && !isJordanianPhone(d.whatsappNumber)) e.whatsapp = { text: MK.editor.phoneError };
  if (d.hoursMode === 'set') {
    if (d.hoursDays.length === 0) e.hours = { text: MK.editor.hoursDaysError };
    else {
      // R4-36: مقارنة رقمية بالدقائق تقبل «9:00 ص إلى 5:00 م» — كانت
      // مقارنة معجمية ترفض أطول نطاق عمل طبيعي.
      const from = parseArabicTimeMinutes(d.hoursFrom ?? '');
      const to = parseArabicTimeMinutes(d.hoursTo ?? '');
      if (from === null || to === null) e.hours = { text: MK.editor.hoursFormatError };
      else if (from >= to) e.hours = { text: MK.editor.hoursRangeError };
    }
  }
  return e;
}

/** حقل الاختيار (2.2.4): TextField بوضع القراءة يفتح الورقة. */
function PickerField({ label, value, error, onPress }: { label: string; value: string; error?: FieldError; onPress: () => void }) {
  return (
    <div className="sim-picker-field" onClick={onPress} onKeyDown={(e) => e.key === 'Enter' && onPress()} role="button" tabIndex={0} aria-haspopup="dialog">
      <TextField label={label} value={value} onChange={() => undefined} readOnly state={error ? 'error' : 'idle'} caption={error?.text} />
    </div>
  );
}

export function ListingEditorScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const d = state.market.editor;
  const step = state.market.editorStep;
  const mode = state.market.editorMode;
  const [showErrors, setShowErrors] = useState(false);
  // R2-D14: ورقة الخروج تدخل بتلاشٍ وتخرج به — «تابع التعديل» يمرّ بحالة
  // مغادرة قصيرة (exit-xs) قبل إخفاء الستارة فلا تختفي قفزةً.
  const [exitAsk, setExitAsk] = useState<null | true | 'leaving'>(null);
  useEffect(() => {
    if (exitAsk !== 'leaving') return;
    const t = window.setTimeout(() => setExitAsk(null), 80);
    return () => window.clearTimeout(t);
  }, [exitAsk]);
  const [optionSheet, setOptionSheet] = useState<number | 'new' | null>(null);
  // القرار 10: خطوة 3 تفتح ملخصاً لمن له إعلان سابق — حتى يضغط «عدّل».
  // جلسة تحرير جديدة (إعلان آخر أو وضع جديد) تفتحه مجدداً — إعداد الحالة
  // أثناء الرسم (النمط الرسمي) لا بأثر: setState داخل أثر يمنعه
  // react-hooks/set-state-in-effect.
  const [summaryOpen, setSummaryOpen] = useState(true);
  const summarySession = `${state.market.editorEditId ?? 'new'}:${state.market.editorMode}`;
  const [summarySessionSeen, setSummarySessionSeen] = useState(summarySession);
  if (summarySessionSeen !== summarySession) {
    setSummarySessionSeen(summarySession);
    setSummaryOpen(true);
  }
  const editing = state.market.editorEditId != null ? state.market.listings.find((l) => l.id === state.market.editorEditId) : undefined;
  const hasPrevious = state.market.listings.some((l) => l.supplierId === 'aseel' && l.status === 'published' && l.id !== state.market.editorEditId);
  const trusted = state.market.vendor.verification === 'verified';

  const photos: PhotoItem[] = useMemo(
    () => Array.from({ length: d?.photos ?? 0 }, (_, i) => ({ value: `p${i}`, url: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#eceff1"/><text x="60" y="70" font-size="40" text-anchor="middle" fill="#9aa3a7">${i + 1}</text></svg>`)}` })),
    [d?.photos],
  );

  if (d === null) return null;

  const cat = d.categoryId ? marketCategoryById(d.categoryId) : undefined;
  const isProduct = cat ? (cat.kind === 'product' || (cat.kind === 'both' && d.otherKind === 'product')) : true;
  const errors = step === 1 ? step1Errors(d) : step === 2 ? step2Errors(d) : step3Errors(d);
  const stepNum = step === 'preview' ? 4 : step;
  const set = (patch: Partial<ListingDraft>) => dispatch({ type: 'market/editorField', patch });

  const next = () => {
    if (Object.keys(errors).length > 0) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    if (step === 1) dispatch({ type: 'market/editorStep', step: 2 });
    else if (step === 2) dispatch({ type: 'market/editorStep', step: 3 });
    else if (step === 3) dispatch({ type: 'market/editorStep', step: 'preview' });
  };

  const exit = () => {
    if (state.market.editorDirty) setExitAsk(true);
    else dispatch({ type: 'market/editorDiscard' });
  };
  const err = (k: string): FieldError | undefined => (showErrors ? errors[k] : undefined);

  const title = step === 'preview' ? MK.editor.preview : mode === 'edit' ? `${MK.editor.editPrefix}${MK.editor.step(stepNum)}` : MK.editor.step(stepNum);

  return (
    <div className="sim-screen sim-screen--editor" data-sim-screen-body="listingEditor">
      <div className="sim-editor-bar">
        {/* الجرد (الوكيل الخامس): زرا الرأس الخامان صارا مكوّني
            المكتبة — «رجوع» Button نصي sm (اللمس 48 بلا حد أدنى للعرض:
            حجم md بmin-width ‏96 ضيّق العنوان فالتف لسطرين — قيس في
            لقطات القبل/البعد فرُدّ إلى sm) و«✕» IconButton (دائرة 48). */}
        <Button
          variant="text"
          size="sm"
          onPress={() => {
            if (step === 1) exit();
            else if (step === 'preview') dispatch({ type: 'market/editorStep', step: 3 });
            else if (step === 2) dispatch({ type: 'market/editorStep', step: 1 });
            else dispatch({ type: 'market/editorStep', step: 2 });
          }}
        >
          {MK.editor.back}
        </Button>
        {/* L7/Y3: عنوان الشاشة هو h1 الوحيد فيها — المحرر عمق بلا
            ContextBar فرعي، فرأسه الخاص يحمل h1. */}
        <h1 className="sim-editor-bar__title">{title}</h1>
        <IconButton label={MK.editor.close} onPress={exit}>
          {/* R4-44: أيقونة Phosphor X — والحجم من IconButton (24، 23.3). */}
          <CloseIcon />
        </IconButton>
      </div>
      {/* R4-45: شريط التقدم ثلاثة أجزاء كما يقول النص «الخطوة N من 3» —
          تُتّم كلها عند دخول المعاينة (المعاينة خاتمة لا خطوة رابعة). */}
      <div className="sim-editor-progress" role="progressbar" aria-valuenow={step === 'preview' ? 3 : stepNum} aria-valuemin={1} aria-valuemax={3}>
        {[1, 2, 3].map((i) => (
          <span key={i} className={`sim-editor-progress__part${i <= (step === 'preview' ? 3 : stepNum) ? ' is-done' : ''}`} />
        ))}
      </div>

      {/* ملاحظة الإدارة على الخطوة المعنية (يحتاج تعديلاً/مرفوض). */}
      {editing?.adminNote && (step === 1 || showErrors) ? (
        <div className="sim-editor-note">
          <ToneWaitingIcon size={20} /> {MK.editor.adminNote(editing.adminNote)}
        </div>
      ) : null}

      <div className="sim-screen__body sim-editor-body">
        {step === 1 ? (
          <>
            <PageHeader label={MK.editor.stepNames[1]} />
            <div className="sim-editor-photos">
              <PhotoUploader
                label={MK.editor.photos}
                items={photos}
                max={6}
                onChange={(items) => set({ photos: items.length })}
              />
              {/* المحاكاة بلا ملفات: زر إضافة واحد بعدد الصور (بديل
                  منتقي الملفات الحقيقي الذي يفتحه رافع المكتبة — النمط
                  نفسه في ورقة التوثيق). R4-43: بلا زر حذف مكرر — الحذف
                  من قائمة كل بلاطة بتأكيدها (ConfirmSheet من المكتبة)، لا
                  «أزل الأخيرة» الفوري الذي يسقط صورة بنقرة. */}
              <div className="sim-editor-photos__tools">
                <Button variant="secondary" size="sm" onPress={() => set({ photos: Math.min((d.photos ?? 0) + 1, 6) })}>
                  <AddIcon size={16} /> {MK.editor.addPhotoWithCount(d.photos)}
                </Button>
                {err('photos') ? <p className="sim-editor-error">{err('photos')?.text}</p> : null}
              </div>
            </div>
            <TextField
              label={MK.editor.titleField}
              value={d.title}
              onChange={(v) => set({ title: v })}
              placeholder={MK.editor.titlePlaceholder}
              state={err('title') ? 'error' : 'idle'}
              caption={err('title')?.text ?? `${d.title.length}/80`}
            />
            <PickerField
              label={MK.editor.categoryField}
              value={cat ? (d.sub ? `${cat.name} · ${d.sub}` : cat.name) : ''}
              error={err('category')}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-category-picker' })}
            />
            {cat?.kind === 'both' ? (
              <Radio
                label={MK.editor.otherKindField}
                items={[
                  { value: 'product', label: MK.editor.product },
                  { value: 'service', label: MK.editor.service },
                ]}
                value={d.otherKind ?? undefined}
                onChange={(v) => set({ otherKind: v as 'product' | 'service' })}
              />
            ) : null}
            {isProduct ? (
              <>
                <Radio
                  label={MK.editor.conditionField}
                  items={[
                    { value: 'new', label: MK.condition.new },
                    { value: 'used', label: MK.condition.used },
                  ]}
                  value={d.condition ?? undefined}
                  state={err('condition') ? 'error' : 'idle'}
                  onChange={(v) => set({ condition: v as 'new' | 'used' })}
                />
                {err('condition') ? <p className="sim-editor-error">{err('condition')?.text}</p> : null}
                <Toggle label={MK.editor.jordanField} selected={d.madeInJordan} onChange={(v) => set({ madeInJordan: v })} />
              </>
            ) : null}
            <TextArea
              label={MK.editor.descriptionField}
              value={d.description}
              onChange={(v) => set({ description: v })}
              caption={err('description')?.text ?? (isProduct ? MK.editor.descriptionHelpProduct : MK.editor.descriptionHelpService)}
              state={err('description') ? 'error' : 'idle'}
            />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <PageHeader label={MK.editor.stepNames[2]} />
            <Radio
              label={MK.editor.pricingField}
              items={
                isProduct
                  ? [
                      { value: 'fixed', label: `${MK.pricing.fixed} — ${MK.editor.pricingFixedHelp}` },
                      { value: 'tiered', label: `${MK.pricing.tiered} — ${MK.editor.pricingTieredHelp}` },
                      { value: 'byRequest', label: `${MK.pricing.byRequest} — ${MK.editor.pricingByRequestHelp}` },
                    ]
                  : [
                      { value: 'fixed', label: `${MK.pricing.fixed} — سعر واحد للخدمة` },
                      { value: 'startsAt', label: `${MK.pricing.startsAt} — ${MK.editor.pricingStartsAtHelp}` },
                      { value: 'byRequest', label: `${MK.pricing.byRequest} — ${MK.editor.pricingByRequestHelp}` },
                    ]
              }
              value={d.pricing ?? undefined}
              onChange={(v) => set({ pricing: v as ListingDraft['pricing'] })}
            />
            {err('pricing') ? <p className="sim-editor-error">{err('pricing')?.text}</p> : null}
            {isProduct ? (
              <>
                <PickerField
                  label={MK.editor.unitField}
                  value={d.unit === 'other' ? MK.editor.unitOtherRow(d.unitOther) : (marketUnitById(d.unit ?? '') ? `${unitSingular(d.unit ?? '')}` : '')}
                  error={err('unit')}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-unit-picker' })}
                />
                <TextField
                  label={MK.editor.minOrderField}
                  value={d.minOrderQty}
                  onChange={(v) => set({ minOrderQty: v })}
                  caption={err('minOrder')?.text ?? MK.editor.minOrderUnitHelp(unitOfForm(d.unit ?? ''))}
                  state={err('minOrder') ? 'error' : 'idle'}
                  inputMode="decimal"
                />
                <TextField label={MK.editor.multipleField} value={d.multiple} onChange={(v) => set({ multiple: v })} caption={MK.editor.multipleHelp} inputMode="decimal" />
              </>
            ) : null}
            {d.pricing === 'fixed' ? (
              <AmountField label={isProduct ? MK.editor.pricePerUnit(unitOfForm(d.unit ?? '')) : MK.editor.priceServiceField} value={d.price} onChange={(v) => set({ price: v })} caption={err('price')?.text} state={err('price') ? 'error' : 'idle'} />
            ) : null}
            {d.pricing === 'startsAt' ? (
              <AmountField label={MK.editor.priceStartsAtField} value={d.price} onChange={(v) => set({ price: v })} caption={err('price')?.text} state={err('price') ? 'error' : 'idle'} />
            ) : null}
            {d.pricing === 'tiered' && isProduct ? (
              <>
                <PriceTierBuilder
                  label={MK.editor.tiers}
                  unit={unitWithCount(Number(d.minOrderQty || '1'), d.unit ?? undefined)}
                  items={d.tiers.map((t, i) => ({ value: `t${i}`, from: t.from, price: t.price }))}
                  onChange={(items) =>
                    set({
                      tiers: items.map((t) => ({ from: t.from, price: Number(t.price) })),
                    })
                  }
                  model="from"
                  firstFrom={Number(d.minOrderQty || '1')}
                  minItems={2}
                  maxItems={6}
                />
                {err('tiers') ? <p className="sim-editor-error">{err('tiers')?.text}</p> : null}
              </>
            ) : null}
            {d.pricing === 'byRequest' ? (
              <TextField label={MK.editor.priceNoteField} value={d.priceNote} onChange={(v) => set({ priceNote: v })} placeholder={MK.editor.priceNotePlaceholder} />
            ) : null}
            <Radio
              label={MK.editor.availabilityField}
              items={
                isProduct
                  ? [
                      { value: 'available', label: MK.availability.available },
                      { value: 'onDemand', label: MK.availability.onDemand },
                      { value: 'temporarilyUnavailable', label: MK.availability.temporarilyUnavailable },
                    ]
                  : [
                      { value: 'available', label: MK.availability.availableService },
                      { value: 'busy', label: MK.availability.busy },
                    ]
              }
              value={d.availability ?? undefined}
              onChange={(v) => set({ availability: v as ListingDraft['availability'] })}
            />
            {err('availability') ? <p className="sim-editor-error">{err('availability')?.text}</p> : null}
            {isProduct ? (
              <Disclosure label={MK.editor.optionsTitle} caption={String(d.options.length)}>
                <div className="sim-rows">
                  {d.options.map((o, i) => (
                    <p key={o.name} className="sim-market-option">
                      <span className="sim-market-option__name">{o.name}</span>
                      {/* R4-49: سعر الخيار بالدينار العشري عبر Money — لا قسمة يدوية. */}
                      <Money value={o.price} />
                      {/* الجرد: زر «عدّل» الخام (بلا صنف أصلاً) صار Button
                          نصياً sm — الزر الوحيد في المكتبة (23.18). */}
                      <Button variant="text" size="sm" onPress={() => setOptionSheet(i)}>
                        عدّل
                      </Button>
                    </p>
                  ))}
                </div>
                <Button variant="secondary" onPress={() => setOptionSheet('new')}>
                  <AddIcon size={16} /> {MK.editor.addOption}
                </Button>
              </Disclosure>
            ) : null}
          </>
        ) : null}

        {step === 3 ? (
          <>
            <PageHeader label={MK.editor.stepNames[3]} />
            {hasPrevious && summaryOpen ? (
              /* القرار 10: ملخص معبأ من الإعلان السابق قابل للتعديل. */
              <div className="sim-editor-summary">
                <div className="sim-editor-note">
                  <InfoIcon size={20} /> {MK.editor.summaryBanner}
                </div>
                <Surface>
                  <p className="sim-editor-summary__group">{MK.editor.summaryGroups.place}</p>
                  <p className="sim-editor-summary__value">{`${d.area ?? ''}، ${d.city ?? ''} · ${d.pickup === 'pickup' ? MK.editor.pickupOnly : `${MK.editor.deliverToField}: ${d.deliverCities.join('، ')}`}`}</p>
                  <p className="sim-editor-summary__group">{MK.editor.summaryGroups.payment}</p>
                  <p className="sim-editor-summary__value">{d.payments.map((p) => MK.payments[p]).join(' · ')}</p>
                  <p className="sim-editor-summary__group">{MK.editor.summaryGroups.contact}</p>
                  <p className="sim-editor-summary__value">{`${d.phone} · ${d.whatsappMode === 'none' ? 'بلا واتساب' : 'واتساب'} · ${MK.editor.hoursAny}`}</p>
                  <Button variant="text" size="sm" onPress={() => setSummaryOpen(false)}>
                    {MK.editor.editGroup}
                  </Button>
                </Surface>
              </div>
            ) : (
              <>
                <PickerField label={MK.editor.locationField} value={d.city ? `${d.area ?? ''}، ${d.city}` : ''} error={err('location')} onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-location:picker' })} />
                {isProduct ? (
                  <>
                    <Radio
                      label={MK.editor.pickupField}
                      items={[
                        { value: 'deliver', label: MK.editor.deliver },
                        { value: 'pickup', label: MK.editor.pickupOnly },
                      ]}
                      value={d.pickup ?? undefined}
                      onChange={(v) => set({ pickup: v as 'deliver' | 'pickup' })}
                    />
                    {d.pickup === 'deliver' ? (
                      <PickerField label={MK.editor.deliverToField} value={d.deliverCities.join('، ')} error={err('deliverCities')} onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-location:cities' })} />
                    ) : null}
                  </>
                ) : (
                  <PickerField label={MK.editor.servesInField} value={d.deliverCities.join('، ')} error={err('deliverCities')} onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-location:cities' })} />
                )}
                <div className="sim-editor-payments">
                  {(['cash', 'cliq', 'credit', 'cheque'] as const).map((p) => (
                    <Checkbox key={p} label={MK.payments[p]} selected={d.payments.includes(p)} onChange={(v) => set({ payments: v ? [...d.payments, p] : d.payments.filter((x) => x !== p) })} />
                  ))}
                </div>
                {err('payments') ? <p className="sim-editor-error">{err('payments')?.text}</p> : null}
                <TextField label={MK.editor.phoneField} value={d.phone} onChange={(v) => set({ phone: v })} state={err('phone') ? 'error' : 'idle'} caption={err('phone')?.text} inputMode="tel" />
                <Radio
                  label={MK.editor.whatsappField}
                  items={[
                    { value: 'same', label: MK.editor.whatsappSame },
                    { value: 'other', label: MK.editor.whatsappOther },
                    { value: 'none', label: MK.editor.whatsappNone },
                  ]}
                  value={d.whatsappMode ?? undefined}
                  onChange={(v) => set({ whatsappMode: v as ListingDraft['whatsappMode'] })}
                />
                {d.whatsappMode === 'other' ? <TextField label={MK.editor.whatsappNumberField} value={d.whatsappNumber} onChange={(v) => set({ whatsappNumber: v })} state={err('whatsapp') ? 'error' : 'idle'} caption={err('whatsapp')?.text} inputMode="tel" /> : null}
                <Radio
                  label={MK.editor.channelField}
                  items={[
                    { value: 'call', label: 'الاتصال' },
                    { value: 'whatsapp', label: MK.details.whatsapp },
                  ]}
                  value={d.preferredChannel ?? undefined}
                  onChange={(v) => set({ preferredChannel: v as 'call' | 'whatsapp' })}
                />
                <p className="sim-editor-help">{MK.editor.channelHelp}</p>
                <Radio
                  label={MK.editor.hoursField}
                  items={[
                    { value: 'any', label: MK.editor.hoursAny },
                    { value: 'set', label: MK.editor.hoursSet },
                  ]}
                  value={d.hoursMode ?? undefined}
                  onChange={(v) => set({ hoursMode: v as 'any' | 'set' })}
                />
                {d.hoursMode === 'set' ? (
                  <div className="sim-editor-hours">
                    <div className="sim-editor-hours__days">
                      {['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((day) => (
                        <Checkbox key={day} label={day} selected={d.hoursDays.includes(day)} onChange={(v) => set({ hoursDays: v ? [...d.hoursDays, day] : d.hoursDays.filter((x) => x !== day) })} />
                      ))}
                    </div>
                    <div className="sim-editor-hours__range">
                      <TextField label="من" value={d.hoursFrom ?? ''} onChange={(v) => set({ hoursFrom: v })} placeholder="9:00 ص" />
                      <TextField label="إلى" value={d.hoursTo ?? ''} onChange={(v) => set({ hoursTo: v })} placeholder="5:00 م" />
                    </div>
                    {err('hours') ? <p className="sim-editor-error">{err('hours')?.text}</p> : null}
                  </div>
                ) : null}
              </>
            )}
          </>
        ) : null}

        {step === 'preview' ? (
          <div className="sim-editor-preview">
            <PageHeader label={MK.editor.preview} />
            <p className="sim-editor-preview__label">{MK.editor.previewInMarket}</p>
            <div className="sim-editor-preview__card">
              <ListingCard
                {...marketCardProps(
                  {
                    id: 'معاينة',
                    supplierId: 'aseel',
                    title: d.title,
                    photos: d.photos,
                    category: d.categoryId ?? 'other',
                    sub: d.sub ?? '',
                    otherKind: d.otherKind ?? undefined,
                    condition: d.condition ?? undefined,
                    madeInJordan: d.madeInJordan || undefined,
                    description: d.description,
                    pricing: d.pricing ?? 'byRequest',
                    unit: d.unit === 'other' ? undefined : (d.unit ?? undefined),
                    unitOther: d.unit === 'other' ? d.unitOther : undefined,
                    minOrderQty: d.minOrderQty ? Number(d.minOrderQty) : undefined,
                    multiple: d.multiple ? Number(d.multiple) || 1 : 1,
                    price: d.price ? Number(d.price) : undefined,
                    tiers: d.tiers,
                    priceNote: d.priceNote || undefined,
                    availability: d.availability ?? 'available',
                    options: d.options,
                    city: d.city ?? 'عمان',
                    area: d.area ?? 'أخرى',
                    delivers: d.pickup === 'pickup' ? 'pickup' : d.deliverCities.length ? d.deliverCities : 'all',
                    payments: d.payments,
                    phone: d.phone,
                    whatsapp: d.whatsappMode !== 'none',
                    preferredChannel: (d.preferredChannel as 'call' | 'whatsapp') ?? 'call',
                    hours: { mode: d.hoursMode ?? 'any' },
                    status: 'published',
                    views: 0,
                    contacts30d: 0,
                    saves: 0,
                    postedAt: 'الآن',
                  },
                  { saved: false, preview: true, onOpen: () => undefined },
                )}
              />
            </div>
            <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-preview' })}>
              {MK.editor.showFull}
            </Button>
            <p className="sim-editor-preview__line">{trusted ? MK.editor.submitLineTrusted : MK.editor.submitLineVerify(d.phone || OWNER_CONTACT_PHONE)}</p>
          </div>
        ) : null}
      </div>

      {/* ActionBar: احفظ كمسودة + التالي (أو النشر في المعاينة). */}
      {step !== 'preview' ? (
        <ActionBar label={MK.editor.next} onPress={next} caption={MK.editor.saveDraft} onRetry={() => dispatch({ type: 'market/editorDraftSave' })} />
      ) : (
        <ActionBar
          label={trusted ? MK.editor.submitTrusted : MK.editor.submitReview}
          onPress={() => dispatch({ type: 'market/editorSubmit' })}
          caption={MK.editor.saveDraft}
          onRetry={() => dispatch({ type: 'market/editorDraftSave' })}
        />
      )}

      {/* S-07: الخروج بتغييرات — ثلاثة أزرار — يدخل ويخرج بتلاشٍ (R2-D14). */}
      {exitAsk ? (
        <div className={`sim-editor-exit${exitAsk === 'leaving' ? ' is-leaving' : ''}`} role="dialog" aria-label={MK.editor.exitTitle}>
          <p className="sim-editor-exit__title">{MK.editor.exitTitle}</p>
          <Button variant="primary" onPress={() => dispatch({ type: 'market/editorDraftSave' })}>
            {MK.editor.exitSave}
          </Button>
          <Button variant="secondary" onPress={() => setExitAsk('leaving')}>
            {MK.editor.exitContinue}
          </Button>
          <Button variant="text" onPress={() => dispatch({ type: 'market/editorDiscard' })}>
            {MK.editor.exitDiscard}
          </Button>
        </div>
      ) : null}
      <span hidden>{optionSheet}</span>
    </div>
  );
}

