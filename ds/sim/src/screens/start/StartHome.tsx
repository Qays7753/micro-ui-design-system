/**
 * StartHome.tsx — شاشة J07 «من أين تحب أن تبدأ؟»: أول شاشة صاحب
 * مشروع — نهاية رحلة الدخول (نموذج design-kit/2-start J07).
 *
 * جولة MICRO-R8 (عقد الوكيل الأول): الشاشة مستخرجة من StartFlow.tsx
 * كما هي — الشريط الزخرفي (قائمة/«مشروعي الآن»/اسأل/إشعارات)
 * والبطاقات الأربع برسومها وبطاقة «كم معك الآن؟» والتبويبات — و
 * StartFlow يستعملها، فلا يتغير شيء ظاهر في رحلة الدخول.
 *
 * الصورتان:
 * - الشاشة كاملة (الافتراضي): قشرة رحلة الدخول (StartShell) + الشريط
 *   الزخرفي + المحتوى + شريط التبويبات — كما كانت في StartFlow.tsx.
 * - `embedded` (MICRO-R8 1/4-new-project: «شاشة البداية موجودة كما هي
 *   وتنتقل داخل «مشروعي الآن» بالشريط العلوي العادي»): المحتوى وحده
 *   بلا الشريط الزخرفي ولا قشرة الرحلة ولا التبويبات — الشاشة المضيفة
 *   (مشروعي الآن عند الثاني) عندها شريطها وتبويباتها الحقيقية.
 *
 * لا مكوّن جديد ولا رسم جديد: كل شيء من @micro/ds ومن رسوم النموذج،
 * والأصناف من StartFlow.css كما كانت.
 */
import {
  Button,
  AskSymbolIcon,
  MenuIcon,
  NavDeliveryIcon,
  NavFinanceIcon,
  NavMarketIcon,
  NavOrdersIcon,
  NavTodayIcon,
  NotificationsIcon,
  TabBar,
  TabBarTab,
} from '@micro/ds';
import './StartFlow.css';
import { START_TEXTS } from './startTexts';
import { StartShell } from './StartShell';
import tileAsk from './art/tile-ask.svg?raw';
import tileDelivery from './art/tile-delivery.svg?raw';
import tileMarket from './art/tile-market.svg?raw';
import tileOrder from './art/tile-order.svg?raw';

/* رسوم بطاقات J07 الأربع من ملفات النموذج. */
const TILE_ART: Record<'orders' | 'market' | 'delivery' | 'ask', string> = {
  orders: tileOrder,
  market: tileMarket,
  delivery: tileDelivery,
  ask: tileAsk,
};

/** أماكن البطاقات والتبويبات في المحاكاة (دور المالك). «money»:
 *  زر «اكتبه» في بطاقة «كم معك الآن؟» — يفتح «كم معك الآن؟» في
 *  «المالية» (DIAGNOSIS 259 — لا مكان الطلبات). */
export type StartHomePlace = 'orders' | 'market' | 'delivery' | 'ask' | 'money';

