/**
 * SearchNext.tsx — مربع اسم الصفحة الذي يكبر ويصير بحثاً
 * (micro-r4/2-search MICRO-SEARCH-1.0، أمر المالك 27/12 الجزء 2):
 * «مربع البحث في الشريط العلوي هو عنوان الصفحة نفسه، والبحث داخل هذه
 * الصفحة وحدها».
 *
 * المعمارية (القاعدة نفسها التي بُني عليها بار SearchField القديم —
 * K1.2: المكتبة لا تحفظ شيئاً):
 * - المضيف `SearchNextHost` يُلبَس حول جسم الشاشة خلف
 *   SEARCH_NEXT_READY=false: مطفأ يرسم الشكل القائم نفسه حرفياً
 *   (ContextBarShell داخل غلاف sim-screen)، ومفتوحاً يرسم PageSearch
 *   (شريط المربع + الصفحة + التبويبات + شاشة النتائج) بجسم الشاشة
 *   عناصره — فالربط في كل شاشة سطر واحد حول الجسم.
 * - الكلمة المعتمدة تبقى في المخزن (ui.search عبر ui/searchApply —
 *   المسار القائم نفسه: الشاشات تفلتر محتواها بها اليوم، فتصير
 *   «بعد البحث» فقرة §7 بلا تعديل في جسم أي شاشة).
 * - الفتح والإلغاء يقرآن ui.searchOpen (المخزن): SimTabBar يخفي نفسه
 *   حينها (عقد قائم)، وزر الرجوع في الهاتف يغلقه (ui/back يصفّره في
 *   الموزّع) — «إلغاء ما كُتب، والرجوع إلى الشاشة كما كانت، بموضع
 *   تمريرها» (§3): الصفحة تبقى مركّبة inert فموضعها لا يُفقد.
 * - النتائج من سجلّ barSearch نفسه (21.1 لكل شاشة) + الأقسام والموردون
 *   في السوق، والمطابقة بتطبيع micro-r4 (أ إ آ ا، وة ه، وى ي، بلا
 *   تشكيل، والرقمان متكافئان — normalizeMarketText).
 * - الحالات (§6): قبل الكتابة (بحثت عنه + الأقسام في السوق)، وأثناء
 *   الكتابة (بعد 250 من آخر حرف — هيكل ثلاثة صفوف حتى ذلك الحين)،
 *   وبلا نتائج، وبلا إنترنت، والزائر (placement="below" بGuestBar
 *   — §8: الصعود 60 إلى مكان الشريط).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  AskButton,
  Button,
  ClockIcon,
  GoogleSignInSlot,
  IconButton,
  MenuIcon,
  MicroLogo,
  NavDeliveryIcon,
  NavFinanceIcon,
  NavOrdersIcon,
  NotificationsIcon,
  ObjectRow,
  PageSearch,
  Skeleton,
  Surface,
  getToken,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import type { SimAction } from '../../state/types';
import { SEARCH_NEXT_READY, NOTIFY_ORDERS_NEXT_READY } from '../../state/featureFlags';
import { ContextBarShell, simBarSearchItems } from '../parts';
import {
  clearRecentSearches,
  loadRecentSearches,
  pushRecentSearch,
  removeRecentSearch,
  type BarSearchItem,
} from '../barSearch';
import { normalizeMarketText } from '../market/marketParts';
import { askMarkRef, guestMarkRef } from '../../motion/logoRefs';
import { todayISO } from '../../state/clock';
import { BarLogo } from '../../shell/BarLogo';
import { askVoiceLongPress } from '../../ask/voice';
import { HOME_CATEGORY_ORDER, MARKET_CATEGORIES, marketCategoryById } from '../../data/marketCategories';
import type { Screen } from '../../state/types';

/* ── ما تقوله كل صفحة في الحقل الفارغ (§0 عمود «تكتب مثلاً») ─────────── */

interface PageSpec {
  /** اسم الصفحة في المربع: «المالية». */
  barName: string;
  /** سطر الحقل الفارغ: «اسم، أو تصنيف، أو صندوق». */
  hint: string;
  /** أسماء العدد في شارة الكلمة المعتمدة (§7: «إعلانان»). */
  one: string;
  two: string;
  many: string;
  /** صور العدد الأربع (CNT عند النموذج) — اختيارية عند المضيف القديم. */
  counts?: CountForms;
}

