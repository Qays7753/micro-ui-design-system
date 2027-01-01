/* اسأل مايكرو 2 — كل نوع جواب، والحالات الخاصة، والأعطال (ASK-2 §2،
 * docs/design-system/micro-ask-2/1/MAP.md). كل عيّنة تحمل `data-ask2`
 * برقم صورة النموذج (states/<id>-360.html) فتُقاس بها على 360.
 * الجمل أمثلة على الصياغة كما في النموذج؛ النصوص الثابتة من TEXTS.md. */
import { useState } from 'react';
import {
  AskAnswer, AskComputedResult, AskDraftCard, AskLimit, AskNavResult, AskPoints, AskReplies, AskSection,
  AskUserMessage, Button, Money, ObjectCard, ObjectRow, OpExpenseIcon, StepList, Surface, Well, t,
} from '@micro/ds';
import { usePressLog } from '../press-log';

type SceneProps = { id: string; label: string; children: React.ReactNode };

function Scene({ id, label, children }: SceneProps) {
  return (
    <div className="lab-row lab-row--full" data-ask2={id}>
      <span className="lab-label">{label} · صورة {id}</span>
      {children}
    </div>
  );
}

const ITEMS = {
  caption: 'من 01/11 إلى 27/11',
  lines: [{ rows: [{ mode: 'item', label: 'المبيعات', amount: { value: '434.750' } }, { mode: 'item', label: 'ناقص المصاريف', amount: { value: '180.000' } }, { mode: 'total', label: 'الربح', amount: { value: '254.750' } }] }],
  rows: [<span key="1">توزيعة عرس، عصاريات وشموع</span>, <span key="2">طحين وعبوات كونكريت</span>, <span key="3">شمعة معطرة، قارورة كونكريت</span>],
  count: 36,
  onMore: () => {},
  incomplete: [
    { label: 'فاتورة الكهرباء', caption: 'لا مصروف لها هذا الشهر، وكانت مسجّلة كل شهر قبله.' },
    { label: 'طلب 1221', caption: 'سُلّم، ولا سعر له.' },
  ],
} as const;

function How(label: string, onLog: (s: string) => void) {
  return <AskComputedResult variant="link" label={label} value="254.750" trailing="د" items={{ ...ITEMS, onMore: () => onLog('عرض الكل') }} />;
}

const DEBTORS = [
  { label: 'سلمى الحوراني', caption: 'منذ 7 أيام', value: '107.500' },
  { label: 'محل النور للهدايا', caption: 'منذ 5 أيام', value: '45.000' },
  { label: 'رنا العبادي', caption: 'منذ 4 أيام', value: '32.000' },
  { label: 'ليث الشوبكي', caption: 'منذ 3 أيام', value: '18.500' },
  { label: 'هدى الطراونة', caption: 'منذ يومين', value: '12.000' },
] as const;

