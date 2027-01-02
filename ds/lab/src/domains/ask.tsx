/**
 * ask.tsx — the B6 Ask Micro wing of the domains lab (plan B). Every
 * example owns real state or rides a lab-sheet-stage (the press-stable
 * discipline). Sections: the nine built Ask components + the ask
 * compose page (§7.11).
 *
 * AskInlineTable composes DataTable (1.16) — an agent-1 phase-4 piece
 * not on this branch: its place stays empty and is listed in REPORT-B
 * under «يُكمَّل بعد الدمج».
 */
import { useEffect, useState } from 'react';
import {
  AskAnswer, AskAboutThis, AskButton, AskComputedResult, AskConsent, AskContextChip, AskDraftCard, AskLimit, AskNavResult,
  AskPanel, AskPoints, AskReplies, AskSection, AskTrial, AskUserMessage, AmountVisibilityProvider, Button, CalendarIcon, ContextBar, CopyIcon, FundBankIcon, Metric, Money, MovementRow,
  MicroLogo, NotificationsButton, ObjectCard, OpExpenseIcon, OpSaleIcon, OrderIcon, ProjectSwitcher, Surface, TransferIcon, VoiceInput, Well,
  ar, t,
} from '@micro/ds';
import type { AskConsentProps, AskPanelProps } from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';
import { Ask2Batch2Garden, Ask2FailuresGarden, Ask2HiddenGarden, Ask2KindsGarden, Ask2PanelContext, Ask2SpecialGarden } from './ask2';

const SOURCE = {
  caption: 'مجموع حركات «داخل» من 23/11 إلى 29/11',
  rows: [
    <MovementRow label="طحين أبيض 50 كغ" caption="مبيعات" direction="in" value="320" />,
    <MovementRow label="قماش ساتان" caption="مبيعات" direction="in" value="960" />,
  ],
};

function AskContextChipGarden() {
  // VISUAL-REVIEW-B item 9: a context chip is a pill — it hugs its
  // content. The full-width row stretched it to 328px of mostly empty
  // bar; a plain lab-row (align-items: center) lets it take its content
  // width like it does in the app's panel header.
  // MICRO-ASK-CHAT-1.0 §2.1 (decision 84's option): the caption sample —
  // the header's TWO lines (project in label-strong + caret 16, and the
  // «من: …» line in micro's size at weight 400).
  return (
    <div>
      <div className="lab-row"><span className="lab-label">{t('lab.h.askContextChipCaption')}</span>
        <AskContextChip label="ورشة الياسمين للخياطة" caption="من: المالية" />
      </div>
      <div className="lab-row"><span className="lab-label">{t('state.normal')}</span>
        <AskContextChip label="ورشة الياسمين للخياطة" caption="من: مشروعي الآن" />
      </div>
      <div className="lab-row"><span className="lab-label">{t('state.short')}</span>
        <AskContextChip label="المالية" />
      </div>
    </div>
  );
}

function AskUserMessageGarden() {
  // Every example owns real state: the resend clears the error.
  const [failed, setFailed] = useState(true);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <AskUserMessage label="كم بعت هذا الأسبوع؟" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['ask.contextPrefix'].text.replace('{context}', 'صوتي')}</span>
        <AskUserMessage label="كم بعت اليوم؟" voice />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['ask.notSent'].text}</span>
        <AskUserMessage
          label="كم بعت أمس؟"
          state={failed ? 'error' : 'idle'}
          onRetry={() => setFailed((f) => f)}
        />
      </div>
    </div>
  );
}

/** ASK-2 (البند 17): رقم قديم في محادثة سابقة، و«احسبه الآن» يأتي بالجديد.
 *  الضغطة تعيد تركيب العيّنة فوراً (نمط المختبر #79) فيبقى الشكل القديم على
 *  المسرح لكل فحص؛ والجديد عيّنة ثابتة بجانبه. */
function StaleAnswer() {
  const [key, setKey] = useState(0);
  return (
    <AskAnswer key={key} stale={{ time: '12/12/2026، 4:20\u00a0م', onPress: () => setKey((k) => k + 1) }}>ربحك هذا الشهر حتى الآن <Money value="118.250" />.</AskAnswer>
  );
}

function AskAnswerGarden() {
  // The retry returns the answer (the honest state pair).
  const [mode, setMode] = useState<'idle' | 'error'>('error');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <AskAnswer>
          <p>
            بعت هذا الأسبوع <Money value={1280} /> من 32 حركة. أعلى يوم كان الخميس.
          </p>
        </AskAnswer>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <AskAnswer state="loading"><p>…</p></AskAnswer>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['ask.incomplete'].text}</span>
        {/* The retry demo rides the unit tests; the garden keeps the
            pair mounted (the 4.11 lesson: a press must not unmount the
            button under the scan). */}
        <AskAnswer state={mode} onRetry={() => setMode((m) => m)}>
          <p>لم يكتمل.</p>
        </AskAnswer>
      </div>
      {/* MICRO-R8: `detail` — ما يكمل الجملة (الرقم، والقائمة، والرسم)
          بعرض المحادثة كله تحت سطر الشعار، لا في العمود الذي بجانبه. */}
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8: ما يكمل الجملة بعرض المحادثة كله</span>
        <AskAnswer
          detail={
            <>
              <AskComputedResult label="مبيعات الأسبوع" value="1,280" trailing="د" items={SOURCE} />
            </>
          }
        >
          <p>بعت هذا الأسبوع <Money value={1280} /> من 32 حركة.</p>
        </AskAnswer>
      </div>
      {/* MICRO-R8: `variant="advice"` — جواب المساعد الذكي: إطار وعنوان
          «نصيحة عامة» وسطر مصدره، بلا شعار مايكرو. */}
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8: نصيحة عامة (جواب المساعد الذكي)</span>
        <AskAnswer variant="advice">
          <p>لتحسين إضاءة صور منتجاتك، ضعها قرب نافذة في النهار واستخدم خلفية بلون واحد.</p>
        </AskAnswer>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">جواب من يوم سابق</span>
        <StaleAnswer />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">بعد «احسبه الآن» — الرقم الجديد بلا سطر الوقت</span>
        <AskAnswer><p>ربحك هذا الشهر حتى الآن <Money value="254.750" />.</p></AskAnswer>
      </div>
    </div>
  );
}

function AskComputedResultGarden() {
  // The source sheet's open/close rides the link's own press.
  const [opened1175, setOpened1175] = useState(false);
  return (
    <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
      <AskComputedResult label="مبيعات الأسبوع" value="1,280" trailing="د" items={SOURCE} />
      {/* القرار 85 §2.6/§8: رقم النتيجة يأخذ لون معناه — الخسارة حمراء
          وبلا قيمة عادي. */}
      <AskComputedResult label="خسارتك هذا الشهر" value="140.000" trailing="د" direction="loss" items={SOURCE} />
      {/* MICRO-R8: كلمة مكان الرقم («قادم») وفعل مكان «كيف حُسب؟» —
          القيم من المضيف والفعل يظهر نتيجته على الصفحة. */}
      <AskComputedResult
        label="الطلب 1175"
        word="قادم"
        items={{ caption: 'الطلب 1175 · موعده غداً 9:00 ص', rows: [] }}
        action={{ label: 'افتح الطلب', onPress: () => setOpened1175((v) => !v) }}
      />
      {opened1175 ? <span className="lab-label">الطلب 1175 — تفاصيله عند المضيف</span> : null}
    </div>
  );
}

function AskNavResultGarden() {
  // The object opens: the card's own garden shows the sheet's opening
  // through the app press (the frozen example stays for the compose).
  const [opened, setOpened] = useState<string | null>(null);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <AskNavResult
          label="طلب 1175"
          onPress={() => setOpened(opened === null ? 'طلب 1175' : null)}
        >
          {/* The card in its PASSIVE form (no press of its own — the
              non-nested composition). */}
          <ObjectCard label="طلب 1175" caption="سلمى الحوراني · فستان سهرة × 2" value={45} />
        </AskNavResult>
        {opened ? <span className="lab-label">{opened}</span> : null}
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['ask.gone'].text}</span>
        <AskNavResult label="طلب 1178" gone>
          <ObjectCard label="طلب 1178" caption="أبو محمد · طقم صلاة" value={30} />
        </AskNavResult>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">ASK-2: مع حالته وكلمة الفتح</span>
        <AskNavResult label="فستان سهرة" status={{ label: 'قيد التجهيز', tone: 'info' }} openLabel="فتح الطلب" onPress={() => setOpened(opened === null ? 'فستان سهرة' : null)}>
          <ObjectCard label="فستان سهرة" caption="سلمى الحوراني، طلب 1175" value={45} />
        </AskNavResult>
      </div>
    </div>
  );
}

/* ASK-2 (الدفعة 1): الشرح بحالاته الأربع، و«كيف حُسب؟» بشكليه، والنقاط، والأجزاء. */
function AskExplanationGarden() {
  const [log, setLog] = useState('');
  const answer = <p>ربحك هذا الشهر <Money value="254.750" />.</p>;
  return (
    <div>
      {([
        ['يُعَدّ', { state: 'working' }],
        ['وصل', { state: 'ready', children: <p>أكثر النقص من المواد.</p> }],
        ['لم يصل', { state: 'failed', onRetry: () => setLog('أُعيد طلب الشرح') }],
        ['غير متاح', { state: 'unavailable', caption: 'الشرح يحتاج اتصالاً بالإنترنت.' }],
      ] as const).map(([name, explanation]) => (
        <div key={name} className="lab-row lab-row--full"><span className="lab-label">{name}</span>
          <AskAnswer explanation={explanation}>{answer}</AskAnswer>
        </div>
      ))}
      <div className="lab-row lab-row--full"><span className="lab-label">رأي المساعد الذكي</span>
        <AskAnswer variant="opinion"><p>انتظر قليلاً، ثم اشترِ الفرن.</p></AskAnswer>
      </div>
      {log ? <span className="lab-label">{log}</span> : null}
    </div>
  );
}

