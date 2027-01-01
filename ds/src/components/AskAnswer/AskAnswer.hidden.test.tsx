/**
 * AskAnswer.hidden.test.tsx — المبالغ مخفية (القرار 10، وتعديل الدفعة 1
 * `docs/design-system/micro-ask-2/2/0-fix/README.md`): «لا كلمة تكشف ما
 * أُخفي»، و«إن كان الجواب يتغيّر حين يتغيّر مبلغ فلا يُقال منه شيء. الأسماء
 * والمواعيد والأعداد وحالة الطلب تُقال».
 *
 * كل نوع جواب من أنواع «اسأل مايكرو 2» الـ17 يُرسم في وضع المخفي بالمكوّنات
 * نفسها وبتركيب عيّنات المختبر (ds/lab/src/domains/ask2.tsx — الجمل من
 * النموذج، ونصوص الحالات المخفية من 0-fix)، ويُفحص النص كله: لا رقم ظاهر
 * إلا موعداً أو عدداً مباحاً، ولا كلمة مما يكشف الجواب. المكتبة شكل،
 * والتطبيق يرسل الجمل؛ الاختبار يثبت أن التركيب المعتمد مع المكتبة لا
 * يُخرج رقماً ولا كلمة مكشوفة حين يخفي التطبيق المبالغ.
 *
 * ما التطبيق يكتبه بنفسه يبقى بيده: نص الجواب، وقيمة «كيف حُسب؟» ونص
 * بطاقة التسجيل حين تُمرَّر سلسلة (فالتطبيق يمرر «••••» كما في النموذج)؛
 * وما يمر عبر Money — ومنه رقم البطاقة — تخفيه المكتبة بالمزوّد.
 */
import { type ReactNode } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { AskComputedResult } from '../AskComputedResult/index';
import { AskDraftCard } from '../AskDraftCard/index';
import { AskLimit } from '../AskLimit/index';
import { AskNavResult } from '../AskNavResult/index';
import { AskPoints } from '../AskPoints/index';
import { AskSection } from '../AskSection/index';
import { Button } from '../Button/index';
import { Money } from '../Money/index';
import { ObjectRow } from '../ObjectRow/index';
import { AskAnswer } from './AskAnswer';

afterEach(() => {
  cleanup();
});

/** موعد (28/11) وساعة (4:00) — يُقالان حين تُخفى المبالغ. */
const DATE = /\d{1,2}\/\d{1,2}(?!\d)/g;
const TIME = /\d{1,2}:\d{2}/g;
/** عدد العمليات في «العمليات (36)» — عدد لا مبلغ. */
const COUNT = /\(\d+\)/g;

const OP_ROWS = [
  ['توزيعة عرس، عصاريات وشموع', '27/11، بيع', '120.000', 'in'],
  ['طحين وعبوات كونكريت', '26/11، مواد', '61.000', 'out'],
  ['شمعة معطرة، قارورة كونكريت', '25/11، بيع', '45.500', 'in'],
] as const;
function salesItems() {
  return {
    caption: 'من 01/11 إلى 27/11',
    lines: [{ rows: [
      { mode: 'item' as const, label: 'المبيعات', amount: { value: '434.750', direction: 'in' as const } },
      { mode: 'item' as const, label: 'ناقص المصاريف', amount: { value: '180.000', direction: 'out' as const } },
      { mode: 'total' as const, label: 'الربح', amount: { value: '254.750' } },
    ] }],
    rows: OP_ROWS.map(([label, caption, value, direction]) => (
      <ObjectRow key={label} leading={false} label={label} caption={caption} value={<Money value={value} direction={direction} fils="small" />} onPress={() => {}} />
    )),
    count: 36, onMore: () => {},
  };
}
/** «ربحك هذا الشهر» — التطبيق يمرر النقط حين المبالغ مخفية (النموذج نفسه). */
const how = () => <AskComputedResult variant="link" label="ربحك هذا الشهر" value="••••" trailing="د" items={salesItems()} />;
const show = (variant: 'primary' | 'secondary' = 'primary') => <Button variant={variant} onPress={() => {}}>إظهار المبالغ</Button>;
const reveal = 'المبالغ مخفية، والجواب يكشفها. أظهرها لأجيبك.';
const result = 'نتيجة هذا الشهر حتى اليوم';
const pictureRows = (
  <AskSection layout="list">
    <ObjectRow leading={false} label="لديك الآن" value={<Money value="2271.750" fils="small" />} onPress={() => {}} />
    <ObjectRow leading={false} label="المستحقات" value={<Money value="257.500" direction="in" fils="small" />} onPress={() => {}} />
    <ObjectRow leading={false} label="الالتزامات" value={<Money value="1472.000" direction="out" fils="small" />} onPress={() => {}} />
    <ObjectRow leading={false} label="ربح هذا الشهر" value={<Money value="254.750" fils="small" />} onPress={() => {}} />
  </AskSection>
);
const order = (
  <AskNavResult label="توزيعة عصارية، عبوة كونكريت" openLabel="فتح الطلب" onPress={() => {}} status={{ label: 'قيد التجهيز', tone: 'info' }}>
    <ObjectRow leading={false} label="توزيعة عصارية، عبوة كونكريت" caption="رنا العبادي، طلب 1226، بقي عليها" value={<Money value="300.000" direction="in" fils="small" />} />
  </AskNavResult>
);

