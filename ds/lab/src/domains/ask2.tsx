/* اسأل مايكرو 2 — كل نوع جواب، والحالات الخاصة، والأعطال (ASK-2 §2،
 * docs/design-system/micro-ask-2/1/MAP.md). كل عيّنة تحمل `data-ask2`
 * برقم صورة النموذج (states/<id>-360.html) فتُقاس بها على 360؛ تركيبها
 * ونصوصها كما في النموذج (`shared/live.js` في دفعه) حرفاً حرفاً. المكتبة
 * شكل: علامة الرسالة يرسلها التطبيق (القرار 93)، وهي هنا من المكوّن نفسه. */
import { useState, type ComponentProps, type ReactNode } from 'react';
import {
  AmountVisibilityProvider, AskAnswer, AskComputedResult, AskDraftCard, AskLimit, AskNavResult, AskPanel, AskPoints,
  AskConsent, AskReplies, AskSection, AskUserMessage, BackIcon, Button, ChartIcon, CopyIcon, FundWalletIcon, IconButton, MicroLogo, Money,
  ObjectRow, OpSaleIcon, OpExpenseIcon, PageHeader, Section, StepList, Surface, Toggle, Well, moneyIconFor,
  IsolatedText,
} from '@micro/ds';
import type { AskConsentProps } from '@micro/ds';
import { usePressLog } from '../press-log';

type Log = (s: string) => void;
type SceneProps = { id: string; label: string; children: ReactNode };

function Scene({ id, label, children }: SceneProps) {
  return (
    <div className="lab-row lab-row--full" data-ask2={id}>
      <span className="lab-label">{label} · صورة {id}</span>
      {children}
    </div>
  );
}

/** علامة الرسالة التي يرسلها التطبيق، كما في صور النموذج: الرمز 24. */
const MARK = <MicroLogo size={24} motion="answer" />;
/** سطر الأفعال تحت آخر جواب كامل: «انسخ» وحده (القرار 74هـ). */
function copyAction(log: Log) {
  return [{ label: 'انسخ', icon: <CopyIcon size={20} />, onPress: () => log('نسخ') }];
}
const ForYouIcon = moneyIconFor('forYou');
const AgainstYouIcon = moneyIconFor('againstYou');

/** صف بلا أيقونة، وقيمته عبر Money (العقدة 15: لا رقم خارج Money). */
function OpRow({ log, label, caption, value, direction }: { log: Log; label: string; caption: string; value: string; direction: 'in' | 'out' }) {
  return <ObjectRow leading={false} label={label} caption={caption} value={<Money value={value} direction={direction} fils="small" />} onPress={() => log(label)} />;
}

/** «كيف حُسب؟» في دفعة 1: عمليات الشهر الخمس وأسلوب حساب الربح. */
const SALES_ROWS = [
  ['توزيعة عرس، عصاريات وشموع', '27/11، بيع', '120.000', 'in'],
  ['طحين وعبوات كونكريت', '26/11، مواد', '61.000', 'out'],
  ['شمعة معطرة، قارورة كونكريت', '25/11، بيع', '45.500', 'in'],
  ['إعلان ممول', '24/11، إعلانات', '18.500', 'out'],
  ['صينية تقديم', '23/11، بيع', '32.250', 'in'],
] as const;
const PROFIT_LINES = [{
  rows: [
    { mode: 'item', label: 'المبيعات', amount: { value: '434.750', direction: 'in' } },
    { mode: 'item', label: 'ناقص المصاريف', amount: { value: '180.000', direction: 'out' } },
    { mode: 'total', label: 'الربح', amount: { value: '254.750' } },
  ],
}] as const;
function salesItems(log: Log) {
  return {
    caption: 'من 01/11 إلى 27/11', lines: PROFIT_LINES,
    rows: SALES_ROWS.map(([label, caption, value, direction]) => <OpRow key={label} log={log} label={label} caption={caption} value={value} direction={direction} />),
    count: 36, onMore: () => log('عرض الكل'),
  };
}
/** الاعتراض على رقم (e01): الحساب ظاهرة، وأول ثلاث عمليات فقط. */
function openItems(log: Log) {
  const items = salesItems(log);
  return { ...items, rows: items.rows.slice(0, 3) };
}
/** «ربحك هذا الشهر» — الزر وحده؛ رقمه نقط حين المبالغ مخفية. */
function How(log: Log, hidden = false) {
  return <AskComputedResult variant="link" label="ربحك هذا الشهر" value={hidden ? '••••' : '254.750'} trailing="د" items={salesItems(log)} />;
}
/** «الأرقام في هذا الجواب» — أرقام الجواب نعم أو لا، بلا رقم في الزر. */
function HowNumbers() {
  return <AskComputedResult variant="link" label="الأرقام في هذا الجواب" items={{
    caption: 'حتى 27/11، الساعة 10:15 ص', rows: [],
    lines: [
      { title: 'لديك الآن', rows: [
        { mode: 'item', label: 'النقد', amount: { value: '892.750' } },
        { mode: 'item', label: 'زائد الحساب', amount: { value: '1379.000' } },
        { mode: 'total', label: 'المجموع', amount: { value: '2271.750' } },
      ] },
      { title: 'دفعات قادمة حتى 30/11', rows: [
        { mode: 'item', label: 'إيجار المحل', amount: { value: '150.000', direction: 'out' } },
        { mode: 'item', label: 'زائد قسط الثلاجة', amount: { value: '83.500', direction: 'out' } },
        { mode: 'total', label: 'المجموع', amount: { value: '233.500' } },
      ] },
    ],
  }} />;
}
/** «ربحك» كما في دفعة 3 (l04): الحساب وحده، بلا عمليات. */
function HowProfitPlain() {
  return <AskComputedResult variant="link" label="ربحك" value="254.750" trailing="د" items={{
    caption: 'من 01/11 إلى 27/11', rows: [],
    lines: [{ rows: [
      { mode: 'item', label: 'المبيعات', amount: { value: '434.750', direction: 'in' } },
      { mode: 'item', label: 'ناقص المصاريف', amount: { value: '180.000', direction: 'out' } },
      { mode: 'total', label: 'الربح', amount: { value: '254.750' } },
    ] }],
  }} />;
}

const DEBTORS = [
  ['سلمى الحوراني', 'منذ 7 أيام', '107.500'],
  ['محل النور للهدايا', 'منذ 5 أيام', '45.000'],
  ['رنا العبادي', 'منذ 4 أيام', '32.000'],
  ['ليث الشوبكي', 'منذ 3 أيام', '18.500'],
  ['هدى الطراونة', 'منذ يومين', '12.000'],
] as const;
function debtors(log: Log) {
  return (
    <AskSection layout="list" more={{ label: 'عرض الكل (8)', onPress: () => log('عرض الكل') }}>
      {DEBTORS.map(([label, caption, value]) => (
        <ObjectRow key={label} leading={false} label={label} caption={caption} value={<Money value={value} direction="in" fils="small" />} onPress={() => log(label)} />
      ))}
    </AskSection>
  );
}
/** الطلب داخل نتيجة التنقل (البند 5: الحالة شارة تحت البطاقة): صف
 * سلبي بلا ضغطة، والبطاقة كلها هي العلامة. */