interface CountForms {
  one: string;
  two: string;
  few: string;
  many: string;
}

const PAGE_SPECS: Partial<Record<Screen, PageSpec>> = {
  /* HINT بكلمات النموذج حرفياً (MICRO-SEARCH-1.0 HINT) والأعداد بأربع
   * صورها (CNT عند النموذج: الواحد والاثنان و3–10 و11+). */
  finance: { barName: 'المالية', hint: 'الاسم، أو التصنيف، أو الصندوق.', one: 'نتيجة', two: 'نتيجتان', many: 'نتائج', counts: { one: 'نتيجة واحدة', two: 'نتيجتان', few: 'نتائج', many: 'نتيجة' } },
  orders: { barName: 'الطلبات', hint: 'اسم المنتج، أو الزبون، أو رقم الطلب.', one: 'طلب', two: 'طلبان', many: 'طلبات', counts: { one: 'طلب واحد', two: 'طلبان', few: 'طلبات', many: 'طلباً' } },
  today: { barName: 'مشروعي الآن', hint: 'أي شيء ظاهر في يومك.', one: 'نتيجة', two: 'نتيجتان', many: 'نتائج', counts: { one: 'نتيجة واحدة', two: 'نتيجتان', few: 'نتائج', many: 'نتيجة' } },
  delivery: { barName: 'التوصيل', hint: 'الغرض، أو السائق، أو المكان، أو رقم الحجز.', one: 'توصيلة', two: 'توصيلتان', many: 'توصيلات', counts: { one: 'توصيلة واحدة', two: 'توصيلتان', few: 'توصيلات', many: 'توصيلة' } },
  market: { barName: 'السوق', hint: 'اسم المادة، أو المورّد.', one: 'إعلان', two: 'إعلانان', many: 'إعلانات', counts: { one: 'إعلان واحد', two: 'إعلانان', few: 'إعلانات', many: 'إعلاناً' } },
};

/** §6 أثناء الكتابة: بعد 250 من آخر حرف. */
const SEARCH_DEBOUNCE_MS = 250;

/** تطبيع micro-r4 للمطابقة المتسامحة. */
function norm(s: string): string {
  return normalizeMarketText(s);
}

/** الجزء المطابق عريض (§6): بالفهرس الخام إن وُجد، وإلا فالسطر كما هو
 *  (التطبيع للإيجاد فقط — الوزن على الحروف الأصلية). */
function MatchedLabel({ label, query }: { label: string; query: string }) {
  const q = query.trim();
  const i = q ? label.indexOf(q) : -1;
  if (i < 0) return <>{label}</>;
  return (
    <>
      {label.slice(0, i)}
      <span className="sim-searchnext-hit">{q}</span>
      {label.slice(i + q.length)}
    </>
  );
}

/** عدد النتائج بصور النموذج الأربع (CNT): 1 و2 و3–10 و11+. */
function countWord(n: number, spec: PageSpec): string {
  const counts = spec.counts ?? { one: spec.one, two: spec.two, few: spec.many, many: spec.many };
  if (n === 1) return counts.one;
  if (n === 2) return counts.two;
  if (n <= 10) return `${n} ${counts.few}`;
  return `${n} ${counts.many}`;
}

/** أيقونة نتيجة الشاشة (النموذج: صفقة للطلبات واليوم، وشاحنة للتوصيل،
 *  وعلامة المال للمالية) — بصندوق 48×48 استدارة 10 كإبهام النموذج. */
function ResultThumb({ screen }: { screen: Screen }) {
  const icon =
    screen === 'delivery' ? <NavDeliveryIcon /> :
    screen === 'orders' || screen === 'today' ? <NavOrdersIcon /> :
    <NavFinanceIcon />;
  return <span className="sim-searchnext-thumb" aria-hidden="true">{icon}</span>;
}

/** مجموعة السطر داخل شاشة البحث (§0 عمود «النتائج مقسومة إلى») — من
 *  وصف السطر نفسه (caption) لا حقل جديد في السجل: العناصر قائمة. */
