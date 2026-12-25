/**
 * start.tsx — جناح شاشات البداية في مختبر الأجنحة (micro-final/2-start
 * §11.1، القرار 87 — دفعة 0.21.0). كل عينة تفاعلية تملك حالة حقيقية.
 * الرسومات من art/ كما هي بلا تعديل. المكوّنات فقط — لا شاشة دخول
 * هنا (تُبنى في المحاكاة بعد نشر 0.20.0 بأمر الجزء 3).
 */
import { useState } from 'react';
import { StepList, StartCard, StartArt, Surface, Button } from '@micro/ds';
import type { DomainSection } from './index';
/* الرسومات من art/ كما هي بلا تعديل (§11.1 «تُستعمل كما هي») —
   تُستورد نصًا وتُحقن داخل عنصر الرسم. */
import optionAsk from '../art/option-ask.svg?raw';
import optionDriver from '../art/option-driver.svg?raw';
import optionProject from '../art/option-project.svg?raw';
import optionSupplier from '../art/option-supplier.svg?raw';
import tileOrder from '../art/tile-order.svg?raw';
import welcomeBox from '../art/welcome-box.svg?raw';
import bandBrowser from '../art/band-browser.svg?raw';
import bandNoGoogle from '../art/band-no-google.svg?raw';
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


function StartArtGarden() {
  const [paused, setPaused] = useState(false);
  return (
    <div>
      <div className="lab-row">
        <Button variant="text" size="sm" aria-pressed={paused} onPress={() => setPaused((p) => !p)}>
          {paused ? 'استئناف الحركة' : 'أوقف الحركة (paused)'}
        </Button>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">welcome (J01) — 500</span>
        <StartArt kind="welcome" art={<ArtOf raw={welcomeBox} />} label="لوحة الترحيب" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">band (J03/J16) — 236</span>
        <StartArt kind="band" art={<ArtOf raw={bandBrowser} />} label="لوحة المتصفح" paused={paused} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">band-three-cards (J03 القصيرة) + keyboard (J06)</span>
        <StartArt kind="band-three-cards" art={<ArtOf raw={bandNoGoogle} />} label="لوحة بلا حساب Google" paused={paused} />
      </div>
    </div>
  );
}

export const startSections: DomainSection[] = [
  { id: 'step-list', name: 'StepList — الخطوات المرقّمة', content: <StepListGarden /> },
  { id: 'start-card', name: 'StartCard — بطاقتا البداية', content: <StartCardGarden /> },
  { id: 'start-art', name: 'StartArt — لوحة الرسم', content: <StartArtGarden /> },
];
