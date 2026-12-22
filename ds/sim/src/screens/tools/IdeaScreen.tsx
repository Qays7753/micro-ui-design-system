/**
 * tools/IdeaScreen.tsx — أدواتي-5 «راجع فكرتك» (MICRO-TOOLS-1.0 §4.4
 * على قالب §3): سطر «أجب عمّا تعرفه فقط.» (بند 9 في 1.2 بدل «اختياري»
 * على الأسئلة الخمسة)، فالأسئلة الخمسة TextArea يبدأ بسطرين ويكبر حتى
 * quality.textarea-max-lines، وزر «راجع الإجابات»، ف«خطوتك التالية»
 * (الجدول بالترتيب وأول ما ينطبق — خطوة واحدة فقط، معيار 41)، وقسما
 * «ما يحتاج توضيحاً» (الأسئلة غير المجابة — والضغط على الصف يعيد إلى
 * سؤاله ويركّز عليه) و«ما حددته» (موضوع السؤال وتحته أول سطر من
 * الإجابة، للقراءة). زر «افتح التكلفة والسعر» تحت سطري الجدول الثالث
 * والأخير يفتح الأداة 1 فارغة ولا ينقل إليها شيئاً، والرجوع منها
 * يعيد إلى المراجعة كما تُركت (ذاكرة الجلسة). المراجعة القديمة شارة
 * فوق جملة الخطوة داخل سطحها و«تغيّرت الإجابات. المراجعة قديمة.»
 * لمرة واحدة. لا درجة ولا نسبة ولا شريط تقدم ولا «3 من 5» ولا ✓
 * (42). الشرط كله في tools/planning.ts — الشاشة تقرأ ولا تحسب،
 * والإجابات في ذاكرة الجلسة وحدها (بند 6).
 */
import { useEffect, useRef, useState } from 'react';
import { ActionBar, Button, ForwardIcon, ObjectRow, Section, StatusBadge, Surface, TextArea } from '@micro/ds';
import { ContextBarShell } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';
import { useSimDispatch } from '../../state/store';
import {
  IDEA_QUESTIONS,
  IDEA_STEP_SENTENCES,
  IDEA_TOPICS,
  firstLine,
  ideaStep,
  ideaStepHasToolButton,
} from '../../tools/planning';
import { focusResultName, useRestart, useToolSession } from './ToolShared';
import './tools.css';

/** مسودة الأداة: إجابات الخمسة بترتيب الأسئلة — الفراغ والمسافات
 * وحدها «غير مجابة» (4.4). */
interface IdeaDraft {
  answers: string[];
}

/** المراجعة: ما حُسب وقت الضغط وحده — الخطوة ولقطة الإجابات التي
 * بُنيت منها (تظل ظاهرة حتى ضغط جديد — 3.4). */
interface IdeaReview {
  step: ReturnType<typeof ideaStep>;
  answers: string[];
}

function emptyDraft(): IdeaDraft {
  return { answers: IDEA_QUESTIONS.map(() => '') };
}

/** المسافات وحدها لا تجعل المراجعة قديمة: التطبيع بالقص كما في
 * «غير مجابة» نفسها (4.4). */
function sameDraft(a: IdeaDraft, b: IdeaDraft): boolean {
  return a.answers.every((x, i) => x.trim() === b.answers[i]!.trim());
}

/** إعلال قارئ الشاشة مرة واحدة عند صيرورة المراجعة قديمة (4.4) —
 * نصّ الأداة 5 لا نصّ القالب. */
function OldReviewAnnouncer({ old }: { old: boolean }) {
  const prev = useRef(false);
  const [announce, setAnnounce] = useState(false);
  useEffect(() => {
    if (old && !prev.current) setAnnounce(true);
    prev.current = old;
  }, [old]);
  return announce ? (
    <span role="status" className="sim-tool__sr-only" aria-live="polite">تغيّرت الإجابات. المراجعة قديمة.</span>
  ) : null;
}