function OrderCard({ log, status }: { log: Log; status?: boolean }) {
  return (
    <AskNavResult label="توزيعة عصارية، عبوة كونكريت" openLabel="فتح الطلب" onPress={() => log('فتح الطلب')} {...(status ? { status: { label: 'قيد التجهيز', tone: 'info' as const } } : {})}>
      <ObjectRow leading={false} label="توزيعة عصارية، عبوة كونكريت" caption="رنا العبادي، طلب 1226، بقي عليها" value={<Money value="300.000" direction="in" fils="small" />} />
    </AskNavResult>
  );
}
/** صفوف «صورة كاملة» (a12): أيقونة المعنى من التطبيق، والقيم عبر Money. */
function PictureRows({ log }: { log: Log }) {
  return (
    <AskSection layout="list">
      <ObjectRow leading={<FundWalletIcon size={20} />} label="لديك الآن" value={<Money value="2271.750" fils="small" />} onPress={() => log('لديك الآن')} />
      <ObjectRow leading={<ForYouIcon size={20} />} label="المستحقات" value={<Money value="257.500" direction="in" fils="small" />} onPress={() => log('المستحقات')} />
      <ObjectRow leading={<AgainstYouIcon size={20} />} label="الالتزامات" value={<Money value="1472.000" direction="out" fils="small" />} onPress={() => log('الالتزامات')} />
      <ObjectRow leading={<ChartIcon size={20} />} label="ربح هذا الشهر" value={<Money value="254.750" fils="small" />} onPress={() => log('ربح هذا الشهر')} />
    </AskSection>
  );
}
const DRAFT = { title: 'تسجيل مصروف', value: '12.000', rows: [{ label: 'النوع', value: 'تغليف' }, { label: 'من', value: 'النقد' }, { label: 'التاريخ', value: 'اليوم' }] };
const PROFIT_SENTENCE = <>ربحك هذا الشهر <Money value="254.750" />، وهذا أقل من تشرين الأول بـ <Money value="84.500" />.</>;

/** الأنواع الـ17 (ASK-2 §2). */
export function Ask2KindsGarden() {
  const [, log] = usePressLog('اسأل 2');
  const copy = copyAction(log);
  return (
    <div>
      <Scene id="a01" label="1 معلومة">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy}><p>{PROFIT_SENTENCE}</p></AskAnswer>
      </Scene>
      <Scene id="a08" label="2 مقارنة ووقت">
        <AskUserMessage label="قارن ربحي بالشهر الماضي" />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy} detail={<AskSection layout="pair">
          <Well><span className="mds-type-caption">تشرين الأول</span><Money value="339.250" size="lg" fils="small" /></Well>
          <Well><span className="mds-type-caption">تشرين الثاني حتى اليوم</span><Money value="254.750" size="lg" fils="small" /></Well>
        </AskSection>}>
          <p>ربحك هذا الشهر أقل بـ <Money value="84.500" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a10" label="3 قائمة">
        <AskUserMessage label="ممن أحصّل أولاً؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<><Button variant="primary" onPress={() => log('تسجيل تحصيل')}>تسجيل تحصيل</Button>{debtors(log)}</>}>
          <p>ابدأ بخالد الزعبي: عليه <Money value="25.000" direction="in" /> منذ أسبوعين، وهو الأقدم.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a03" label="4 نعم أو لا">
        <AskUserMessage label="هل يكفي ما لدي لدفعات هذا الشهر؟" />
        <AskAnswer mark={MARK} basis={HowNumbers()} actions={copy}>
          <p>نعم. لديك الآن <Money value="2271.750" />، ودفعاتك القادمة حتى آخر الشهر <Money value="233.500" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="d01" label="5 بحث">
        <AskUserMessage label="أين وصل طلب رنا؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<OrderCard log={log} status />}>
          <p><IsolatedText text="طلب رنا العبادي قيد التجهيز، وموعد تسليمه اليوم 4:00 م." /></p>
        </AskAnswer>
      </Scene>
      <Scene id="d07" label="5 بحث — اسم غير موجود: اسمان متشابهان">
        <AskUserMessage label="أين وصل طلب نادين؟" />
        <AskAnswer mark={MARK}><p>لا يوجد طلب باسم «نادين». هل تقصد أحد هذين الاسمين؟</p></AskAnswer>
        <AskReplies options={['نادية المجالي', 'ندى الخطيب', 'البحث في الطلبات']} onPress={(o) => log(o)} />
      </Scene>
      <Scene id="c01" label="6 سبب (شرح المساعد الذكي)">
        <AskUserMessage label="لماذا نقص ربحي؟" />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy} detail={<AskPoints label="أسباب النقص" items={[
          { label: 'المواد', value: <Money value="61.000" fils="small" />, caption: <>زادت من <Money value="40.000" /> إلى <Money value="101.000" />.</> },
          { label: 'الإعلانات', value: <Money value="18.500" fils="small" />, caption: <>زادت من <Money value="20.500" /> إلى <Money value="39.000" />.</> },
          { label: 'المبيعات', value: <Money value="5.000" fils="small" />, caption: <>نقصت من <Money value="439.750" /> إلى <Money value="434.750" />.</> },
        ]} />}>
          <p>نقص ربحك <Money value="84.500" /> عن تشرين الأول، وأكثره من المواد.</p>
        </AskAnswer>
      </Scene>
      <Scene id="e04" label="7 ماذا لو">
        <AskUserMessage label="ماذا لو زاد إيجار المحل 50 ديناراً؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<AskComputedResult label="ربحك بعد الزيادة" value="204.750" trailing="د" items={{
          caption: 'على أساس ربح هذا الشهر حتى 27/11', rows: [],
          lines: [{ rows: [
            { mode: 'item', label: 'ربحك هذا الشهر', amount: { value: '254.750' } },
            { mode: 'item', label: 'ناقص زيادة الإيجار', amount: { value: '50.000', direction: 'out' } },
            { mode: 'total', label: 'الربح', amount: { value: '204.750' } },
          ] }],
        }} />}>
          <p>يبقى مشروعك رابحاً، لكن ربحك يقل بهذا المبلغ كل شهر.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a12" label="8 صورة كاملة">
        <AskUserMessage label="كيف وضع مشروعي؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<><PictureRows log={log} /><Button variant="primary" onPress={() => log('فتح الدفعة المتأخرة')}>فتح الدفعة المتأخرة</Button></>}>
          <p>وضعك جيد: ما لديك يغطي ما عليك. لكن دفعة واحدة فات موعدها.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c02" label="9 استشارة (يسأل قبلها)">
        <AskUserMessage label="هل أشتري فرناً جديداً؟" />
        <AskAnswer mark={MARK}><p>قبل أن أنصحك، سؤالان. كم ثمن الفرن تقريباً؟</p></AskAnswer>
        <AskReplies options={['أقل من 500 دينار', 'من 500 إلى 1,500', 'أكثر من 1,500', 'لا أعرف']} onPress={(o) => log(o)} />
      </Scene>
      <Scene id="c05" label="10 أفكار">
        <AskUserMessage label="كيف أزيد ربحي؟" />
        <AskAnswer mark={MARK} variant="opinion" actions={copy} detail={<AskPoints label="أفكار" items={[
          { label: 'ارفع سعر «توزيعة العرس» قليلاً', caption: <>السبب: تكلفتها زادت <Money value="0.350" /> للحبة، وسعرها لم يتغير منذ 3 أشهر.</>, action: { label: 'تجربة السعر', onPress: () => log('تجربة السعر') } },
          { label: 'ابدأ بتحصيل ما تأخر', caption: <>السبب: لك عند خالد الزعبي <Money value="25.000" direction="in" /> منذ أسبوعين.</>, action: { label: 'فتح المستحقات', onPress: () => log('فتح المستحقات') } },
          { label: 'أوقف الإعلان الأسبوع القادم', caption: <>السبب: كلّفك <Money value="39.000" /> هذا الشهر، ولم تزد المبيعات.</> },
        ]} />}>
          <p>3 أفكار من أرقام مشروعك، أسهلها أولاً:</p>
        </AskAnswer>
      </Scene>
      <Scene id="a13" label="11 متابعة">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer mark={MARK} basis={How(log)}><p>{PROFIT_SENTENCE}</p></AskAnswer>
        <AskUserMessage label="والشهر الماضي؟" />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy}>
          <p>ربحت في تشرين الأول <Money value="339.250" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="e01" label="12 اعتراض على رقم">
        <AskUserMessage label="ربحي أكثر من هذا، الرقم خطأ" />
        <AskAnswer mark={MARK} actions={copy} detail={<AskComputedResult variant="open" label="ربحك هذا الشهر" value="254.750" trailing="د" items={{
          ...openItems(log),
          incomplete: [
            { label: 'فاتورة الكهرباء', caption: 'لا مصروف لها هذا الشهر، وكانت مسجّلة كل شهر قبله.', action: { label: 'تسجيل مصروف', onPress: () => log('تسجيل مصروف') } },
            { label: 'طلب 1221', caption: 'سُلّم، ولا سعر له.', action: { label: 'فتح الطلب', onPress: () => log('فتح الطلب') } },
          ],
        }} />}>
          <p>هذا حساب الرقم وعملياته. قد ينقصه تسجيلان.</p>
        </AskAnswer>
      </Scene>
      <Scene id="f01" label="13 تسجيل">
        <AskUserMessage label="سجّل مصروف 12 ديناراً للتغليف" />
        <AskAnswer mark={MARK}><p>راجع المصروف، ثم أكّده.</p></AskAnswer>
        <AskDraftCard title={DRAFT.title} icon={<OpExpenseIcon size={20} />} value={DRAFT.value} direction="out" rows={DRAFT.rows} onPress={() => log('تأكيد')} onEdit={() => log('تعديل')} onCancel={() => log('إلغاء')} />
      </Scene>
      <Scene id="f02" label="14 تصحيح أو تراجع">
        <AskUserMessage label="تراجع عن آخر مصروف" />
        <AskAnswer mark={MARK}><p>تراجعت عن المصروف، وعاد المبلغ إلى النقد.</p></AskAnswer>
        <AskDraftCard title={DRAFT.title} icon={<OpExpenseIcon size={20} />} value={DRAFT.value} direction="out" state="undone" onPress={() => log('فتح الحركة')} />
      </Scene>
      <Scene id="f03" label="15 حذف">
        <AskUserMessage label="احذف طلب رنا" />
        <AskAnswer mark={MARK} detail={<OrderCard log={log} status />}>
          <p>الحذف من صفحة الطلب نفسه، لأنه لا يمكن التراجع عنه.</p>
        </AskAnswer>
      </Scene>
      <Scene id="f04" label="16 كيف أستعمل مايكرو">
        <AskUserMessage label="كيف أضيف منتجاً؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<>
          <StepList label="خطوات إضافة منتج" items={[{ label: 'افتح «المنتجات» من «أدواتي»' }, { label: 'اضغط «إضافة منتج» واكتب اسمه وسعره' }, { label: 'أضف تكلفته ليُحسب ربحك منه' }]} />
          <Button variant="primary" onPress={() => log('فتح المنتجات')}>فتح المنتجات</Button>
        </>}>
          <p>3 خطوات:</p>
        </AskAnswer>
      </Scene>
      <Scene id="f05" label="17 معنى مصطلح">
        <AskUserMessage label="ما معنى صافي الربح؟" />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy}>
          <p>هو ما يبقى من مبيعاتك بعد طرح كل المصاريف.</p>
          <p>مثال من أرقامك: بعت هذا الشهر بـ <Money value="434.750" />، وصرفت <Money value="180.000" />، فصافي ربحك <Money value="254.750" />.</p>
        </AskAnswer>
      </Scene>
    </div>
  );
}