/** المجموعة الصريحة من العنصر (جولة عيوب البحث) — والاحتياط للسجل
 *  القديم بلا حقل: اسم المجموعة المعتاد للصفحة. */
function groupOf(screen: Screen, it: BarSearchItem): string {
  if (it.group) return it.group;
  switch (screen) {
    case 'finance':
      return 'حركات';
    case 'orders':
      return 'طلبات';
    case 'delivery':
      return 'توصيلات';
    case 'today':
      return 'طلبات اليوم والغد';
    case 'market':
      return 'إعلانات';
    default:
      return 'نتائج';
  }
}

/** §6 (عيب المنسق 28/12 — «نتيجة ← شاشتها ← رجوع»): فتح النتيجة
 *  انتقال أمامي دائماً. عناصر السجل القديمة تفتح `ui/navigate` بلا
 *  kind فيصير تبويباً: الانتقال إلى الشاشة نفسها (المالية والطلبات
 *  والتوصيل تبحث في صفحتها) لا يفتح شيئاً ويهدم الجلسة (التبويب يمسح
 *  searchReturn ويصفّر السلسلة) ويصدر الجسر رجعة تاريخ تلتهم ما فُتح
 *  فوقه، والنقرة المصنّعة بعد اللمسة تصل إلى ما خلف البحث (في التوصيل
 *  فتحت «دليل السائقين»). الأمامي يدفع مدخل الشاشة فوق مدخل البحث
 *  فيبقى تحته: رجوع الهاتف يهبط عليه فيعيد البحث بجلسته (ui/back)،
 *  والشاشة الداخلة (أو نافذة خروج PageSearch عند الشاشة نفسها) تبتلع
 *  النقرة المصنّعة. السوق والورقات سليمان أصلاً (openListing وui/openSheet
 *  لا يمران من هنا). */
function asForwardOpen(a: SimAction): SimAction {
  if (a.type === 'ui/navigate' && a.kind === undefined) {
    return { ...a, kind: 'forward' };
  }
  return a;
}

/** الأقسام والموردون في سوق البحث (§0: قسم · إعلانات · مورّدون) —
 *  إعلانات السوق وحدها في سجلّ barSearch، فالأقسام والموردون من
 *  بيانات السوق نفسها. */
function marketExtraItems(): BarSearchItem[] {
  const cats: BarSearchItem[] = [...HOME_CATEGORY_ORDER, ...MARKET_CATEGORIES.map((c) => c.id)]
    .filter((id, i, all) => all.indexOf(id) === i)
    .slice(0, 12)
    .flatMap((id) => {
      const cat = marketCategoryById(id);
      if (!cat) return [];
      return [{
        key: `cat:${id}`,
        text: `${cat.name} ${cat.short}`,
        label: cat.name,
        caption: 'قسم',
        /* فتح القسم: إلى رئيسية السوق الجديدة ثم قسمه — سلسلة الجولة
           المحلية (MarketNextFlow) تفتح من MarketScreen بسطر الربط. */
        open: { type: 'ui/navigate', screen: 'market', kind: 'forward' } as never,
      }];
    });
  return cats;
}

/** «الأقسام» المربعات المرسومة في شاشة البحث الفارغة (§6: السوق دائماً). */
function CategoriesGrid({ onPick }: { onPick: (id: string) => void }) {
  const ids = [...HOME_CATEGORY_ORDER, ...MARKET_CATEGORIES.map((c) => c.id)]
    .filter((id, i, all) => all.indexOf(id) === i)
    .slice(0, 8);
  return (
    <div className="sim-searchnext-cats" aria-label="الأقسام">
      {ids.map((id) => {
        const cat = marketCategoryById(id);
        return cat ? (
          <button key={id} type="button" className="sim-searchnext-cat" onClick={() => onPick(id)}>
            {cat.short}
          </button>
        ) : null;
      })}
    </div>
  );
}

