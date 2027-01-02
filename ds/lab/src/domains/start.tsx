/**
 * start.tsx — جناح شاشات البداية في مختبر الأجنحة (micro-final/2-start
 * §11.1، القرار 87 — دفعة 0.21.0). كل عينة تفاعلية تملك حالة حقيقية.
 * الرسومات من art/ كما هي بلا تعديل. المكوّنات فقط — لا شاشة دخول
 * هنا (تُبنى في المحاكاة بعد نشر 0.20.0 بأمر الجزء 3).
 */
import { useState } from 'react';
import { StepList, StartCard, StartArt, PhotoCrop, Surface, Button, ShareIcon, PlusIcon, PhoneIcon, ar } from '@micro/ds';
import type { DomainSection } from './index';
/* الرسومات من art/ كما هي بلا تعديل (§11.1 «تُستعمل كما هي») —
   تُستورد نصًا وتُحقن داخل عنصر الرسم. */
import { STEPLIST_STATE_ITEMS } from '@micro/ds';

const STEP_LABELS: Record<string, string> = {
  early: 'الجولة المبكرة — خطوة واحدة بعد',
  mid: 'الوسط — done وnow وnext معًا',
  last: 'النهاية — كلها done',
  single: 'خطوة معزولة — بلا خط واصل',
};