/** الحالات الخاصة التسع (ASK-2 §2). */
export function Ask2SpecialGarden() {
  const [, log] = usePressLog('اسأل 2');
  const copy = copyAction(log);
  return (
    <div>
      <Scene id="g01" label="غير واضح">
        <AskUserMessage label="كم المجموع؟" />
        <AskAnswer mark={MARK}><p>أي مجموع تقصد؟</p></AskAnswer>
        <AskReplies options={['المبيعات', 'المصاريف', 'المستحقات', 'ما لديك الآن']} onPress={(o) => log(o)} />
      </Scene>
      <Scene id="g02" label="أكثر من سؤال">
        <AskUserMessage label="كم ربحت هذا الشهر، وما طلبات اليوم؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<>
          <AskSection label="ربح هذا الشهر">
            <p className="mds-type-body">{PROFIT_SENTENCE}</p>
            {How(log)}
          </AskSection>
          <AskSection layout="list" label="طلبات اليوم" more={{ label: 'عرض الكل (13)', onPress: () => log('عرض الكل') }}>
            <ObjectRow leading={false} label="توزيعة عصارية" caption="رنا العبادي" value="9:00 ص" onPress={() => log('توزيعة عصارية')} />
            <ObjectRow leading={false} label="شمعة معطرة" caption="سلمى الحوراني" value="9:30 ص" onPress={() => log('شمعة معطرة')} />
          </AskSection>
        </>}>
          <p>سؤالان، وهذا جوابهما:</p>
        </AskAnswer>
      </Scene>
      <Scene id="c06" label="بيانات ناقصة (يسمح برأي)">
        <AskUserMessage label="هل أرفع أسعاري؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<Button variant="secondary" onPress={() => log('إضافة التكلفة')}>إضافة التكلفة</Button>} explanation={{ state: 'ready', children: (
          <>
            <p>ارفع سعر منتجين، واترك الباقي كما هو.</p>
            <AskPoints label="أسباب الرأي" items={[
              { label: 'توزيعة العرس', value: <>ربح <Money value="0.150" /></>, caption: 'أقل ربح للحبة بين منتجاتك، وهي أكثرها طلباً.' },
              { label: 'صينية تقديم', value: <>ربح <Money value="0.400" /></>, caption: <>تكلفتها زادت <Money value="0.700" /> منذ آب.</> },
            ]} />
          </>
        ) }}>
          <p>تنقصني تكلفة 3 منتجات من 9، فالرأي عن 6 منتجات فقط.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c07" label="بيانات ناقصة (تمنع الرأي)">
        <AskUserMessage label="هل أرفع أسعاري؟" />
        <AskAnswer mark={MARK} detail={<Button variant="primary" onPress={() => log('إضافة التكلفة')}>إضافة التكلفة</Button>}>
          <p>لا أستطيع أن أبدي رأياً بعد، لأن منتجاتك مسجّلة بلا تكلفة. أضف تكلفة منتج واحد على الأقل، ثم أكمل.</p>
        </AskAnswer>
      </Scene>
      <Scene id="g03" label="لا بيانات بعد">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer mark={MARK} detail={<Button variant="primary" onPress={() => log('تسجيل بيع')}>تسجيل بيع</Button>}>
          <p>لا أعرف ربحك بعد، لأنك لم تسجّل أي عملية. سجّل أول بيع، وسيظهر ربحك هنا.</p>
        </AskAnswer>
      </Scene>
      <Scene id="g04" label="شيء لا يتابعه مايكرو">
        <AskUserMessage label="كم زائراً شاهد حسابي على إنستغرام؟" />
        <AskAnswer mark={MARK}><p>مايكرو لا يتابع حسابك على إنستغرام. أستطيع أن أجيبك عن:</p></AskAnswer>
        <AskReplies options={['كم صرفت على الإعلانات؟', 'هل زادت مبيعاتي مع الإعلانات؟']} onPress={(o) => log(o)} />
      </Scene>
      <Scene id="g05" label="توقع">
        <AskUserMessage label="كم سأربح الشهر القادم؟" />
        <AskAnswer mark={MARK} actions={copy} basis={<AskComputedResult variant="link" label="تقدير الشهر القادم" value="241.167" items={{
          caption: 'متوسط ربح 6 أشهر، من حزيران إلى تشرين الثاني', rows: [],
          lines: [{ rows: [
            { mode: 'item', label: 'مجموع أرباح 6 أشهر', amount: { value: '1447.000' } },
            { mode: 'note', label: 'يُقسم على 6 أشهر' },
            { mode: 'total', label: 'المتوسط', amount: { value: '241.167' } },
          ] }],
        }} />}>
          <p>تقديراً، نحو <Money value="241.167" />، إن بقي مشروعك على متوسط آخر 6 أشهر. هذا تقدير وليس وعداً.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c14" label="قرض أو ضريبة">
        <AskUserMessage label="هل آخذ قرضاً للتوسعة؟" />
        <AskAnswer mark={MARK} actions={copy} detail={<AskSection layout="list">
          <ObjectRow leading={false} label="متوسط ربحك الشهري" caption="آخر 6 أشهر" value={<Money value="241.167" fils="small" />} onPress={() => log('متوسط الربح')} />
          <ObjectRow leading={false} label="دفعاتك الثابتة كل شهر" value={<Money value="233.500" direction="out" fils="small" />} onPress={() => log('الدفعات')} />
          <ObjectRow leading={false} label="التزامات لم تُسدد" value={<Money value="1472.000" direction="out" fils="small" />} onPress={() => log('الالتزامات')} />
        </AskSection>}>
          <p>قرار القرض يحتاج مختصاً يطّلع على شروطه. هذه أرقامك التي سيسألك عنها:</p>
        </AskAnswer>
      </Scene>
      <Scene id="c15" label="قلق">
        <AskUserMessage label="أنا قلق، لا أعرف كيف سأدفع هذا الشهر" />
        <AskAnswer mark={MARK} basis={HowNumbers()} actions={copy} detail={<Button variant="secondary" onPress={() => log('فتح مواعيد الدفع')}>فتح مواعيد الدفع</Button>}>
          <p><IsolatedText text="أفهم قلقك. عليك حتى آخر الشهر" /> <Money value="233.500" />، <IsolatedText text="ولديك" /> <Money value="2271.750" />، <IsolatedText text="فالمبلغ مغطى. لنبدأ بأقرب دفعة: إيجار المحل يوم 28/11." /></p>
        </AskAnswer>
      </Scene>
      <Scene id="g06" label="تحية">
        <AskUserMessage label="مرحباً" />
        <AskAnswer mark={MARK}><p>أهلاً بك. كيف أساعدك في مشروعك اليوم؟</p></AskAnswer>
      </Scene>
      <Scene id="g07" label="خارج الموضوع">
        <AskUserMessage label="من فاز في مباراة أمس؟" />
        <AskAnswer mark={MARK}><p>هذا خارج ما أساعد فيه. أنا هنا لأرقام مشروعك وطلباتك.</p></AskAnswer>
      </Scene>
    </div>
  );
}