/** شاشة البحث بحالاتها (§6) — تُركّبها الشاشة في خاصية results. */
function SearchNextResults(props: {
  screen: Screen;
  spec: PageSpec;
  items: BarSearchItem[];
  draft: string;
  debounced: string;
  recents: string[];
  loading: boolean;
  offline: boolean;
  onItemPress: (it: BarSearchItem, query: string) => void;
  onRecentPress: (text: string) => void;
  onRecentRemove: (text: string) => void;
  onClearRecents: () => void;
  onCommit: (text: string) => void;
  onPickCategory: (id: string) => void;
}) {
  const { screen, spec, items, draft, debounced, recents, loading, offline } = props;
  const q = debounced.trim();

  /* بلا إنترنت (B10): الكلمة باقية في الحقل، والنتائج تنتظر. */
  if (offline && q) {
    return <p className="sim-searchnext-state">لا يوجد إنترنت. البحث يعمل حين يعود. كلمتك باقية.</p>;
  }

  /* قبل الكتابة (B03): بحثت عنه + الأقسام في السوق، وسطر الإرشاد في
     غيره حين لا سجلّ. */
  if (!draft.trim()) {
    return (
      <>
        {recents.length ? (
          <div className="sim-searchnext-recents">
            <div className="sim-searchnext-recents-head">
              <span>بحثت عنه</span>
              <Button variant="text" size="sm" onPress={props.onClearRecents}>
                امسح الكل
              </Button>
            </div>
            {recents.map((text) => (
              <div key={text} className="sim-searchnext-recent">
                <button type="button" className="sim-searchnext-recent__press" onClick={() => props.onRecentPress(text)}>
                  <ClockIcon />
                  {text}
                </button>
                <button
                  type="button"
                  className="sim-searchnext-recent__remove"
                  aria-label={`امسح ${text}`}
                  onClick={() => props.onRecentRemove(text)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : screen === 'market' ? null : (
          <p className="sim-searchnext-state sim-searchnext-state--hint">{spec.hint}</p>
        )}
        {screen === 'market' ? <CategoriesGrid onPick={props.onPickCategory} /> : null}
      </>
    );
  }

  /* أثناء الكتابة (B09): هيكل ثلاثة صفوف حتى تصل نتائج آخر حرف. */
  if (loading) {
    return (
      <div className="sim-searchnext-skeletons">
        <Skeleton variant="body" />
        <Skeleton variant="body" />
        <Skeleton variant="body" />
      </div>
    );
  }

  const matches = q ? items.filter((it) => norm(it.text).includes(norm(q))) : [];
  if (!matches.length) {
    return (
      <>
        <p className="sim-searchnext-state">
          لا يوجد «{q}» في {spec.barName}
        </p>
        <p className="sim-searchnext-state sim-searchnext-state--hint">
          هذا البحث في هذه الصفحة فقط. جرّب كلمة أقصر.
        </p>
        {screen === 'market' ? <CategoriesGrid onPick={props.onPickCategory} /> : null}
      </>
    );
  }

  /* النتائج (B04/B05): «في الصفحة فقط» ثم مجموعات حتى 4 في كل واحدة،
   *  كل مجموعة بطاقة Surface برأسها وعددها (النموذج: scp + gh0 + rs0). */
  const byGroup = new Map<string, BarSearchItem[]>();
  for (const it of matches) {
    const g = groupOf(screen, it);
    byGroup.set(g, [...(byGroup.get(g) ?? []), it]);
  }
  return (
    <>
      <p className="sim-searchnext-scope">في {spec.barName} فقط</p>
      {[...byGroup.entries()].map(([group, list]) => (
        <div key={group} className="sim-searchnext-group">
          <div className="sim-searchnext-group__head">
            <p className="sim-searchnext-group__title">{group}</p>
            <span className="sim-searchnext-group__count">{list.length}</span>
          </div>
          <Surface>
            <div className="sim-rows">
              {list.slice(0, 4).map((it) => (
                <ObjectRow
                  key={it.key}
                  label={<MatchedLabel label={it.label} query={q} />}
                  caption={it.caption}
                  leading={<ResultThumb screen={screen} />}
                  onPress={() => props.onItemPress(it, q)}
                />
              ))}
            </div>
          </Surface>
        </div>
      ))}
      {matches.length > 4 ? (
        <Button variant="text" size="sm" onPress={() => props.onCommit(q)}>
          اعرض الكل ({matches.length})
        </Button>
      ) : null}
    </>
  );
}

/** شارة الكلمة المعتمدة تحت الشريط (§7): الكلمة و✕ والعدد، والضغط
 *  عليها في أي مكان يمسح ويعيد الصفحة كاملة. */
function AppliedChipRow({ word, count, spec, onClear }: { word: string; count: number; spec: PageSpec; onClear: () => void }) {
  return (
    <div className="sim-searchnext-applied">
      <button type="button" className="sim-searchnext-applied__chip" aria-label={`امسح البحث ${word}`} onClick={onClear}>
        <span className="sim-searchnext-applied__word">{word}</span>
        <span className="sim-searchnext-applied__x" aria-hidden="true">✕</span>
      </button>
      <span className="sim-searchnext-applied__count">{countWord(count, spec)}</span>
    </div>
  );
}

/** أزرار الشريط في وضع المالك (نفس عقد ContextBarShell الرئيسي: القائمة
 *  و«اسأل» والجرس بشارته — الجرس يفتح ما يفتحه على main خلف مفاتيح
 *  جولات الإشعارات). */
function useSearchNextBar() {
  const { notifications, role, ui } = useSim();
  const isGuest = role === 'guest';
  const dispatch = useSimDispatch();
  const unread = notifications.filter((n) => !n.read && n.role === role).length;
  const otherRoleUnread = notifications.some((n) => !n.read && n.role !== role);
  return {
    start: (
      <IconButton
        variant="secondary"
        label="القائمة"
        aria-haspopup="dialog"
        aria-expanded={ui.accountPanel}
        onPress={() => dispatch({ type: 'ui/accountPanel', open: true })}
      >
        <MenuIcon />
        {otherRoleUnread ? <span className="sim-bell-dot" aria-hidden="true" /> : null}
      </IconButton>
    ),
    end: (
      <>
        <IconButton
          variant="secondary"
          label={unread ? `الإشعارات، ${unread} غير مقروءة` : 'الإشعارات'}
          onPress={() =>
            NOTIFY_ORDERS_NEXT_READY
              ? dispatch({ type: 'ui/navigate', screen: 'notifications', kind: 'forward' })
              : dispatch({ type: 'ui/openSheet', id: 'notifications' })
          }
        >
          <NotificationsIcon />
          {unread ? (
            <span className="mds-tab-badge" aria-hidden="true">
              <span className="mds-tab-badge-text">{unread}</span>
            </span>
          ) : null}
        </IconButton>
        {/* جولة MICRO-R8 (الوكيل الأول، البند 2): الربط الكامل كما في
            ContextBarShell (parts.tsx) — منطق الأدوار نفسه (الزائر بلا
            شعار، والسائق والمورد والمراجع BarLogo ساكناً، والمالك زر
            «اسأل»). قبل هذا الإصلاح كان الزر بلا markRef ولا invite ولا
            عودة: شعار الفتح (LogoGate) لم يجد هدفه فيبقى وسط الشاشة ثم
            يختفي وشعار الشريط ظاهر، والبطاقة وعودة المحادثة بلا
            مرساة. markRef: هدف الفتح (logoRefs) ومرساة الدعوة
            (MicroLogoTip) ومنطلق رحلة «اسأل» ومقصد العودة. */}
        {isGuest ? null : role && role !== 'owner' ? (
          <BarLogo />
        ) : (
          <span
            className="sim-ask-anchor"
            data-sim-ask-target=""
            data-sim-ask-loading={ui.askPending ? '' : undefined}
          >
            <AskButton
              selected={ui.askUnread}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
              onLongPress={() => askVoiceLongPress(dispatch)}
              showLabel={false}
              /* MICRO-R6 §3: السلاح يلعب الحركة فوراً، والنهاية الطبيعية
                 وحدها تسجل اليوم ولحظته (كما في parts.tsx). */
              invite={ui.inviteArmed}
              onInviteEnd={(played) => {
                if (played) dispatch({ type: 'invite/end', day: todayISO(), at: Date.now() });
              }}
              /* r6 §4: مرجع الشعار الواحد — هدف الفتح ومرساة البطاقة
                 ومنطلق الرحلة ومقصد العودة. */
              markRef={askMarkRef}
              /* r6 §3/§4 — العودة إلى الزر: إغلاق المحادثة يسلّم لقطة
                 شعارها (from + run) فيعيدها الزر إلى مكانه. */
              returnFrom={ui.askReturnShot}
              returnRun={ui.askReturnRun}
            />
          </span>
        )}
      </>
    ),
  };
}

/**
 * المضيف: يُلبَس حول جسم الشاشة (بلا شريطها) — خلف المفتاح يرسم
 * PageSearch بشريطه وشاشة بحثه، وأمامه يرسم الشكل القائم نفسه.
 */
export function SearchNextHost({
  screen,
  children,
  ...rootAttrs
}: {
  screen: Screen;
  children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  /* مطفأ: الشكل القائم نفسه — الشريط الرئيسي داخل غلاف sim-screen
     (لا فرق DOM عن ما قبل الجولة). */
  if (!SEARCH_NEXT_READY) {
    return (
      <div className="sim-screen" data-sim-screen-body={screen} {...rootAttrs}>
        <ContextBarShell variant="main" />
        {children}
      </div>
    );
  }

  return <SearchNextPage screen={screen} rootAttrs={rootAttrs}>{children}</SearchNextPage>;
}

/** الصفحة المفتوحة (المفتاح مفتوح): الحالة والنتائج وشارة الكلمة. */
function SearchNextPage({
  screen,
  rootAttrs,
  children,
}: {
  screen: Screen;
  rootAttrs: React.HTMLAttributes<HTMLDivElement>;
  children: ReactNode;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const spec = PAGE_SPECS[screen] ?? { barName: screen, hint: '', one: 'نتيجة', two: 'نتيجتان', many: 'نتائج' };
  const bar = useSearchNextBar();
  const open = state.ui.searchOpen;
  const applied = state.ui.search;
  /* أمر المالك 28/12 (الجزء 2 — §6: «نتيجة ← شاشتها ← رجوع: شاشة البحث
   * كما كانت، بكلمتها ونتائجها»): العودة من شاشة نتيجة إلى شاشتها
   * تركّب المضيف من جديد (الشاشة فُكّت) بمدخل البحث مفتوحاً وجلسة
   * كلمته في المخزن — المسودة تبدأ منها فترجع النتائج بكلمتها، ولا
   * يأخذ الحقل تركيزه فلا تُفتح لوحة المفاتيح (التركيب لا فتح جديداً). */
  const session = state.ui.searchReturn;
  const sessionWord = open && session !== null && session.screen === screen ? session.query : applied;
  const [draft, setDraft] = useState(sessionWord);
  const [debounced, setDebounced] = useState(sessionWord);
  const [recents, setRecents] = useState<string[]>(() => loadRecentSearches(screen));
  const [offline, setOffline] = useState(() => (typeof navigator === 'undefined' ? false : !navigator.onLine));
  const items = useMemo(() => simBarSearchItems(state, screen) ?? [], [state, screen]);
  const marketExtras = useMemo(() => (screen === 'market' ? marketExtraItems() : []), [screen]);
  const allItems = useMemo(() => [...items, ...marketExtras], [items, marketExtras]);
  const scrollRef = useRef<HTMLElement | null>(null);
  const lastCommit = useRef(0);

  /* §6 أثناء الكتابة: بعد 250 من آخر حرف — والهيكل حتى ذلك الحين. */
  useEffect(() => {
    const t = setTimeout(() => setDebounced(draft), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [draft]);

  /* بلا إنترنت (B10): الاتصال يُسمع لحظة يتغير. */
  useEffect(() => {
    const read = () => setOffline(typeof navigator === 'undefined' ? false : !navigator.onLine);
    window.addEventListener('online', read);
    window.addEventListener('offline', read);
    return () => {
      window.removeEventListener('online', read);
      window.removeEventListener('offline', read);
    };
  }, []);

  const q = debounced.trim();
  const matches = useMemo(
    () => (q ? allItems.filter((it) => norm(it.text).includes(norm(q))) : []),
    [q, allItems],
  );

  const commit = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    dispatch({ type: 'ui/searchApply', query: clean });
    setRecents(pushRecentSearch(screen, clean));
    dispatch({ type: 'ui/searchClose' });
    /* §4/§9: الإغلاق يركّز زر المربع (عقد القارئ) — وkeyup لمفتاح
       الإرسال نفسه (Enter البحث في لوحة الهاتف أو المفاتيح) يقع بعدها
       على الزر المركّز فيفعّله فيعيد الفتح في اللحظة نفسها. الفتح خلال
       200 من الاعتماد صدى ميكانيكي لا نية مستخدم (المس البشري أبطأ)
       فيُتجاهل — قيس بالسجل: الإغلاق ثم فتح فوري في الإطار نفسه. */
    lastCommit.current = Date.now();
  };

  return (
    <div className="sim-screen sim-screen--searchnext" data-sim-screen-body={screen} {...rootAttrs}>
      <PageSearch
        title={spec.barName}
        prefix="ابحث في"
        openLabel={`${spec.barName}. اضغط للبحث في ${spec.barName}`}
        inputLabel={`ابحث في ${spec.barName}`}
        cancelText="إلغاء"
        clearLabel="امسح"
        open={open}
        value={draft}
        applied={!!applied}
        start={bar.start}
        end={bar.end}
        results={
          <SearchNextResults
            screen={screen}
            spec={spec}
            items={allItems}
            draft={draft}
            debounced={debounced}
            recents={recents}
            loading={draft.trim() !== debounced.trim()}
            offline={offline}
            onItemPress={(it, query) => {
              setRecents(pushRecentSearch(screen, query));
              /* §6: الجلسة تُذكر قبل الفتح — ورقة تفتح فوق البحث المفتوح
               * فيبقى تحتها بكلمته، وشاشة تفتح فيستعيدها رجوعها (ui/back
               * يفتح البحث بجلسته والمضيف يبني مسودته منها). */
              dispatch({ type: 'ui/searchSession', screen, query });
              if (Array.isArray(it.open)) {
                for (const a of it.open) dispatch(asForwardOpen(a) as never);
              } else {
                dispatch(asForwardOpen(it.open) as never);
              }
            }}
            onRecentPress={(text) => {
              setDraft(text);
              setDebounced(text);
            }}
            onRecentRemove={(text) => setRecents(removeRecentSearch(screen, text))}
            onClearRecents={() => setRecents(clearRecentSearches(screen))}
            onCommit={commit}
            onPickCategory={() => {
              dispatch({ type: 'ui/searchClose' });
              dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' });
            }}
          />
        }
        onOpen={() => {
          if (Date.now() - lastCommit.current < 200) return;
          setDraft(applied);
          setDebounced(applied);
          dispatch({ type: 'ui/searchOpen' });
        }}
        onCancel={() => {
          /* §7: «إلغاء» يبقي الكلمة المعتمدة — والمسودة تعود إليها. */
          setDraft(applied);
          setDebounced(applied);
          dispatch({ type: 'ui/searchClose' });
        }}
        onValueChange={(next) => setDraft(next)}
        onSubmit={commit}
        scrollRef={scrollRef}
      >
        {applied ? (
          <AppliedChipRow
            word={applied}
            count={matches.length}
            spec={spec}
            onClear={() => dispatch({ type: 'ui/searchClear' })}
          />
        ) : null}
        {children}
      </PageSearch>
    </div>
  );
}

/**
 * مضيف الزائر (§8): حقه تحت الشريط يصعد 60 إلى مكان الشريط —
 * placement="below" وguestBar هو شريط الزائر (الشعار و«ادخل»).
 * المفتاح مطفأ: الشكل القائم (children كما هو).
 */
export function SearchNextGuest({ children, screen = 'market' as Screen }: { children: ReactNode; screen?: Screen }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const spec = PAGE_SPECS[screen] ?? PAGE_SPECS.market!;
  const open = state.ui.searchOpen;
  const applied = state.ui.search;
  /* §6 للزائر أيضاً (أمر المالك 28/12، الجزء 2): العودة من شاشة نتيجة
   * تركّب مضيف الزائر من جديد والبحث مفتوح بجلسة كلمته — النتائج
   * بكلمتها ولا لوحة مفاتيح (تركيب لا فتحاً). */
  const session = state.ui.searchReturn;
  const sessionWord = open && session !== null && session.screen === screen ? session.query : '';
  const [draft, setDraft] = useState(sessionWord);
  const [debounced, setDebounced] = useState(sessionWord);
  /* «بحثت عنه» سجلّ الزائر وحده (أمر المالك 28/12، الجزء 3: لا يرى
   * كلمات المالك). */
  const [recents, setRecents] = useState<string[]>(() => loadRecentSearches(screen, true));
  const [offline, setOffline] = useState(() => (typeof navigator === 'undefined' ? false : !navigator.onLine));
  const items = useMemo(() => simBarSearchItems(state, screen) ?? [], [state, screen]);
  const marketExtras = useMemo(() => (screen === 'market' ? marketExtraItems() : []), [screen]);
  const allItems = useMemo(() => [...items, ...marketExtras], [items, marketExtras]);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(draft), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [draft]);
  useEffect(() => {
    const read = () => setOffline(typeof navigator === 'undefined' ? false : !navigator.onLine);
    window.addEventListener('online', read);
    window.addEventListener('offline', read);
    return () => {
      window.removeEventListener('online', read);
      window.removeEventListener('offline', read);
    };
  }, []);

  const q = debounced.trim();
  const matches = useMemo(
    () => (q ? allItems.filter((it) => norm(it.text).includes(norm(q))) : []),
    [q, allItems],
  );

  if (!SEARCH_NEXT_READY) {
    return <>{children}</>;
  }

  return (
    <div className="sim-searchnext-guest">
      <PageSearch
        title={spec.barName}
        prefix="ابحث في"
        openLabel={`${spec.barName}. اضغط للبحث في ${spec.barName}`}
        inputLabel={`ابحث في ${spec.barName}`}
        cancelText="إلغاء"
        clearLabel="امسح"
        placement="below"
        open={open}
        value={draft}
        applied={!!applied}
        guestBar={
          <>
            <MicroLogo size={getToken('size.logo-lockup')} label="Micro" ref={guestMarkRef} />
            <GoogleSignInSlot size="sm" />
          </>
        }
        results={
          <SearchNextResults
            screen={screen}
            spec={spec}
            items={allItems}
            draft={draft}
            debounced={debounced}
            recents={recents}
            loading={draft.trim() !== debounced.trim()}
            offline={offline}
            onItemPress={(it, query) => {
              setRecents(pushRecentSearch(screen, query, true));
              /* §6: الجلسة للزائر أيضاً — رجوع شاشة النتيجة يعيد شاشة
               * البحث بكلمتها ونتائجها. */
              dispatch({ type: 'ui/searchSession', screen, query });
              if (Array.isArray(it.open)) {
                for (const a of it.open) dispatch(asForwardOpen(a) as never);
              } else {
                dispatch(asForwardOpen(it.open) as never);
              }
            }}
            onRecentPress={(text) => {
              setDraft(text);
              setDebounced(text);
            }}
            onRecentRemove={(text) => setRecents(removeRecentSearch(screen, text, true))}
            onClearRecents={() => setRecents(clearRecentSearches(screen, true))}
            onCommit={(text) => {
              const clean = text.trim();
              if (!clean) return;
              setRecents(pushRecentSearch(screen, clean, true));
              dispatch({ type: 'ui/searchClose' });
            }}
            onPickCategory={() => {
              /* «الأقسام» المرسومة (§6) للزائر كالمالك: تفتح «كل الأقسام»
               * — كانت تغلق البحث فقط فلا فعل للبلاطة. */
              dispatch({ type: 'ui/searchClose' });
              dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' });
            }}
          />
        }
        onOpen={() => dispatch({ type: 'ui/searchOpen' })}
        onCancel={() => {
          setDraft('');
          setDebounced('');
          dispatch({ type: 'ui/searchClose' });
        }}
        onValueChange={setDraft}
        onSubmit={(text) => {
          const clean = text.trim();
          if (!clean) return;
          setRecents(pushRecentSearch(screen, clean, true));
          dispatch({ type: 'ui/searchClose' });
        }}
      >
        {applied ? <AppliedChipRow word={applied} count={matches.length} spec={spec} onClear={() => dispatch({ type: 'ui/searchClear' })} /> : null}
        {children}
      </PageSearch>
    </div>
  );
}
