/**
 * tool-row.tsx — جناح صف الأدوات في مختبر الأجنحة (micro-r3-2/1-orders
 * §1 + micro-r3-2/3-market §1.3، القرارات 87–90 — دفعة 0.21.0).
 * صف واحد للتقويم والقائمة (المكان والمقاس والترتيب نفسه، وزر واحد
 * يتغير)، وصف السوق بالتركيب نفسه. كل عينة تفاعلية تملك حالة حقيقية.
 * المكوّن في المكتبة والمختبر فقط — لا يظهر في المحاكاة قبل نشر 0.20.0.
 */
import { useState } from 'react';
import {
  ToolRow,
  IconButton,
  SegmentedControl,
  ArrowNextIcon,
  ArrowPrevIcon,
  PlusIcon,
  CategoryStoreIcon,
  ViewListIcon,
  CalendarIcon,
  MapPinIcon,
  SaveIcon,
  ListingsIcon,
  ExpandIcon,
  Sheet,
  ObjectRow,
  SelectedIcon,
  t,
} from '@micro/ds';
import type { DomainSection } from './index';
import { IsolatedText } from '@micro/ds';

/** صف «الطلبات»: التبديل حي بين الوضعين — المكان والمقاس والترتيب
 *  نفسهما، وأيقونة التبديل وحدها تتغير («اعرض كقائمة» في التقويم،
 *  و«اعرض كتقويم» في القائمة — §1). الشهر بالصيغة الرقمية «11/2026»
 *  كما في المرجع design-kit/6-orders O01 (لا اسم الشهر). */