/** المبالغ مخفية (القرار 10؛ تعديل الدفعة 1 `2/0-fix`): «إن كان الجواب
 * يتغيّر حين يتغيّر مبلغ فلا يُقال منه شيء. الأسماء والمواعيد والأعداد
 * وحالة الطلب تُقال» (a04 وh02–h07)، وحالات اعتُمدت كما هي (a07 وb08
 * وc08 وc16 وe06 وd08). التطبيق يخفيها في كل المكان. */
const HIDDEN_REVEALS = 'المبالغ مخفية، والجواب يكشفها. أظهرها لأجيبك.';
export function Ask2HiddenGarden() {
  const [, log] = usePressLog('اسأل 2');
  const copy = copyAction(log);
  const show = (variant: 'primary' | 'secondary') => <Button variant={variant} onPress={() => log('إظهار المبالغ')}>إظهار المبالغ</Button>;
  return (
    <AmountVisibilityProvider hidden>
      <div>
        <Scene id="a04" label="مخفية: نعم أو لا">
          <AskUserMessage label="هل يكفي ما لدي لدفعات هذا الشهر؟" />
          <AskAnswer mark={MARK} detail={show('primary')}><p>{HIDDEN_REVEALS}</p></AskAnswer>
        </Scene>
        <Scene id="h02" label="مخفية: مقارنة">
          <AskUserMessage label="قارن ربحي بالشهر الماضي" />
          <AskAnswer mark={MARK} detail={show('primary')}><p>{HIDDEN_REVEALS}</p></AskAnswer>
        </Scene>
        <Scene id="h03" label="مخفية: أفضل شهر">
          <AskUserMessage label="ما أفضل شهر ربحت فيه؟" />
          <AskAnswer mark={MARK} detail={show('primary')}><p>{HIDDEN_REVEALS}</p></AskAnswer>
        </Scene>
        <Scene id="h06" label="مخفية: سبب">
          <AskUserMessage label="لماذا نقص ربحي؟" />
          <AskAnswer mark={MARK} detail={show('primary')}><p>{HIDDEN_REVEALS}</p></AskAnswer>
        </Scene>
        <Scene id="h04" label="مخفية: صورة كاملة">
          <AskUserMessage label="كيف وضع مشروعي؟" />
          <AskAnswer mark={MARK} actions={copy} detail={<><PictureRows log={log} />{show('primary')}</>}>
            <p>المبالغ مخفية، فلا أصف وضعك الآن. دفعة واحدة فات موعدها.</p>
          </AskAnswer>
        </Scene>
        <Scene id="h05" label="مخفية: قلق">
          <AskUserMessage label="أنا قلق، لا أعرف كيف سأدفع هذا الشهر" />
          <AskAnswer mark={MARK} detail={show('primary')}>
            <p><IsolatedText text="أفهم قلقك. أقرب دفعة إيجار المحل يوم 28/11. أظهر المبالغ لنرى معاً ما عليك وما لديك." /></p>
          </AskAnswer>
        </Scene>
        <Scene id="h07" label="مخفية: قرض">
          <AskUserMessage label="هل آخذ قرضاً للتوسعة؟" />
          <AskAnswer mark={MARK} detail={show('primary')}>
            <p>قرار القرض يحتاج مختصاً يطّلع على شروطه. أظهر المبالغ لترى أرقامك التي سيسألك عنها.</p>
          </AskAnswer>
        </Scene>
        <Scene id="e03" label="مخفية: اعتراض على رقم">
          <AskUserMessage label="الرقم خطأ" />
          <AskAnswer mark={MARK} actions={copy} detail={<AskComputedResult variant="open" label="النتيجة" value="••••" trailing="د" items={{
            ...openItems(log),
            incomplete: [
              { label: 'فاتورة الكهرباء', caption: 'لا مصروف لها هذا الشهر، وكانت مسجّلة كل شهر قبله.', action: { label: 'تسجيل مصروف', onPress: () => log('تسجيل مصروف') } },
              { label: 'طلب 1221', caption: 'سُلّم، ولا سعر له.', action: { label: 'فتح الطلب', onPress: () => log('فتح الطلب') } },
            ],
          }} />}>
            <p>هذا حساب الرقم وعملياته. قد ينقصه تسجيلان.</p>
          </AskAnswer>
        </Scene>
        <Scene id="a07" label="مخفية: رقم واحد">
          <AskUserMessage label="كم ربحت هذا الشهر؟" />
          <AskAnswer mark={MARK} basis={How(log, true)} actions={copy}>
            <p>نتيجة هذا الشهر حتى اليوم <Money value="254.750" />.</p>
          </AskAnswer>
        </Scene>
        <Scene id="b08" label="مخفية: شرح">
          <AskUserMessage label="كم ربحت هذا الشهر، ولماذا نقص؟" />
          <AskAnswer mark={MARK} basis={How(log, true)} actions={copy} explanation={{ state: 'unavailable', caption: 'الشرح يحتاج إظهار المبالغ.', action: { label: 'إظهار المبالغ', onPress: () => log('إظهار المبالغ') } }}>
            <p>نتيجة هذا الشهر حتى اليوم <Money value="254.750" />.</p>
          </AskAnswer>
        </Scene>
        <Scene id="c08" label="مخفية: استشارة">
          <AskUserMessage label="هل أشتري فرناً جديداً؟" />
          <AskAnswer mark={MARK} detail={show('primary')}>
            <p>المبالغ مخفية الآن. الرأي يُبنى على أرقامك ويذكرها، فأظهرها لأكمل.</p>
          </AskAnswer>
        </Scene>
        <Scene id="c16" label="مخفية: رأي بعد جواب">
          <AskUserMessage label="كاملاً" />
          <AskAnswer mark={MARK} detail={show('secondary')}>
            <p>الرأي مخفي مع المبالغ، لأن كلماته تكشفها.</p>
          </AskAnswer>
        </Scene>
        <Scene id="e06" label="مخفية: ماذا لو">
          <AskUserMessage label="ماذا لو زاد إيجار المحل 50 ديناراً؟" />
          <AskAnswer mark={MARK} detail={<>
            <AskComputedResult label="ربحك بعد الزيادة" value="••••" trailing="د" items={{ caption: 'على أساس هذا الشهر حتى 27/11', rows: [], lines: [{ rows: [{ mode: 'item', label: 'هذا الشهر', amount: { value: '254.750' } }] }] }} />
            {show('secondary')}
          </>}>
            <p>المبالغ مخفية، فالنتيجة مخفية معها.</p>
          </AskAnswer>
        </Scene>
        <Scene id="d08" label="مخفية: بحث">
          <AskUserMessage label="أين وصل طلب رنا؟" />
          <AskAnswer mark={MARK} actions={copy} detail={<OrderCard log={log} status />}>
            <p><IsolatedText text="طلب رنا العبادي قيد التجهيز، وموعد تسليمه اليوم 4:00 م." /></p>
          </AskAnswer>
        </Scene>
      </div>
    </AmountVisibilityProvider>
  );
}

