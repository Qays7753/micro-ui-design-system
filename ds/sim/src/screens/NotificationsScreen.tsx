/**
 * NotificationsScreen.tsx — صفحة الإشعارات الكاملة بالأدوار الأربعة
 * (أمر المالك 26/12، الجزء 3-أ): micro-r4/1-notifications §1–§10
 * وdesign-kit/11-notifications. خلف NOTIFY_ORDERS_NEXT_READY = false —
 * لا مدخل من main (الجرس يبقى يفتح ورقة NotificationCenter القائمة).
 *
 * السلوكيات المطلوبة بالأمر:
 * - فتح إشعار ثم الرجوع: موضع التمرير نفسه (ت9 useScrollRestore على
 *   مفتاح الشاشة؛ الشاشة تبقى مركّبة تحت ورقة الكائن فالموضع لا يُفقد).
 * - «وافق» ثم «تراجع»: quote/accept فوراً + Toast فيه «تراجع» (5 ثوانٍ
 *   بعقد Toast 23.12) يردّه بquote/undo.
 * - «وافق» ثم إغلاق المحاكاة فوراً: القرار محفوظ (المخزن يكتب كل تغيير
 *   على الجهاز لحظة وقوعه — store.tsx).
 * - ما يُحسم هنا يختفي من «يحتاجك» أيضاً: القائمة وهذه الصفحة تقرآن
 *   الحالة نفسها (بعد quote/accept لا يعود ت1 quoteArrived فتسقط
 *   بطاقته من todayNeedsYouList بلا تحديث للصفحة).
 * - شكل «رسالة الصباح» (§9): بطاقة فوق القائمة تفتح «مشروعي الآن»، لا
 *   تدخل القائمة ولا تعدّ الجرس.
 *
 * الأدوار: المالك (5) والسائق (3) والمورّد (2) من بيانات الحالة،
 * والمراجع فارغ حقيقة (EmptyState بسرده §7).
 */
import { useState } from 'react';
import { AskButton, Button, NotificationsPage, Surface, Toast } from '@micro/ds';
import { useSim, useSimDispatch } from '../state/store';
import { useScrollRestore } from '../motion/scrollRestore';
import { moneyText, projectView, simPhotoDataUrl, todayNeedsYouList } from './parts';
import { deliveryPhotoUrl } from '../delivery/parts';
import { SIM_DRIVER_ID } from '../delivery/reducer';
import { marketSupplierById } from '../data/marketData';
import { mySupplierId } from './market/marketParts';
import { askVoiceLongPress } from '../ask/voice';
import { arabicCount } from '../lib/arabicCount';
import { ORDERS_NOUN } from '../texts';
import { SIM_TODAY, PROJECTS } from '../data';
import type { NotificationData } from '@micro/ds';
import type { SimNotification } from '../data';

/** §7: سطر الفراغ بحسب الدور. */
const EMPTY_BY_ROLE: Record<string, string> = {
  owner: 'هنا تصلك ردود السائقين، وأخبار التوصيل.',
  driver: 'هنا تصلك طلبات الحجز، ومواعيد الإثبات.',
  supplier: 'هنا تصلك قرارات المراجعة، وتذكيرات نشاط عروضك.',
  reviewer: 'هنا يصلك ما يحتاج قرارك في المراجعة.',
  guest: 'هنا تصلك ردود الجهات التي تكلمتها.',
};

/** §3: «اليوم» ثم «أمس» ثم «سابقاً» — من وقت العنصر نفسه. */
function dayWord(time: string): string {
  if (time.startsWith('أمس')) return 'أمس';
  if (/^\d{2}\/\d{2}/.test(time)) return 'سابقاً';
  return 'اليوم';
}

/** الصورة: السائق والمشروع والإعلان صورته، والإدارة أيقونة (§4).
 * صاحب الطلب (صالون لمسة) صورته كطلب مخبز الأصيل في النموذج n2. */
const PHOTOS: Record<string, string> = {
  /* أمر المالك (جولة المكوّنات، البند 2د): صورة السائق المصدر نفسه
     الذي تعرضه «التوصيل» (ملف المحاكاة الحقيقي) — لا الرسم البديل. */
  omar: deliveryPhotoUrl(SIM_DRIVER_ID),
  listing: simPhotoDataUrl(2),
  salon: simPhotoDataUrl(3),
};