/** الأنواع الـ17 (ASK-2 §2). */
export function Ask2KindsGarden() {
  const [, log] = usePressLog('اسأل 2');
  return (
    <div>
      <Scene id="a01" label="1 معلومة">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer basis={How('ربحك هذا الشهر', log)}>
          <p>ربحك هذا الشهر <Money value="254.750" />، وهذا أقل من تشرين الأول بـ <Money value="84.500" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a08" label="2 مقارنة ووقت">
        <AskUserMessage label="قارن ربحي بالشهر الماضي" />
        <AskAnswer basis={How('ربحك هذا الشهر', log)} detail={<AskSection layout="pair" caption="حتى اليوم"><Well><span className="mds-type-caption">تشرين الأول</span><Money value="339.250" size="lg" /></Well><Well><span className="mds-type-caption">تشرين الثاني حتى اليوم</span><Money value="254.750" size="lg" /></Well></AskSection>}>
          <p>ربحك هذا الشهر أقل بـ <Money value="84.500" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a10" label="3 قائمة">
        <AskUserMessage label="ممن أحصّل أولاً؟" />
        <AskAnswer basis={How('ما عليك', log)} detail={<><Button variant="primary" onPress={() => log('تسجيل تحصيل')}>تسجيل تحصيل</Button><AskSection layout="list" more={{ label: 'عرض الكل (8)', onPress: () => log('عرض الكل') }}><Surface density="list">{DEBTORS.map((d) => <ObjectRow key={d.label} label={d.label} caption={d.caption} value={<Money value={d.value} direction="in" />} onPress={() => log(d.label)} />)}</Surface></AskSection></>}>
          <p>ابدأ بخالد الزعبي: عليه <Money value="25.000" direction="in" /> منذ أسبوعين، وهو الأقدم.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a03" label="4 نعم أو لا">
        <AskUserMessage label="هل يكفي ما لدي لدفعات هذا الشهر؟" />
        <AskAnswer basis={How('الأرقام في هذا الجواب', log)}>
          <p>نعم. لديك الآن <Money value="2271.750" />، ودفعاتك القادمة حتى آخر الشهر <Money value="233.500" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="d01" label="5 بحث">
        <AskUserMessage label="أين وصل طلب رنا؟" />
        <AskAnswer detail={<AskNavResult label="توزيعة عصارية، عبوة كونكريت" status={{ label: 'قيد التجهيز', tone: 'info' }} openLabel="فتح الطلب" onPress={() => log('فتح الطلب')}><ObjectCard label="توزيعة عصارية، عبوة كونكريت" caption="رنا العبادي، طلب 1226، بقي عليها" value={30} /></AskNavResult>}>
          <p>طلب رنا العبادي قيد التجهيز، وموعد تسليمه اليوم 4:00 م.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c01" label="6 سبب">
        <AskUserMessage label="لماذا نقص ربحي؟" />
        <AskAnswer basis={How('ربحك هذا الشهر', log)} detail={<AskPoints label="أسباب النقص" items={[
          { label: 'المواد', value: <Money value="61.000" />, caption: <>زادت من <Money value="40.000" /> إلى <Money value="101.000" />.</> },
          { label: 'الإعلانات', value: <Money value="18.500" />, caption: <>زادت من <Money value="20.500" /> إلى <Money value="39.000" />.</> },
          { label: 'المبيعات', value: <Money value="5.000" />, caption: <>نقصت من <Money value="439.750" /> إلى <Money value="434.750" />.</> },
        ]} />}>
          <p>نقص ربحك <Money value="84.500" /> عن تشرين الأول، وأكثره من المواد.</p>
        </AskAnswer>
      </Scene>
      <Scene id="e04" label="7 ماذا لو">
        <AskUserMessage label="ماذا لو زاد إيجار المحل 50 ديناراً؟" />
        <AskAnswer detail={<AskComputedResult variant="big" label="ربحك بعد الزيادة" value="204.750" trailing="د" items={{ ...ITEMS, caption: 'على أساس ربح هذا الشهر حتى 27/11' }} />}>
          <p>يبقى مشروعك رابحاً، لكن ربحك يقل بهذا المبلغ كل شهر.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a12" label="8 صورة كاملة">
        <AskUserMessage label="كيف وضع مشروعي؟" />
        <AskAnswer detail={<><AskSection><Surface density="list">
          <ObjectRow label="لديك الآن" value={<Money value="2271.750" />} onPress={() => log('لديك الآن')} />
          <ObjectRow label="المستحقات" value={<Money value="257.500" direction="in" />} onPress={() => log('المستحقات')} />
          <ObjectRow label="الالتزامات" value={<Money value="1472.000" direction="out" />} onPress={() => log('الالتزامات')} />
          <ObjectRow label="ربح هذا الشهر" value={<Money value="254.750" />} onPress={() => log('الربح')} />
        </Surface></AskSection><Button variant="primary" onPress={() => log('فتح الدفعة المتأخرة')}>فتح الدفعة المتأخرة</Button></>}>
          <p>وضعك جيد: ما لديك يغطي ما عليك. لكن دفعة واحدة فات موعدها.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c02" label="9 استشارة (يسأل قبلها)">
        <AskUserMessage label="هل أشتري فرناً جديداً؟" />
        <AskAnswer detail={<AskReplies options={['أقل من 500 دينار', 'من 500 إلى 1,500', 'أكثر من 1,500', 'لا أعرف']} onPress={(o) => log(o)} />}>
          <p>قبل أن أنصحك، سؤالان. كم ثمن الفرن تقريباً؟</p>
        </AskAnswer>
      </Scene>
      <Scene id="c05" label="10 أفكار">
        <AskUserMessage label="كيف أزيد ربحي؟" />
        <AskAnswer variant="opinion" detail={<AskPoints label="أفكار" items={[
          { label: 'ارفع سعر «توزيعة العرس» قليلاً', caption: <>السبب: تكلفتها زادت <Money value="0.350" /> للحبة.</>, action: { label: 'تجربة السعر', onPress: () => log('تجربة السعر') } },
          { label: 'ابدأ بتحصيل ما تأخر', caption: <>السبب: لك عند خالد الزعبي <Money value="25.000" direction="in" />.</>, action: { label: 'فتح المستحقات', onPress: () => log('فتح المستحقات') } },
          { label: 'أوقف الإعلان الأسبوع القادم', caption: <>السبب: كلّفك <Money value="39.000" /> ولم تزد المبيعات معه.</> },
        ]} />}>
          <p>3 أفكار من أرقام مشروعك، أسهلها أولاً:</p>
        </AskAnswer>
      </Scene>
      <Scene id="a13" label="11 متابعة">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer basis={How('ربحك هذا الشهر', log)}><p>ربحك هذا الشهر <Money value="254.750" />.</p></AskAnswer>
        <AskUserMessage label="والشهر الماضي؟" />
        <AskAnswer basis={How('ربحك في تشرين الأول', log)}><p>ربحت في تشرين الأول <Money value="339.250" />.</p></AskAnswer>
      </Scene>
      <Scene id="e01" label="12 اعتراض على رقم">
        <AskUserMessage label="ربحي أكثر من هذا، الرقم خطأ" />
        <AskAnswer detail={<AskComputedResult variant="open" label="ربحك هذا الشهر" value="254.750" items={{ ...ITEMS, onMore: () => log('عرض الكل') }} />}>
          <p>هذا حساب الرقم وعملياته. قد ينقصه تسجيلان.</p>
        </AskAnswer>
      </Scene>
      <Scene id="f01" label="13 تسجيل">
        <AskUserMessage label="سجّل مصروف 12 ديناراً للتغليف" />
        <AskAnswer>
          <p>راجع المصروف، ثم أكّده.</p>
          <AskDraftCard title="تسجيل مصروف" icon={<OpExpenseIcon size={20} />} value="12.000" rows={[{ label: 'النوع', value: 'تغليف' }, { label: 'من', value: 'النقد' }, { label: 'التاريخ', value: 'اليوم' }]} onPress={() => log('تأكيد')} onEdit={() => log('تعديل')} onCancel={() => log('إلغاء')} />
        </AskAnswer>
      </Scene>
      <Scene id="f02" label="14 تصحيح أو تراجع">
        <AskUserMessage label="تراجع عن آخر مصروف" />
        <AskAnswer>
          <p>تراجعت عن المصروف، وعاد المبلغ إلى النقد.</p>
          <AskDraftCard title="تسجيل مصروف" icon={<OpExpenseIcon size={20} />} value="12.000" state="undone" onPress={() => log('فتح الحركة')} />
        </AskAnswer>
      </Scene>
      <Scene id="f03" label="15 حذف">
        <AskUserMessage label="احذف طلب رنا" />
        <AskAnswer detail={<AskNavResult label="توزيعة عصارية، عبوة كونكريت" status={{ label: 'قيد التجهيز', tone: 'info' }} onPress={() => log('فتح الطلب')}><ObjectCard label="توزيعة عصارية، عبوة كونكريت" caption="رنا العبادي، طلب 1226" value={30} /></AskNavResult>}>
          <p>الحذف من صفحة الطلب نفسه، لأنه لا يمكن التراجع عنه.</p>
        </AskAnswer>
      </Scene>
      <Scene id="f04" label="16 كيف أستعمل مايكرو">
        <AskUserMessage label="كيف أضيف منتجاً؟" />
        <AskAnswer detail={<><StepList label="خطوات إضافة منتج" items={[{ label: 'افتح «المنتجات» من «أدواتي»' }, { label: 'اضغط «إضافة منتج» واكتب اسمه وسعره' }, { label: 'أضف تكلفته ليُحسب ربحك منه' }]} /><Button variant="primary" onPress={() => log('فتح المنتجات')}>فتح المنتجات</Button></>}>
          <p>3 خطوات:</p>
        </AskAnswer>
      </Scene>
      <Scene id="f05" label="17 معنى مصطلح">
        <AskUserMessage label="ما معنى صافي الربح؟" />
        <AskAnswer basis={How('ربحك هذا الشهر', log)}>
          <p>هو ما يبقى من مبيعاتك بعد طرح كل المصاريف.</p>
          <p>مثال من أرقامك: بعت هذا الشهر بـ <Money value="434.750" direction="in" />، وصرفت <Money value="180.000" direction="out" />، فصافي ربحك <Money value="254.750" />.</p>
        </AskAnswer>
      </Scene>
    </div>
  );
}