/** ما يكشفه جواب المقارنة أو أفضل شهر: كلمة «أقل» واسم الشهر (0-fix). */
const MONTH_WORDS = ['أقل', 'أكثر', 'تشرين', 'نوفمبر', 'كانون', 'ديسمبر', 'يناير', 'حزيران', 'يونيو'];
/** أسباب النقص الثلاثة (c01): اسم السبب يكشف الجواب حين تُخفى المبالغ. */
const CAUSES = ['المواد', 'الإعلانات', 'المبيعات'];

type Scene = {
  id: string;
  kind: string;
  /** كلمات يكشفها الجواب فلا تُقال حين المبالغ مخفية. */
  forbidden: string[];
  /** أرقام مباحة في هذا المشهد فوق الموعد والعدد (مثل رقم الطلب). */
  allowed?: RegExp;
  /** في المشهد مبلغ عبر Money: الشاهد — يظهر رقماً حين تكون المبالغ ظاهرة. */
  amounts?: boolean;
  answer: ReactNode;
};

const SCENES: Scene[] = [
  { id: 'a04', kind: 'نعم أو لا', forbidden: ['نعم', 'لا'], answer: <AskAnswer detail={show()}><p>{reveal}</p></AskAnswer> },
  { id: 'h02', kind: 'مقارنة ووقت', forbidden: MONTH_WORDS, answer: <AskAnswer detail={show()}><p>{reveal}</p></AskAnswer> },
  { id: 'h03', kind: 'أفضل شهر', forbidden: MONTH_WORDS, answer: <AskAnswer detail={show()}><p>{reveal}</p></AskAnswer> },
  { id: 'a07', kind: 'معلومة (رقم واحد)', amounts: true, forbidden: ['ربح', 'خسارة', 'خسرت'], answer: <AskAnswer basis={how()}><p>{result} <Money value="254.750" />.</p></AskAnswer> },
  { id: 'a10', kind: 'قائمة', amounts: true, forbidden: [], allowed: /7 أيام/g, answer: <AskAnswer detail={<><Button variant="primary" onPress={() => {}}>تسجيل تحصيل</Button><AskSection layout="list" more={{ label: 'عرض الكل (8)', onPress: () => {}}}><ObjectRow leading={false} label="سلمى الحوراني" caption="منذ 7 أيام" value={<Money value="107.500" direction="in" fils="small" />} onPress={() => {}} /></AskSection></>}><p>ابدأ بخالد الزعبي: عليه <Money value="25.000" direction="in" /> منذ أسبوعين، وهو الأقدم.</p></AskAnswer> },
  { id: 'h06', kind: 'سبب (شرح المساعد الذكي)', forbidden: CAUSES, answer: <AskAnswer detail={show()}><p>{reveal}</p></AskAnswer> },
  { id: 'b08', kind: 'شرح مع رقم', amounts: true, forbidden: ['ربح', 'نقص'], answer: <AskAnswer basis={how()} explanation={{ state: 'unavailable', caption: 'الشرح يحتاج إظهار المبالغ.', action: { label: 'إظهار المبالغ', onPress: () => {} } }}><p>{result} <Money value="254.750" />.</p></AskAnswer> },
  { id: 'e06', kind: 'ماذا لو', amounts: true, forbidden: [], answer: <AskAnswer detail={<><AskComputedResult label="ربحك بعد الزيادة" value="••••" trailing="د" items={{ caption: 'على أساس هذا الشهر حتى 27/11', rows: [], lines: [{ rows: [{ mode: 'item', label: 'هذا الشهر', amount: { value: '254.750' } }] }] }} />{show('secondary')}</>}><p>المبالغ مخفية، فالنتيجة مخفية معها.</p></AskAnswer> },
  { id: 'h04', kind: 'صورة كاملة', amounts: true, forbidden: ['يغطي', 'جيد'], answer: <AskAnswer detail={<>{pictureRows}{show()}</>}><p>المبالغ مخفية، فلا أصف وضعك الآن. دفعة واحدة فات موعدها.</p></AskAnswer> },
  { id: 'c08', kind: 'استشارة', forbidden: [], answer: <AskAnswer detail={show()}><p>المبالغ مخفية الآن. الرأي يُبنى على أرقامك ويذكرها، فأظهرها لأكمل.</p></AskAnswer> },
  { id: 'c16', kind: 'رأي بعد جواب', forbidden: [], answer: <AskAnswer detail={show('secondary')}><p>الرأي مخفي مع المبالغ، لأن كلماته تكشفها.</p></AskAnswer> },
  { id: 'c05', kind: 'أفكار', forbidden: [], answer: <AskAnswer variant="opinion" detail={show('secondary')}><p>الرأي مخفي مع المبالغ، لأن كلماته تكشفها.</p></AskAnswer> },
  { id: 'h05', kind: 'قلق', forbidden: ['مغطى'], answer: <AskAnswer detail={show()}><p>أفهم قلقك. أقرب دفعة إيجار المحل يوم 28/11. أظهر المبالغ لنرى معاً ما عليك وما لديك.</p></AskAnswer> },
  { id: 'h07', kind: 'قرض أو ضريبة', forbidden: [], answer: <AskAnswer detail={show()}><p>قرار القرض يحتاج مختصاً يطّلع على شروطه. أظهر المبالغ لترى أرقامك التي سيسألك عنها.</p></AskAnswer> },
  { id: 'e03', kind: 'اعتراض على رقم', amounts: true, forbidden: ['ربحك'], allowed: /1221/g, answer: <AskAnswer detail={<AskComputedResult variant="open" label="النتيجة" value="••••" trailing="د" items={{ ...salesItems(), incomplete: [{ label: 'طلب 1221', caption: 'سُلّم، ولا سعر له.', action: { label: 'فتح الطلب', onPress: () => {} } }] }} />}><p>هذا حساب الرقم وعملياته. قد ينقصه تسجيلان.</p></AskAnswer> },
  { id: 'a08', kind: 'مقارنة (زوج)', forbidden: MONTH_WORDS, answer: <AskAnswer detail={show()}><p>{reveal}</p></AskAnswer> },
  { id: 'd08', kind: 'بحث', amounts: true, forbidden: [], allowed: /1226/g, answer: <AskAnswer detail={order}><p>طلب رنا العبادي قيد التجهيز، وموعد تسليمه اليوم 4:00 م.</p></AskAnswer> },
  { id: 'f01', kind: 'تسجيل', amounts: true, forbidden: [], answer: <AskAnswer><p>راجع المصروف، ثم أكّده.</p><AskDraftCard title="تسجيل مصروف" value={12} direction="out" rows={[{ label: 'النوع', value: 'تغليف' }, { label: 'التاريخ', value: 'اليوم' }]} onPress={() => {}} onEdit={() => {}} onCancel={() => {}} /></AskAnswer> },
  { id: 'f02', kind: 'تصحيح أو تراجع', amounts: true, forbidden: [], answer: <AskAnswer><p>تراجعت عن المصروف، وعاد المبلغ إلى النقد.</p><AskDraftCard title="تسجيل مصروف" value={12} direction="out" state="undone" onPress={() => {}} /></AskAnswer> },
  { id: 'f03', kind: 'حذف', amounts: true, forbidden: [], allowed: /1226/g, answer: <AskAnswer detail={order}><p>الحذف من صفحة الطلب نفسه، لأنه لا يمكن التراجع عنه.</p></AskAnswer> },
  { id: 'f04', kind: 'كيف أستعمل مايكرو', forbidden: [], allowed: /(?<=\s|^)3(?=\s)/g, answer: <AskAnswer detail={<><p>افتح «المنتجات» من «أدواتي».</p><p>اضغط «إضافة منتج» واكتب اسمه وسعره.</p><Button variant="primary" onPress={() => {}}>فتح المنتجات</Button></>}><p>3 خطوات:</p></AskAnswer> },
  { id: 'f05', kind: 'معنى مصطلح', amounts: true, forbidden: [], answer: <AskAnswer basis={how()}><p>هو ما يبقى من مبيعاتك بعد طرح كل المصاريف.</p><p>مثال من أرقامك: بعت هذا الشهر بـ <Money value="434.750" />، وصرفت <Money value="180.000" />، فصافي ربحك <Money value="254.750" />.</p></AskAnswer> },
  { id: 'l04', kind: 'انتهاء الحد (شرح)', amounts: true, forbidden: [], answer: <AskAnswer basis={how()} explanation={{ state: 'unavailable', children: <AskLimit count={0} time="بعد منتصف الليل" /> }}><p>نقص ربحك <Money value="84.500" /> عن تشرين الأول.</p></AskAnswer> },
  { id: 'l05', kind: 'انتهاء الحد (استشارة)', amounts: true, forbidden: [], answer: <AskAnswer explanation={{ state: 'unavailable', children: <AskLimit count={0} time="بعد منتصف الليل" /> }} detail={<AskSection layout="list"><ObjectRow leading={false} label="لديك الآن" value={<Money value="2271.750" fils="small" />} onPress={() => {}} /></AskSection>}><p>هذه أرقام مشروعك التي تفيد قرارك:</p></AskAnswer> },
];