/** الأعطال الخمسة (ASK-2 §2): ثلاثة من شرح الجواب (b04 وb06 وb07)،
 * و«انتهاء الحدّ» (l04 وl05، دفعة 3). */
export function Ask2FailuresGarden() {
  const [, log] = usePressLog('اسأل 2');
  const copy = copyAction(log);
  const asked = 'كم ربحت هذا الشهر، ولماذا نقص؟';
  return (
    <div>
      <Scene id="b04" label="عطل: الشرح لم يصل">
        <AskUserMessage label={asked} />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy} explanation={{ state: 'failed', onRetry: () => log('أعد المحاولة') }}>
          <p>{PROFIT_SENTENCE}</p>
        </AskAnswer>
      </Scene>
      <Scene id="b07" label="عطل: لا إنترنت">
        <AskUserMessage label={asked} />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy} explanation={{ state: 'unavailable', caption: 'الشرح يحتاج اتصالاً بالإنترنت.' }}>
          <p>{PROFIT_SENTENCE}</p>
        </AskAnswer>
      </Scene>
      <Scene id="b06" label="عطل: بلا إذن">
        <AskUserMessage label={asked} />
        <AskAnswer mark={MARK} basis={How(log)} actions={copy} explanation={{ state: 'unavailable', caption: 'الشرح يحتاج إذنك لإرسال سؤالك وما يحتاجه من أرقام مشروعك إلى المساعد الذكي.', action: { label: 'مراجعة الإذن', onPress: () => log('مراجعة الإذن') } }}>
          <p>{PROFIT_SENTENCE}</p>
        </AskAnswer>
      </Scene>
      <Scene id="l04" label="عطل: انتهاء الحدّ (شرح)">
        <AskUserMessage label={asked} />
        <AskAnswer mark={MARK} basis={HowProfitPlain()} actions={copy} explanation={{ state: 'unavailable', children: <AskLimit count={0} time="بعد منتصف الليل" /> }}>
          <p>{PROFIT_SENTENCE}</p>
        </AskAnswer>
      </Scene>
      <Scene id="l05" label="عطل: انتهاء الحدّ (استشارة)">
        <AskUserMessage label="هل أشتري فرناً جديداً؟" />
        <AskAnswer mark={MARK} actions={copy} explanation={{ state: 'unavailable', children: <AskLimit count={0} time="بعد منتصف الليل" /> }} detail={<AskSection layout="list">
          <ObjectRow leading={false} label="لديك الآن" value={<Money value="2271.750" fils="small" />} onPress={() => log('لديك الآن')} />
          <ObjectRow leading={false} label="دفعات هذا الشهر" value={<Money value="233.500" direction="out" fils="small" />} onPress={() => log('الدفعات')} />
          <ObjectRow leading={false} label="ربح هذا الشهر" value={<Money value="254.750" fils="small" />} onPress={() => log('ربح هذا الشهر')} />
        </AskSection>}>
          <p>هذه أرقام مشروعك التي تفيد قرارك:</p>
        </AskAnswer>
      </Scene>
    </div>
  );
}

/** الدفعة 2 (البنود 9 إلى 11 و16 و17 في ASK-2 §4): الإذن والحد والتحسين —
 * التركيب كما في live.js للدفعة (‏k01–k08 وl01–l03 وi01–i06)، والنصوص من
 * TEXTS.md للدفعة. كل ضغطة تترك أثراً في سجل الضغط. */