export function StartHome({
  projectName,
  onEnter,
  onExit = () => undefined,
  embedded = false,
}: {
  /** اسم المشروع — عنوان الشاشة: ما كتبه المستخدم في J06 أو قيمته
   *  الأولى. في الرحلة h1 (عنوان الصفحة)، وداخل «مشروعي الآن» h2
   *  (الصفحة تحمل h1 الشريط أصلاً — DIAGNOSIS 259). */
  projectName: string;
  /** بطاقة أو تبويب: يفتح مكانه في المحاكاة (دور المالك). */
  onEnter: (place: StartHomePlace) => void;
  /** زر «تجاوز» في قشرة رحلة الدخول (لا يظهر في هذه الشاشة —
   *  للقشرة وحدها). */
  onExit?: () => void;
  /** المحتوى وحده لعرضه داخل «مشروعي الآن» بالشريط العلوي العادي. */
  embedded?: boolean;
}) {
  const body = (
    <div className="sim-start-body">
      {embedded ? <h2 className="sim-start-title">{projectName}</h2> : <h1 className="sim-start-title">{projectName}</h1>}
      <p className="sim-start-sub">{START_TEXTS.firstOpen.line}</p>
      {/* أربع بطاقات 172 في صفين برسوماتها، بلا مربعات
          اختيار — كل واحدة تفتح مكانها في المحاكاة. */}
      <div className="sim-start-j07-tiles">
        {START_TEXTS.firstOpen.tiles.map((t) => (
          <button
            key={t.label}
            type="button"
            className="sim-start-j07-tile"
            onClick={() => onEnter(t.at)}
          >
            {/* رسوم البطاقة من ملفات النموذج (60px) —
                لا emoji. */}
            <span
              className="sim-start-j07-tile-art"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: TILE_ART[t.at] }}
            />
            {/* عنوان البطاقة في سطر واحد ثم سطرها. */}
            <span>
              <span className="sim-start-j07-tile-title">{t.label}</span>
              <span className="sim-start-card-line">{t.line}</span>
            </span>
          </button>
        ))}
      </div>
      {/* بطاقة «كم معك الآن؟» مع زر «اكتبه». */}
      <div className="sim-start-j07-amount">
        <span>
          <span className="sim-start-j07-amount-title">
            {START_TEXTS.firstOpen.amountTitle}
          </span>
          <span className="sim-start-j07-amount-line">
            {START_TEXTS.firstOpen.amountLine}
          </span>
        </span>
        {/* «اكتبه» يفتح «كم معك الآن؟» في «المالية» (DIAGNOSIS 259):
            مكانه 'money' لا 'orders' كملاطة «سجّل أول طلب». */}
        <Button variant="text" onPress={() => onEnter('money')}>
          {START_TEXTS.firstOpen.amountAction}
        </Button>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="sim-start-j07 sim-start-j07--embedded">{body}</div>
    );
  }

  return (
    /* النموذج J07: بلا حشوة على الجسم — الرمادي من أعلى
       الشاشة وبعرضها كله، والشريط السفلي بعرضها. */
    <StartShell onExit={onExit} screen="firstOpen" bare scroll>
      <div className="sim-start-j07">
        {/* الشريط العلوي: 44 فوق (safe-area) ثم صف 56:
            قائمة (44) + «مشروعي الآن» (600) + اسأل (44) +
            إشعارات (44). */}
        <div className="sim-start-j07-bar">
          {/* الشريط بمكوّناته كما في النموذج: قائمة (MenuIcon)
           * والاسم وشعار مايكرو في المنتصف واسأل (Sparkle)
           * وإشعارات (NotificationsIcon). */}
          <span className="sim-start-j07-icon" aria-hidden="true">
            <MenuIcon />
          </span>
          <span className="sim-start-j07-bar-title">مشروعي الآن</span>
          <span className="sim-start-j07-icon" role="img" aria-label="اسأل مايكرو">
            <AskSymbolIcon />
          </span>
          <span className="sim-start-j07-icon" aria-hidden="true">
            <NotificationsIcon />
          </span>
        </div>
        {body}
        {/* التبويب المختار «مشروعي الآن» (الأول في الترتيب
            البديل للمالية). */}
        <TabBar value={2} onChange={() => undefined}>
          <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => onEnter('orders')} />
          <TabBarTab label="الطلبات" icon={NavOrdersIcon} onPress={() => onEnter('orders')} />
          <TabBarTab label="مشروعي الآن" icon={NavTodayIcon} selected onPress={() => undefined} />
          <TabBarTab label="التوصيل" icon={NavDeliveryIcon} onPress={() => onEnter('delivery')} />
          <TabBarTab label="السوق" icon={NavMarketIcon} onPress={() => onEnter('market')} />
        </TabBar>
      </div>
    </StartShell>
  );
}