function StepListGarden() {
  const [stepState, setStepState] = useState<'early' | 'mid' | 'last' | 'single'>('mid');
  const [taskStep, setTaskStep] = useState(0);
  const [taskLog, setTaskLog] = useState('');
  return (
    <div>
      <div className="lab-row">
        <Button variant="text" size="sm" aria-pressed={stepState === 'early'} onPress={() => setStepState('early')}>
          مبكرة
        </Button>
        <Button variant="text" size="sm" aria-pressed={stepState === 'mid'} onPress={() => setStepState('mid')}>
          وسط
        </Button>
        <Button variant="text" size="sm" aria-pressed={stepState === 'last'} onPress={() => setStepState('last')}>
          نهاية
        </Button>
        <Button variant="text" size="sm" aria-pressed={stepState === 'single'} onPress={() => setStepState('single')}>
          واحدة
        </Button>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">{STEP_LABELS[stepState]}</span>
        <Surface>
          <div style={{ padding: 'var(--mds-space-16)' }}>
            <StepList label="خطوات إنشاء الحساب" items={STEPLIST_STATE_ITEMS[stepState]} />
          </div>
        </Surface>
      </div>
      {/* جولة الإصلاح (R3/8): خطوات التنزيل — نموذج design-kit/10 ‏.sp:
          ميدالية أيقونة في طرف كل سطر (صورة الزر الذي سيُضغط) وفاصل
          شعري بين السطور؛ البطاقة من Surface. */}
      {/* 276/2: size="lg" — قائمة رحلة الدخول المرقّمة (J04/J16): الدائرة
          32 بخط العرض والفجوة 14 والتسمية أعلى 4؛ وعلامات الحالات (J09)
          تبقى 28. */}
      <div className="lab-row lab-row--full" data-ds-check="step-list-lg"><span className="lab-label">{ar['lab.stepList.lg'].text}</span>
        <Surface>
          <StepList
            size="lg"
            label={ar['lab.stepList.lg'].text}
            items={[
              { label: 'افتح قائمة المتصفح', line: 'النقاط الثلاث بجانب العنوان' },
              { label: 'اختر «أضف إلى الشاشة الرئيسية»', line: 'أو «نزّل التطبيق»' },
              { label: 'افتح مايكرو من شاشتك الرئيسية', line: 'مثل أي تطبيق' },
            ]}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">{ar['lab.stepList.keys'].text}</span>
        <Surface>
          <div style={{ padding: '0 var(--mds-space-16)' }}>
            <StepList
              label="خطوات التنزيل"
              items={[
                { label: 'اضغط النقاط الثلاث', line: 'بجانب العنوان، أسفل الشاشة', trailing: <ShareIcon size={24} /> },
                { label: 'اختر «أضف إلى الشاشة الرئيسية»', line: 'أو «نزّل التطبيق»', trailing: <PlusIcon size={24} /> },
                { label: 'افتح مايكرو من شاشتك الرئيسية', line: 'مثل أي تطبيق', trailing: <PhoneIcon size={24} /> },
              ]}
            />
          </div>
        </Surface>
      </div>
      {/* MICRO-R8 (الدفعة 2، القسم 5): خطوات تُعمل في مكانها — المكتملة ✓
          خضراء، والحالية رقم ممتلئ ومعها فعلها، والقادمة رقم بإطار.
          فعل الخطوة الحقيقية تحت الخطوة الحالية، وضغطه يُظهر نتيجته في
          السطر أسفل القائمة؛ ومفاتيح المختبر وحدها تنقل الخطوة (لا
          يُفكَّك الزر المضغوط تحت المسبار — قاعدة المختبر). */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">MICRO-R8: خطوات تُعمل في مكانها (مسح بيانات المشروع) — الخطوة {Math.min(taskStep, 2) + 1} من 3{taskStep === 3 ? '، وكلها مكتملة' : ''}</span>
        <Surface>
          <div style={{ padding: 'var(--mds-space-16)' }}>
            <StepList
              label="مسح بيانات المشروع"
              tasks
              items={[
                { label: 'نزّل النسخة', state: taskStep > 0 ? 'done' : 'now', content: taskStep === 0 ? <Button size="sm" onPress={() => setTaskLog('النسخة في هاتفك · اليوم 11:20 ص')}>نزّل النسخة</Button> : undefined },
                { label: 'اكتب اسم المشروع', state: taskStep === 1 ? 'now' : taskStep > 1 ? 'done' : 'next', content: taskStep === 1 ? <Button size="sm" onPress={() => setTaskLog('كتبت اسم المشروع')}>التالي</Button> : undefined },
                { label: 'امسح بيانات المشروع', state: taskStep > 2 ? 'done' : taskStep === 2 ? 'now' : 'next', content: taskStep === 2 ? <Button size="sm" onPress={() => setTaskLog('لم يُمسَح شيء في المختبر — هذا عرض')}>امسح بيانات المشروع</Button> : undefined },
              ]}
            />
          </div>
        </Surface>
        {taskLog ? <span className="lab-label">{taskLog}</span> : null}
      </div>
      <div className="lab-row">
        <Button variant="text" size="sm" aria-pressed={taskStep === 0} onPress={() => { setTaskStep(0); setTaskLog(''); }}>الخطوة 1</Button>
        <Button variant="text" size="sm" aria-pressed={taskStep === 1} onPress={() => { setTaskStep(1); setTaskLog(''); }}>الخطوة 2</Button>
        <Button variant="text" size="sm" aria-pressed={taskStep === 2} onPress={() => { setTaskStep(2); setTaskLog(''); }}>الخطوة 3</Button>
        <Button variant="text" size="sm" aria-pressed={taskStep === 3} onPress={() => { setTaskStep(3); setTaskLog(''); }}>تمّت</Button>
      </div>
    </div>
  );
}


/* رسوم الخيارات من art/ كما هي (J05: صاحب مشروع، مورّد، سائق، زائر). */
import optionProject from '../art/option-project.svg';
import optionSupplier from '../art/option-supplier.svg';
import optionDriver from '../art/option-driver.svg';
import optionAsk from '../art/option-ask.svg';
import tileOrder from '../art/tile-order.svg?raw';
import tileMarket from '../art/tile-market.svg?raw';
import tileDelivery from '../art/tile-delivery.svg?raw';
import tileAsk from '../art/tile-ask.svg?raw';

function StartCardGarden() {
  /* J05: اختيار متعدد — كل بطاقة مربع اختيار مستقل (aria-pressed). */
  const [picked, setPicked] = useState<readonly string[]>(['owner']);
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const cards: ReadonlyArray<{ id: string; label: string; line: string; art: string; disabled?: boolean }> = [
    { id: 'owner', label: 'أدير مشروعي', line: 'الطلبات والمالية والتوصيل.', art: optionProject },
    { id: 'supplier', label: 'أبيع للمشاريع', line: 'أعرض موادي وخدماتي في السوق.', art: optionSupplier },
    { id: 'driver', label: 'أوصّل الطلبات', line: 'نص طويل يلتف على سطرين كي يُرى ارتفاع البطاقة ينمو معه ولا يُقص.', art: optionDriver },
    { id: 'visitor', label: 'أتصفّح وأسأل', line: 'أرى السوق، وأسأل مايكرو.', art: optionAsk, disabled: true },
  ];
  return (
    <div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">choice (J05) — الأربعة برسومها؛ المختار «أدير مشروعي»، و«أتصفّح وأسأل» معطّل</span>
        <div style={{ display: 'grid', gap: 'var(--mds-space-10)' }}>
          {cards.map((c) => (
            <StartCard
              key={c.id}
              label={c.label}
              line={c.line}
              art={<img src={c.art} alt="" />}
              selected={picked.includes(c.id)}
              disabled={c.disabled}
              onPress={() => toggle(c.id)}
            />
          ))}
        </div>
      </div>
      {/* جولة الإصلاح (ب14): بطاقات أول يوم J07 الأربع برسوم النموذج —
          الرسم أعلى (60) والنص أسفل، والسطر caption 13/20 كالنموذج. */}
      <div className="lab-row lab-row--full" data-ds-check="start-card-tile"><span className="lab-label">{ar['lab.startCard.tiles'].text}</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--mds-space-12)' }}>
          <StartCard variant="tile" label="سجّل أول طلب" line="يظهر في التقويم بموعده." art={<span dangerouslySetInnerHTML={{ __html: tileOrder }} />} onPress={() => {}} />
          <StartCard variant="tile" label="ابحث عن مورّد" line="مواد وخدمات لمشروعك." art={<span dangerouslySetInnerHTML={{ __html: tileMarket }} />} onPress={() => {}} />
          <StartCard variant="tile" label="احجز توصيلاً" line="تختار السائق وتحجز معه." art={<span dangerouslySetInnerHTML={{ __html: tileDelivery }} />} onPress={() => {}} />
          <StartCard variant="tile" label="اسأل مايكرو" line="اكتب أو تكلّم." art={<span dangerouslySetInnerHTML={{ __html: tileAsk }} />} onPress={() => {}} />
        </div>
      </div>
    </div>
  );
}