function OrdersToolRowGarden() {
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  // الشهر حي بين 11 و12 (السهمان ينقلان الشهر — §1) بصيغة رقم/سنة.
  const [month, setMonth] = useState(11);
  const monthText = `${month}/2026`;
  return (
    <div>
      {/* جولة 0.20.0 (ds-states): أزرار lab-chip الخام بلا شكل ضغط قط —
          مفتاح الوضع صار SegmentedControl المكتبة نفسها بحالتها الحيتين. */}
      <div className="lab-row">
        <SegmentedControl
          label={t('toolRow.viewMode')}
          leading={[
            { value: 'calendar', label: t('toolRow.calendarMode') },
            { value: 'list', label: t('toolRow.listMode') },
          ]}
          value={view}
          onChange={(next) => setView(next === 'list' ? 'list' : 'calendar')}
        />
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">
          {view === 'calendar' ? t('toolRow.calendarMode') : t('toolRow.listMode')}
        </span>
        <div className="lab-tool-row-stage lab-tool-row-stage--orders" data-ds-check="tool-row">
          <ToolRow
            aria-label={t('toolRow.group')}
            start={
              <>
                {/* R1/5 وMICRO-R7 ‏2/09: «اليمين هو التالي، واليسار هو
                    السابق، في كل مكان»، بسهم له ذيل لا يُعكس — كما في
                    PeriodSwitcher وWeekStrip. كان العينة تعكسهما بسهام
                    caret بلا ذيل. */}
                <IconButton
                  label={t('period.srMonthNext')}
                  onPress={() => setMonth((m) => Math.min(12, m + 1))}
                >
                  <ArrowNextIcon />
                </IconButton>
                {/* المرجع .mo: عرض أدنى 64 (رمز size.tool-row-month-min)
                    وتوسيط ولا التفاف — والنوع tool-row-month (600 بخط
                    العرض 16/24) نسخ حرفي من المرجع. الأرقام معزولة
                    (فحص 21: صيغة شهر/سنة).
                    البند 211: صنف المختبر لا يبدأ بـmds- — الشكل مرسوم في
                    المختبر لا في المكتبة. */}
                <span className="mds-type-tool-row-month lab-tool-row-month">
                  {IsolatedText({ text: monthText })}
                </span>
                <IconButton
                  label={t('period.srMonthPrev')}
                  onPress={() => setMonth((m) => Math.max(11, m - 1))}
                >
                  <ArrowPrevIcon />
                </IconButton>
              </>
            }
            tools={[
              <IconButton
                key="add"
                variant="primary"
                label={t('toolRow.addOrder')}
                onPress={() => {}}
              >
                <PlusIcon size={20} />
              </IconButton>,
              <IconButton
                key="products"
                variant="secondary"
                label={t('toolRow.products')}
                onPress={() => {}}
              >
                <CategoryStoreIcon size={20} />
              </IconButton>,
            ]}
            end={[
              <IconButton
                key="toggle"
                variant="secondary"
                label={view === 'calendar' ? t('orders.showAsList') : t('orders.showAsCalendar')}
                onPress={() => setView(view === 'calendar' ? 'list' : 'calendar')}
              >
                {view === 'calendar' ? <ViewListIcon size={20} /> : <CalendarIcon size={20} />}
              </IconButton>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/** صف السوق (§1.3): المكان في البداية («كل الأردن» مع `map-pin` وسهم)،
 *  ومن النهاية المحفوظة ثم إعلاناتي وعليها العدد ثم «+» الممتلئ —
 *  المقاسات نفسها: لمس 48 وظاهر 40. */
function MarketToolRowGarden() {
  const [ads, setAds] = useState(3);
  // جولة الإصلاح (1/1/2027، ds-lab-live): زر المكان حيّ — يفتح ورقة اختيار
  // الأماكن (المرجع §1.3: «كل الأردن» بخريطة وسهم تفتح قائمة)، والاختيار
  // يغيّر كلمة المكان. كان زراً بلا فعل فعدّته البوابة ضغطة خاملة.
  const [location, setLocation] = useState('كل الأردن');
  const [locationSheet, setLocationSheet] = useState(false);
  return (
    <div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">{t('toolRow.marketRow')}</span>
        <div className="lab-tool-row-stage" data-ds-check="tool-row-market">
          <ToolRow
            aria-label={t('toolRow.marketGroup')}
            start={
              <button
                type="button"
                className="lab-tool-row-location"
                aria-haspopup="dialog"
                aria-expanded={locationSheet}
                onClick={() => setLocationSheet(true)}
              >
                <MapPinIcon size={20} />
                <span>{location}</span>
                <ExpandIcon size={14} />
              </button>
            }
            end={[
              // D9 (جولة الإصلاح): الحفظ إشارة مرجعية، لا قلب.
              <IconButton
                key="saved"
                variant="secondary"
                label={t('toolRow.saved')}
                onPress={() => {}}
              >
                <SaveIcon size={20} weight="fill" />
              </IconButton>,
              <IconButton
                key="ads"
                variant="secondary"
                label={t('toolRow.myAds')}
                onPress={() => setAds((n) => n + 1)}
              >
                <ListingsIcon size={20} />
                {ads > 0 ? (
                  <span className="lab-tool-row-ads-count" aria-hidden="true">{ads}</span>
                ) : null}
              </IconButton>,
              <IconButton
                key="add"
                variant="primary"
                label={t('toolRow.addOrder')}
                onPress={() => {}}
              >
                <PlusIcon size={20} />
              </IconButton>,
            ]}
          />
          {locationSheet ? (
            <Sheet title="المكان" label="المكان" variant="choice" onDismiss={() => setLocationSheet(false)}>
              {['كل الأردن', 'عمّان', 'الزرقاء', 'إربد'].map((place) => (
                <ObjectRow
                  key={place}
                  label={place}
                  density="tight"
                  selected={place === location}
                  trailingBeside
                  trailing={place === location ? <SelectedIcon size={20} /> : undefined}
                  onPress={() => {
                    setLocation(place);
                    setLocationSheet(false);
                  }}
                />
              ))}
            </Sheet>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** البند 211: قسم واحد لصف الأدوات — عينتا الطلبات والسوق معاً (كان
 * «tool-row-market» قسماً بلا مجلد مكوّن في ds-registry، وأصناف المختبر
 * المرسومة يدوياً لا تبدأ بـmds-). */
function ToolRowGarden() {
  return (
    <>
      <OrdersToolRowGarden />
      <MarketToolRowGarden />
    </>
  );
}

export const toolRowSections: DomainSection[] = [
  { id: 'tool-row', name: 'ToolRow — صف الأدوات', content: <ToolRowGarden /> },
];
