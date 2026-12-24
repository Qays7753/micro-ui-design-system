/**
 * start.tsx — جناح شاشات البداية في مختبر الأجنحة (micro-final/2-start
 * §11.1، القرار 87 — دفعة 0.21.0). كل عينة تفاعلية تملك حالة حقيقية.
 * الرسومات من art/ كما هي بلا تعديل. المكوّنات فقط — لا شاشة دخول
 * هنا (تُبنى في المحاكاة بعد نشر 0.20.0 بأمر الجزء 3).
 */
import { useState } from 'react';
import { StepList, Surface } from '@micro/ds';
import type { DomainSection } from './index';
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

export const startSections: DomainSection[] = [
  { id: 'step-list', name: 'StepList — الخطوات المرقّمة', content: <StepListGarden /> },
];