function StartArtGarden() {
  const [paused, setPaused] = useState(false);
  return (
    <div>
      <div className="lab-row">
        <Button variant="text" size="sm" aria-pressed={paused} onPress={() => setPaused(!paused)}>
          {paused ? 'استئناف الحركة' : 'أوقف الحركة (paused)'}
        </Button>
      </div>
      {/* النسخ المعتمد (micro-r5): كل مشهد له scene وspace، والرسم
          داخل المكوّن — لا art خارجي ولا variant. */}
      <div className="lab-row lab-row--full"><span className="lab-label">welcome</span>
        <StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">welcome + banner</span>
        <StartArt scene="welcome" space="banner" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">account</span>
        <StartArt scene="account" label="هاتف عليه حساب، وبجانبه مفتاح" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">browser</span>
        <StartArt scene="browser" label="الانتقال من تطبيق آخر إلى المتصفح" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">project</span>
        <StartArt scene="project" label="صندوق فيه منتجات متنوعة" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">driver</span>
        <StartArt scene="driver" label="سيارة توصيل وبطاقة سائق" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">review</span>
        <StartArt scene="review" label="لوح مراجعة وساعة" paused={paused} />
      </div>
      {/* جولة المكوّنات: mode — كيف تجلس اللوحة في عمود شاشة قصير
          (480 هنا): shrink يتقلص ويحدّه ارتفاع العمود، fill يأخذ ما بقي. */}
      <div className="lab-row lab-row--full"><span className="lab-label">mode="shrink" في عمود قصير (ارتفاعه 480)</span>
        <div style={{ display: 'flex', flexDirection: 'column', blockSize: 'calc(var(--mds-space-12) * 40)', overflow: 'hidden', background: 'var(--mds-color-surface)' }}>
          <StartArt scene="welcome" mode="shrink" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" paused={paused} />
          <p style={{ margin: 0, padding: 'var(--mds-space-16)' }}>المحتوى تحت الرسم — الرسم تقلص أولًا كي يبقى الزر والنص ظاهرين.</p>
          <Button style={{ margin: '0 var(--mds-space-24) var(--mds-space-24)' }}>الزر المثبت</Button>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">mode="fill" في العمود نفسه</span>
        <div style={{ display: 'flex', flexDirection: 'column', blockSize: 'calc(var(--mds-space-12) * 40)', overflow: 'hidden', background: 'var(--mds-color-surface)' }}>
          <StartArt scene="welcome" mode="fill" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" paused={paused} />
          <p style={{ margin: 0, padding: 'var(--mds-space-16)' }}>المحتوى تحت الرسم — الرسم أخذ ما بقي من العمود.</p>
        </div>
      </div>
      {/* MICRO-R8 (الدفعة 1، القسم 4): جزء واحد من لوحة الترحيب يملأ
          إطاره — للشاشة الفارغة داخل EmptyState. */}
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8 — جزء وحده: orders</span>
        <StartArt scene="orders" label="تقويم وطلب" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8 — جزء وحده: money</span>
        <StartArt scene="money" label="عملات وحركات مالية" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8 — جزء وحده: delivery</span>
        <StartArt scene="delivery" label="سيارة توصيل وطرود" paused={paused} />
      </div>
    </div>
  );
}

