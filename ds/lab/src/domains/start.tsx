/**
 * start.tsx — جناح شاشات البداية في مختبر الأجنحة (micro-final/2-start
 * §11.1، القرار 87 — دفعة 0.21.0). كل عينة تفاعلية تملك حالة حقيقية.
 * الرسومات من art/ كما هي بلا تعديل. المكوّنات فقط — لا شاشة دخول
 * هنا (تُبنى في المحاكاة بعد نشر 0.20.0 بأمر الجزء 3).
 */
import { useState } from 'react';
import { StepList, StartCard, Surface } from '@micro/ds';
import type { DomainSection } from './index';
/* الرسومات من art/ كما هي بلا تعديل (§11.1 «تُستعمل كما هي») —
   تُستورد نصًا وتُحقن داخل عنصر الرسم. */
import optionAsk from '../art/option-ask.svg?raw';
import optionDriver from '../art/option-driver.svg?raw';
import optionProject from '../art/option-project.svg?raw';
import optionSupplier from '../art/option-supplier.svg?raw';
import tileOrder from '../art/tile-order.svg?raw';
import { STEPLIST_STATE_ITEMS } from '@micro/ds';

const STEP_LABELS: Record<string, string> = {
  early: 'الجولة المبكرة — خطوة واحدة بعد',
  mid: 'الوسط — done وnow وnext معًا',
  last: 'النهاية — كلها done',
  single: 'خطوة معزولة — بلا خط واصل',
};

function StepListGarden() {
  const [stepState, setStepState] = useState<'early' | 'mid' | 'last' | 'single'>('mid');
  return (
    <div>
      <div className="lab-row">
        <button className="lab-chip" data-active={stepState === 'early'} onClick={() => setStepState('early')}>
          مبكرة
        </button>
        <button className="lab-chip" data-active={stepState === 'mid'} onClick={() => setStepState('mid')}>
          وسط
        </button>
        <button className="lab-chip" data-active={stepState === 'last'} onClick={() => setStepState('last')}>
          نهاية
        </button>
        <button className="lab-chip" data-active={stepState === 'single'} onClick={() => setStepState('single')}>
          واحدة
        </button>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">{STEP_LABELS[stepState]}</span>
        <Surface>
          <div style={{ padding: 'var(--mds-space-16)' }}>
            <StepList label="خطوات إنشاء الحساب" items={STEPLIST_STATE_ITEMS[stepState]} />
          </div>
        </Surface>
      </div>
    </div>
  );
}


function ArtOf({ raw }: { raw: string }) {
  return <span dangerouslySetInnerHTML={{ __html: raw }} />;
}

function StartCardGarden() {
  const [picked, setPicked] = useState<'project' | 'driver' | null>('project');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">choice (J05) — الأربعة، المختار صاحب مشروع</span>
        <div style={{ display: 'grid', gap: 'var(--mds-space-12)' }}>
          <StartCard label="صاحب مشروع" line="افتح مشروعك وادِر فلوسك" art={<ArtOf raw={optionProject} />} selected={picked === 'project'} onPress={() => setPicked('project')} />
          <StartCard label="سائق" line="وصّل طلبات أصحاب المشاريع" art={<ArtOf raw={optionDriver} />} selected={picked === 'driver'} onPress={() => setPicked('driver')} />
          <StartCard label="مورّد" line="اعرض موادك على السوق" art={<ArtOf raw={optionSupplier} />} onPress={() => setPicked(null)} />
          <StartCard label="زائر" line="تصفّح واسأل بلا حساب" art={<ArtOf raw={optionAsk} />} onPress={() => setPicked(null)} />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">tile (J07) — سجّل أول طلب</span>
        <div style={{ display: 'grid', gap: 'var(--mds-space-12)' }}>
          <StartCard variant="tile" label="سجّل أول طلب" line="يظهر في التقويم بموعده." art={<ArtOf raw={tileOrder} />} onPress={() => {}} />
        </div>
      </div>
    </div>
  );
}

export const startSections: DomainSection[] = [
  { id: 'step-list', name: 'StepList — الخطوات المرقّمة', content: <StepListGarden /> },
  { id: 'start-card', name: 'StartCard — بطاقتا البداية', content: <StartCardGarden /> },
];