/**
 * الصفوف الغنية (§4): الفعل أولاً والاسم عريض، والسياق تحته «المنتج
 * أولاً ثم المكان أو الموعد»، والختم نوع الخبر، والأزرار حين ينتظر
 * منك (§4 جدول الأزرار: عرض السعر «وافق بـ … د» و«ارفض» — الأول فوراً
 * والثاني يفتح ورقة الطلب).
 */
function rowFor(n: SimNotification, state: ReturnType<typeof useSim>): NotificationData | null {
  const d1 = state.deliveries.find((x) => x.id === 'ت1');
  const d3 = state.deliveries.find((x) => x.id === 'ت3');
  const quote = d1?.quotes.find((q) => q.state === 'valid');
  const accepted = d1?.quotes.find((q) => q.state === 'accepted');
  switch (n.key) {
    case 'quote_submitted':
      if (!d1) return null;
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.omar },
        stamp: 'tag',
        text: ['وصل عرض سعر من ', { name: 'عمر الزعبي' }],
        context: 'طبربور إلى مرج الحمام',
        time: n.time,
        unread: !n.read,
        due: quote && d1.status === 'quoteArrived' ? 'ينتهي بعد ساعتين' : undefined,
        actions: quote && d1.status === 'quoteArrived'
          ? [
              /* المبلغ من بيانات التوصيل بالفلس (جولة عيوب الإشعارات 27/12):
                 quote.amount فلس صحيح ككل بيانات المحاكاة، وعقدة المال
                 تأخذ دنانير — فلو مرّرنا الفلوس كما هي لظهرت «3,000.000 د»
                 بدل «3.000 د». moneyText هو الجسر: فلس ← رقم المكتبة. */
              { id: 'accept', text: ['وافق بـ ', { amount: moneyText(quote.amount) }], tone: 'main' as const },
              { id: 'open', text: ['ارفض'], tone: 'quiet' as const },
            ]
          : undefined,
        actionsWhenHidden: quote && d1.status === 'quoteArrived'
          ? [{ id: 'open', text: ['افتح العرض'], tone: 'main' as const }]
          : undefined,
        result: accepted && d1.status !== 'quoteArrived' ? 'وافقت على السعر.' : undefined,
      };
    case 'quote_expiring':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.omar },
        stamp: 'clock',
        text: ['ينتهي عرض ', { name: 'عمر الزعبي' }, ' قريبًا'],
        context: 'طبربور إلى مرج الحمام',
        time: n.time,
        unread: !n.read,
      };
    case 'status_changed':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.omar },
        stamp: 'truck',
        text: ['بدأ ', { name: 'عمر الزعبي' }, ' التوصيل'],
        /* المنتج أولاً ثم المكان (§4): من وصف ت3 نفسها لا نص ثابت — عيب
           بقايا المشروع القديم: كان «كوز قماش» وسط بيانات Zman Greens. */
        context: d3 ? `${d3.description} · ${d3.from} إلى ${d3.to}` : 'طبربور إلى الزرقاء، حي معصوم',
        time: n.time,
        unread: !n.read,
      };
    case 'booking_outcome':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.omar },
        stamp: 'check',
        text: ['سلّم ', { name: 'عمر الزعبي' }, ' الغرض'],
        context: 'طبربور إلى الزرقاء، حي معصوم',
        time: n.time,
        unread: !n.read,
      };
    case 'report_replied':
      // النموذج o5: أيقونة flag للإدارة، بلا ختم.
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'icon', icon: 'flag' },
        text: ['ردّت ', { name: 'الإدارة' }, ' على بلاغك'],
        /* السياق عنوان الإعلان المُبلّغ عنه من بياناته لا نص ثابت — عيب
           بقايا المشروع القديم: كان قماش المورّد وسط عالم المالك. */
        context: state.listings.find((l) => l.id === n.object)?.title ?? 'الإعلان الذي بلّغت عنه',
        time: n.time,
        unread: !n.read,
      };
    /* ── إشعارات السوق (أمر الجولة 3): نتيجة البلاغ لمن أرسله — النصان
       المعتمدان يحلان محل «ردّت الإدارة على بلاغك» لبلاغات الإعلانات،
       والوجهة الإعلان نفسه (يفتح تفاصيله). صف بلاغ الحجز في التوصيل
       (report_replied أعلاه) خارج السوق بقي كما هو. ── */
    case 'report_action_taken':
    case 'report_no_violation': {
      const listing = state.market.listings.find((l) => l.id === n.object);
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'icon', icon: 'flag' },
        text: n.key === 'report_action_taken'
          ? ['راجعنا بلاغك عن الإعلان ', { name: n.object }, '، واتخذنا إجراءً.']
          : ['راجعنا بلاغك عن الإعلان ', { name: n.object }, '، ولم نجد مخالفة.'],
        context: listing?.title,
        time: n.time,
        unread: !n.read,
      };
    }
    /* ── إشعارات السوق للمورد: الإعلانات الأربعة والتوثيق الثلاثة —
       الوجهات في onOpen أسفل (الإعلان المنشور يفتح تفاصيله، وكل ما
       يحتاج صاحبه يفتح «إعلاناتي» حيث مجموعه). ── */
    case 'listing_published':
    case 'listing_needs_edits':
    case 'listing_suspended_by_admin':
    case 'listing_hidden_no_availability': {
      const listing = state.market.listings.find((l) => l.id === n.object);
      if (!listing) return null;
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: simPhotoDataUrl(Number(listing.id.slice(-2))) },
        stamp: n.key === 'listing_published' ? 'check' : n.key === 'listing_hidden_no_availability' ? 'clock' : 'x',
        text:
          n.key === 'listing_published'
            ? ['نُشر إعلانك ', { name: listing.title }, ' في السوق.']
            : n.key === 'listing_needs_edits'
              ? ['إعلانك ', { name: listing.title }, ' يحتاج تعديلاً قبل النشر.']
              : n.key === 'listing_suspended_by_admin'
                ? ['أوقفت الإدارة إعلانك ', { name: listing.title }, '. اطّلع على السبب.']
                : ['أُخفي ', { name: listing.title }, ' لعدم تأكيد التوفر. أعد نشره بضغطة.'],
        /* السبب أو التنبيه من بيانات الإعلان نفسها حين يوجد (adminNote
           في الموقوف والمحتاج تعديلاً). */
        context: listing.adminNote,
        time: n.time,
        unread: !n.read,
      };
    }
    case 'supplier_verified':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'icon', icon: 'user' },
        text: ['وُثّق نشاطك. تظهر شارة "موثّق" على إعلاناتك.'],
        context: marketSupplierById(n.object)?.name,
        time: n.time,
        unread: !n.read,
      };
    case 'supplier_verification_rejected':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'icon', icon: 'prohibit' },
        text: ['لم يُقبل التوثيق. اطّلع على السبب.'],
        time: n.time,
        unread: !n.read,
      };
    case 'supplier_auto_publish':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'icon', icon: 'bell' },
        text: ['إعلاناتك الجديدة ستُنشر فوراً.'],
        time: n.time,
        unread: !n.read,
      };
    case 'booking_request_received':
      // النموذج n2: صورة الطالب بلا ختم.
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.salon },
        text: ['طلب ', { name: 'صالون لمسة' }, ' حجز توصيل'],
        context: 'طبربور إلى إربد، شارع الجامعة · غدًا 9:00',
        time: n.time,
        unread: !n.read,
        actions: [{ id: 'open', text: ['افتح الطلب'], tone: 'main' as const }],
      };
    case 'evidence_expiry_reminder':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.omar },
        stamp: 'clock',
        text: ['أرفق إثبات التسليم قبل انتهاء المهلة'],
        context: d3 ? `${d3.description} · ${d3.from} إلى ${d3.to}` : undefined,
        time: n.time,
        unread: !n.read,
      };
    case 'driver_review_decision':
      // النموذج d4: أيقونة عجلة القيادة وختم check.
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'icon', icon: 'steering-wheel' },
        stamp: 'check',
        text: ['اعتُمدت ', { name: 'أوراقك' }],
        context: 'يمكنك استقبال الطلبات الآن',
        time: n.time,
        unread: !n.read,
      };
    case 'moderation_decision':
      // النموذج s2: صورة الإعلان وختم x، والسبب في الجملة والمنتج في
      // السياق — ع5 معمول تمر فاخر، وسبب رفضه في بياناته.
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.listing },
        stamp: 'x',
        text: ['لم يُقبل إعلانك: الصور غير واضحة'],
        context: 'معمول تمر فاخر — علبة 24',
        time: n.time,
        unread: !n.read,
        actions: [{ id: 'open', text: ['عدّل الإعلان'], tone: 'main' as const }],
      };
    case 'listing_freshness_reminder':
      return {
        id: `${n.key}:${n.object}`,
        media: { kind: 'photo', src: PHOTOS.listing },
        stamp: 'clock',
        text: ['حدّث نشاط عرضك'],
        context: 'بسكويت شاي — كرتونة 12 قطعة',
        time: n.time,
        unread: !n.read,
      };
    default:
      return null;
  }
}