export function IdeaScreen() {
  const dispatch = useSimDispatch();
  const [session, update] = useToolSession<IdeaDraft, IdeaReview>('tool-idea', emptyDraft);
  const { draft } = session;
  const stepRef = useRef<HTMLDivElement>(null);
  const { restart, toast } = useRestart(session, update, emptyDraft);

  /** المراجعة الظاهرة — لا شيء قبل «راجع الإجابات» (معيار 6). */
  const review = session.result?.value ?? null;
  /** القِدم بمقارنة المسودة باللقطة التي حُسبت منها المراجعة (3.4). */
  const old = session.result != null && !sameDraft(draft, session.result.inputs);

  const reviewAnswers = () => {
    update({ result: { value: { step: ideaStep(draft.answers), answers: draft.answers }, inputs: draft } });
    // بعد ضغط ناجح (3.2): لوحة المفاتيح مغلقة والتركيز على جملة الخطوة.
    setTimeout(() => focusResultName(stepRef), 0);
  };

  /** الضغط على صف «ما يحتاج توضيحاً» يعيد إلى سؤاله ويركّز عليه (4.4). */
  const focusQuestion = (index: number) => {
    const el = document.querySelectorAll<HTMLTextAreaElement>('.sim-tool textarea')[index];
    el?.focus();
  };

  /** «افتح التكلفة والسعر» (4.4): الأداة 1 فارغة ولا ينقل إليها شيئاً —
   * pricing/newAccount حساب جديد نظيف بلا محفوظ مفتوح — والرجوع منها
   * يعيد إلى المراجعة كما تُركت (ui/back يخرج الأداة من السلسلة،
   * والإجابات في ذاكرة الجلسة لا تلمس التخزين). */
  const openPricing = () => {
    dispatch({ type: 'pricing/newAccount' });
    dispatch({ type: 'ui/navigate', screen: 'pricingTool', kind: 'forward' });
  };

  const hasValue = draft.answers.some((a) => a !== '');
  const setAnswer = (index: number, value: string) => {
    const answers = draft.answers.map((a, i) => (i === index ? value : a));
    update({ draft: { answers } });
  };

  return (
    <div className="sim-screen sim-screen--sub sim-tool" data-sim-screen-body="ideaTool">
      <ContextBarShell backTo="أدواتي" title="راجع فكرتك" />
      <div className="sim-screen__body sim-tool__fields">
        {/* بند 9 في 1.2: سطر واحد في الأعلى بدل «اختياري» خمس مرات. */}
        <p className="sim-tool__hint-line">أجب عمّا تعرفه فقط.</p>
        {IDEA_QUESTIONS.map((question, i) => (
          <TextArea
            key={question}
            label={question}
            value={draft.answers[i]}
            onChange={(v) => setAnswer(i, v)}
          />
        ))}
        {review ? (
          <>
            <OldReviewAnnouncer old={old} />
            {/* «خطوتك التالية» أولاً لأنها ما يفعله المستخدم الآن (4.4). */}
            <Section label="خطوتك التالية">
              <Surface data-sim-idea-step="">
                <div ref={stepRef} tabIndex={-1} className="sim-tool__step-wrap" data-sim-idea-step-name>
                  {old ? <StatusBadge tone="waiting" label="مراجعة قديمة" /> : null}
                  <p className="sim-tool__step">{IDEA_STEP_SENTENCES[review.step]}</p>
                  {ideaStepHasToolButton(review.step) ? (
                    <Button variant="secondary" size="sm" onPress={openPricing}>افتح التكلفة والسعر</Button>
                  ) : null}
                </div>
              </Surface>
            </Section>
            {review.answers.some((a) => a.trim() === '') ? (
              <Section label="ما يحتاج توضيحاً">
                <Surface density="list">
                  {review.answers.map((a, i) =>
                    a.trim() === '' ? (
                      <ObjectRow
                        key={IDEA_TOPICS[i]}
                        leading={false}
                        label={IDEA_TOPICS[i]}
                        trailing={<ForwardIcon size={16} />}
                        onPress={() => focusQuestion(i)}
                      />
                    ) : null,
                  )}
                </Surface>
              </Section>
            ) : null}
            {review.answers.some((a) => a.trim() !== '') ? (
              <Section label="ما حددته">
                <Surface density="list">
                  {review.answers.map((a, i) =>
                    a.trim() !== '' ? (
                      <ObjectRow
                        key={IDEA_TOPICS[i]}
                        leading={false}
                        label={IDEA_TOPICS[i]}
                        caption={firstLine(a)}
                      />
                    ) : null,
                  )}
                </Surface>
              </Section>
            ) : null}
          </>
        ) : null}
        {hasValue ? (
          <Button variant="text" mode="canvas" className="sim-tool__restart" onPress={restart}>ابدأ من جديد</Button>
        ) : null}
      </div>
      <SimActionBar>
        <ActionBar label="راجع الإجابات" onPress={reviewAnswers} />
      </SimActionBar>
      {toast}
    </div>
  );
}