/* FIX-LIBRARY 42: صورة القص الحقيقية — صورة النموذج نفسها (design-kit/10-help-photo-install assets/img-02.webp، مصغّرة). */
import cropFabric from '../art/crop-fabric.webp';
const CROP_FABRIC = cropFabric;

function PhotoCropGarden() {
  const [log, setLog] = useState('لم يتغيّر شيء بعد');
  return (
    <div>
      {/* FIX-LIBRARY 42 — المعتمد أولًا (10-help-photo-install H03): صورة حقيقية
          (صورة النموذج نفسها: لفافات قماش) تحت إطار مربع ثابت، وأزرار القص
          المعتمدة وحدها. */}
      <div className="lab-row lab-row--full">
        <PhotoCrop
          shape="square"
          src={CROP_FABRIC}
          title="صورة المشروع"
          hint="حرّك الصورة بإصبعك حتى تستقيم"
          stageLabel="موضع الصورة"
          zoomLabel="تكبير الصورة"
          closeLabel="إغلاق"
          changeText="صورة أخرى"
          confirmText="استعملها"
          onChange={() => setLog('تحرّكت الصورة أو تكبّرت')}
          onConfirm={() => setLog('استُعملت الصورة')}
          onChangePhoto={() => setLog('تُختار صورة أخرى من الهاتف')}
          onClose={() => setLog('أُغلقت الشاشة')}
        />
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">{log}</span>
      </div>
      {/* H04: الصورة الشخصية — الإطار دائرة. */}
      <div className="lab-row lab-row--full"><span className="lab-label">صورتك الشخصية — الإطار دائرة</span>
        <PhotoCrop
          shape="circle"
          src={CROP_FABRIC}
          title="صورتك"
          hint="حرّك الصورة بإصبعك حتى تستقيم"
          stageLabel="موضع الصورة"
          zoomLabel="تكبير الصورة"
          closeLabel="إغلاق"
          changeText="صورة أخرى"
          confirmText="استعملها"
          onChange={() => setLog('تحرّكت الصورة أو تكبّرت')}
          onConfirm={() => setLog('استُعملت الصورة')}
          onChangePhoto={() => setLog('تُختار صورة أخرى من الهاتف')}
          onClose={() => setLog('أُغلقت الشاشة')}
        />
      </div>
    </div>
  );
}

export const startSections: DomainSection[] = [
  { id: 'step-list', name: 'StepList — الخطوات المرقّمة', content: <StepListGarden /> },
  { id: 'start-card', name: 'StartCard — بطاقتا البداية', content: <StartCardGarden /> },
  { id: 'start-art', name: 'StartArt — لوحة الرسم', content: <StartArtGarden /> },
  { id: 'photo-crop', name: 'PhotoCrop — قص الصورة', content: <PhotoCropGarden /> },
];