/** §9: «رسالة الصباح» — رسالة واحدة، على الهاتف 8:00 ص، في يوم فيه شيء.
 * لا تدخل قائمة الإشعارات ولا تزيد عدد الجرس؛ الضغط يفتح «مشروعي
 * الآن». الشكل حرفياً من مثال المواصفة، بأرقام الحالة الحقيقية. */
function MorningMessage({ line, projectName }: { line: string; projectName: string }) {
  const dispatch = useSimDispatch();
  return (
    <div className="sim-morning-message">
      {/* الهامش مرة واحدة (أمر المالك، جولة المكوّنات، البند 2ب): حشوة
          الصف (الزر) وحدها — السطح بلا حشوة جانبية. */}
      <Surface density="list">
        <button
          type="button"
          className="sim-morning-message-button"
          onClick={() => dispatch({ type: 'ui/navigate', screen: 'today', kind: 'forward' })}
        >
          <span className="sim-morning-message-title">يومك في {projectName}</span>
          <span className="sim-morning-message-line">{line}</span>
        </button>
      </Surface>
    </div>
  );
}

export function NotificationsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  useScrollRestore('notifications');
  const [undoFor, setUndoFor] = useState<string | null>(null);
  const [lastOpened, setLastOpened] = useState<string | null>(null);

  // N06: أثناء فتح ورقة الكائن لا إضاءة؛ وبعد إغلاقها يضيء الصف الذي
  // رجعت إليه ثم يهدأ (حرة --returned مرة واحدة داخل الصف نفسه).
  const returnedId = state.ui.sheet ? null : lastOpened;

  const role = state.role === 'guest' ? 'owner' : state.role ?? 'owner';
  const notifs = state.notifications.filter((n) => n.role === role);
  const rows = notifs
    .map((n) => ({ n, row: rowFor(n, state) }))
    .filter((x): x is { n: SimNotification; row: NotificationData } => x.row !== null);

  // §3: مجموعات «اليوم»/«أمس»/«سابقاً» — الأحدث أولاً، وفارغة لا تظهر.
  const byDay = new Map<string, NotificationData[]>();
  for (const { n, row } of rows) {
    const day = dayWord(n.time);
    byDay.set(day, [...(byDay.get(day) ?? []), row]);
  }
  const groups = ['اليوم', 'أمس', 'سابقاً']
    .filter((day) => (byDay.get(day) ?? []).length > 0)
    .map((day) => ({ id: day, title: day, items: byDay.get(day)! }));

  // «رسالة الصباح»: أرقام الحالة — طلبات اليوم وفلوس تأخرت (المواصفة:
  // «فقط في يوم فيه شيء»؛ حين لا شيء لا تُرسل).
  const overdue = todayNeedsYouList(state).filter((x) => x.kind === 'overdueReceivable').length;
  /* أمر المالك 27/12 (الجزء 1 — رقم غير صادق): العدد من مصدر شاشة
   * «الطلبات» نفسه (projectView: طلبات المشروع النشط المستحقة اليوم)
   * بلا أي رقم احتياطي — صفر يعني سكوتاً عن الطلبات لا اختراع «طلبان».
   * والصيغة arabicCount بصيغ «طلب» نفسها التي في عنوان «اليوم» في
   * القائمة («13 طلباً») فالرقم المعروض هنا ذاك هناك. */
  const ordersToday =
    state.role === 'owner' || state.role === null
      ? projectView(state).orders.filter((o) => o.dueDate === SIM_TODAY).length
      : 0;
  const morningBits = [
    ordersToday > 0 ? `${arabicCount(ordersToday, ORDERS_NOUN)} اليوم` : null,
    overdue > 0 ? `فلوس لك تأخرت عند ${overdue === 1 ? 'زبون واحد' : `${overdue} زبائن`}` : null,
  ].filter(Boolean).join('، و');
  const showMorning = role === 'owner' && morningBits.length > 0;

  const approve = (object: string) => {
    dispatch({ type: 'quote/accept', deliveryId: object });
    setUndoFor(object);
  };
  const undo = () => {
    if (!undoFor) return;
    dispatch({ type: 'quote/undo', deliveryId: undoFor });
    setUndoFor(null);
  };

  return (
    <div className="sim-screen" data-sim-screen-body="notifications">
      <NotificationsPage
        title="الإشعارات"
        backLabel="رجوع"
        end={
          /* §1: رجوع، و«الإشعارات»، وشعار «اسأل» — زر اسأل نفسه من
             شريط السياق (القرار 78أ: الشعار وحده في صندوق 40 داخل
             منطقة 48)، والمرساة ذاتها لطبقة الوصول (ت17). */
          <span
            className="sim-ask-anchor"
            data-sim-ask-target=""
            data-sim-ask-loading={state.ui.askPending ? '' : undefined}
          >
            <AskButton
              selected={state.ui.askUnread}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
              onLongPress={() => askVoiceLongPress(dispatch)}
              showLabel={false}
            />
          </span>
        }
        groups={groups}
        state={rows.length ? 'ready' : 'empty'}
        loadingTitle="اليوم"
        emptyTitle="لا إشعارات بعد"
        emptyText={EMPTY_BY_ROLE[role] ?? EMPTY_BY_ROLE.owner}
        markAllText="اجعل الكل مقروءاً"
        newItemText="إشعار جديد"
        footer="تبقى الإشعارات 30 يوماً"
        returnedId={returnedId ?? undefined}
        hidden={state.amountsHidden === true}
        above={showMorning ? (
          <MorningMessage
            line={morningBits}
            /* اسم المشروع المفتوح (البند 5 — جولة المكوّنات): كان ثابتاً «Zman Greens». */
            projectName={PROJECTS.find((pr) => pr.id === state.project)?.name ?? PROJECTS[0]!.name}
          />
        ) : null}
        onBack={() => dispatch({ type: 'ui/back' })}
        onOpen={(id) => {
          const notif = rows.find((x) => x.row.id === id);
          if (!notif) return;
          dispatch({ type: 'notification/read', key: notif.n.key, object: notif.n.object });
          setLastOpened(id);
          const object = notif.n.object;
          /* إشعارات السوق (أمر الجولة 3): الوجهة بنوع الإشعار — نتيجة
             البلاغ والإعلان المنشور يفتحان الإعلان نفسه (تفاصيله)، وما
             يحتاج صاحبه يفتح «إعلاناتي» حيث مجموعه (يحتاج إجراء أو
             المنشورة أو الموقوفة — الشاشة الواحدة بمجموعاتها)، والتوثيق
             المقبول يفتح صفحة المورد، والمرفوض يفتح شاشة التوثيق. */
          switch (notif.n.key) {
            case 'listing_published':
            case 'report_action_taken':
            case 'report_no_violation':
              dispatch({ type: 'market/openListing', id: object });
              return;
            case 'listing_needs_edits':
            case 'listing_suspended_by_admin':
            case 'listing_hidden_no_availability':
            case 'supplier_auto_publish':
              dispatch({ type: 'ui/navigate', screen: 'myListings', kind: 'forward' });
              return;
            case 'supplier_verified': {
              const supplier = marketSupplierById(object) ?? marketSupplierById(mySupplierId());
              dispatch({
                type: 'market/openResults',
                scope: 'supplier',
                supplierId: supplier?.id ?? mySupplierId(),
                title: supplier ? `إعلانات ${supplier.name}` : undefined,
              });
              return;
            }
            case 'supplier_verification_rejected':
              dispatch({ type: 'ui/openSheet', id: 'market-verify' });
              return;
            default:
              break;
          }
          if (object.startsWith('ت')) {
            dispatch({ type: 'ui/openSheet', id: `object:${object}` });
          } else if (object.startsWith('ع')) {
            dispatch({ type: 'ui/openSheet', id: null });
            dispatch({ type: 'ui/openListing', id: object });
          }
        }}
        onAction={(id, actionId) => {
          const notif = rows.find((x) => x.row.id === id);
          if (!notif) return;
          if (actionId === 'accept') {
            approve(notif.n.object);
          } else {
            // «ارفض»/«افتح العرض»/«افتح الطلب»/«عدّل الإعلان» تفتح
            // شاشة الكائن (§4: ما يحتاج سبباً أو رقماً يفتح شاشته).
            const object = notif.n.object;
            if (object.startsWith('ت')) dispatch({ type: 'ui/openSheet', id: `object:${object}` });
            else if (object.startsWith('ع')) {
              dispatch({ type: 'ui/openSheet', id: null });
              dispatch({ type: 'ui/openListing', id: object });
            }
          }
        }}
      />
      {undoFor ? (
        <div className="sim-notifications-undo">
          <Toast
            label="وافقت على السعر"
            trailing={
              <Button variant="text" onPress={undo}>
                تراجع
              </Button>
            }
            onDismiss={() => setUndoFor(null)}
          />
        </div>
      ) : null}
    </div>
  );
}