/** كلمة قائمة بلا لصق فيما قبلها أو بعدها (لا تعمل \b مع العربية). */
const hasWord = (text: string, word: string) => new RegExp(`(^|[\\s،.:؛!?»«()])${word}(?=$|[\\s،.:؛!?»«()])`, 'u').test(text);

function answerText(container: HTMLElement): string {
  const answer = container.querySelector('.mds-ask-answer') as HTMLElement;
  expect(answer).not.toBeNull();
  return (answer.textContent ?? '').replace(/[\u200e\u200f]/g, '');
}

function digitsLeft(text: string, allowed?: RegExp): string {
  let rest = text.replace(DATE, '').replace(TIME, '').replace(COUNT, '');
  if (allowed) rest = rest.replace(allowed, '');
  return rest.replace(/\D/g, '');
}

describe('AskAnswer — المبالغ مخفية (القرار 10 وتعديل الدفعة 1)', () => {
  it('يغطي كل أنواع الجواب الـ17', () => {
    const kinds = new Set(SCENES.map((s) => s.kind));
    for (const kind of ['معلومة (رقم واحد)', 'مقارنة ووقت', 'قائمة', 'نعم أو لا', 'بحث', 'سبب (شرح المساعد الذكي)', 'ماذا لو', 'صورة كاملة', 'استشارة', 'أفكار', 'اعتراض على رقم', 'تسجيل', 'تصحيح أو تراجع', 'حذف', 'كيف أستعمل مايكرو', 'معنى مصطلح', 'قلق']) {
      expect(kinds.has(kind), kind).toBe(true);
    }
  });

  for (const scene of SCENES) {
    it(`${scene.id} (${scene.kind}): لا رقم ظاهر ولا كلمة مكشوفة`, () => {
      const { container } = render(<AmountVisibilityProvider hidden>{scene.answer}</AmountVisibilityProvider>);
      const text = answerText(container);
      // 1) كل عقدة Money نقط، ولا رقم في الجواب كله إلا موعداً أو عدداً مباحاً
      for (const money of container.querySelectorAll('.mds-money')) {
        expect(money.textContent ?? '', `Money: ${money.textContent ?? ''}`).not.toMatch(/\d/);
      }
      expect(digitsLeft(text, scene.allowed), `digits in: ${text}`).toBe('');
      // 2) لا كلمة مما يكشف الجواب
      for (const word of scene.forbidden) {
        expect(hasWord(text, word), `«${word}» in: ${text}`).toBe(false);
      }
    });
  }

  // الشاهد: كل مشهد فيه مبلغ يُظهر رقماً حين تظهر المبالغ — فنجاح «لا رقم»
  // في الوضع المخفي حقيقي، لا لأن المكوّن لا يرسم شيئاً.
  for (const scene of SCENES.filter((s) => s.amounts)) {
    it(`${scene.id} (${scene.kind}): الشاهد — رقم يظهر حين تظهر المبالغ`, () => {
      const { container } = render(scene.answer);
      expect(digitsLeft(answerText(container), scene.allowed)).not.toBe('');
    });
  }
});