/** الحالات الخاصة التسع (ASK-2 §2) والمبالغ مخفية (القرار 10). */
export function Ask2SpecialGarden() {
  const [, log] = usePressLog('اسأل 2');
  return (
    <div>
      <Scene id="g01" label="غير واضح">
        <AskUserMessage label="كم المجموع؟" />
        <AskAnswer detail={<AskReplies options={['المبيعات', 'المصاريف', 'المستحقات', 'ما لديك الآن']} onPress={(o) => log(o)} />}><p>أي مجموع تقصد؟</p></AskAnswer>
      </Scene>
      <Scene id="g02" label="أكثر من سؤال">
        <AskUserMessage label="كم ربحت هذا الشهر، وما طلبات اليوم؟" />
        <AskAnswer basis={How('ربحك هذا الشهر', log)} detail={<>
          <AskSection label="ربح هذا الشهر"><p className="mds-type-body">ربحك هذا الشهر <Money value="254.750" />، وهذا أقل بـ <Money value="84.500" /> عن الشهر الماضي.</p></AskSection>
          <AskSection label="طلبات اليوم" more={{ label: 'عرض الكل (13)', onPress: () => log('عرض الكل') }}><Surface density="list">
            <ObjectRow label="توزيعة عصارية" caption="رنا العبادي" onPress={() => log('توزيعة عصارية')} />
            <ObjectRow label="شمعة معطرة" caption="سلمى الحوراني" onPress={() => log('شمعة معطرة')} />
          </Surface></AskSection>
        </>}>
          <p>سؤالان، وهذا جوابهما:</p>
        </AskAnswer>
      </Scene>
      <Scene id="c06" label="بيانات ناقصة (يسمح برأي)">
        <AskUserMessage label="هل أرفع أسعاري؟" />
        <AskAnswer variant="opinion" detail={<Button variant="secondary" onPress={() => log('إضافة التكلفة')}>إضافة التكلفة</Button>} explanation={{ state: 'ready', children: (
          <>
            <p>ارفع سعر منتجين، واترك الباقي كما هو.</p>
            <AskPoints label="أسباب الرأي" items={[
{ label: 'توزيعة العرس', value: <>ربح <Money value="0.350" /></>, caption: 'أقل ربح للحبة بين منتجاتك، وهي أكثرها طلباً.' },
{ label: 'صينية تقديم', value: <>ربح <Money value="0.420" /></>, caption: <>تكلفتها زادت <Money value="0.100" /> هذا الشهر.</> },
            ]} />
          </>
        ) }}>
          <p>تنقصني تكلفة 3 منتجات من 9، فالرأي عن 6 منتجات فقط.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c07" label="بيانات ناقصة (تمنع الرأي)">
        <AskUserMessage label="هل أبيع بالتقسيط؟" />
        <AskAnswer detail={<Button variant="secondary" onPress={() => log('إضافة التكلفة')}>إضافة التكلفة</Button>}>
          <p>لا أستطيع أن أبدي رأياً بعد، لأن منتجاتك مسجّلة بلا تكلفة. أضف تكلفة منتج واحد على الأقل، ثم أكمل.</p>
        </AskAnswer>
      </Scene>
      <Scene id="g03" label="لا بيانات بعد">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer detail={<Button variant="primary" onPress={() => log('تسجيل بيع')}>تسجيل بيع</Button>}>
          <p>لا أعرف ربحك بعد، لأنك لم تسجّل أي عملية. سجّل أول بيع، وسيظهر ربحك هنا.</p>
        </AskAnswer>
      </Scene>
      <Scene id="g04" label="شيء لا يتابعه مايكرو">
        <AskUserMessage label="كم زائراً شاهد حسابي على إنستغرام؟" />
        <AskAnswer detail={<AskReplies options={['كم صرفت على الإعلانات؟', 'هل زادت مبيعاتي مع الإعلانات؟']} onPress={(o) => log(o)} />}>
          <p>مايكرو لا يتابع حسابك على إنستغرام. أستطيع أن أجيبك عن:</p>
        </AskAnswer>
      </Scene>
      <Scene id="g05" label="توقع">
        <AskUserMessage label="كم سأربح الشهر القادم؟" />
        <AskAnswer basis={How('التقدير', log)}>
          <p>تقديراً، نحو <Money value="241.167" />، إن بقي مشروعك على متوسط آخر 6 أشهر. هذا تقدير وليس وعداً.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c14" label="قرض أو ضريبة">
        <AskUserMessage label="هل آخذ قرضاً للتوسعة؟" />
        <AskAnswer detail={<AskSection><Surface density="list">
          <ObjectRow label="متوسط ربحك الشهري" caption="آخر 6 أشهر" value={<Money value="241.167" />} onPress={() => log('متوسط الربح')} />
          <ObjectRow label="دفعاتك الثابتة كل شهر" value={<Money value="233.500" direction="out" />} onPress={() => log('الدفعات')} />
          <ObjectRow label="التزامات لم تُسدد" value={<Money value="1472.000" direction="out" />} onPress={() => log('الالتزامات')} />
        </Surface></AskSection>}>
          <p>قرار القرض يحتاج مختصاً يطّلع على شروطه. هذه أرقامك التي سيسألك عنها:</p>
        </AskAnswer>
      </Scene>
      <Scene id="c15" label="قلق">
        <AskUserMessage label="أنا قلق، لا أعرف كيف سأدفع هذا الشهر" />
        <AskAnswer basis={How('الأرقام في هذا الجواب', log)} detail={<Button variant="secondary" onPress={() => log('فتح مواعيد الدفع')}>فتح مواعيد الدفع</Button>}>
          <p>أفهم قلقك. عليك حتى آخر الشهر <Money value="233.500" direction="out" />، ولديك <Money value="2271.750" />، فالمبلغ مغطى. لنبدأ بأقرب دفعة: إيجار المحل يوم 28/11.</p>
        </AskAnswer>
      </Scene>
      <Scene id="g06" label="تحية">
        <AskUserMessage label="مرحباً" />
        <AskAnswer><p>أهلاً بك. كيف أساعدك في مشروعك اليوم؟</p></AskAnswer>
      </Scene>
      <Scene id="g07" label="خارج الموضوع">
        <AskUserMessage label="من فاز في مباراة أمس؟" />
        <AskAnswer><p>هذا خارج ما أساعد فيه. أنا هنا لأرقام مشروعك وطلباتك.</p></AskAnswer>
      </Scene>
    </div>
  );
}