const ASK_FRN = 'هل أشتري فرناً جديداً؟';
const ASK_PROFIT_WHY = 'كم ربحت هذا الشهر، ولماذا نقص؟';
const ASK_VISITORS = 'كم زائراً شاهد حسابي على إنستغرام؟';
const CONSENT_LINE = 'المساعد الذكي يشرح أرقامك ويعطيك رأيه فيها. يحتاج إذنك أولاً.';
const NO_ANSWER_YET = 'لا أعرف جواب هذا السؤال بعد.';
function consentAssistant(log: Log, props: Partial<AskConsentProps> = {}) {
  return <AskConsent variant="assistant" onSend={() => log('أرسل السؤال')} onRefuse={() => log('لا ترسل')} {...props} />;
}
function consentImprove(log: Log, props: Partial<AskConsentProps> = {}) {
  return <AskConsent variant="improve" value={ASK_VISITORS} onChange={() => log('تعديل السؤال')} onSend={() => log('إرسال')} onRefuse={() => log('لا ترسل')} {...props} />;
}
/** أرقام المشروع الثلاثة التي تفيد القرار (k05 وk06 وl05). */
function decisionNumbers(log: Log) {
  return (
    <AskSection layout="list">
      <ObjectRow leading={false} label="لديك الآن" value={<Money value="2271.750" fils="small" />} onPress={() => log('لديك الآن')} />
      <ObjectRow leading={false} label="دفعات هذا الشهر" value={<Money value="233.500" direction="out" fils="small" />} onPress={() => log('الدفعات')} />
      <ObjectRow leading={false} label="ربح هذا الشهر" value={<Money value="254.750" fils="small" />} onPress={() => log('ربح هذا الشهر')} />
    </AskSection>
  );
}
const START_SUGGESTIONS = [{ text: 'كم ربحت هذا الشهر؟', icon: 'chart' as const }, { text: 'سجّل مصروف 12 ديناراً للتغليف', icon: 'note' as const }, { text: 'كيف أزيد ربحي؟', icon: 'advice' as const }];
/** لوحة البداية (s01–s08): اللوحة الحقيقية بترحيبها واقتراحاتها في قائمة وسطر المهم. */
function StartPanel({ log, notice, suggestions = START_SUGGESTIONS, value = '', match, all = true, offline }: { log: Log; notice?: { label: string; tone?: 'waiting' | 'neutral'; onPress: () => void }; suggestions?: ({ text: string; icon: 'chart' | 'note' | 'advice' } | string)[]; value?: string; match?: string; all?: boolean; offline?: boolean }) {
  const [key, setKey] = useState(0);
  return (
    <div className="lab-sheet-stage lab-sheet-stage--viewport">
      <AskPanel key={key} label="Zman Greens" caption="من: مشروعي الآن" value={value} state={offline ? 'offline' : 'idle'} onChange={() => {}} onSend={() => { log('إرسال'); setKey((k) => k + 1); }} onDismiss={() => { log('إغلاق'); setKey((k) => k + 1); }} onHistory={() => log('السجل')} supported={false} placeholder="اسأل أو اطلب…" empty welcome="كيف أساعدك اليوم؟" suggestions={suggestions} suggestionsLayout="list" onAllSuggestions={all ? () => log('كل الاقتراحات') : undefined} match={match} onSuggestion={(t) => log(t)} notice={notice} />
    </div>
  );
}
/** بطاقة المصروف في التكرار (u01–u05). */
function draftCard(log: Log, props: Partial<ComponentProps<typeof AskDraftCard>> = {}) {
  return <AskDraftCard title="تسجيل مصروف" icon={<OpExpenseIcon size={20} />} value={12} direction="out" rows={[{ label: 'النوع', value: 'تغليف' }, { label: 'من', value: 'النقد' }, { label: 'التاريخ', value: 'اليوم' }]} onPress={() => log('تأكيد')} onEdit={() => log('تعديل')} onCancel={() => log('إلغاء')} {...props} />;
}
const STALE_TIME = '12/12/2026، 4:20\u00A0م';
/** «ربحك حتى …» — أساس رقم في محادثة سابقة (t01–t05): المبيعات وناقص المصاريف والربح. */
function profitUntil(value: string, sales: string, expenses: string, day: string, hidden = false) {
  return <AskComputedResult variant="link" label={`ربحك حتى ${day}`} value={hidden ? '••••' : value} trailing="د" items={{
    caption: `من 01/12 إلى ${day}`, rows: [],
    lines: [{ rows: [
      { mode: 'item', label: 'المبيعات', amount: { value: sales, direction: 'in' } },
      { mode: 'item', label: 'ناقص المصاريف', amount: { value: expenses, direction: 'out' } },
      { mode: 'total', label: 'الربح', amount: { value } },
    ] }],
  }} />;
}
const REMEMBER_ASK = 'لا تحدد لي تسليماً يوم الجمعة، المحل مغلق دائماً';
const REMEMBER_OK = 'فهمت. لن أقترح تسليماً يوم الجمعة في هذه المحادثة.';
function consentRemember(log: Log, props: Partial<AskConsentProps> = {}) {
  return <AskConsent variant="remember" value="المحل مغلق يوم الجمعة" onChange={() => log('تعديل')} onSend={() => log('حفظ')} onRefuse={() => log('لا تحفظ')} {...props} />;
}
export function Ask2Batch2Garden() {
  const [, log] = usePressLog('اسأل 2');
  const copy = copyAction(log);
  return (
    <div>
      <Scene id="s01" label="البداية: فات موعده">
        <StartPanel log={log} notice={{ label: 'دفعة عبوات كونكريت فات موعدها منذ يومين', tone: 'waiting', onPress: () => log('الدفعة المتأخرة') }} />
      </Scene>
      <Scene id="s02" label="البداية: مهم اليوم">
        <StartPanel log={log} notice={{ label: '3 طلبات تسليمها اليوم، أولها 9:00 ص', onPress: () => log('طلبات اليوم') }} />
      </Scene>
      <Scene id="s03" label="البداية: لا شيء مهم">
        <StartPanel log={log} />
      </Scene>
      <Scene id="s04" label="البداية: مبالغ مخفية">
        <AmountVisibilityProvider hidden>
          <StartPanel log={log} notice={{ label: 'لك مبلغ عند خالد الزعبي منذ أسبوعين', onPress: () => log('المبلغ المتأخر') }} />
        </AmountVisibilityProvider>
      </Scene>
      <Scene id="s05" label="البداية: مشروع جديد">
        <StartPanel log={log} suggestions={[{ text: 'سجّل بيع 25 ديناراً', icon: 'note' }, { text: 'كيف أضيف منتجاً؟', icon: 'advice' }, { text: 'ماذا أسجّل أولاً؟', icon: 'chart' }]} />
      </Scene>
      <Scene id="s06" label="البداية: طلب تأخر">
        <StartPanel log={log} notice={{ label: 'طلب «توزيعة عرس، عصاريات وشموع وبطاقات بأسماء الضيوف» تأخر تسليمه يومين', tone: 'waiting', onPress: () => log('الطلب المتأخر') }} />
      </Scene>
      <Scene id="s07" label="البداية: أثناء الكتابة بلا إنترنت">
        <StartPanel log={log} notice={{ label: 'دفعة عبوات كونكريت فات موعدها منذ يومين', tone: 'waiting', onPress: () => log('الدفعة المتأخرة') }} value="ربح" match="ربح" all={false} suggestions={['كم ربحت هذا الشهر؟', 'لماذا نقص ربحي؟', 'كيف أزيد ربحي؟']} />
      </Scene>
      <Scene id="s08" label="البداية: بلا إنترنت">
        <StartPanel log={log} notice={{ label: 'دفعة عبوات كونكريت فات موعدها منذ يومين', tone: 'waiting', onPress: () => log('الدفعة المتأخرة') }} offline />
      </Scene>
      <Scene id="u01" label="التكرار: مصروف ثانٍ">
        <AskUserMessage label="سجّل مصروف 12 ديناراً للتغليف" />
        <AskAnswer mark={MARK}>قبل أن تؤكد: هل هذا مصروف ثانٍ؟</AskAnswer>
        {draftCard(log, { previous: { label: 'تغليف، من النقد،', time: 'اليوم 10:15\u00A0ص', value: <Money value="12.000" direction="out" fils="small" />, onPress: () => log('العملية السابقة') } })}
      </Scene>
      <Scene id="u03" label="التكرار: مبالغ مخفية">
        <AmountVisibilityProvider hidden>
          <AskUserMessage label="سجّل مصروف 12 ديناراً للتغليف" />
          <AskAnswer mark={MARK}>قبل أن تؤكد: هل هذا مصروف ثانٍ؟</AskAnswer>
          {draftCard(log, { previous: { label: 'تغليف، من النقد،', time: 'اليوم 10:15\u00A0ص', value: <Money value="12.000" direction="out" fils="small" />, onPress: () => log('العملية السابقة') } })}
        </AmountVisibilityProvider>
      </Scene>
      <Scene id="u02" label="التكرار: بيع ثانٍ">
        <AskUserMessage label="بعت توزيعة عصارية لرنا بـ 45 ديناراً بالدين" />
        <AskAnswer mark={MARK}>قبل أن تؤكد: هل هذا بيع ثانٍ؟</AskAnswer>
        <AskDraftCard title="تسجيل بيع" icon={<OpSaleIcon size={20} />} value={45} direction="in" rows={[{ label: 'المنتج', value: 'توزيعة عصارية' }, { label: 'الزبون', value: 'رنا العبادي' }, { label: 'الدفع', value: 'بالدين' }]} previous={{ label: 'توزيعة عصارية، رنا العبادي،', time: 'أمس 5:30\u00A0م', value: <Money value="45.000" direction="in" />, onPress: () => log('العملية السابقة') }} onPress={() => log('تأكيد')} onEdit={() => log('تعديل')} onCancel={() => log('إلغاء')} />
      </Scene>
      <Scene id="u04" label="التكرار: سُجّلت">
        <AskUserMessage label="سجّل مصروف 12 ديناراً للتغليف" />
        <AskAnswer mark={MARK}>سجّلت المصروف الثاني.</AskAnswer>
        {draftCard(log, { state: 'saved', note: 'النقد', onUndo: () => log('تراجع') })}
      </Scene>
      <Scene id="u05" label="التكرار: أُلغيت">
        <AskUserMessage label="سجّل مصروف 12 ديناراً للتغليف" />
        <AskAnswer mark={MARK}>لم أسجّل شيئاً. المصروف الأول كما هو.</AskAnswer>
        {draftCard(log, { state: 'cancelled' })}
      </Scene>
      <Scene id="t01" label="محادثة سابقة: رقم">
        <AskUserMessage label="كم ربحت في كانون الأول؟" />
        <AskAnswer mark={MARK} basis={profitUntil('118.250', '246.500', '128.250', '12/12')} stale={{ time: STALE_TIME, onPress: () => log('احسبه الآن') }}>
          <p>ربحك هذا الشهر حتى الآن <Money value="118.250" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="t02" label="محادثة سابقة: رأي">
        <AskUserMessage label={ASK_FRN} />
        <AskAnswer mark={MARK} variant="opinion" stale={{ time: STALE_TIME, onPress: () => log('احسبه الآن') }}>انتظر قليلاً. سدّد أقرب التزاماتك أولاً، ثم اشترِ الفرن.</AskAnswer>
      </Scene>
      <Scene id="t03" label="محادثة سابقة: بعد «احسبه الآن»">
        <AskUserMessage label="كم ربحت في كانون الأول؟" />
        <AskAnswer mark={MARK} basis={profitUntil('118.250', '246.500', '128.250', '12/12')} stale={{ time: STALE_TIME }}>
          <p>ربحك هذا الشهر حتى الآن <Money value="118.250" />.</p>
        </AskAnswer>
        <AskUserMessage label="كم ربحت في كانون الأول؟" />
        <AskAnswer mark={MARK} basis={profitUntil('301.500', '512.000', '210.500', '31/12')} actions={copy}>
          <p>ربحك هذا الشهر حتى الآن <Money value="301.500" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="t04" label="محادثة سابقة: بلا رقم">
        <AskUserMessage label="كيف أضيف منتجاً؟" />
        <AskAnswer mark={MARK}>افتح «المنتجات» من «أدواتي»، ثم اضغط «إضافة منتج».</AskAnswer>
      </Scene>
      <Scene id="t05" label="محادثة سابقة: مبالغ مخفية">
        <AmountVisibilityProvider hidden>
          <AskUserMessage label="كم ربحت في كانون الأول؟" />
          <AskAnswer mark={MARK} basis={profitUntil('118.250', '246.500', '128.250', '12/12', true)} stale={{ time: STALE_TIME, onPress: () => log('احسبه الآن') }}>
            <p>نتيجة هذا الشهر حتى الآن <Money value="118.250" />.</p>
          </AskAnswer>
        </AmountVisibilityProvider>
      </Scene>
      <Scene id="m01" label="التذكّر: يسأل">
        <AskUserMessage label={REMEMBER_ASK} />
        <AskAnswer mark={MARK}>{REMEMBER_OK}</AskAnswer>
        {consentRemember(log)}
      </Scene>
      <Scene id="m02" label="التذكّر: يعدّل">
        <AskUserMessage label={REMEMBER_ASK} />
        <AskAnswer mark={MARK}>{REMEMBER_OK}</AskAnswer>
        {consentRemember(log)}
      </Scene>
      <Scene id="m03" label="التذكّر: يُحفظ">
        <AskUserMessage label={REMEMBER_ASK} />
        <AskAnswer mark={MARK}>{REMEMBER_OK}</AskAnswer>
        {consentRemember(log, { busy: true })}
      </Scene>
      <Scene id="m04" label="التذكّر: تعذّر">
        <AskUserMessage label={REMEMBER_ASK} />
        <AskAnswer mark={MARK}>{REMEMBER_OK}</AskAnswer>
        {consentRemember(log, { state: 'failed' })}
      </Scene>
      <Scene id="m05" label="التذكّر: حُفظ">
        <AskUserMessage label={REMEMBER_ASK} />
        <AskAnswer mark={MARK}>{REMEMBER_OK}</AskAnswer>
        {consentRemember(log, { state: 'done', onUndo: () => log('تراجع') })}
      </Scene>
      <Scene id="m06" label="التذكّر: لم يوافق">
        <AskUserMessage label={REMEMBER_ASK} />
        <AskAnswer mark={MARK}>{REMEMBER_OK}</AskAnswer>
        <AskUserMessage label="لا" />
        <AskAnswer mark={MARK}>حسناً، لن أحفظه.</AskAnswer>
      </Scene>
      <Scene id="m07" label="التذكّر: نص طويل">
        <AskUserMessage label="انتبه لموضوع التسليم في رمضان" />
        <AskAnswer mark={MARK}>فهمت.</AskAnswer>
        {consentRemember(log, { value: 'في رمضان أسلّم الطلبات بين الساعة 8:00 م والساعة 11:00 م فقط، ولا أستقبل طلبات جديدة في آخر 3 أيام منه' })}
      </Scene>
      <Scene id="k01" label="الإذن: أول مرة">
        <AskUserMessage label={ASK_FRN} />
        <AskAnswer mark={MARK}>{CONSENT_LINE}</AskAnswer>
        {consentAssistant(log)}
      </Scene>
      <Scene id="k02" label="الإذن: وافق سابقاً">
        <AskUserMessage label={ASK_FRN} />
        <AskAnswer mark={MARK}>تغيّر ما يُرسل إلى المساعد الذكي.</AskAnswer>
        {consentAssistant(log, { returned: true })}
      </Scene>
      <Scene id="k03" label="الإذن: من الميكروفون">
        <AskAnswer mark={MARK}>التسجيل الصوتي يحتاج إذنك أولاً، لأنه يُحوَّل إلى نص خارج هاتفك.</AskAnswer>
        {consentAssistant(log)}
      </Scene>
      <Scene id="k04" label="الإذن: يُحفظ">
        <AskUserMessage label={ASK_FRN} />
        <AskAnswer mark={MARK}>{CONSENT_LINE}</AskAnswer>
        {consentAssistant(log, { busy: true })}
      </Scene>
      <Scene id="k05" label="الإذن: تعذّر">
        <AskUserMessage label={ASK_FRN} />
        <AskAnswer mark={MARK} detail={decisionNumbers(log)} explanation={{ state: 'failed', caption: 'إذنك محفوظ، لكن تعذّر الوصول إلى المساعد الذكي.', onRetry: () => log('أعد المحاولة') }}>
          هذه أرقام مشروعك التي تفيد قرارك:
        </AskAnswer>
      </Scene>
      <Scene id="k06" label="الإذن: لم يوافق">
        <AskUserMessage label={ASK_FRN} />
        <AskAnswer mark={MARK} detail={decisionNumbers(log)}>لن يُرسل شيء. هذه أرقام مشروعك التي تفيد قرارك:</AskAnswer>
      </Scene>
      <Scene id="k07" label="الإذن: الخصوصية (المساعد مفتوح)">
        <PageHeader label="إعدادات التطبيق" leading={<IconButton label="رجوع" onPress={() => log('رجوع')}><BackIcon size={24} /></IconButton>} />
        <Section label="الخصوصية">
          <Surface>
            <Toggle label="ابدأ والمبالغ مخفية" caption="لا تظهر الأرقام المالية في التطبيق" selected={false} onChange={() => log('المبالغ المخفية')} />
            {/* التسمية الطويلة سطران على 360 (‏98 كما في صورة k07) — تشريح مقصود يختلف عن قياسات.Toggle الافتراضية. */}
            <Toggle label="المساعد الذكي" caption="يُرسل السؤال وما يحتاجه من أرقام مشروعك، بلا أسماء مسجّلة ولا أرقام هواتف." selected onChange={() => log('المساعد الذكي')} data-ds-exempt="toggle-caption-two-lines" />
          </Surface>
          <ObjectRow leading={false} label="ما يتذكّره المساعد" caption="4" onPress={() => log('ما يتذكّره المساعد')} />
          <p>الأرقام والبحث والتسجيل تعمل في الحالتين.</p>
        </Section>
      </Scene>
      <Scene id="k08" label="الإذن: الخصوصية (المساعد متوقف)">
        <PageHeader label="إعدادات التطبيق" leading={<IconButton label="رجوع" onPress={() => log('رجوع')}><BackIcon size={24} /></IconButton>} />
        <Section label="الخصوصية">
          <Surface>
            <Toggle label="ابدأ والمبالغ مخفية" caption="لا تظهر الأرقام المالية في التطبيق" selected={false} onChange={() => log('المبالغ المخفية')} />
            <Toggle label="المساعد الذكي" caption="متوقف. لا يُرسل شيء." selected={false} onChange={() => log('المساعد الذكي')} />
          </Surface>
          <ObjectRow leading={false} label="ما يتذكّره المساعد" caption="4" onPress={() => log('ما يتذكّره المساعد')} />
          <p>الأرقام والبحث والتسجيل تعمل في الحالتين.</p>
        </Section>
      </Scene>
      <Scene id="l01" label="الحد: بقي 3">
        <AskUserMessage label="كيف أزيد ربحي؟" />
        <AskAnswer mark={MARK} actions={copy} variant="opinion" detail={<>
          <AskPoints label="أفكار" items={[
            { label: 'ارفع سعر «توزيعة العرس» قليلاً', caption: 'السبب: تكلفتها زادت، وسعرها لم يتغير منذ 3 أشهر.' },
            { label: 'ابدأ بتحصيل ما تأخر', caption: 'السبب: لك مبلغ عند خالد الزعبي منذ أسبوعين.' },
          ]} />
          <AskLimit count={3} />
        </>}>فكرتان من أرقام مشروعك:</AskAnswer>
      </Scene>
      <Scene id="l02" label="الحد: بقي 2">
        <AskUserMessage label={ASK_PROFIT_WHY} />
        <AskAnswer mark={MARK} actions={copy} basis={HowProfitPlain()} explanation={{ state: 'ready', children: <><p>أكثر النقص من المواد: اشتريت كمية كبيرة في آخر الشهر، ولم يُبع أكثرها بعد.</p><AskLimit count={2} /></> }}>
          <p>{PROFIT_SENTENCE}</p>
        </AskAnswer>
      </Scene>
      <Scene id="l03" label="الحد: بقي 1">
        <AskUserMessage label="هل أرفع أسعاري؟" />
        <AskAnswer mark={MARK} actions={copy} variant="opinion" detail={<AskLimit count={1} />}>ارفع سعر منتجين، واترك الباقي كما هو.</AskAnswer>
      </Scene>
      <Scene id="i01" label="التحسين: لا يعرف الجواب">
        <AskUserMessage label={ASK_VISITORS} />
        <AskAnswer mark={MARK}>{NO_ANSWER_YET} أستطيع أن أجيبك عن:</AskAnswer>
        <AskReplies options={['كم صرفت على الإعلانات؟', 'هل زادت مبيعاتي مع الإعلانات؟']} onPress={(o) => log(o)} />
        <Button variant="text" onPress={() => log('أرسل السؤال لتحسين مايكرو')}>أرسل السؤال لتحسين مايكرو</Button>
      </Scene>
      <Scene id="i02" label="التحسين: ما سيُرسل">
        <AskUserMessage label={ASK_VISITORS} />
        <AskAnswer mark={MARK}>{NO_ANSWER_YET}</AskAnswer>
        {consentImprove(log)}
      </Scene>
      <Scene id="i03" label="التحسين: بعد تعديله">
        <AskUserMessage label="كم ربح محل سامر من توزيعاتي؟" />
        <AskAnswer mark={MARK}>{NO_ANSWER_YET}</AskAnswer>
        {consentImprove(log, { value: 'كم ربح محل سامر من توزيعاتي؟' })}
      </Scene>
      <Scene id="i04" label="التحسين: يُرسل">
        <AskUserMessage label={ASK_VISITORS} />
        <AskAnswer mark={MARK}>{NO_ANSWER_YET}</AskAnswer>
        {consentImprove(log, { busy: true })}
      </Scene>
      <Scene id="i05" label="التحميل: تعذّر">
        <AskUserMessage label={ASK_VISITORS} />
        <AskAnswer mark={MARK}>{NO_ANSWER_YET}</AskAnswer>
        {consentImprove(log, { state: 'failed' })}
      </Scene>
      <Scene id="i06" label="التحسين: أُرسل">
        <AskUserMessage label={ASK_VISITORS} />
        <AskAnswer mark={MARK}>{NO_ANSWER_YET}</AskAnswer>
        {consentImprove(log, { state: 'done' })}
      </Scene>
    </div>
  );
}