const LINES = [{ rows: [
  { mode: 'item', label: 'المبيعات', amount: { value: '434.750', direction: 'in' } },
  { mode: 'item', label: 'ناقص المصاريف', amount: { value: '180.000', direction: 'out' } },
  { mode: 'total', label: 'الربح', amount: { value: '254.750' } },
] }] as const;

function AskReckoningGarden() {
  const items = { ...SOURCE, lines: LINES, count: 2, incomplete: [{ label: 'فاتورة الكهرباء', caption: 'لا مصروف لها هذا الشهر.' }] };
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">الزر وحده</span>
        <AskComputedResult variant="link" label="ربحك هذا الشهر" value="254.750" trailing="د" items={items} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">ظاهر في المحادثة</span>
        <AskComputedResult variant="open" label="ربحك هذا الشهر" value="254.750" trailing="د" items={items} />
      </div>
    </div>
  );
}

const REMEMBERED = [
  ['المحل مغلق يوم الجمعة', '12/12/2026'],
  ['أحسب أجرة عملي 3 دنانير في الساعة', '03/12/2026'],
  ['لا أبيع بالدين لزبون جديد', '28/11/2026'],
  ['موسم الأعراس لديّ من أيار إلى أيلول', '20/11/2026'],
] as const;

function AskPointsGarden() {
  const [log, setLog] = useState('');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">أسباب</span>
        <AskPoints label="أسباب النقص" items={[
          { label: 'المواد', value: <Money value="61.000" />, caption: <>زادت من <Money value="40.000" /> إلى <Money value="101.000" />.</> },
          { label: 'الإعلانات', value: <Money value="18.500" />, caption: 'زادت هذا الشهر.' },
        ]} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">أفكار</span>
        <AskPoints label="أفكار" items={[
          { label: 'ارفع سعر «توزيعة العرس» قليلاً', caption: 'السبب: تكلفتها زادت، وسعرها لم يتغير.', action: { label: 'تجربة السعر', onPress: () => setLog('فُتحت تجربة السعر') } },
          { label: 'أوقف الإعلان الأسبوع القادم', caption: 'السبب: لم تزد المبيعات معه.' },
        ]} />
        <span className="lab-label">ما يتذكّره المساعد</span>
        <AskPoints label="ما يتذكّره المساعد" layout="list" items={REMEMBERED.map(([label, since]) => ({ label, caption: `منذ ${since}`, action: { label: 'حذف', onPress: () => setLog(`حُذف: ${label}`) } }))} />
        {log ? <span className="lab-label">{log}</span> : null}
      </div>
    </div>
  );
}

function AskSectionGarden() {
  const [log, setLog] = useState('');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">قائمة</span>
        <AskSection label="العمليات" layout="list" more={{ label: 'عرض الكل (8)', onPress: () => setLog('فُتحت كل العمليات') }}>{SOURCE.rows}</AskSection>
        {log ? <span className="lab-label">{log}</span> : null}
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">مقارنة</span>
        <AskSection layout="pair" caption="حتى اليوم">
          <Well><span className="mds-type-caption">تشرين الأول</span><Money value="339.250" size="lg" /></Well>
          <Well><span className="mds-type-caption">هذا الشهر</span><Money value="254.750" size="lg" /></Well>
        </AskSection>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">متأخر</span>
        <AskSection label="فات موعدها" tone="waiting" layout="list">{SOURCE.rows.slice(0, 1)}</AskSection>
      </div>
    </div>
  );
}

function AskLimitGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <AskLimit label={ar['ask.limitPermission'].text} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['ask.limitData'].text}</span>
        <AskLimit label={ar['ask.limitData'].text} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">بقي 3، ثم 1</span>
        <AskLimit count={3} />
        <AskLimit count={1} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">انتهى الحد اليومي</span>
        <AskLimit count={0} time="بعد منتصف الليل" />
      </div>
    </div>
  );
}

function AskThinkingGarden() {
  // VISUAL-REVIEW-B item 8: the app never shows AskThinking bare — it
  // rides the answer bubble's loading state — so the specimen is the
  // composed loading answer, not a 16px glyph floating on the gray.
  return (
    <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
      {/* البند 395: العلامة (شعار مايكرو المفكّر) يمرّرها التطبيق — بدونها
          لا يظهر شيء في السكون. العلامة نفسها التي تمرّرها عيّنات ask2. */}
      <AskAnswer state="loading" mark={<MicroLogo size={24} motion="answer" />} />
    </div>
  );
}

function AskAboutThisGarden() {
  // The press opens the panel sample below (a real state change).
  const [hint, setHint] = useState(false);
  return (
    <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
      {/* On a Metric OUTSIDE HeroSurface (§7.10 item 1). */}
      <Metric label="مبيعات الأسبوع" value="1,280" trailing="د" />
      <AskAboutThis
        label="مبيعات الأسبوع"
        value="ما الذي غيّر مبيعات هذا الأسبوع؟"
        onPress={() => setHint((h) => !h)}
      />
      {hint ? <span className="lab-label">{ar['ask.title'].text}</span> : null}
    </div>
  );
}