/** المبالغ مخفية (القرار 10، وتعديل الدفعة 1): لا كلمة تكشفها. */
export function Ask2HiddenGarden() {
  const [, log] = usePressLog('اسأل 2');
  const show = { label: t('button.showAmounts'), onPress: () => log('إظهار المبالغ') };
  return (
    <div>
      <Scene id="a04" label="مخفية: جواب نعم أو لا">
        <AskUserMessage label="هل يكفي ما لدي لدفعات هذا الشهر؟" />
        <AskAnswer detail={<Button variant="secondary" onPress={show.onPress}>{t('button.showAmounts')}</Button>}>
          <p>المبالغ مخفية، والجواب يكشفها. أظهرها لأجيبك.</p>
        </AskAnswer>
      </Scene>
      <Scene id="a07" label="مخفية: رقم واحد">
        <AskUserMessage label="كم ربحت هذا الشهر؟" />
        <AskAnswer><p>نتيجة هذا الشهر حتى اليوم <Money value="254.750" hidden />.</p></AskAnswer>
      </Scene>
      <Scene id="b08" label="مخفية: شرح">
        <AskUserMessage label="كم ربحت هذا الشهر، ولماذا نقص؟" />
        <AskAnswer><p>نتيجة هذا الشهر حتى اليوم <Money value="254.750" hidden />.</p></AskAnswer>
        <AskAnswer explanation={{ state: 'unavailable', caption: 'الشرح يحتاج إظهار المبالغ.', action: show }}>
          <p>نتيجة هذا الشهر حتى اليوم <Money value="254.750" hidden />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="c08" label="مخفية: استشارة">
        <AskUserMessage label="كيف أزيد ربحي؟" />
        <AskAnswer variant="opinion" explanation={{ state: 'unavailable', caption: 'المبالغ مخفية الآن. الرأي يُبنى على أرقامك ويذكرها، فأظهرها لأكمل.', action: show }}>
          <p>هذه أرقام مشروعك التي تفيد قرارك: <Money value="254.750" hidden />.</p>
        </AskAnswer>
      </Scene>
    </div>
  );
}

