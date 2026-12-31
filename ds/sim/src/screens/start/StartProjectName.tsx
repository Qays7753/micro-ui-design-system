/**
 * StartProjectName.tsx — شاشة J06 «ما اسم مشروعك؟» المستخرجة من
 * StartFlow.tsx كما هي (جولة MICRO-R8 — البند 2: «أنشئ مشروعك» ينشئ
 * مشروعاً فعلاً): العنوان والحقل بلا عنوان مكرر فوقه والتلميح
 * «يراه السائق حين تحجز معه.» والزر الأساسي «أنشئ المشروع» —
 * والرسم StartArt «project» عليه الاسم المكتوب حياً.
 *
 * تُعرض في مكانين:
 * - الرحلة (StartFlow، شاشة J06 في عرض المشاهدة): present — بلا
 *   كتابة ولا تركيز، والزر يمضي إلى أول شاشة لصاحب المشروع كما
 *   كان — لا يتغير شيء في العرض.
 * - التطبيق (شاشة quickProject — مداخل «بلا مشروع» الأربعة و«اسأل»
 *   واللوحة): الكتابة تعمل، و«أنشئ المشروع» فعل الحفظ الحقيقي —
 *   المشروع يصير فارغاً بالاسم الذي كتبه ويفتح «مشروعي الآن»
 *   بشاشة البداية، والرجوع يعيد إلى المكان الذي جاء منه.
 */
import { useState } from 'react';
import { InlineBanner, StartArt, TextField } from '@micro/ds';
import './StartFlow.css';
import { START_TEXTS } from './startTexts';
import { BackButton, FixedBottom, StartShell } from './StartShell';

/** صورة العرض: الكتابة في الحقل لا تغيّر شيئاً (حقل بلا onChange). */
const stayText = (): void => undefined;

export function StartProjectName({
  present = false,
  onBack,
  onCreate,
  onNameChange,
  emptyArtName,
  screenBody,
}: {
  /** صورة العرض (StartFlow): بلا كتابة ولا تركيز تلقائي. */
  present?: boolean;
  /** الرجوع إلى المكان الذي جاء منه (في الرحلة: J05، وفي التطبيق: ui/back). */
  onBack: () => void;
  /** «أنشئ المشروع» باسمه — في الرحلة انتقالٌ إلى أول شاشة، وفي
   *  التطبيق فعل إنشاء المشروع الفارغ باسمه وفتح «مشروعي الآن». */
  onCreate: (name: string) => void | Promise<void>;
  /** الرحلة وحدها: مرآة الاسم — شاشة J07 بعدها تعرض الاسم المكتوب. */
  onNameChange?: (name: string) => void;
  /** الرحلة وحدها (جولة المكوّنات، الوكيل الأول): الاسم على صندوق
   *  الرسم حين الحقل فارغ — قيمته الأولى بقرار المنسق conf98
   *  («Zman Greens») كما كانت J06 قبل الاستخراج، والنموذج J06 يرسم
   *  اسماً على الصندوق. بلا قيمة (التطبيق) يبقى الصندوق بلا اسم حتى
   *  يُكتب الاسم. */
  emptyArtName?: string;
  /** التطبيق وحده (شاشة quickProject): اسم الشاشة على جذر القشرة
   *  (data-sim-screen-body) — البند 271. الرحلة لا تمرره. */
  screenBody?: string;
}) {
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState(false);
  const projectName = name.trim() || emptyArtName || '';
  const changeName = (v: string): void => {
    setName(v);
    onNameChange?.(v);
  };
  return (
    <StartShell
      onExit={onBack}
      screen="projectName"
      screenBody={screenBody}
      back={<BackButton onBack={onBack} />}
      art={
        <StartArt
          scene="project"
          /* جولة المكوّنات: الرسم يتقلّص مع الشاشة (46/38/34% على
             800/700/660) — كان قاعدة في StartFlow.css على .mds-start-art
             من خارجه؛ صار خياراً في StartArt (mode) وحُذفت القاعدة. */
          mode="shrink"
          label={`صندوق فيه منتجات متنوعة، وعليه اسم مشروعك: ${projectName}`}
          projectName={projectName}
        />
      }
      fixed={
        <FixedBottom
          primary={{
            label: creating ? START_TEXTS.projectName.creating : START_TEXTS.projectName.create,
            disabled: name.trim().length === 0 || creating,
            busy: creating,
            onPress: () => {
              setCreating(true);
              setFailed(false);
              Promise.resolve(onCreate(projectName))
                .then(() => {
                  setCreating(false);
                })
                .catch(() => {
                  setCreating(false);
                  setFailed(true);
                });
            },
          }}
        />
      }
    >
      <h1 className="sim-start-title">{START_TEXTS.projectName.title}</h1>
      <div className="sim-start-input">
        {/* الحقل بلا عنوان مكرر فوقه (النموذج J06): العنوان
         * في h1 وحده، والحقل placeholder وحده. */}
        <TextField
          label=" "
          placeholder="اسم مشروعك"
          value={name}
          maxLength={40}
          /* النموذج J06: الحقل مفتوح وعليه التركيز — وفي صورة العرض
             لا تركيز تلقائي (لا لوحة مفاتيح تُفتح وحدها) ولا كتابة. */
          onChange={present ? stayText : changeName}
          autoFocus={!present}
        />
      </div>
      <p className="sim-start-hint">{START_TEXTS.projectName.hint}</p>
      {failed ? <InlineBanner tone="problem" label={START_TEXTS.projectName.failed} /> : null}
    </StartShell>
  );
}