function AskPanelGarden() {
  // The honest close loop: the X press plays the exit, then the app
  // removes and remounts the sample at once. A6 adds the K2 states:
  // busy (the stop button + the busy header), onHistory (the header's
  // history button), suggestions under the LAST answer, offline, and
  // the depth. 117 adds the K2.2 motion states:
  // open (the welcome cycle) → rest, busy (the think rotation), and
  // reduced motion (the opacity pulse).
  const [sampleKey, setSampleKey] = useState(0);
  // #100: the offline specimen's own remount key (see the stage below).
  const [offlineKey, setOfflineKey] = useState(0);
  const [sent, setSent] = useState<string | null>(null);
  const [screenKey, setScreenKey] = useState(0);
  const [screenBusy, setScreenBusy] = useState(false);
  // K2.2 (117): the motion-state stages — the welcome replays per remount,
  // busy toggles the think rotation, and the reduced specimen keeps its
  // own busy flag (its stage carries the forced-reduce attribute).
  const [welcomeKey, setWelcomeKey] = useState(0);
  const [thinkKey, setThinkKey] = useState(0);
  const [thinkBusy, setThinkBusy] = useState(true);
  const [pulseKey, setPulseKey] = useState(0);
  const [pulseBusy, setPulseBusy] = useState(true);
  // البند 256: اقتراحات الترحيب والاقتراحات بعد الجواب تترك أثراً مرئياً.
  const [panelSuggLog, panelPress] = usePressLog('اقتراح');
  // MICRO-R8: the vertical-list specimen — its own typed word and key.
  const [listKey, setListKey] = useState(0);
  const [listTyping, setListTyping] = useState('دين');
  // The stage specimens keep their writing state after a send (the
  // pressed send would otherwise empty the field into a LIVE mic and
  // swap the specimen's tree mid-scan — DIAGNOSIS-PHONE #79's lesson:
  // the lab measures states, the live recording lives in voice-input).
  // The send press empties the field (the component's honest contract);
  // the specimen then pushes a NEW ready question through `value`
  // (§5.3's documented channel) so the writing state — the thing the
  // specimen exists to show — stays on stage and measurable.
  const [echo, setEcho] = useState('كم صافي الشهر؟');
  const [echoScreen, setEchoScreen] = useState('قارن مع الشهر الماضي');
  const nextEcho = () => setEcho((v) => (v === 'كم صافي الشهر؟' ? 'كم صافي العام؟' : 'كم صافي الشهر؟'));
  const nextEchoScreen = () => setEchoScreen((v) => (v === 'قارن مع الشهر الماضي' ? 'قارن مع العام الماضي' : 'قارن مع الشهر الماضي'));
  return (
    <div>
      {/* 54 (أمر المكتبة 2027-01-02): الفتح الفارغ كما في المحاكي — أول
          صف في الحديقة (الشكل المعتمد أولًا في المعرض): رأس بسطرين
          (المشروع ثم «من: المالية»)، والشعار في وسط المحادثة الفارغة،
          وسؤال اليوم، وثلاثة أسئلة كاملة في عمود أولها بسببه ثم «كل
          الأسئلة» (MICRO-R8 القسم 2). إعادة الفتح (الزر أو X) تعيد
          تجميع وحدات الشعار — مرة لكل فتح (§2.2). */}
      <div className="lab-row lab-row--full"><span className="lab-label">الفتح الفارغ: الشعار في الوسط وسؤال اليوم، وثلاثة أسئلة أولها بسببه</span>
        <div className="lab-sheet-stage">
          <Button size="sm" variant="secondary" onPress={() => setWelcomeKey((k) => k + 1)}>
            أعد فتح البداية (فتح #<span>{welcomeKey + 1}</span>)
          </Button>
          <AskPanel
            key={'welcome-' + welcomeKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            empty
            welcome="كيف أساعدك اليوم؟"
            placeholder="اسأل أو اطلب…"
            suggestionsLayout="list"
            suggestions={[{ text: 'ما يجب أن أدفعه هذا الأسبوع؟', line: '3 دفعات فات موعدها' }, 'من أحصّل منه أولًا؟', 'كم ربحت هذا الشهر؟']}
            onAllSuggestions={() => { setSent(ar['ask.allQuestions'].text); panelPress(ar['ask.allQuestions'].text); }}
            onSuggestion={(q) => { setSent(q); panelPress(q); }}
            onHistory={() => setSent(ar['ask.historyTitle'].text)}
            onDismiss={() => setWelcomeKey((k) => k + 1)}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={sampleKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            value={echo}
            onDismiss={() => setSampleKey((k) => k + 1)}
            onSend={(v) => { setSent(v); nextEcho(); }}
          >
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
            <AskAnswer
              suggestions={['كم صافي الشهر؟', 'أعلى يوم مبيعًا؟', 'كم في الصناديق الآن؟', 'قارن بالأسبوع الماضي؟', 'كم مصروف هذا الشهر؟', 'من عليه دين لي؟']}
              onSuggestion={(s) => setSent(s)}
            >
              <p>
                بعت هذا الأسبوع <Money value={1280} /> من 32 حركة. أعلى يوم كان الخميس.
              </p>
              <AskComputedResult label="مبيعات الأسبوع" value="1,280" trailing="د" items={SOURCE} />
            </AskAnswer>
          </AskPanel>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('ask.stateBusy')}: زر history وstop</span>
        <div className="lab-sheet-stage">
          <AskPanel
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            busy
            onHistory={() => setSent(ar['ask.historyTitle'].text)}
            onStop={() => setSent(ar['ask.stopAnswer'].text)}
            onDismiss={() => {}}
          >
            <AskUserMessage label="لخّص مبيعات الأسبوع" />
          </AskPanel>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('ask.stateScreen')}: عمق الشاشة الكاملة</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={'screen-' + screenKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
           
            value={echoScreen}
            busy={screenBusy}
            onHistory={() => setScreenBusy((b) => !b)}
            onStop={() => setScreenBusy(false)}
            onDismiss={() => setScreenKey((k) => k + 1)}
            onSend={(v) => { setSent(v); nextEchoScreen(); }}
          >
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
            <AskAnswer
              suggestions={['كم صافي الشهر؟', 'أعلى يوم مبيعًا؟', 'كم في الصناديق الآن؟', 'قارن بالأسبوع الماضي؟', 'كم مصروف هذا الشهر؟', 'من عليه دين لي؟']}
              onSuggestion={(s) => setSent(s)}
            >
              <p>بعت <Money value={1280} /> هذا الأسبوع.</p>
            </AskAnswer>
          </AskPanel>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">§2.1/§2.4: busy — الرأس بلا رمز في كل حالاته، وزر الإيقاف في المربع (رمز التفكير 24 شأن المحادثة عبر AskThinking)</span>
        <div className="lab-sheet-stage">
          <Button size="sm" variant="secondary" onPress={() => setThinkBusy((b) => !b)}>
            {thinkBusy ? 'أنهِ التفكير' : 'أعد التفكير'}
          </Button>
          <AskPanel
            key={'think-' + thinkKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
           
            busy={thinkBusy}
            onStop={() => setThinkBusy(false)}
            onDismiss={() => setThinkKey((k) => k + 1)}
          >
            <AskUserMessage label="لخّص مبيعات الأسبوع" />
          </AskPanel>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">ك14 تقليل الحركة: لا تجمع ولا انزلاق؛ البداية تظهر ساكنة (نبض شفافية رمز التفكير عبر AskThinking)</span>
        {/* The provider channel (§3.6): the stage itself carries the
            forced-reduce attribute — the specimen honestly shows the
            branch without touching the page's root or any other
            specimen. */}
        <div className="lab-sheet-stage" data-ds-motion-reduced="true">
          <Button size="sm" variant="secondary" onPress={() => setPulseBusy((b) => !b)}>
            {pulseBusy ? 'أنهِ النبض' : 'أعد النبض'}
          </Button>
          <AskPanel
            key={'pulse-' + pulseKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
           
            busy={pulseBusy}
            onStop={() => setPulseBusy(false)}
            onDismiss={() => setPulseKey((k) => k + 1)}
          >
            <AskUserMessage label="لخّص مبيعات الأسبوع" />
          </AskPanel>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.offline')}</span>
        <div className="lab-sheet-stage">
          {/* #100 (the 727 leak): a stage specimen's press must never
              wreck the specimens after it (the lab's own rule, the
              full-sheet-stage lesson). The empty onDismiss left the
              sheet mounted with .mds-sheet--closing and its exit
              translateY(100%) written inline FOREVER — the stage's
              scrollHeight doubled (960 vs 480) and the overflow
              (visible, by design for inline measurement) spilled 480px
              over ask-compose: elementFromPoint at 727's center read
              ask-compose's bubble/context-bar and the press never
              reached the button. Like every sibling specimen, the
              close remounts the sample: the exit motion plays, the app
              removes, a fresh one takes its place. */}
          <AskPanel
            key={'offline-' + offlineKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            state="offline"
            onDismiss={() => setOfflineKey((k) => k + 1)}
          >
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
          </AskPanel>
        </div>
      </div>
      {/* MICRO-R8: القائمة العمودية — كل سؤال كامل في سطره تحت بعض،
          وسبب السؤال الأول تحته، والكلمة التي كتبها المستخدم بلونها،
          و«كل الأسئلة» آخرها (يظهر حين يُعطى فعله). الضغط على أي سؤال
          يرسله، والعدّاد أسفل الصفحة يظهره. */}
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8: القائمة العمودية — سبب السؤال، والكلمة المكتوبة بلونها، و«كل الأسئلة»</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={'list-' + listKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            empty
            welcome="كيف أساعدك اليوم؟"
            value={listTyping}
            onChange={setListTyping}
            suggestionsLayout="list"
            match="دين"
            suggestions={[{ text: 'من عليه دين لي؟', line: '3 دفعات فات موعدها' }, 'كم عليّ من دين الآن؟', 'كم دخل هذا الأسبوع؟']}
            onAllSuggestions={() => setSent(ar['ask.allQuestions'].text)}
            onSuggestion={(s) => setSent(s)}
            onSend={(v) => { setSent(v); setListTyping(''); }}
            onDismiss={() => setListKey((k) => k + 1)}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">أهم شيء اليوم فوق الأمثلة</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={'notice-' + listKey}
            label="ورشة الياسمين للخياطة"
            caption="من: مشروعي الآن"
            empty
            welcome="كيف أساعدك اليوم؟"
            notice={{ label: 'دفعة من سلمى الحوراني فات موعدها منذ يومين', tone: 'waiting', onPress: () => setSent('فُتحت الدفعة') }}
            suggestionsLayout="list"
            suggestions={[{ text: 'كم ربحت هذا الشهر؟', icon: 'chart' }, { text: 'سجّل مصروف 12 ديناراً للخيوط', icon: 'note' }, { text: 'كيف أزيد ربحي؟', icon: 'advice' }]}
            onAllSuggestions={() => setSent(ar['ask.allQuestions'].text)}
            onSuggestion={(s) => setSent(s)}
            onSend={(v) => setSent(v)}
            onDismiss={() => setListKey((k) => k + 1)}
          />
        </div>
      </div>
      {sent ? <div className="lab-row lab-row--full"><span className="lab-label">{sent}</span></div> : null}
      <PressLog text={panelSuggLog} />
    </div>
  );
}

function AskCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  // Frozen like every compose page: the panel's wing. The ask button
  // itself is live (the owner's 26/12 order: no inert ask-button samples
  // in the lab) — its press lands on the page as a visible count, the
  // same live-counter discipline as the market bar's specimens.
  return (
    <div className="lab-compose-screen" data-ds-check="ask-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => barPress('تغيير المشروع')} />}
        trailing={<><NotificationsButton value={3} onPress={() => barPress('الإشعارات')} /><AskButton onPress={() => barPress('اسأل')} /></>}
      />
        <PressLog text={barLog} />
      <Surface>
        <AskUserMessage label="كم بعت هذا الأسبوع؟" />
        <AskAnswer>
          <p>بعت كثيرًا.</p>
        </AskAnswer>
      </Surface>
      <div className="lab-row lab-row--full">
        <div className="lab-touch-row">
          <Button variant="secondary" size="sm" onPress={() => {}}>{ar['ask.title'].text}</Button>
        </div>
      </div>
    </div>
  );
}

/**
 * Decision 74 (the owner, 18/12, after Claude Design's
 * MICRO-CONCEPTS-ASK-TOOLS-1.0): the Ask conversation's own stage —
 * each row stages one letter of the ruling so the numbers and the
 * behaviors stay inspectable: (د) the 24/16/12 rhythm, (ب) the send
 * pass and the frozen stream, (هـ) «انسخ» under the last completed
 * answer and the suggestions' sm fade, (ج) the keyboard follow, and
 * (أ) the icon-alone tile. 360×780 states at both font steps — the
 * lab-sheet-stage keeps every specimen measurable inline.
 */
function AskDecision74Garden() {
  // (ب) the streaming specimen's own clock: one word per tick so the
  // answer visibly GROWS in its reserved place (the frozen-scroll
  // contract the probe measures); the send rides the panel's real
  // onSend.
  const [sugg74Log, sugg74Press] = usePressLog('اقتراح بعد الجواب');
  const [turns74, setTurns74] = useState<Array<{ q: string; full: string; shown: number }>>([
    { q: 'كم بعت هذا الأسبوع؟', full: 'بعت هذا الأسبوع 1,280 ديناراً من 32 حركة، وأعلى يوم كان الخميس بفارق واضح عن بقية أيام الأسبوع كلها.', shown: 99 },
    { q: 'وكم الخارج؟', full: 'الخارج طبيعي تماماً، والصافي أفضل من الأسبوع الماضي بفارق ملموس في كل الصناديق الرئيسية.', shown: 99 },
    { q: 'وما أعلى يوم؟', full: 'الخميس بفارق واضح، ويكاد يقارب مجموع عطلة نهاية الأسبوع كاملة في يوم واحد.', shown: 99 },
    { q: 'قارن بالشهر الماضي', full: 'الداخل أعلى بـ5%، والخارج مستقر تماماً، فالصافي تحسن بنسبة أوضح من الداخل وحده.', shown: 99 },
    { q: 'وكم الطلب قادم؟', full: 'أربعة طلبات في الطابور الآن، اثنان منهما جديدان والبقية قيد التوصيل منذ الصباح.', shown: 99 },
    { q: 'وكم صندوق النقد؟', full: 'صندوق النقد في مستوى مريح، والتحصيلات المتوقعة هذا الأسبوع ستغطي كل المدفوعات المستحقة.', shown: 99 },
    { q: 'وما مصروفات الجمعة؟', full: 'مصروفات الجمعة الماضية كانت أعلى بقليل من المعدل، بسبب صيانة الماكينة الرئيسية في المخبز.', shown: 99 },
    { q: 'وكم دين السداد؟', full: 'دين السداد القادم بعد أسبوعين، وقيمته أقل من ربع الصافي المتوقع للشهر الجاري كاملاً.', shown: 99 },
  ]);
  const [draft74, setDraft74] = useState('');
  const [streaming, setStreaming] = useState(false);
  useEffect(() => {
    if (!streaming) return undefined;
    const timer = window.setInterval(() => {
      setTurns74((prev) => {
        const last = prev[prev.length - 1]!;
        if (last.shown >= last.full.split(' ').length) {
          setStreaming(false);
          return prev;
        }
        return [...prev.slice(0, -1), { ...last, shown: last.shown + 1 }];
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [streaming]);
  const send74 = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setTurns74((prev) => [...prev, { q, full: 'صافي هذا الأسبوع أفضل من سابقه بفارق واضح ومستقر في كل الصناديق الرئيسية دون استثناء، والخميس أعلى أيامه بلا منازع، والتحصيلات القادمة تكفي وحدها لتغطية كل المستحقات الشهرية كاملة، فالمصروفات المتوقعة محسوبة بدقة.', shown: 0 }]);
    setDraft74('');
    setStreaming(true);
  };
  const words74 = (turn: { full: string; shown: number }) =>
    turn.shown >= turn.full.split(' ').length || turn.shown === 99;
  return (
    <div>
      {/* (د) — the rhythm by the numbers: 24 above every question
          (layout.ask-turn-gap — the decision's new token), 16 under it
          to its answer, 12 inside the answer's body; no time on any
          message. Three flat turns: the probe reads the exact px. */}
      <div className="lab-row lab-row--full"><span className="lab-label">المسافات: 24 بين دور ودور، 16 بين السؤال وجوابه، 12 داخل الجواب — بلا وقت على أي رسالة</span>
        <div className="lab-sheet-stage">
          <AskPanel label="ورشة الياسمين للخياطة"
            caption="من: المالية" onDismiss={() => {}}>
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
            <AskAnswer>
              <p>بعت هذا الأسبوع <Money value={1280} /> من 32 حركة.</p>
              <p>أعلى يوم كان الخميس.</p>
            </AskAnswer>
            <AskUserMessage label="وكم الخارج؟" />
            <AskAnswer>
              <p>الخارج طبيعي، والصافي أفضل من الأسبوع الماضي.</p>
            </AskAnswer>
            <AskUserMessage label="وما أعلى يوم؟" />
            <AskAnswer>
              <p>الخميس بفارق واضح.</p>
            </AskAnswer>
          </AskPanel>
        </div>
      </div>
      {/* (ب) — the send moment: the question appears at once, ONE pass
          carries it to the top of the conversation area with the
          answer's place reserved under it, and DURING the stream the
          answer grows downward with scrollTop frozen (no scroll at
          all). Send from the field and watch the freeze. */}
      <div className="lab-row lab-row--full"><span className="lab-label">74(ب) لحظة الإرسال: السؤال في الأعلى بتمريرة واحدة، والبث يكبر للأسفل بلا أي تمرير</span>
        <div className="lab-sheet-stage" data-ds-check="ask-74-stream">
          <AskPanel
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            value={draft74}
            onChange={setDraft74}
            onSend={send74}
            busy={streaming}
            onStop={() => {
              setTurns74((prev) => [...prev.slice(0, -1), { ...prev[prev.length - 1]!, shown: prev[prev.length - 1]!.full.split(' ').length }]);
              setStreaming(false);
            }}
            onDismiss={() => {}}
          >
            {turns74.map((turn, i) => {
              const last74 = i === turns74.length - 1;
              const complete74 = words74(turn);
              /* 74(هـ) — the copy row rides the LAST COMPLETED answer
                 ALONE and only AFTER its stream: while a newer turn
                 plays, the previous answer is OLD (no actions anywhere);
                 on completion «انسخ» appears with the sm-faded
                 suggestions under the same completed answer. */
              const actions74 = last74 && complete74 && !streaming
                ? [{ label: ar['ask.copyAnswer'].text, icon: <CopyIcon size={20} />, onPress: () => {} }]
                : undefined;
              /* 167 (ف38): ستة اقتراحات (سقف المكوّن §6) فتفيض
               * الشريط عند كل عرض ويظهر العنصر التالي عند الحافة. */
              /* 167 (ف38): الأقصر أولًا — رقاقة أول قصيرة تجعل
               * الثانية مقطوعة ≥ scroll-peek-min داخل stage 320
               * (الشريط 280) في كل عرض؛ ستة (سقف القناة 4 يعرضها). */
              const sugg74 = last74 && complete74 && !streaming
                ? ['كم صافي الشهر؟', 'أعلى يوم مبيعًا؟', 'كم في الصناديق الآن؟',
                   'قارن بالأسبوع الماضي؟', 'كم مصروف هذا الشهر؟', 'من عليه دين لي؟']
                : undefined;
              return (
                <div key={`${turn.q}-${i}`}>
                  <AskUserMessage label={turn.q} />
                  <AskAnswer actions={actions74} suggestions={sugg74} onSuggestion={(q) => sugg74Press(q)}>
                    <p>{turn.full.split(' ').slice(0, turn.shown === 99 ? undefined : turn.shown).join(' ')}</p>
                  </AskAnswer>
                </div>
              );
            })}
          </AskPanel>
          <span className="lab-label">{streaming ? 'البث جارٍ' : 'اكتمال'}</span>
        </div>
      </div>
      {/* (هـ) — «انسخ» (IconButton copy) under the LAST completed answer
          ALONE (nothing under the old answers), and the suggestions'
          first appearance fades in on motion.duration.sm. The static
          triple keeps both contracts measurable at a glance. */}
      <div className="lab-row lab-row--full"><span className="lab-label">74(هـ) «انسخ» تحت آخر جواب مكتمل وحده، والاقتراحات بشفافية sm بعد اكتماله</span>
        <div className="lab-sheet-stage" data-ds-check="ask-74-actions">
          <AskPanel label="ورشة الياسمين للخياطة"
            caption="من: المالية" onDismiss={() => {}}>
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
            <AskAnswer>
              <p>بعت هذا الأسبوع <Money value={1280} /> من 32 حركة.</p>
            </AskAnswer>
            <AskUserMessage label="وكم الخارج؟" />
            <AskAnswer>
              <p>الخارج طبيعي.</p>
            </AskAnswer>
            <AskUserMessage label="وما أعلى يوم؟" />
            <AskAnswer
              actions={[{ label: ar['ask.copyAnswer'].text, icon: <CopyIcon size={20} />, onPress: () => {} }]}
              suggestions={['كم صافي الشهر؟', 'أعلى يوم مبيعًا؟', 'كم في الصناديق الآن؟', 'قارن بالأسبوع الماضي؟', 'كم مصروف هذا الشهر؟', 'من عليه دين لي؟']}
              onSuggestion={(q) => sugg74Press(q)}
            >
              <p>الخميس بفارق واضح.</p>
            </AskAnswer>
          </AskPanel>
        </div>
      </div>
      {/* (هـ/ج) — the voice wave INSIDE the field itself: press the mic
          and the recording cluster (the wave + «يسجّل» + the clock + the
          trailing stop) takes the field's own place — the placeholder's
          place — never a separate bar. The panel below is live: the
          mic, the stop, the send are all real. */}
      <div className="lab-row lab-row--full"><span className="lab-label">74(هـ) موجة الصوت داخل الحقل نفسه مكان النص الإرشادي — و(ج) مربع الكتابة يتبع حافة لوحة المفاتيح عبر visualViewport (على جهاز حقيقي؛ «تنتظر عين المالك»)</span>
        <div className="lab-sheet-stage" data-ds-check="ask-74-voice">
          <AskPanel label="ورشة الياسمين للخياطة"
            caption="من: المالية" onDismiss={() => {}}>
            <AskUserMessage label="كم الداخل هذا الأسبوع؟" />
            <AskAnswer>
              <p>الداخل مرتفع قليلاً.</p>
            </AskAnswer>
          </AskPanel>
        </div>
      </div>
      <PressLog text={sugg74Log} />
    </div>
  );
}

/* القرار 75 (ح + ز1–ز5) — عينتا الجولة الجمالية لاسأل:
 * الفارغة: التحية في وسط المحادثة (الرمز 48 ثم السؤال بنمط
 * title-section) والاقتراحات فوق مربع الكتابة في المنطقة العائمة.
 * المليئة: الأرضية البيضاء، والسؤال على البئر بلا حد، والجواب نصاً
 * حراً بقياس القراءة، والمربع العائم فوق محادثة تمر تحته بتلاشٍ. */
function AskDecision75Garden() {
  const [sent75, setSent75] = useState<string | null>(null);
  const [filledKey, setFilledKey] = useState(0);
  /* #79/DIAGNOSIS-PHONE (ds-states): the mic's own press honestly raises
   * the recording cluster and the mic leaves with it — the host remounts
   * the sample at once (the close loop's pattern) so the state the
   * specimen exists to measure stays on stage and every button stays
   * resolvable through the scan. */
  const [emptyKey, setEmptyKey] = useState(0);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">الفارغة — التحية في الوسط والاقتراحات فوق المربع</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={emptyKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            empty
            welcome="كيف أساعدك في ورشة الياسمين اليوم؟"
            suggestions={['والمصروف؟', 'كم صافي الشهر؟', 'أعلى يوم مبيعاً؟', 'قارن بالشهر الماضي', 'كم في الصناديق الآن؟', 'من عليه دين لي؟']}
            onSuggestion={(s) => setSent75(s)}
            onRecordingChange={(on) => { if (on) setEmptyKey((k) => k + 1); }}
            onDismiss={() => {}}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">المليئة — الأرضية البيضاء والسؤال على البئر والمربع العائم (المسرح العريض لقياس 328)</span>
        <div className="lab-sheet-stage lab-sheet-stage--wide">
          <AskPanel
            key={filledKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            onRecordingChange={(on) => { if (on) setFilledKey((k) => k + 1); }}
            onDismiss={() => setFilledKey((k) => k + 1)}
            onSend={(v) => setSent75(v)}
          >
            <AskUserMessage label="كم بعت هذا الأسبوع؟" />
            <AskAnswer>
              <p>بعت هذا الأسبوع 1,280 ديناراً من 32 حركة، وأعلى يوم كان الخميس بفارق واضح عن بقية أيام الأسبوع كلها، والتحصيل القادم يغطي كل المستحقات القادمة في الشهر نفسه.</p>
              <p>والمصروفات مستقرة تماماً، فالصافي أفضل من الأسبوع الماضي بفارق ملموس في كل الصناديق الرئيسية دون استثناء واحد.</p>
            </AskAnswer>
            <AskUserMessage label="والمصروف؟" />
            <AskAnswer>الخارج طبيعي تماماً، والصافي أفضل من الأسبوع الماضي بفارق واضح في كل الصناديق.</AskAnswer>
          </AskPanel>
        </div>
      </div>
      {sent75 ? <div className="lab-row lab-row--full"><span className="lab-label">أُرسل: {sent75}</span></div> : null}
    </div>
  );
}

/* VoiceInputGarden — §1.12 + §2.13 + §3.2 + القرار 86 + الرقم 52 (أمر
 * المكتبة 2027-01-02): كل مرحلة من مراحل التسجيل معروضة وتعمل بالضغط —
 * ساكن (زر الميكروفون)، يجهّز (arm)، يستمع (listen — الشعار نفسه هو
 * الموجة ويتبع الصوت)، انتظار النص بعد ✓، رفض الإذن، متصفح بلا تعرف
 * صوتي. طريق الضغطة يسجّل فعلاً (الالتقاط المحاكى فوري)، وطريق الضغطة
 * الطويلة هو مضيف المحاكاة نفسه: يجهّز (recording)، ثم يبلّغ الالتقاط
 * (capture)، ثم يطعم الكلام (transcript) — و✓ يؤلّف للمراجعة و«ألغِ»
 * يلغي وحده، والتقارير الثلاثة تُسجَّل في سطر الأحوال. الصوت المقلّد
 * نبضة كل 640 كصفحة تجربة r6 نفسها. أمثلة المختبر بحسب القرار 83:
 * المنتج أولاً («طباعة ملصقات») لا أسماء الأشخاص. */
const VOICE_DEMO_LEVELS: readonly number[] = [0.8, 1, 0.62, 0.92, 0.7];
const voiceDemoLevel = (ms: number): number => {
  const e = ms % 5200;
  return e < 2880 ? (VOICE_DEMO_LEVELS[Math.floor(e / 640)] ?? 0) : 0;
};
export function VoiceInputGarden() {
  const [barValue, setBarValue] = useState<string | undefined>(undefined);
  // مضيف المحاكاة لطريق الضغطة الطويلة (القرار 86): ثلاثة تقارير هي
  // طريق المضيف الحقيقي كله — التجهيز ثم الالتقاط ثم الكلام.
  const [armed, setArmed] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [speech, setSpeech] = useState('');
  const [field, setField] = useState('سجّل مصروف');
  const [events, setEvents] = useState<string[]>([]);
  const report = (on: boolean, reason?: string) =>
    setEvents((l) => [...l.slice(-3), on ? 'التسجيل يعمل' : 'التسجيل سكن' + (reason ? ` — ${reason}` : '')]);
  const resetHost = () => {
    setArmed(false);
    setCaptured(false);
    setSpeech('');
  };
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">الفارغ، ثم التسجيل بالضغطة</span>
        <VoiceInput value={barValue} onChange={setBarValue} level={voiceDemoLevel} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">المراحل: يجهّز ثم يستمع، والشعار نفسه هو الموجة</span>
        <div className="lab-voice-host">
          <div className="lab-voice-host-controls">
            <Button variant="secondary" onPress={() => { resetHost(); setArmed(true); }}>يجهّز (ضغطة طويلة)</Button>
            <Button variant="secondary" onPress={() => setCaptured(true)}>الميكروفون التقط</Button>
            <Button variant="secondary" onPress={() => setSpeech('دفعت سبعة دنانير مواصلات من الصندوق')}>الكلام وصل</Button>
            <Button variant="text" onPress={resetHost}>أوقف المضيف</Button>
          </div>
          <div className="lab-voice-host-box">
            <VoiceInput
              presentation="inline"
              recording={armed}
              capture={captured}
              transcript={speech}
              value={field}
              onChange={setField}
              level={voiceDemoLevel}
              onRecordingChange={report}
            />
          </div>
          <div className="lab-voice-host-field">الحقل بعد ✓: {field || '—'}</div>
          <div className="lab-voice-host-events">{events.length ? events.join(' · ') : '—'}</div>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">بعد ✓: تحويل الصوت إلى نص</span>
        <div className="lab-voice-host-box">
          <VoiceInput presentation="inline" recording capture stage="working" />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">الإذن مرفوض</span>
        <div className="lab-voice-host-box">
          <VoiceInput presentation="inline" permissionDenied />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">متصفح بلا تعرف صوتي</span>
        <div className="lab-voice-host-box">
          <VoiceInput presentation="inline" supported={false} />
        </div>
      </div>
    </div>
  );
}

/* AskDraftCardGarden — بطاقة تأكيد الفعل (§5 كله، القرار 84): معرض
 * الحالات الإحدى عشرة بحقيقتها — الناقص يفتح أول ناقص (زر يختار
 * الصندوق محاكاةً)، وغير المؤكد لا يمنع، والتعديل يبدّل القيمة
 * حقل مبلغ، والإيصالات الخمسة، وعدة أفعال بحفظ جزئي، والفعل الذي لا
 * تراجع عنه شكلاً (القرار 6: ConfirmSheet قبل النداء). أمثلة القرار 83:
 * «فستان سهرة» و«طباعة ملصقات» لا أسماء الأشخاص. */
function AskDraftCardGarden() {
  // البند 256 (قانون المختبر: كل ضغطة تترك أثراً) — إيصالات البطاقة وأزرارها
  // كانت بلا فعل في المختبر؛ آخر ضغطة تُكتب في سطر تحت العيّنة.
  const [cardLog, cardPress] = usePressLog('البطاقة');
  const rows = [
    { label: 'البند', value: 'طباعة ملصقات' },
    { label: 'الصندوق', value: 'درج النقد' },
    { label: 'التاريخ', value: '23/12/2026' },
  ];
  const [fund, setFund] = useState('درج النقد');
  const [draftValue, setDraftValue] = useState('7');
  const [savedCard, setSavedCard] = useState<'pending' | 'saved'>('pending');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">تنتظر — كاملة الصفوف</span>
        <AskDraftCard
          title="تسجيل مصروف"
          icon={<OpExpenseIcon size={20} />}
          value={7}
          rows={rows}
          onPress={() => cardPress('تأكيد / فتح الحركة')}
          onEdit={() => { }}
          onCancel={() => { }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ من سبعة أرقام — يبقى داخل البطاقة على خط 200% (D10)</span>
        <AskDraftCard
          title="تسجيل بيع"
          icon={<OpSaleIcon size={20} />}
          value={1250}
          rows={[{ label: 'الزبون', value: 'مخبز الأصيل' }]}
          direction="in"
          onPress={() => cardPress('تأكيد / فتح الحركة')}
          onEdit={() => { }}
          onCancel={() => { }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">ناقص وغير مؤكد (§5.2) — «أكمل البيانات» يفتح أول ناقص</span>
        <AskDraftCard
          title="تسجيل مصروف"
          icon={<OpExpenseIcon size={20} />}
          value={7}
          rows={[
            { label: 'البند', value: 'طباعة ملصقات' },
            { label: 'الصندوق', state: 'missing', onPress: () => setFund(fund === 'درج النقد' ? 'حساب' : 'درج النقد') },
            { label: 'التاريخ', value: '22/12/2026', state: 'uncertain' },
          ]}
          onPress={() => cardPress('تأكيد / فتح الحركة')}
        />
        <span className="lab-label">الصندوق المختار: {fund}</span>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قيد التعديل (§5.3) — القيمة حقل مبلغ</span>
        <AskDraftCard
          title="تسجيل مصروف"
          icon={<OpExpenseIcon size={20} />}
          value={Number(draftValue || 0)}
          rows={rows}
          state="editing"
          onChange={setDraftValue}
          onPress={() => cardPress('تأكيد / فتح الحركة')}
          onCancel={() => { }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قيد الحفظ · فشلت · نتيجة غير معروفة · بلا اتصال</span>
        <div className="lab-voice-host">
          <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} state="sending" onPress={() => cardPress('تأكيد / فتح الحركة')} />
          <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} state="failed" onPress={() => cardPress('تأكيد / فتح الحركة')} onEdit={() => { }} onCancel={() => { }} />
          <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} state="unknown" onPress={() => cardPress('تأكيد / فتح الحركة')} />
          <AskDraftCard title="تسجيل مصروف" value={7} rows={rows} state="offline" onPress={() => cardPress('تأكيد / فتح الحركة')} onEdit={() => { }} onCancel={() => { }} />
        </div>
      </div>
      {/* القرار 85 (§2.6/§8): البطاقة والإيصال يأخذان لون المعنى — داخل
          أخضر وخارج بترولي وتحويل تراكوتا، والمخفي يفقد اللون كله
          («يختفي كل لون» §6) والقيمة نقاط. */}
      <div className="lab-row lab-row--full"><span className="lab-label">ألوان المال (القرار 85): داخل وخارج وتحويل ومبالغ مخفية</span>
        <div className="lab-voice-host">
          <AskDraftCard
            title="تسجيل بيع"
            icon={<OpSaleIcon size={20} />}
            value={25}
            direction="in"
            rows={[
              { label: 'الزبون', value: 'رنا العبادي' },
              { label: 'الصندوق', value: 'حساب' },
              { label: 'التاريخ', value: '23/12/2026' },
            ]}
            onPress={() => cardPress('تأكيد / فتح الحركة')}
            onEdit={() => { }}
            onCancel={() => { }}
          />
          <AskDraftCard
            title="تسجيل مصروف"
            icon={<OpExpenseIcon size={20} />}
            value={7}
            direction="out"
            rows={rows}
            onPress={() => cardPress('تأكيد / فتح الحركة')}
            onEdit={() => { }}
            onCancel={() => { }}
          />
          <AskDraftCard
            title="تحويل بين الصناديق"
            icon={<TransferIcon size={20} />}
            value={80}
            direction="transfer"
            rows={[
              { label: 'من', value: 'درج النقد' },
              { label: 'إلى', value: 'حساب' },
              { label: 'التاريخ', value: '23/12/2026' },
            ]}
            onPress={() => cardPress('تأكيد / فتح الحركة')}
            onEdit={() => { }}
            onCancel={() => { }}
          />
          <AmountVisibilityProvider hidden>
            <AskDraftCard
              title="تسجيل مصروف"
              icon={<OpExpenseIcon size={20} />}
              value={7}
              direction="out"
              rows={rows}
              onPress={() => cardPress('تأكيد / فتح الحركة')}
              onEdit={() => { }}
              onCancel={() => { }}
            />
            <AskDraftCard
              title="تسجيل بيع"
              value={25}
              direction="in"
              state="saved"
              note="حساب"
              onPress={() => cardPress('تأكيد / فتح الحركة')}
              onUndo={() => { }}
            />
          </AmountVisibilityProvider>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">الإيصالات الخمسة (§5.4) — «تراجع» يرجع البطاقة</span>
        <div className="lab-voice-host">
          <AskDraftCard
            title="تسجيل مصروف"
            value={7}
            state={savedCard}
            note="درج النقد"
            onUndo={() => setSavedCard('pending')}
            onPress={() => cardPress('تأكيد / فتح الحركة')}
          />
          {/* #79 (ds-states): the save simulation stays MOUNTED after its
           * own press (disabled while the receipt shows) — the specimen
           * measures the button, «تراجع» loops the demo honestly. */}
          <Button variant="text" onPress={() => setSavedCard('saved')} disabled={savedCard === 'saved'}>احفظها (محاكاة)</Button>
          <AskDraftCard title="تسجيل مصروف" value={7} state="cancelled" onPress={() => cardPress('تأكيد / فتح الحركة')} />
          <AskDraftCard title="تسجيل مصروف" value={7} state="undone" onPress={() => cardPress('تأكيد / فتح الحركة')} />
          <AskDraftCard title="تسجيل مصروف" value={7} state="held" onPress={() => cardPress('تأكيد / فتح الحركة')} />
          <AskDraftCard title="تسجيل مصروف" value={7} state="expired" onPress={() => cardPress('تأكيد / فتح الحركة')} />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">عدة أفعال (§5.6) — حفظ جزئي و«تأكيد الكل» يقول العدد</span>
        <div className="lab-voice-host">
          <AskDraftCard
            title="3 أشياء للتأكيد"
            items={[
              { icon: <OpExpenseIcon size={20} />, label: 'مصروف طباعة ملصقات', caption: 'درج النقد · اليوم', value: <Money value={45} /> },
              { icon: <OrderIcon size={20} />, label: 'فستان سهرة', caption: 'طلب 1175 · 28/12', value: <Money value={60} /> },
              { icon: <FundBankIcon size={20} />, label: 'تحصيل دفعة', caption: 'حساب · اليوم', value: <Money value={25} /> },
            ]}
            onPress={() => cardPress('تأكيد / فتح الحركة')}
          />
          <AskDraftCard
            title="حُفظ 2 من 3"
            items={[
              { icon: <OpExpenseIcon size={20} />, label: 'مصروف طباعة ملصقات', caption: 'درج النقد · اليوم', value: <Money value={45} />, state: 'saved' },
              { icon: <OrderIcon size={20} />, label: 'فستان سهرة', caption: 'طلب 1175 · 28/12', value: <Money value={60} />, state: 'failed' },
              { icon: <FundBankIcon size={20} />, label: 'تحصيل دفعة', caption: 'حساب · اليوم', value: <Money value={25} />, state: 'saved' },
            ]}
            onPress={() => cardPress('تأكيد / فتح الحركة')}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">فعل لا تراجع عنه (§5.5، القرار 6) — شكلاً: ConfirmSheet قبل النداء</span>
        <AskDraftCard
          title="إلغاء طلب"
          icon={<CalendarIcon size={20} />}
          value="فستان سهرة — قماش ساتان"
          irreversible
          actionLabel="ألغِ الطلب"
          rows={[
            { label: 'الموعد', value: '28/12/2026' },
            { label: 'دفعت لك', value: <Money value={20} /> },
            { label: 'سترجع لها', value: <Money value={20} /> },
          ]}
          onPress={() => cardPress('تأكيد / فتح الحركة')}
          onCancel={() => { }}
        />
      </div>
      <PressLog text={cardLog} />
      <div className="lab-row lab-row--full"><span className="lab-label">بيع بالدين — «الباقي» و«الموعد» لا يُطويان (ASK-2 §4 البند 6)</span>
        <div className="lab-sheet-stage">
          <AskDraftCard
            title="بيع بالدين"
            icon={<OpSaleIcon size={20} />}
            value="12.000"
            direction="in"
            rows={[
              { label: 'الثمن', value: <Money value="120.000" /> },
              { label: 'الزبون', value: 'سلمى الحوراني' },
              { label: 'التاريخ', value: 'اليوم' },
              { label: 'الصندوق', value: 'النقد' },
              { label: 'الباقي', value: <Money value="80.000" direction="in" />, keep: true },
              { label: 'ملاحظة', value: 'توزيعة عرس' },
              { label: 'الموعد', value: '28/11', keep: true },
            ]}
            onPress={() => cardPress('تأكيد بيع بالدين')}
            onEdit={() => cardPress('تعديل')}
            onCancel={() => cardPress('إلغاء')}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">عملية مثلها مسجّلة</span>
        <AskDraftCard
          title="تسجيل مصروف"
          value={12}
          rows={rows}
          previous={{ label: 'تغليف، من النقد،', time: 'اليوم 10:15\u00a0ص', value: <Money value="12.000" />, onPress: () => cardPress('فُتحت العملية السابقة') }}
          onPress={() => cardPress('سجّل عملية ثانية')}
          onEdit={() => cardPress('تعديل')}
          onCancel={() => cardPress('إلغاء')}
        />
      </div>
    </div>
  );
}

/* AskRepliesGarden — أزرار الجواب (§4.1، القرار 84): الشكلان
 * (القصير المتجاور والطويل قائمة) وحالة الاختيار بحقيقتها — الضغط
 * يبدّل العينة إلى مجموعة محايدة ليعود قياس «تنتظر». أمثلة القرار 83:
 * «فستان سهرة» لا أسماء الأشخاص. */
function AskRepliesGarden() {
  const [spentShort, setSpentShort] = useState(0);
  const [spentLong, setSpentLong] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  // البند 256: كل ضغطة تترك أثراً — الرقيقان الأولان كانا يضبطان اختياراً لا يُعرض.
  const [repliesLog, repliesPress] = usePressLog('الردود');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">قصير: كلها بلا وصف ولا تزيد على 16 حرفاً</span>
        <AskReplies key={spentShort} options={['درج النقد', 'حساب', 'المخزنة']} onPress={(o) => { setChosen(o); repliesPress(o); }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">طويل: وصف لخيار واحد يكفي لتحويل المجموعة كلها</span>
        <AskReplies
          key={spentLong}
          options={[
            /* البند 186 (نصيب الخامس): المبلغ عبر Money نفسها داخل التسمية
             * (عقدة ReactNode) — لا نص «40.000 د» خاماً خارجها. */
            { label: 'فستان سهرة', caption: <>طلب 1175 · المتبقي <Money value={40} /></> },
            { label: 'تفصيل بنطال', caption: <>طلب 1168 · المتبقي <Money value={5} /></> },
            { label: 'دفعة عامة، بلا طلب', caption: 'تقضي من كل ما عليك' },
          ]}
          onPress={(o) => { setChosen(o); repliesPress(o); }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">لحظة الاختيار — المختار يعلّم والبقية تختفي</span>
        <div className="lab-voice-host">
          <AskReplies options={['غداً', 'الخميس 31/12', 'تاريخ آخر']} onPress={(o) => { setChosen(o); repliesPress(o); }} />
          <Button variant="text" onPress={() => { setSpentShort((k) => k + 1); setSpentLong((k) => k + 1); }}>
            أعد مجموعة محايدة
          </Button>
          {chosen ? <span className="lab-label">اختير: {chosen}</span> : null}
        </div>
      </div>
      <PressLog text={repliesLog} />
    </div>
  );
}

/* AskPanelOptionsGarden — خيارات 0.20.0 (القراران 84 و86) وكلها
 * مطفأة: وضع المبلغ في مربع الكتابة نفسه (4.2) مع لوحة الأرقام وزر
 * keyboard، والنص الإرشادي من المضيف (3.3)، وطريق الضغطة الطويلة:
 * مضيف المحاكاة يجهّز (recording) ثم يلتقط (capture) ثم يطعم الكلام
 * (transcript) — و«ألغِ» داخل المربع يلغي وحده. أمثلة القرار 83:
 * المنتج أولاً («طباعة ملصقات») لا أسماء الأشخاص. */
/** ASK-2-3: تطبيق صغير يحاكي التحويل بعد ✓. */
function LateVoicePanel() {
  const [end, setEnd] = useState<'text' | 'failed' | 'offline'>('text');
  const [voice, setVoice] = useState<AskPanelProps['voice']>({ state: 'heard' });
  const [transcript, setTranscript] = useState('');
  const [key, setKey] = useState(0);
  const convert = (result: 'text' | 'failed' | 'offline') => {
    setVoice({ state: 'working' });
    window.setTimeout(() => (result === 'text' ? setTranscript('كم ربحت هذا الشهر؟') : setVoice({ state: result, time: '0:12' })), 1500);
  };
  const clear = () => { setVoice({ state: 'heard' }); setTranscript(''); };
  return (
    <div className="lab-voice-host">
      <div className="lab-voice-host-controls">
        {([['text', 'يصل النص'], ['failed', 'يتعذّر'], ['offline', 'ينقطع الإنترنت']] as const).map(([value, label]) => (
          <Button key={value} size="sm" variant={end === value ? 'primary' : 'secondary'} onPress={() => setEnd(value)}>{label}</Button>
        ))}
      </div>
      <div className="lab-sheet-stage">
        <AskPanel
          key={key}
          label="Zman Greens"
          voice={voice ? { ...voice, onRetry: () => convert('text'), onRemove: clear } : undefined}
          transcript={transcript}
          onRecordingChange={(on, reason, note) => {
            if (on && reason === 'ended') convert(end);
            else if (!on && reason && note !== 'saved') clear();
          }}
          onDismiss={() => { clear(); setKey((k) => k + 1); }}
        />
      </div>
    </div>
  );
}

function AskPanelOptionsGarden() {
  const [amountKey, setAmountKey] = useState(0);
  const [amountSent, setAmountSent] = useState<string | null>(null);
  const [mode, setMode] = useState<'text' | 'amount'>('amount');
  const [placeholderKey, setPlaceholderKey] = useState(0);
  const [voiceKey, setVoiceKey] = useState(0);
  const [armed, setArmed] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [speech, setSpeech] = useState('');
  const [events, setEvents] = useState<string[]>([]);
  const report = (on: boolean, reason?: string) =>
    setEvents((l) => [...l.slice(-3), on ? 'التسجيل يعمل' : 'التسجيل سكن' + (reason ? ` — ${reason}` : '')]);
  const resetHost = () => {
    setArmed(false);
    setCaptured(false);
    setSpeech('');
  };
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">وضع المبلغ (4.2): المبلغ في مربع الكتابة نفسه</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={amountKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            inputMode={mode}
            onModeChange={() => { setAmountKey((k) => k + 1); }}
            /* #79/DIAGNOSIS-PHONE (ds-states): the specimen measures the
             * AMOUNT mode — the mic's press honestly raises the recording
             * cluster (the keyboard leaves with it), so the host remounts
             * the sample at once (the close loop's pattern) and the state
             * the specimen exists to show stays on stage and measurable. */
            onRecordingChange={(on) => { if (on) setAmountKey((k) => k + 1); }}
            onDismiss={() => setAmountKey((k) => k + 1)}
            onSend={(v) => { setAmountSent(v); setMode('amount'); }}
          >
            <AskUserMessage label="كم دفعت؟" />
            <AskAnswer>
              <p>اكتب المبلغ، أو سجّله صوتاً.</p>
            </AskAnswer>
          </AskPanel>
        </div>
        {amountSent ? <span className="lab-label">أُرسل: {amountSent}</span> : null}
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">النص الإرشادي من المضيف (3.3): «أو اكتب جوابك…»</span>
        <div className="lab-sheet-stage">
          <AskPanel
            key={placeholderKey}
            label="ورشة الياسمين للخياطة"
            caption="من: المالية"
            placeholder="أو اكتب جوابك…"
            onDismiss={() => setPlaceholderKey((k) => k + 1)}
          >
            <AskUserMessage label="سجّل مصروف طباعة ملصقات" />
            <AskAnswer>
              <p>من أي صندوق دفعت؟</p>
            </AskAnswer>
          </AskPanel>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">طريق الضغطة الطويلة (القرار 86): يجهّز ثم يلتقط ثم يطعم الكلام</span>
        <div className="lab-voice-host">
          <div className="lab-voice-host-controls">
            <Button variant="secondary" onPress={() => { resetHost(); setArmed(true); }}>جهّز بلا ضغطة</Button>
            <Button variant="secondary" onPress={() => setCaptured(true)}>الميكروفون التقط</Button>
            <Button variant="secondary" onPress={() => setSpeech('سجّل مصروف طباعة ملصقات سبعة دنانير')}>أطعم الكلام</Button>
            <Button variant="text" onPress={resetHost}>أوقف المضيف</Button>
          </div>
          <div className="lab-sheet-stage">
            <AskPanel
              key={voiceKey}
              label="ورشة الياسمين للخياطة"
            caption="من: المالية"
              recording={armed}
              capture={captured}
              transcript={speech}
              suggestions={['كم دخل هذا الأسبوع؟', 'كم في الصناديق؟']}
              onRecordingChange={report}
              onDismiss={() => { resetHost(); setVoiceKey((k) => k + 1); }}
            />
          </div>
          <div className="lab-voice-host-events">{events.length ? events.join(' · ') : '—'}</div>
        </div>
      </div>
      {/* القرار 86 §4-9/§5/حالتي 10-11 — سطور الصوت وأزراره المحجوبة:
          التلميح مرة (المضيف يملك العلم — المكتبة ترسمه فقط)، وسطر
          «اضغط الميكروفون» في عدم البدء، والرفض (زر مكتوم + سطر
          voice.permission)، وعدم الدعم (لا زر أصلاً + سطر «التسجيل غير
          متاح»). أربعة عينات قابلة للقياس على البناء. */}
      <div className="lab-row lab-row--full"><span className="lab-label">سطور الصوت (86، R5/2): التلميح وعدم البدء والرفض وعدم الدعم — كلها فوق المربع، والمربع للكتابة</span>
        <div className="lab-voice-lines">
          <div className="lab-sheet-stage">
            <AskPanel
              label="ورشة الياسمين للخياطة"
              caption="من: المالية"
              voiceNotice="hint"
              onDismiss={() => {}}
            />
          </div>
          <div className="lab-sheet-stage">
            <AskPanel
              label="ورشة الياسمين للخياطة"
              caption="من: المالية"
              voiceNotice="press"
              onDismiss={() => {}}
            />
          </div>
          <div className="lab-sheet-stage">
            <AskPanel
              label="ورشة الياسمين للخياطة"
              caption="من: المالية"
              permissionDenied
              onDismiss={() => {}}
            />
          </div>
          <div className="lab-sheet-stage">
            <AskPanel
              label="ورشة الياسمين للخياطة"
              caption="من: المالية"
              supported={false}
              onDismiss={() => {}}
            />
          </div>
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">النص يصل بعد ✓: اختر ما يحدث، ثم سجّل</span>
        <LateVoicePanel />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">تسجيل لم يصبح نصاً: تعذّر، وانقطع الإنترنت، وبقي من قبل</span>
        <div className="lab-voice-lines">
          {(['failed', 'offline', 'saved'] as const).map((state) => (
            <div key={state} className="lab-sheet-stage">
              <AskPanel label="Zman Greens" state={state === 'offline' ? 'offline' : 'idle'} voice={{ state, time: '0:12', onRetry: () => {}, onRemove: () => {} }} onDismiss={() => {}} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** MICRO-R8 (الدفعة 1، القسم 1): الشكل «تجربة» — كل قيمة عند المضيف
 *  (المختبر هنا): اختيار الشيء يبدّله، والنسبة وطريقة الحساب يغيّران
 *  النتيجة، و«أضف التكلفة» يعطي المنتج الناقص تكلفته. المكوّن نفسه
 *  لا يحسب ولا يحفظ — القيم والنتيجة تُمرَّر إليه. */
const TRIAL_PRODUCTS: { name: string; cost: number | null }[] = [
  { name: 'توزيعة عصارية', cost: 1100 },
  { name: 'كيكة شوكولاتة', cost: 800 },
  { name: 'ميدالية مطرزة', cost: null },
];
// D10 (نتيجة من سبعة أرقام): طلبات كبيرة بالفلس — التكلفة 1000.000 و800.000.
const BIG_PRODUCTS: { name: string; cost: number }[] = [
  { name: 'طباعة ملصقات (دفعة كبيرة)', cost: 1000000 },
  { name: 'دفتر فواتير × 500', cost: 800000 },
];
const dinars = (fils: number) => (fils / 1000).toFixed(3);

function AskTrialGarden() {
  const [pick, setPick] = useState(0);
  const [percent, setPercent] = useState(30);
  const [basis, setBasis] = useState('cost');
  const [added, setAdded] = useState(false);
  const product = TRIAL_PRODUCTS[pick]!;
  const cost = product.cost ?? (added ? 900 : null);
  const price = cost === null ? null : basis === 'cost' ? Math.round(cost * (1 + percent / 100)) : Math.round(cost / (1 - percent / 100));
  const value = price === null ? null : dinars(price);
  /* البند 275 (31/12/2026): المبلغان في الجملة عبر Money نفسها — الكلمات
     كما هي، والرقم والوحدة في عنصر Money (بوابة ds-money كانت حمراء هنا:
     «مبلغ نصي خارج Money»). النص يبقى حرفياً «التكلفة 1.100 د، وربحك في
     الحبة 0.330 د». */
  const line = cost === null
    ? 'لا نعرف تكلفة هذا المنتج.'
    : (
      <>
        {'التكلفة '}
        <Money size="inherit" value={dinars(cost)} />
        {'، وربحك في الحبة '}
        <Money size="inherit" value={dinars(price! - cost)} />
      </>
    );
  // The loss specimen: a typed price under the cost is a loss in the unit.
  const [lossPick, setLossPick] = useState(1);
  const [lossPrice, setLossPrice] = useState('0.600');
  const lossCost = TRIAL_PRODUCTS[lossPick]!.cost ?? 0;
  const loss = Math.max(0, Math.round(lossCost - Number(lossPrice) * 1000));
  // D10: the seven-digit result — a big order, so the number is wide.
  const [bigPick, setBigPick] = useState(0);
  const [bigPercent, setBigPercent] = useState(25);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <AskTrial
          label="بكم أبيع؟"
          pick={{ label: 'المنتج', value: product.name, onPress: () => { setPick((i) => (i + 1) % TRIAL_PRODUCTS.length); setAdded(false); } }}
          input={{ kind: 'percent', label: 'النسبة', value: percent, onChange: setPercent }}
          basis={{
            label: 'طريقة الحساب',
            value: basis,
            onChange: setBasis,
            options: [{ value: 'cost', label: 'فوق التكلفة' }, { value: 'price', label: 'من سعر البيع' }],
          }}
          result={{ label: 'بِع بـ', value, line }}
          action={cost === null ? { label: 'أضف التكلفة', onPress: () => setAdded(true) } : undefined}
        />
      </div>
      {/* الخسارة (البند 7 من «يختلف عن المعتمد»): البطاقة فاتحة بلون
          الخسارة، والكلمة مكتوبة في التسمية. المدخل هنا مبلغ يكتبه
          المستخدم. */}
      <div className="lab-row lab-row--full"><span className="lab-label">MICRO-R8: خسارة في الحبة — والمدخل مبلغ يُكتب</span>
        <AskTrial
          label="بكم أبيع؟"
          pick={{ label: 'المنتج', value: TRIAL_PRODUCTS[lossPick]!.name, onPress: () => setLossPick((i) => (i + 1) % TRIAL_PRODUCTS.length) }}
          input={{ kind: 'amount', label: 'السعر الجديد للمكوّن', value: lossPrice, onChange: setLossPrice }}
          result={{
            label: loss > 0 ? 'خسارة في الحبة' : 'ربحك في الحبة',
            value: dinars(loss),
            loss: loss > 0,
            line: (
              <>
                {'التكلفة '}
                <Money size="inherit" value={dinars(lossCost)} />
              </>
            ),
          }}
        />
      </div>
      {/* D10: نتيجة من سبعة أرقام — تبقى داخل البطاقة على 320 وخط 200%.
          البند 256: كل ضغطة هنا تترك أثراً (المنتج يدور، والنسبة تتغير
          فتتغير النتيجة معها). */}
      <div className="lab-row lab-row--full"><span className="lab-label">نتيجة من سبعة أرقام — تبقى داخل البطاقة (D10)</span>
        <AskTrial
          label="بكم أبيع؟"
          pick={{ label: 'المنتج', value: BIG_PRODUCTS[bigPick]!.name, onPress: () => setBigPick((i) => (i + 1) % BIG_PRODUCTS.length) }}
          input={{ kind: 'percent', label: 'النسبة', value: bigPercent, onChange: setBigPercent }}
          result={{
            label: 'بِع بـ',
            value: dinars(Math.round(BIG_PRODUCTS[bigPick]!.cost * (1 + bigPercent / 100))),
            line: (
              <>
                {'التكلفة '}
                <Money size="inherit" value={dinars(BIG_PRODUCTS[bigPick]!.cost)} />
              </>
            ),
          }}
        />
      </div>
    </div>
  );
}

/** MICRO-R8 (الدفعة 2، القسم 3): بطاقة إذن المساعد الذكي — «عدّل» يفتح
 *  النص، و«أرسل السؤال» و«لا ترسل» يظهران نتيجتهما على الصفحة. وحالة
 *  «يُرسل الآن» بمفتاحها (لا زر معطَّل دائماً في المختبر). */
/** ASK-2 (الدفعة 2): البطاقات الثلاث الجديدة. */
const CONSENT_CARDS: (Pick<AskConsentProps, 'variant' | 'value' | 'state' | 'returned' | 'projectName' | 'onOpen'> & { label: string })[] = [
  { label: 'إذن المساعد الذكي', variant: 'assistant' },
  { label: 'وافق سابقاً', variant: 'assistant', returned: true },
  { label: 'هل أتذكّر هذا؟', variant: 'remember', value: 'المحل مغلق يوم الجمعة' },
  { label: 'تذكّر', variant: 'remember', value: 'المحل مغلق يوم الجمعة', state: 'done' },
  { label: 'لأي مشروع يُحفظ', variant: 'remember', value: 'المحل مغلق يوم الجمعة', projectName: 'Zman Greens' },
  { label: 'القائمة ممتلئة', variant: 'remember', value: 'المحل مغلق يوم الجمعة', state: 'full' },
  { label: 'إرسال السؤال للتحسين', variant: 'improve', value: 'كم زائراً شاهد حسابي؟' },
  { label: 'لم يُرسل', variant: 'improve', value: 'كم زائراً شاهد حسابي؟', state: 'failed' },
];

function AskConsentGarden() {
  const [value, setValue] = useState('كيف أصوّر منتجاتي؟');
  const [outcome, setOutcome] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // البند 256: الضغطة نفسها مرتين لا تُعدّ تغييراً — العدّاد يجعل كل ضغطة أثراً.
  const [consentLog, consentPress] = usePressLog('الإذن');
  // بعد الإرسال أو الرفض تعود البطاقة الأولى إلى حالتها (مفتاح يعيد تركيبها):
  // «عدّل» يفتح الكتابة ويخفي الزر، وبطاقة واحدة بلا «عدّل» تُربك فحص
  // الحالات الذي يبحث عن توأم للعنصر الذي استبدلته ضغطته.
  const [sentKey, setSentKey] = useState(0);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <AskConsent
          key={sentKey}
          value={value}
          onChange={setValue}
          onSend={(text) => { setOutcome(`أُرسل إلى المساعد الذكي: ${text}`); consentPress('أرسل السؤال'); setSentKey((k) => k + 1); }}
          onRefuse={() => { setOutcome('حسناً، لم أُرسل شيئاً.'); consentPress('لا ترسل'); setSentKey((k) => k + 1); }}
        />
        {outcome ? <span className="lab-label">{outcome}</span> : null}
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('ask.stateBusy')}: يُرسل الآن — الزران لا يعملان</span>
        <div className="lab-sheet-stage">
          <AskConsent value={value} onChange={setValue} onSend={(text) => { setOutcome(`أُرسل إلى المساعد الذكي: ${text}`); consentPress('أرسل السؤال'); }} onRefuse={() => { setOutcome('حسناً، لم أُرسل شيئاً.'); consentPress('لا ترسل'); }} busy={busy} />
          <Button size="sm" variant="secondary" onPress={() => setBusy((b) => !b)}>
            {busy ? 'انتهى الإرسال' : 'يُرسل الآن'}
          </Button>
        </div>
      </div>
      {CONSENT_CARDS.map(({ label, ...card }) => (
        <div key={label} className="lab-row lab-row--full"><span className="lab-label">{label}</span>
          <AskConsent {...card} onSend={() => consentPress(`${label}: موافقة`)} onRefuse={() => consentPress(`${label}: رفض`)} onOpen={() => consentPress(`${label}: فُتحت القائمة`)} onUndo={card.state === 'done' ? () => consentPress(`${label}: تراجع`) : undefined} />
        </div>
      ))}
      <PressLog text={consentLog} />
    </div>
  );
}

export const askSections: DomainSection[] = [
  { id: 'voice-input', name: t('lab.h.voiceInput'), content: <VoiceInputGarden /> },
  { id: 'ask-panel-options', name: 'خيارات 0.20.0 — المبلغ والصوت والنص الإرشادي', content: <AskPanelOptionsGarden /> },
  { id: 'ask-draft-card', name: t('lab.h.askDraftCard'), content: <AskDraftCardGarden /> },
  { id: 'ask-replies', name: t('lab.h.askReplies'), content: <AskRepliesGarden /> },
  { id: 'ask-trial', name: t('lab.h.askTrial'), content: <AskTrialGarden /> },
  { id: 'ask-consent', name: t('lab.h.askConsent'), content: <AskConsentGarden /> },
  { id: 'ask-context-chip', name: t('lab.h.askContextChip'), content: <AskContextChipGarden /> },
  { id: 'ask-user-message', name: t('lab.h.askUserMessage'), content: <AskUserMessageGarden /> },
  { id: 'ask-answer', name: t('lab.h.askAnswer'), content: <><AskAnswerGarden /><AskExplanationGarden /></> },
  { id: 'ask-computed-result', name: t('lab.h.askComputedResult'), content: <><AskComputedResultGarden /><AskReckoningGarden /></> },
  { id: 'ask-nav-result', name: t('lab.h.askNavResult'), content: <AskNavResultGarden /> },
  { id: 'ask-points', name: 'نقاط السبب والرأي', content: <AskPointsGarden /> },
  { id: 'ask-section', name: 'جزء من الجواب', content: <AskSectionGarden /> },
  /* اسأل مايكرو 2 (ASK-2 §2): كل نوع جواب، والحالات الخاصة، والأعطال، والمبالغ
     المخفية — كل عيّنة برقم صورة النموذج فيها (data-ask2) تُقاس بها على 360. */
  { id: 'ask-2-kinds', name: 'اسأل 2 — أنواع الأجوبة الـ17', content: <Ask2KindsGarden /> },
  { id: 'ask-2-special', name: 'اسأل 2 — الحالات الخاصة', content: <Ask2SpecialGarden /> },
  { id: 'ask-2-hidden', name: 'اسأل 2 — المبالغ مخفية', content: <Ask2HiddenGarden /> },
  { id: 'ask-2-failures', name: 'اسأل 2 — الأعطال', content: <Ask2FailuresGarden /> },
  { id: 'ask-2-batch2', name: 'اسأل 2 — الدفعة 2: البداية والإذن والحد والتكرار والتحسين ومحادثة سابقة والتذكّر', content: <Ask2Batch2Garden /> },
  { id: 'ask-2-context', name: 'اسأل 2 — داخل اللوحة (السياق)', content: <Ask2PanelContext /> },
  { id: 'ask-limit', name: t('lab.h.askLimit'), content: <AskLimitGarden /> },
  { id: 'ask-thinking', name: t('lab.h.askThinking'), content: <AskThinkingGarden /> },
  { id: 'ask-about-this', name: t('lab.h.askAboutThis'), content: <AskAboutThisGarden /> },
  { id: 'ask-panel', name: t('lab.h.askPanel'), content: <AskPanelGarden /> },
  { id: 'ask-decision-74', name: 'القرار 74 — إيقاع الإرسال والمسافات', content: <AskDecision74Garden /> },
  { id: 'ask-decision-75', name: 'القرار 75 — التحية والقياس والمربع العائم', content: <AskDecision75Garden /> },
  { id: 'ask-compose', name: t('lab.h.askCompose'), content: <AskCompose /> },
];