/** السياق: الجواب نفسه (c06) داخل لوحة «اسأل» الحقيقية، كما في صور النموذج
 * (اللوحة سطح Sheet بعرض الشاشة) — عرض الجواب 328 على 360 مثل الصورة، وزر
 * secondary بلون سطح اللوحة (على الكتالوج خارج اللوحة يكون أبيض بحدّ
 * شعري: الشكل المعتمد لكل سياق). */
export function Ask2PanelContext() {
  const [, log] = usePressLog('اسأل 2');
  /* #79 (ds-states): ضغطة الميكروفون ترفع عنق التسجيل ويغيب معها — المضيف
   * يعيد تركيب العيّنة فوراً (نمط حلقة الإغلاق) ليبقى الشكل المقيس على
   * المسرح وكل زر قابلاً للحل. */
  const [key, setKey] = useState(0);
  return (
    <div className="lab-row lab-row--full" data-ask2="c06-panel">
      <span className="lab-label">c06 داخل لوحة اسأل — سياق التطبيق · صورة c06</span>
      <div className="lab-sheet-stage lab-sheet-stage--viewport">
        <AskPanel key={key} label="Zman Greens" caption="من: مشروعي الآن" onDismiss={() => { log('إغلاق'); setKey((k) => k + 1); }} onSuggestion={(s) => log(s)} onSend={(v) => log(v)} onRecordingChange={(on) => { if (on) setKey((k) => k + 1); }}>
          <AskUserMessage label="هل أرفع أسعاري؟" />
          <AskAnswer mark={MARK} actions={copyAction(log)} detail={<Button variant="secondary" onPress={() => log('إضافة التكلفة')}>إضافة التكلفة</Button>} explanation={{ state: 'ready', children: (
            <>
              <p>ارفع سعر منتجين، واترك الباقي كما هو.</p>
              <AskPoints label="أسباب الرأي" items={[
                { label: 'توزيعة العرس', value: <>ربح <Money value="0.150" /></>, caption: 'أقل ربح للحبة بين منتجاتك، وهي أكثرها طلباً.' },
                { label: 'صينية تقديم', value: <>ربح <Money value="0.400" /></>, caption: <>تكلفتها زادت <Money value="0.700" /> منذ آب.</> },
              ]} />
            </>
          ) }}>
            <p>تنقصني تكلفة 3 منتجات من 9، فالرأي عن 6 منتجات فقط.</p>
          </AskAnswer>
        </AskPanel>
      </div>
    </div>
  );
}