/** الأعطال الخمسة (ASK-2 §2). */
export function Ask2FailuresGarden() {
  const [, log] = usePressLog('اسأل 2');
  const [retry, setRetry] = useState(0);
  return (
    <div>
      <Scene id="b04" label="تعطّل الذكاء">
        <AskUserMessage label="كم ربحت هذا الشهر، ولماذا نقص؟" />
        <AskAnswer explanation={{ state: 'failed', onRetry: () => { log('أعد المحاولة'); setRetry((n) => n + 1); } }}>
          <p>ربحك هذا الشهر <Money value="254.750" />.</p>
        </AskAnswer>
        {retry ? <span className="lab-label">أُعيد طلب الشرح</span> : null}
      </Scene>
      <Scene id="b07" label="لا إنترنت">
        <AskUserMessage label="كم ربحت هذا الشهر، ولماذا نقص؟" />
        <AskAnswer explanation={{ state: 'unavailable', caption: 'الشرح يحتاج اتصالاً بالإنترنت.' }}>
          <p>ربحك هذا الشهر <Money value="254.750" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="b06" label="رفض الإذن">
        <AskUserMessage label="كيف أزيد ربحي؟" />
        <AskAnswer variant="opinion" explanation={{ state: 'unavailable', caption: 'الرأي يحتاج إذنك لإرسال سؤالك وما يحتاجه من أرقام مشروعك إلى المساعد الذكي.', action: { label: 'مراجعة الإذن', onPress: () => log('مراجعة الإذن') } }}>
          <p>هذه أرقام مشروعك التي تفيد قرارك: <Money value="254.750" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="l04" label="انتهى حد اليوم — رقم">
        <AskUserMessage label="كم ربحت هذا الشهر، ولماذا نقص؟" />
        <AskAnswer explanation={{ state: 'unavailable', children: <AskLimit count={0} time="بعد منتصف الليل" /> }}>
          <p>ربحك هذا الشهر <Money value="254.750" />.</p>
        </AskAnswer>
      </Scene>
      <Scene id="l05" label="انتهى حد اليوم — استشارة">
        <AskUserMessage label="كيف أزيد ربحي؟" />
        <AskAnswer variant="opinion" explanation={{ state: 'unavailable', children: <AskLimit count={0} time="بعد منتصف الليل" /> }}>
          <p>هذه أرقام مشروعك التي تفيد قرارك: <Money value="254.750" />.</p>
        </AskAnswer>
      </Scene>
    </div>
  );
}
