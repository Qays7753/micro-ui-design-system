/**
 * The shared sheets (§5.1 عام لكل الأدوار + the screens' own actions): the
 * notification center's place (marker; the reviewer's empty state is real),
 * the REAL project switcher sheet (Sheet + ObjectRows + إخفاء المبالغ —
 * all built), the hero's source sheet (the three live fund rows), the
 * «كل ما يحتاجك» sheet, the object sheets' places (ObjectSheet markers),
 * and the three creation forms (movement / order / delivery) whose built
 * fields really type and whose unbuilt fields are markers — ActionBar +
 * SaveState are real, and the save dispatches only when the required
 * fields exist (in part A the type/date/party controls are markers, so the
 * form honestly stays a draft «مسودة · لم تُحفظ»). «اسأل مايكرو» شاشة
 * كاملة منذ S4 (AskScreen في ../ask تركّب في الموزع أدناه على المسار
 * نفسه) — والورقة القديمة AskSheet حُذفت في جولة الثالث (بلا مستهلك).
 */
import { ActionBar, AmountField, BackIcon, KeyValueList, ConfirmSheet, FilterChips, AmountKeypad, Button, ContactBar, DateQuickChips, DebtCard, EmptyState, ChoiceGrid, DateLine, EntityMark, FundCard, FundPicker, Gallery, Money, MoneyBetweenIcon, MoneyInIcon, MoneyOutIcon, MovementRow, MovementTypeControl, OrderCard, PartyPicker, NotificationCenter, NextActionCard, ObjectRow, ObjectSheet, OpCollectPayIcon, OpExpenseIcon, OpOwnerIcon, OpSaleIcon, PhotoUploader, PriceTierTable, QuickActions, ReportSheet, ReviewCard, StatusBadge, SaveState, SegmentedControl, Sheet, SupplierHeader, Surface, TextArea, TextField, TimePicker, TransferRow, t } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useEffect, useState } from 'react';
import { Fragment, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, OTHER_PARTIES, PROJECTS, SIM_TODAY, fundBalance, orderStatusOf } from '../data';
import { bookingNumber } from '../data/bookings';
import { SIM_DRIVER_ID } from '../delivery/reducer';
import { WEEK_DAYS } from '../delivery/types';
import type { Movement } from '../data/types';
import { EXPENSE_CATEGORIES, QUICK_ACTIONS } from '../texts';
import type { FundId, Listing } from '../data/types';
import type { MovementInput, DeliveryInput, SimState } from '../state/types';
import { dinarText, LaterMark, moneyText, needsTitle, quoteSentence, simPhotoDataUrl, todayNeedsYouList, financeNeedsYou } from './parts';
import { PanelLaterSheet, PanelPhotoSheet } from './AccountPanel';
import { SaveButton } from '../motion/saveButton';
import { MONEY_NEXT_READY } from '../state/featureFlags';
import { InstallSheet } from './help/InstallSheet';
import {
  CancelMovementSheet,
  editBlockerOf,
  FUND_CARD_NAME,
  EditBlockedSheet,
  EditMovementSheet,
  HowItWasSheet,
  isEditableMovement,
} from './owner/EditMovementSheets';
import { ShortfallChoice } from './owner/forms/ShortfallChoice';
import { OrderPage } from './owner/forms/OrderPage';
import { SaleOrderForm } from './owner/forms/SaleOrderForm';
import { CancelSaleSheet } from './owner/forms/CancelSaleSheet';
import { ReturnSheet } from './owner/forms/ReturnSheet';
import { minutesSinceOpen } from '../clock';
import { AskScreen } from '../ask/AskScreen';
import { DecisionSheet, DriverDecisionSheet } from './reviewer/ReviewerSheets';
import { ObjectionDecisionSheet } from './reviewer/AdminScreens';
import { AdminAlertSheet, DriverInvitesSheet } from './reviewer/AdminTasks';
import { liveDriver } from '../delivery/parts';
import { CollectPayForm, ExpenseForm, OwnerMoneyForm, TransferForm, parseFormSheetId } from './owner/forms';
import { PriorDebtForm, PriorDebtFixSheet } from './owner/forms/PriorDebtForm';
import { fieldToFils } from './owner/forms/shared';
import { crossedZeroIds } from './owner/MovementsScreen';
import { ReconSheet } from './owner/ReconSheet';
import { dateDisplay, minutesToClock, displayToIso, isoToDisplay, time12, filsToMoneyString } from '../format';

/** The sheet's own body rhythm. م2-أ: كان هذا الغلاف يقيس ارتفاع آخر
 * .mds-action-bar بـResizeObserver ويحجز بنفسه لأن عقد المكتبة القديم
 * «الابن المباشر فقط» أسقط الحجز خلف الغلاف — عمّمته المكتبة إلى أي سلف
 * (bfb3b71a: `.mds-sheet-body:has(.mds-action-bar)`) فصار الحجز من
 * المكتبة نفسها وحُذف القياس والقاعدة الصفية من المحاكاة (DIAGNOSIS
 * #1 مغلقة)؛ بقي الغلاف لإيقاع النموذج (field-to-field) فقط.
 */
function SheetBody({ children }: { children: React.ReactNode }) {
  return <div className="sim-sheet__body">{children}</div>;
}

/** The notification center's place (the reviewer's empty state is real). */
/** §5.2.9: each notification's text = the object + its new state. */
const NOTIF_PHRASES: Record<string, string> = {
  quote_submitted: 'وصل عرض سعر',
  quote_expiring: 'عرض السعر ينتهي قريبًا',
  status_changed: 'تغيّرت حالة التوصيل',
  booking_outcome: 'نتيجة حجز التوصيل',
  report_replied: 'ردّ المنصة على بلاغك',
  booking_request_received: 'طلب حجز توصيل جديد',
  evidence_expiry_reminder: 'أرفق إثبات التسليم قبل انتهاء المهلة',
  driver_review_decision: 'قرار مراجعة الاعتماد',
  moderation_decision: 'قرار المراجعة في عرضك',
  listing_freshness_reminder: 'حدّث نشاط عرضك',
};

/** جولة المستخدم: the notifications READ their §5.2.9 texts now — real rows
 *  with the unread dot and the time, tapping one marks it read and opens its
 *  object. The NotificationCenter's place rides the sheet as a marker. */

/** R2-B6: رأس مجموعة الإشعار من وقته نفسه — «أمس 5:10 م» ← «أمس»،
 *  و«24/11 10:00 ص» ← «24/11»، ووقت اليوم وحده («11:55 ص») ← «اليوم».
 *  (نمط agendaDayLabel في delivery/parts لكن الإشعارات تحمل وقتها نصاً
 *  معروضاً لا تاريخ ISO، فالتصنيف من نصها.) */
function notificationDayWord(time: string): string {
  if (time.startsWith('أمس')) return 'أمس';
  const dateMatch = /^(\d{2}\/\d{2})/.exec(time);
  if (dateMatch) return dateMatch[1]!;
  return 'اليوم';
}

export function NotificationsSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const role = state.role === 'guest' ? 'owner' : state.role ?? 'owner';
  const items = state.notifications.filter((n) => n.role === role);
  const objectLine = (n: (typeof items)[number]): string => {
    const phrase = NOTIF_PHRASES[n.key] ?? '';
    // عيب جولة التصليح 7هـ: عناوين إنسانية بلا بادئات الرموز الداخلية
    // (ت1/ت3/ع6) — مثال BRIEF §12: «وصل عرض سعر من عمر الزعبي»؛ الكائن
    // النصي الإنساني (لا الرمز) يتبع العبارة بنصلٍ معكوس.
    const isCode = /^[تعر]\d/.test(n.object);
    if (n.key === 'quote_submitted' && n.object.startsWith('ت')) {
      // إصلاح جولة المراجعة 0.10.4 (سجل #6): العبارة كما في مثال BRIEF §12
      // «وصل عرض سعر من عمر الزعبي» بلا مبلغ — كان المبلغ يُركّب من الحالة
      // الحية فيعرض «0 د» بعد قبول العرض (رقم كاذب)، وكان يسقط بالقصّ على
      // 360. المبلغ يراه المالك حين يفتح الكائن.
      const d = state.deliveries.find((x) => x.id === n.object);
      return `وصل عرض سعر من ${d?.driver ?? 'السائق'}`;
    }
    if (!isCode && n.object) return `${phrase} — ${n.object}`;
    return phrase;
  };
  // تركيبة صحيحة: مركز الإشعارات من المكتبة **هو بنفسه** مضيف ورقة
  // (variant="full" ورقةه الخاصة) — كان ملفّ المحاكاة القديم يغلفه بورقة
  // أخرى من يوم ما كان علامة «يُركَّب لاحقًا»، فأصبحت نقرة الجرس تفتح
  // ورقتين متراكبتين بعد التركيب. لا مضيف داخل مضيف.
  return (
    <NotificationCenter
      items={items.map((n, i) => ({
        value: `${n.key}-${n.object}-${i}`,
        label: objectLine(n),
        // عيب جولة التصليح 11: علامة أول الصف من عبارة الإشعار نفسها
        // (NOTIF_PHRASES) — الصف غير المقروء يمرر label عقدة لا نصًا
        // فلا يستطيع ObjectRow استنتاج العلامة من العنوان فيرسم مربعًا
        // رماديًا فارغًا؛ القراءة والمرورّ كلاهما بنفس الحرف الآن.
        leading: NOTIF_PHRASES[n.key],
        time: n.time,
        // R2-B6: رأس المجموعة من وقت العنصر نفسه لا «اليوم» الثابتة —
        //  إشعار 24/11 وسط إشعارات اليوم كان يكذب التجميع. «أمس 5:10 م»
        //  ← «أمس»، و«24/11 10:00 ص» ← «24/11»، ووقت اليوم ← «اليوم».
        group: notificationDayWord(n.time),
        unread: !n.read,
      }))}
      state={items.length ? 'idle' : 'empty'}
      onDismiss={onDismiss}
      onPress={(item) => {
        const n = items[Number(item.value.split('-').at(-1))] ?? items[0];
        if (!n) return;
        dispatch({ type: 'notification/read', key: n.key, object: n.object });
        const target = n.object.startsWith('ت')
          ? `object:${n.object}`
          : n.object.startsWith('ع')
            ? 'open-listing'
            : null;
        if (target === 'open-listing') {
          dispatch({ type: 'ui/openSheet', id: null });
          dispatch({ type: 'ui/openListing', id: n.object });
        } else if (target) {
          dispatch({ type: 'ui/openSheet', id: target });
        }
      }}
    />
  );
}

/** The hero's source (23.8): the three live fund balances. */
export function SourceSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  return (
    <Sheet label="مصدر الرقم" onDismiss={onDismiss}>
      <SheetBody>
        <Surface>
          {FUNDS.map((f) => (
            <ObjectRow
              key={f.id}
              label={f.name}
              caption="رصيد الصندوق"
              value={<Money value={moneyText(fundBalance(state.movements, f.id))} />}
              
            />
          ))}
        </Surface>
      </SheetBody>
    </Sheet>
  );
}

/** «كل ما يحتاجك» (§5.1: «الكل» ← ورقة بكل عناصر «يحتاجك») — كل عنصر
 *  ببطاقته الحقيقية (نفس خريطة needsCard): العرض والمقترح
 *  NextActionCard (S-نقل: QuoteCard وIssueProposalCard هُجرا — القرار
 *  42)، والدين المتأخر DebtCard، والصندوق السالب FundCard، والطلبات
 *  OrderCard بشاراتها، والمسودة ObjectRow. */
export function NeedsYouAllSheet({ onDismiss, finance }: { onDismiss: () => void; finance?: boolean }) {
  const state = useSim();
  /* أمر المالك 29/12/2026 (البند 6): «الكل» في المالية يعرض أشياء
   *  المال وحدها (financeNeedsYou)؛ و«الكل» في «مشروعي الآن» كل ما
   *  يحتاجك كما كان. */
  const needs = finance ? financeNeedsYou(state) : todayNeedsYouList(state);
  return (
    <Sheet label={finance ? 'كل ما يتطلب إجراءً من المال' : 'كل ما يتطلب إجراءً'} onDismiss={onDismiss}>
      <SheetBody>
        <div className="sim-cards">
          {needs.map((item: ReturnType<typeof todayNeedsYouList>[number]) => (
            <NeedsYouCard key={item.ref + item.kind} item={item} />
          ))}
        </div>
      </SheetBody>
    </Sheet>
  );
}

/** بطاقة عنصر «يحتاجك» الحقيقية حسب نوعه (نفس بطاقات «مشروعي الآن»). */
function NeedsYouCard({ item }: { item: ReturnType<typeof todayNeedsYouList>[number] }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const open = () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` });
  if (item.kind === 'quote') {
    const quoteDelivery = state.deliveries.find((d) => d.id === item.ref);
    const valid = quoteDelivery?.quotes.find((q) => q.state === 'valid');
    // S-نقل (القرار 42، الجزء 20): QuoteCard هُجر — «الخطوة التالية»
    // NextActionCard بفعل واحد أساسي (فتح ورقة الكائن حيث المال
    // والتفاصيل والقبول §4.2). المبلغ في السطر لا خانة قيمة.
    return (
      <NextActionCard
        status={{ label: 'عرض سعر ساري', tone: 'info' }}
        label="الخطوة التالية"
        /* جولة عيوب 28/12 بند 1: لا رمز داخلي (ت1) — الجملة تعرّف
            صاحب العرض وطلبه كما في «مشروعي الآن» (quoteSentence). */
        sentence={quoteSentence(quoteDelivery)}
        explanation={valid ? `عرضه ${dinarText(moneyText(valid.amount))}` : 'بلا عرض ساري بعد'}
        primary={{ label: 'افتح التوصيلة', variant: 'primary', onPress: open }}
      />
    );
  }
  if (item.kind === 'overdueReceivable') {
    const d = state.debts.find((x) => x.id === item.ref);
    if (!d) return null;
    return (
      <DebtCard
        label={d.party || DEBT_KIND_WORDS[d.kind]} /* البند 4: بلا اسم يظهر بسببه */
        value={moneyText(d.remaining)}
        debt={d.side === 'forYou' ? 'owed-to-you' : 'you-owe'}
        caption={d.dueDate ? `يستحق ${dateDisplay(d.dueDate)}` : undefined}
        paid={moneyText(d.paid)}
        total={moneyText(d.total)}
        tone="overdue"
        onPress={open}
      />
    );
  }
  if (item.kind === 'negativeFund') {
    const fund = FUNDS.find((f) => f.id === item.ref);
    if (!fund) return null;
    return (
      <FundCard
        label={fund.name}
        value={moneyText(fundBalance(state.movements, fund.id))}
        onPress={open}
      />
    );
  }
  if (item.kind === 'proposal') {
    // S-نقل (القرار 42، الجزء 20): IssueProposalCard هُجر — قرار
    // «بانتظار قرارك» في NextActionCard: الفعل الأساسي وافق، والبديل
    // ارفض (2.2.6: القرار داخل البطاقة لا بجانبها).
    return (
      <NextActionCard
        status={{ label: 'بانتظار قرارك', tone: 'waiting' }}
        label="الخطوة التالية"
        /* جولة عيوب 28/12 بند 1: لا رمز داخلي (ت3) قبل الجملة — كما
            في بطاقة «مشروعي الآن» نفسها. */
        sentence="مقترح تعذّر ينتظر موافقتك"
        primary={{ label: 'وافق', variant: 'primary', onPress: () => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: true }) }}
        secondary={{ label: 'ارفض', variant: 'text', onPress: () => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: false }) }}
      />
    );
  }
  if (item.kind === 'draft') {
    /* MICRO-R7 (05 §3): الجملة بلا مبلغه — needsTitle. */
    return <ObjectRow label={needsTitle(item)} onPress={open} />;
  }
  // needsReview / incomplete / deliveredUnpaid — OrderCard بشارة حالتها.
  const o = state.orders.find((x) => x.id === item.ref);
  return (
    <OrderCard
      label={o?.customer ?? needsTitle(item)}
      caption={`${o?.content ?? ''} · طلب ${item.ref}`}
      value={o?.price !== null && o?.price !== undefined ? moneyText(o.price) : undefined}
      badge={
        item.kind === 'incomplete' ? (
          <StatusBadge tone="waiting" label="بيانات غير مكتملة" />
        ) : (
          <StatusBadge tone="waiting" label="مُسلّم – بانتظار الدفع" />
        )
      }
      onPress={open}
    />
  );
}

/** An object's display title for its sheet («طلب 1175»، «الكاش»…).
 *  القرار 83 (ملاحظة شاشات فحص المكوّنات 25/12/2026): عنوان ورقة
 *  الحركة هو المنتج أو وصف الحركة — الطرف ثم الملاحظة ثم ورد العملية
 *  (نمط عنوان الصف نفسه في «الحركات» و«راجع فلوسك») — ولا يظهر رقم
 *  داخلي للمستخدم في أي ورقة: ح9 وdraft-1 ود2 وت3 معرّفات داخلية
 *  تُحذف من العناوين كلها (الأرقام الظاهرة للمستخدم — كرقم الطلب —
 *  تبقى). */
export function objectTitle(ref: string, state: SimState): string {
  const order = state.orders.find((o) => o.id === ref);
  if (order) return `طلب ${order.id}`;
  const debt = state.debts.find((d) => d.id === ref);
  if (debt) return debt.party || DEBT_KIND_WORDS[debt.kind]; // البند 4: بلا اسم يظهر بسببه
  const delivery = state.deliveries.find((d) => d.id === ref);
  if (delivery) return `إلى ${delivery.to}`;
  const fund = FUNDS.find((f) => f.id === ref);
  if (fund) return fund.name;
  const movement = state.movements.find((m) => m.id === ref);
  if (movement) return movement.party ?? movement.note ?? MOVEMENT_OP_WORDS[movement.op];
  return ref;
}

/** جولة المستخدم: the object sheets carry the object's REAL data now —
 *  movement (with the draft's save/discard), debt (with «سجّل دفعة»), fund
 *  (balance + its movements), order and delivery (SU2/SU3 fill those kinds).
 *  The ObjectSheet component itself stays a marker — its place rides the
 *  sheet as a marker chip so part B mounts the real component here. */
/** ح26 — خصائص onClosed لأوراق الحفظ عبر المضيفين: ObjectSheet و
 *  AskPanel ينقلان ما لا يعلنانه من الخصائص إلى Sheet نفسها
 *  (rest-forwarding — نمط تركيبهما الموثق)، فتصل خاصية المكوّن الجديدة
 *  (bfb3b71a) بلا وسيط آخر. إعلان onClosed على المضيفين مسجّل للوكيل
 *  الأول (DIAGNOSIS جولة الدمج الأخير) — حتى يُعلن يمرّ من هنا.
 */
function landedOnClosed(dispatch: (a: { type: 'ui/land/activate' }) => void) {
  return { onClosed: () => dispatch({ type: 'ui/land/activate' }) };
}

/** V01 (MICRO-EDIT-MOVEMENT §2 — .ln في النموذج): سطر تفصيل واحد —
 *  التسمية (label 14 ثانوي) في البداية والقيمة (16/500) في النهاية،
 *  وارتفاعه 44 بفاصل شعري فوقه. مع onPress يصير الصف زراً بنفس الشكل
 *  (افتح الطلب/كيف كانت — صفاً مفهوماً كبقية الصفوف). */
function DetailLine({ label, value, onPress }: { label: string; value: string; onPress?: () => void }) {
  const cls = 'sim-edit-ln';
  if (onPress) {
    return (
      <button type="button" className={`${cls} ${cls}--press`} onClick={onPress}>
        <small>{label}</small>
        <b>{value}</b>
      </button>
    );
  }
  return (
    <div className={cls}>
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}

/** V07: «عُدّلت مرتين» — كلمة العدّ لسجل التعديل. */
function pluralArEdits(n: number): string {
  return n === 2 ? 'مرتين' : `${n} مرات`;
}

/** مدخل زر «عدّل»: الورقة مباشرة، أو «عدّل هذه أولاً» عند المنع. */
function editEntryFor(state: SimState, m: Movement): string {
  const blocker = editBlockerOf(state, m);
  return blocker ? `blocked:${m.id}:${blocker}` : `edit:${m.id}`;
}

export function ObjectSheetShell({ title, refId, onDismiss }: { title: string; refId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ح40 — حالة الفتح تُثبّت عند أول رسم للورقة (تنغلق عند onSaveShown بعد
  // ~750 فلا يظهر تقلّب): المسودة تبقى بقسم حفظها كي يُرى ✓ داخل الزر.
  const [sticky] = useState(() => ({
    draft: state.movements.find((m) => m.id === refId)?.saved === false,
    payable: state.debts.find((d) => d.id === refId)?.settled === false,
  }));
  // R2-A12 (حكم المنسّق: الإجراء الأساسي هو الحالة التالية مباشرة فقط):
  // التسليم قبل موعده يمرّ بورقة تأكيد — المالك المسافر بإصبعه كان يسجّل
  // تسليماً لطلب لم يُنفّذ (قفزة بلا حرز). عند الموعد وبعده: مباشرة.
  const movement = state.movements.find((m) => m.id === refId);
  const debt = state.debts.find((d) => d.id === refId);
  const fund = FUNDS.find((f) => f.id === refId);

  if (movement && MONEY_NEXT_READY && movement.cancelled) {
    /* V06 (MICRO-EDIT-MOVEMENT §4): الملغاة تبقى في مكانها — المبلغ
     *  مشطوباً بشارة «ملغاة»، وأسطرها: النوع، و«كان من»، ومتى، و«أُلغيت»
     *  بوقتها — بلا زرّي الإلغاء والتعديل (لا شيء يُعدَّل بعد الإلغاء)
     *  وبلا سطر الملاحظة. */
    const Circle = movement.type === 'transfer' ? MoneyBetweenIcon : movement.type === 'in' ? MoneyInIcon : MoneyOutIcon;
    const fundLine =
      movement.type === 'transfer'
        ? `من ${FUND_CARD_NAME[movement.from!]} إلى ${FUND_CARD_NAME[movement.to!]}`
        : (FUND_CARD_NAME[movement.fund!] ?? '');
    const typeLine =
      movement.category
        ? `${MOVEMENT_OP_WORDS[movement.op]}، ${EXPENSE_CATEGORIES.find((c) => c.value === movement.category)?.label ?? ''}`
        : MOVEMENT_OP_WORDS[movement.op];
    /* وقت الإلغاء: آخر تعديل في سجلها (حركة الإلغاء تدفع editاً بوقته) */
    const cancelTime = movement.edits?.[movement.edits.length - 1];
    return (
      <Sheet label={title} onDismiss={onDismiss} {...landedOnClosed(dispatch)}>
        <div className="sim-edit-amount">
          <span className="sim-edit-amount-icon" aria-hidden="true">
            <Circle size={32} />
          </span>
          <span className="sim-edit-amount-value">
            <Money size="inherit" fils="small" value={moneyText(movement.amount)} direction={movement.type === 'transfer' ? 'transfer' : movement.type} />
          </span>
          <StatusBadge tone="neutral" label="ملغاة" />
        </div>
        <div className="sim-edit-lines">
          <DetailLine label="النوع" value={typeLine} />
          <DetailLine label="كان من" value={fundLine} />
          <DetailLine label="متى" value={`${dateDisplay(movement.date)}، ${time12(movement.time)}`} />
          {cancelTime ? <DetailLine label="أُلغيت" value={`${dateDisplay(cancelTime.date)}، ${time12(cancelTime.time)}`} /> : null}
        </div>
      </Sheet>
    );
  }

  if (movement && MONEY_NEXT_READY && !sticky.draft) {
    /* V01 (MICRO-EDIT-MOVEMENT §2 — شكل النموذج حرفياً): العنوان على سطر
     *  زر الإغلاق (عنوان الورقة عقد المكتبة 22 بإذن المالك)، والدائرة
     *  بجانب المبلغ تحته (.bg)، ثم أسطر النوع/من/متى/ملاحظة (.ln — سطر
     *  واحد، التسمية في البداية والقيمة في النهاية، فاصل شعري فوق كل
     *  سطر)، وصف «افتح الطلب» للمرتبطة كأي سطر، والزران في الشريط
     *  السفلي الأبيض بعرضين متساويين. المسودة تحتفظ بشكلها القائم. */
    const Circle = movement.type === 'transfer' ? MoneyBetweenIcon : movement.type === 'in' ? MoneyInIcon : MoneyOutIcon;
    const fundLine =
      movement.type === 'transfer'
        ? `من ${FUND_CARD_NAME[movement.from!]} إلى ${FUND_CARD_NAME[movement.to!]}`
        : (FUND_CARD_NAME[movement.fund!] ?? '');
    const typeLine =
      movement.category
        ? `${MOVEMENT_OP_WORDS[movement.op]}، ${EXPENSE_CATEGORIES.find((c) => c.value === movement.category)?.label ?? ''}`
        : MOVEMENT_OP_WORDS[movement.op];
    const whenLine = `${dateDisplay(movement.date)}، ${time12(movement.time)}`;
    return (
      <Sheet label={title} onDismiss={onDismiss} {...landedOnClosed(dispatch)}>
        <div className="sim-edit-amount">
          <span className="sim-edit-amount-icon" aria-hidden="true">
            <Circle size={32} />
          </span>
          <span className="sim-edit-amount-value">
            <Money size="inherit" fils="small" value={moneyText(movement.amount)} direction={movement.type === 'transfer' ? 'transfer' : movement.type} />
          </span>
        </div>
        <div className="sim-edit-lines">
          <DetailLine label="النوع" value={typeLine} />
          <DetailLine label="من" value={fundLine} />
          <DetailLine label="متى" value={whenLine} />
          {movement.note ? <DetailLine label="ملاحظة" value={movement.note} /> : null}
          {movement.linkedOrderId ? (
            <DetailLine
              label="مرتبط بـ"
              value="افتح الطلب"
              onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${movement.linkedOrderId}` })}
            />
          ) : null}
          {movement.edits?.length ? (
            /* V07: صف «كيف كانت قبل التعديل» بطاقة مستقلة تحت الأسطر —
                بأيقونته وسهمه و«عُدّلت مرتين» سطراً ثانياً. */
            <button
              type="button"
              className="sim-edit-history-row"
              onClick={() => dispatch({ type: 'ui/openSheet', id: `history:${movement.id}` })}
            >
              {/* رسم النموذج نفسه (V07): ساعة تدور عكساً */}
              <svg width="22" height="22" viewBox="0 0 256 256" fill="var(--mds-color-text-secondary)" aria-hidden="true">
                <path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" />
              </svg>
              <span className="sim-edit-history-row__text">
                <b>كيف كانت قبل التعديل</b>
                {movement.edits.length > 1 ? <small>عُدّلت {pluralArEdits(movement.edits.length)}</small> : null}
              </span>
              <BackIcon size={16} />
            </button>
          ) : null}
        </div>
        {isEditableMovement(movement) ? (
          /* §2: «ألغِ الحركة» بحد ونص أحمر، و«عدّل» ممتلئ — بعرضين
           *  متساويين في الشريط السفلي الأبيض. */
          <div className="sim-edit-act">
            <Button variant="danger" onPress={() => dispatch({ type: 'ui/openSheet', id: `cancelMove:${movement.id}` })}>
              ألغِ الحركة
            </Button>
            <Button variant="primary" onPress={() => dispatch({ type: 'ui/openSheet', id: editEntryFor(state, movement) })}>
              عدّل
            </Button>
          </div>
        ) : null}
      </Sheet>
    );
  }

  if (movement) {
    const isDraft = sticky.draft;
    // C2.4/البند 104 (الفحص 9): فاصلا سطر النوع ملحومان بما حولهما nbsp
    // (فشل movements f200: «مصروف أو شراء ·» ينهي سطراً و«·» يبدأ آخر).
    const kindLine = movement.type === 'transfer' ? `${MOVEMENT_OP_WORDS[movement.op]}\u00A0·\u00A0${FUNDS.find((f) => f.id === movement.from)?.name} ← ${FUNDS.find((f) => f.id === movement.to)?.name}` : `${MOVEMENT_OP_WORDS[movement.op]}\u00A0·\u00A0${movement.type === 'in' ? t('movement.in') : t('movement.out')}\u00A0·\u00A0${FUNDS.find((f) => f.id === movement.fund)?.name}`;
    /* القرار 85 §3/§8: الدائرة بدل القلم — قلم المسودة كان لكل حركة ولو
       لم تكن مسودة. الدائرة 28 (size.icon-movement) هي العلامة الوحيدة
       التي يحملها مبلغ: ممتلئة خضراء للداخل، مفرّغة بترولية للخارج،
       مركّبة تراكوتا للتحويل — بلا EntityMark حولها (§3)، والشاشة تمرر
       الاتجاه فتختار الدائرة واللون من المصدر الواحد. */
    const Circle = movement.type === 'transfer' ? MoneyBetweenIcon : movement.type === 'in' ? MoneyInIcon : MoneyOutIcon;
    return (
      <ObjectSheet
        label={title}
        leading={<Circle aria-hidden="true" />}
        value={<Money size="lg" value={moneyText(movement.amount)} direction={movement.type === 'transfer' ? 'transfer' : movement.type} />}
        trailing={isDraft ? <StatusBadge tone="waiting" label="مسودة" /> : undefined}
        onDismiss={onDismiss}
        {...landedOnClosed(dispatch)}
      >
        <SheetBody>
          <Surface>
            {/* 78د (قرار المالك بعد مراجعة 0.17.5): التاريخ وحده في
                الصف، والوقت تفصيل مكانه هذه الورقة — صفان صريحان
                أحدهما للتاريخ والآخر للوقت (كانا ملحمين في سطر واحد
                مع سطر النوع). ف4: المبلغ بلون اتجاهه في ورقته كما في
                «الحركات» ورأس اليوم وقائمة الدخل. */}
            <ObjectRow label={kindLine} caption="النوع" value={<Money value={moneyText(movement.amount)} direction={movement.type === 'transfer' ? 'transfer' : movement.type} />} />
            <ObjectRow label={dateDisplay(movement.date) ?? '—'} caption="التاريخ" />
            <ObjectRow label={time12(movement.time) ?? '—'} caption="الوقت" />
            <ObjectRow label={movement.party ?? '—'} caption={movement.party ? 'الطرف' : 'الطرف: —'} />
            <ObjectRow label={movement.note || '—'} caption={movement.note ? 'الوصف' : 'الوصف: —'} />
            {movement.linkedOrderId ? <ObjectRow label={`طلب ${movement.linkedOrderId}`} caption="مرتبط بـ" /> : null}
            {movement.linkedDeliveryId ? <ObjectRow label={movement.linkedDeliveryId} caption="مرتبط بتوصيل" /> : null}
            {movement.linkedDebtId ? <ObjectRow label={movement.linkedDebtId} caption="مرتبط بمستحق" /> : null}
          </Surface>
          {isDraft ? (
            <>
              <p className="sim-form-help">مسودة لم تُحفظ — لا تدخل في أي رصيد.</p>
              {/* الالتزام في لحظة الظهور لا في الضغط — تصميم §6.2-1
                  (القائمة لا تُدرج شيئًا قبل رؤية المالك ✓): مؤقّت الظهور
                  في المكتبة الجديدة يبقى حيًا حتى لو فُكّ الزر (bfb3b71a —
                  الالتزام هنا بقي خيارًا صادقًا لا التحايل القديم على
                  الإلغاء بالفك). الإضاءة ت11 تُفعَّل عند onClosed من
                  المكوّن (objectSheetOnClosed أدناه → landedOnClosed). */}
              <SaveButton
                label="احفظ المسودة"
                save={() => Promise.resolve()}
                // الالتزام عند الظهور (§6.2-1: لا إدراج قبل رؤية ✓) —
                // والإغلاق بمرساة SaveButton نفسها (closeSheetOnShown على
                // الورقة الحاضنة، لا النقر الصناعي القديم على الستار).
                onSaveShown={() => { dispatch({ type: 'draft/save' }); }}
                closeSheetOnShown
              />
              <div className="sim-sheet__gap" />
              <Button variant="text" onPress={() => { dispatch({ type: 'draft/discard' }); dispatch({ type: 'ui/openSheet', id: null }); }}>
                تجاهل المسودة
              </Button>
            </>
          ) : null}
        </SheetBody>
      </ObjectSheet>
    );
  }

  if (debt) {
    const settled = !sticky.payable && debt.settled;
    /* القرار 85 §2.3/ف5: الدين نفسه بلونه الواحد في البلاطة والصف
       والورقة — جهته هي المعنى: «لك» أخضر و«عليك» بترولي من
       direction، والقارئ يسمع كلمة الدين («لك 45 ديناراً») من srDebt
       لأن المرئي رقم مجرد. */
    const debtDirection = debt.side === 'forYou' ? 'in' : 'out';
    /* البند 4 (القرار 83): دين بلا اسم يظهر بسببه — وعنوانه سببه. */
    const debtLabel = debt.party || DEBT_KIND_WORDS[debt.kind];
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={debtLabel} />}
        value={<Money size="lg" value={moneyText(debt.remaining)} direction={debtDirection} srDebt={debt.side} />}
        /* §5: «متأخر» شارة انتظار كهرمانية (كانت problem — الكهرماني
           للشارات وحدها ولا رقم كهرماني). */
        trailing={settled ? <StatusBadge tone="done" label="سُدّد" /> : debt.overdue ? <StatusBadge tone="waiting" label="متأخر" /> : undefined}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={debtLabel} caption={debt.side === 'forYou' ? 'مستحق لك' : 'التزام عليك'} />
            <ObjectRow label={DEBT_KIND_WORDS[debt.kind]} caption="النوع" />
            {/* §2.3: الإجمالي عادي، والمدفوع والمتبقي بلون الجهة (لك
                أخضر / عليك بترولي) — في الورقة كما في البطاقة والصف. */}
            <ObjectRow label="الإجمالي" value={<Money value={moneyText(debt.total)} />} />
            <ObjectRow label="المدفوع" value={<Money value={moneyText(debt.paid)} direction={debtDirection} srDebt={debt.side} />} />
            <ObjectRow label="المتبقي" value={<Money value={moneyText(debt.remaining)} direction={debtDirection} srDebt={debt.side} />} />
            <ObjectRow label="الاستحقاق" value={<span>{debt.dueDate ? dateDisplay(debt.dueDate) : '—'}</span>} />
            <ObjectRow
              label={settled ? 'سُدّد' : debt.overdue ? 'متأخر' : '—'}
              caption={settled ? 'الحالة' : debt.overdue ? 'الحالة: متأخر' : 'الحالة: —'}
            />
            {debt.linkedOrderId ? <ObjectRow label={`طلب ${debt.linkedOrderId}`} caption="مرتبط بـ" /> : null}
            {debt.note ? <ObjectRow label={debt.note} caption="القصة" /> : null}
          </Surface>
          {/* البند 4: دين قديم بلا اسم — يمكن إضافة اسمه من صفحته. */}
          {!debt.party.trim() ? <DebtNameAdd debtId={debt.id} /> : null}
          {/* البند 9: دين سابق — تصحيحه من صفحته (يُرفض مع عرض
              العمليات المانعة إن سُجّل عليه تحصيل أو سداد). */}
          {debt.kind === 'priorReceivable' || debt.kind === 'priorPayable' ? (
            <ActionBar
              label="صحّح"
              onPress={() => dispatch({ type: 'ui/openSheet', id: `priorDebtFix:${debt.id}` })}
            />
          ) : null}
          {settled ? (
            <p className="sim-form-help">سُدّد بالكامل — لا تحصيل عليه.</p>
          ) : debt.side === 'forYou' ? (
            <>
              <ActionBar
                label="تحصيل"
                onPress={() => dispatch({ type: 'ui/openSheet', id: `pay:${debt.id}` })}
              />
            </>
          ) : (
            <p className="sim-form-help">التزامك للمورد — سجّل سدادك من الأزرار السريعة ← صادر.</p>
          )}
        </SheetBody>
      </ObjectSheet>
    );
  }

  const order = state.orders.find((o) => o.id === refId);
  if (order) {
    // P-21 (القرار 80): صفحة الطلب الكاملة — الأقسام الإحدى عشر
    // وأزرارها حسب جدول المرجع، ولا «اعتمد الطلب» (أُلغي مع
    // needsReview). نوافذ الإلغاء والمرتجع والتعديل تفتحها
    // OrderPage بمعرفات أوراق أدناه (cancelSale:/returnOrder:/editOrder:).
    return <OrderPage order={order} onDismiss={onDismiss} />;
  }
  const delivery = state.deliveries.find((d) => d.id === refId);
  if (delivery) {
    const driverView = state.role === 'driver';
    const valid = delivery.quotes.find((q) => q.state === 'valid');
    const expired = valid?.expiresInMinutes !== undefined && minutesSinceOpen() > valid.expiresInMinutes;
    const STAGE_WORDS: Record<string, string> = {
      created: 'أُنشئ', awaitingQuote: 'بانتظار عرض سعر', quoteArrived: 'عرض سعر وصل',
      accepted: 'مقبول', inProgress: 'قيد التنفيذ', done: 'تمّ', failed: 'تعذّر',
    };
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={delivery.owner} />}
        value={valid ? <Money size="lg" value={moneyText(valid.amount)} /> : undefined}
        trailing={<StatusBadge tone={delivery.status === 'failed' ? 'problem' : delivery.status === 'done' ? 'done' : 'info'} label={STAGE_WORDS[delivery.status] ?? delivery.status} />}
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow label={delivery.owner} caption="المالك" />
            <ObjectRow label={`${delivery.from} ← ${delivery.to}`} caption="من ← إلى" />
            <ObjectRow label="الموعد" value={<span>{`${dateDisplay(delivery.date)}${delivery.time ? ` · ${time12(delivery.time)}` : ''}`}</span>} />
            <ObjectRow label={delivery.driver ?? '—'} caption={delivery.driver ? 'السائق' : 'السائق: —'} />
            <ObjectRow label="المرحلة" value={<span>{STAGE_WORDS[delivery.status] ?? delivery.status}</span>} />
            {delivery.description ? <ObjectRow label={delivery.description} caption="الوصف" /> : null}
            {delivery.quotes.map((q, i) => (
              <ObjectRow
                key={i}
                label={<><Money value={moneyText(q.amount)} /> · {time12(q.time)}</>}
                caption={q.state === 'accepted' ? 'عرض مقبول' : q.state === 'superseded' ? 'مستبدل' : expired ? 'انتهى' : 'ساري'}
                value={<Money value={moneyText(q.amount)} />}
              />
            ))}
          </Surface>
          {delivery.status === 'quoteArrived' && !driverView && !expired ? (
            <ActionBar
              label="اقبل العرض"
              onPress={() => {
                dispatch({ type: 'quote/accept', deliveryId: delivery.id });
                dispatch({ type: 'ui/openSheet', id: null });
              }}
            />
          ) : null}
          {delivery.status === 'quoteArrived' && !driverView && expired ? (
            <p className="sim-form-help">انتهى عرض السعر — اطلب عرضًا جديدًا.</p>
          ) : null}
          {delivery.status === 'awaitingQuote' && driverView ? (
            <DriverQuoteForm deliveryId={delivery.id} />
          ) : null}
          {delivery.status === 'quoteArrived' && driverView ? (
            <p className="sim-form-help">عرضك بانتظار قرار المالك.</p>
          ) : null}
          {delivery.status === 'inProgress' && driverView ? (
            <DriverCompleteForm deliveryId={delivery.id} />
          ) : null}
          {delivery.status === 'failed' && !driverView && !delivery.issueClosed ? (
            <>
              <p className="sim-form-help">سائقك اعتذر عن التسليم — القرار لك دون إعادة البيانات:</p>
              <ActionBar
                label="وافق على المقترح"
                onPress={() => {
                  dispatch({ type: 'issue/resolve', deliveryId: delivery.id, approve: true });
                  dispatch({ type: 'ui/openSheet', id: null });
                }}
              />
              <div className="sim-sheet__gap" />
              <Button variant="text" onPress={() => { dispatch({ type: 'issue/resolve', deliveryId: delivery.id, approve: false }); dispatch({ type: 'ui/openSheet', id: null }); }}>
                ارفض وأعد المهمة للسائق
              </Button>
            </>
          ) : null}
        </SheetBody>
      </ObjectSheet>
    );
  }

  if (fund) {
    const draft = state.movements.find((m) => !m.saved && (m.fund === fund.id || m.from === fund.id));
    const fundMovements = state.movements.filter((m) => m.saved && (m.fund === fund.id || m.from === fund.id || m.to === fund.id)).slice(-6).reverse();
    /* القرار 85 §2.2: صندوق تحت الصفر — رصيد «−» أحمر من Money نفسها،
       وشارة «تحت الصفر» (problem) في رأس الورقة وصف «الرصيد الآن»،
       وتختفي مع الإخفاء (§6/ف17). شارة واحدة في الرأس: المشكلة قبل
       الانتظار (§5) — «تحت الصفر» تغلب شارة المسودة. */
    const balance = fundBalance(state.movements, fund.id);
    const belowZero = balance < 0 && !state.amountsHidden;
    /* §2.1: شارة «صارت تحت الصفر» على حركة العبور في ورقة الصندوق
       أيضاً — المحدّد المشترك نفسه (ح9 — كانت المحفظة قبل حذفها بقرار المالك 24/12/2026)، وتختفي مع الإخفاء. */
    const crossed = crossedZeroIds(state.movements);
    return (
      <ObjectSheet
        label={title}
        leading={<EntityMark size="lg" value={fund.name} />}
        value={<Money size="lg" value={moneyText(fundBalance(state.movements, fund.id))} />}
        trailing={
          belowZero ? (
            <StatusBadge tone="problem" label="سالب" />
          ) : draft ? (
            <StatusBadge tone="waiting" label="مسودة" />
          ) : undefined
        }
        onDismiss={onDismiss}
      >
        <SheetBody>
          <Surface>
            <ObjectRow
              label="الرصيد الآن"
              value={<Money value={moneyText(fundBalance(state.movements, fund.id))} />}
              trailing={belowZero ? <StatusBadge tone="problem" label="سالب" /> : undefined}
            />
            {/* §2.1: مسودة الصندوق صفّها MovementRow — دائرة اتجاهها
                ولونه وشارة «لم يُحفظ» (كانت ObjectRow بقلم وكلمة
                ملحومة). */}
            {draft ? (
              <MovementRow
                label={draft.note || MOVEMENT_OP_WORDS[draft.op]}
                caption={`${MOVEMENT_OP_WORDS[draft.op]} · ${FUNDS.find((f) => f.id === draft.fund)?.name ?? FUNDS.find((f) => f.id === draft.from)?.name}`}
                value={filsToMoneyString(draft.amount)}
                direction={draft.type === 'in' ? 'in' : 'out'}
                draft
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${draft.id}` })}
              />
            ) : null}
            {/* §8 (ورقة الصندوق ← 2.1): حركاته بالصف نفسه الذي ترسم به
                «الحركات» — الدائرة واللون من direction/TransferRow،
                والتاريخ وحده تحت المبلغ (78د)، وشارة العبور على
                صاحبها. */}
            {fundMovements.map((m) =>
              m.type === 'transfer' ? (
                <TransferRow
                  key={m.id}
                  from={FUNDS.find((f) => f.id === m.from)?.name ?? '—'}
                  to={FUNDS.find((f) => f.id === m.to)?.name ?? '—'}
                  caption={m.note || MOVEMENT_OP_WORDS[m.op]}
                  value={filsToMoneyString(m.amount)}
                  time={dateDisplay(m.date) ?? undefined}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                />
              ) : (
                <MovementRow
                  key={m.id}
                  label={m.party ?? m.note ?? MOVEMENT_OP_WORDS[m.op]}
                  caption={m.party ? `${MOVEMENT_OP_WORDS[m.op]} · ${FUNDS.find((f) => f.id === m.fund)?.name}` : FUNDS.find((f) => f.id === m.fund)?.name}
                  value={filsToMoneyString(m.amount)}
                  direction={m.type === 'in' ? 'in' : 'out'}
                  time={dateDisplay(m.date) ?? undefined}
                  badge={
                    crossed.has(m.id) && !state.amountsHidden
                      ? { label: 'رصيد سالب', tone: 'problem' }
                      : undefined
                  }
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
                />
              ),
            )}
          </Surface>
        </SheetBody>
      </ObjectSheet>
    );
  }

  return (
    <ObjectSheet label={title} onDismiss={onDismiss}>
      <SheetBody>
        <EmptyState label="لا تفاصيل متاحة بعد." />
      </SheetBody>
    </ObjectSheet>
  );
}

/** البند 4 (أمر المالك 29/12/2026 — الدين لازم له اسم): إضافة اسم
 *  لدين قديم بلا اسم من صفحة الدين — «أدخل الاسم» عند الحقل بعد
 *  المحاولة، وبلا اسم لا يتغير شيء. الاسم وحده يتغير (بلا فرق
 *  فلس في أي رقم). */
function DebtNameAdd({ debtId }: { debtId: string }) {
  const dispatch = useSimDispatch();
  const [name, setName] = useState('');
  const [attempted, setAttempted] = useState(false);
  return (
    <>
      <p className="sim-form-help">دين بلا اسم — أضف اسم صاحبه.</p>
      <TextField
        label="الاسم"
        value={name}
        onChange={setName}
        {...(attempted && name.trim().length === 0 ? { error: true } : {})}
      />
      {attempted && name.trim().length === 0 ? (
        <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
      ) : null}
      <ActionBar
        label="احفظ الاسم"
        onPress={() => {
          if (!name.trim()) {
            setAttempted(true);
            return;
          }
          dispatch({ type: 'debt/rename', debtId, party: name.trim() });
          /* الاسم حفظ فور ضغطه — صفحة الدين تُحدَّث بالاسم الجديد
           *  (الورقة ترسم داخلها فتُغلق بالفعل المباشر). */
        }}
      />
    </>
  );
}

export function PaymentSheet({ debtId, onDismiss }: { debtId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const debt = state.debts.find((d) => d.id === debtId);
  const [form, setForm] = useState<{ amount: string; fund: FundId | undefined }>({ amount: '', fund: undefined });
  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً. */
  const [exitAsk, setExitAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const askClose = () => (!saved && (form.amount.trim() !== '' || form.fund !== undefined) ? setExitAsk(true) : onDismiss());
  const amount = Math.round(Number.parseFloat(form.amount) * 1000);
  const tooMuch = debt !== undefined && Number.isFinite(amount) && amount > debt.remaining;
  const complete = debt !== undefined && amount > 0 && !tooMuch && form.fund !== undefined;
  if (!debt) return null;
  return (
    <Sheet
      label={`تحصيل · ${debt.party || DEBT_KIND_WORDS[debt.kind]}`}
      size="full"
      onDismiss={askClose}
      // ح26 — مثل ورقة الحركة: onClosed من المكوّن يفعّل الوصل المعلّق.
      onClosed={() => dispatch({ type: 'ui/land/activate' })}
    >
      <SheetBody>
        <AmountField
          label="المبلغ"
          value={form.amount}
          onChange={(v) => setForm((f) => ({ ...f, amount: v }))}
          caption={`المتبقي ${dinarText(moneyText(debt.remaining))}`}
        />
        {tooMuch ? <p className="sim-form-help sim-form-help--error">{`اكتب مبلغاً حتى ${moneyText(debt.remaining)} د.`}</p> : null}
        <FundPicker
          label="الصندوق"
          direction="in"
          items={FUNDS.map((f) => ({
            value: f.id,
            label: f.name,
            balance: moneyText(fundBalance(state.movements, f.id)),
          }))}
          value={form.fund}
          onChange={(v) => setForm((f) => ({ ...f, fund: v as FundId }))}
        />
        <SaveState saveState="draft" />
        {/* القرار 80ب — P-71: التحصيل الأقل من المتبقي يسأل
            «يبقى مستحقاً» أو «لن يُحصَّل» (يستدعي الثالث هذا المكوّن
            نفسه من P-63). المكوّن ظاهر حين التحصيل دون المتبقي،
            و«لن يُحصَّل» يشطب الباقي (Q17). */}
        {complete && amount > 0 && amount < debt.remaining ? (
          <ShortfallChoice
            remaining={debt.remaining - amount}
            onChoose={(choice) => {
              dispatch({ type: 'debt/pay', debtId: debt.id, amount, fund: form.fund! });
              if (choice === 'writeoff') {
                dispatch({ type: 'debt/writeoff', debtId: debt.id, amount: debt.remaining - amount });
              }
            }}
          />
        ) : null}
        <SaveButton
          label="تحصيل"
          disabled={!complete}
          save={() => {
            if (!complete || !form.fund) return;
            setSaved(true);
            dispatch({ type: 'debt/pay', debtId: debt.id, amount, fund: form.fund });
          }}
          closeSheetOnShown
        />
      </SheetBody>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDismiss}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}

/** A listing's details sheet (§5.8): Gallery الحقيقية (صور المحاكاة
 *  بعددها — بلا ملفات)، وPriceTierTable الحقيقية (مقفلة للزائر)،
 *  وSupplierHeader وContactBar الحقيقيتان (رقم المورد ليس في بيانات
 *  المحاكاة فالشريط بأزراره بلا رقم؛ للزائر مقفول ق2). */
export function ListingSheet({ listing, onDismiss }: { listing: Listing; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const locked = state.role === 'guest' && !state.buyer;
  const ownApproved = state.role === 'supplier' && listing.supplier === 'مخبز الأصيل للجملة' && listing.status === 'approved';
  const supplierListings = state.listings.filter((l) => l.supplier === listing.supplier);
  return (
    <Sheet label={listing.title} onDismiss={onDismiss}>
      <SheetBody>
        <Gallery
          items={Array.from({ length: listing.imageCount }, (_, i) => ({
            value: simPhotoDataUrl(i),
            caption: listing.title,
          }))}
        />
        <PriceTierTable
          items={
            listing.tiers
              ? listing.tiers.map((t) => ({ from: t.min, to: t.max ?? undefined, price: moneyText(t.price) }))
              : [{ from: 1, price: moneyText(listing.price ?? 0) }]
          }
          locked={locked}
        />
        <SupplierHeader
          label={listing.supplier}
          caption={listing.governorate}
          items={supplierListings.length}
        />
        <ContactBar value="" label={listing.supplier} market locked={locked} pair="links" />
        {ownApproved ? (
          <ObjectRow
            label="عدّل الإعلان"
            caption="السعر الجديد يذهب للمراجعة كما في ع4"
            onPress={() => {
              dispatch({ type: 'ui/openListing', id: null });
              dispatch({ type: 'ui/openSheet', id: `editListing:${listing.id}` });
            }}
          />
        ) : null}
        <ObjectRow
          label="أبلغ عن الإعلان"
          // عيب جولة التصليح 7و: caption كانت «more» الإنجليزية المتروكة —
          // سطر ثانٍ عربي صادق يشرح أثر البلاغ.
          caption="يصل البلاغ إلى المنصة لمراجعته"
          onPress={() => {
            // The listing slot shadows the sheet slot, so the report sheet
            // only appears after the listing sheet leaves (جولة الناقد: the
            // row was dead — the report sheet never showed).
            dispatch({ type: 'ui/openListing', id: null });
            dispatch({ type: 'ui/openSheet', id: `report:${listing.id}` });
          }}
        />
      </SheetBody>
    </Sheet>
  );
}

/** The report sheet (ر5.3) — جولة المستخدم: the reason rows are TEMPORARY
 *  built rows under the ReportSheet marker (its §5.2.7 reasons), and the
 *  report really lands on the listing for the reviewer's queue. */
export function ReportSheetShell({ listing, onDismiss, onSent }: { listing: Listing; onDismiss: () => void; onSent?: () => void }) {
  const dispatch = useSimDispatch();
  // ReportSheet الحقيقية: أسباب §5.2.7 من التطبيق، والإرسال يبلّغ عرضًا
  //  حقيقيًا فيطابق طابور المراجعة (ر5.3).
  return (
    <ReportSheet
      items={['معلومات مضللة', 'إعلان مزعج', 'مخالف لقواعد السوق']}
      onDismiss={onDismiss}
      onChange={(index) => {
        const reasons = ['معلومات مضللة', 'إعلان مزعج', 'مخالف لقواعد السوق'];
        dispatch({ type: 'listing/report', listingId: listing.id, reason: reasons[index] ?? 'معلومات مضللة' });
        // الورقة الحقيقية لا تُغلق نفسها — الإغلاق من التطبيق بعد الإرسال.
        dispatch({ type: 'ui/openSheet', id: null });
        // §5.5-5: «بعد النجاح تُغلق، وToast «أُرسل البلاغ»» — الـToast من
        // التطبيق (عقد المكتبة في docstring ReportSheet) لا من الورقة.
        onSent?.();
      }}
    />
  );
}

/** MC3 — ورقة «عملية جديدة» (4.2): قائمة مفاتيح العمليات الأربعة نفسها
 *  وترتيبها في الصف (C-07)؛ الضغط على عنصر يفتح ورقة الحركة بالمفتاح
 *  المعروض — بلا ورقة ثانية في DOM (ق1)، وإغلاق النموذج يعود إلى القسم. */
export function NewOperationSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  // المرتجع بعد المقاطعة (P-12): مسودة حركة لم تُحفظ — ReviewCard
  //  المطوية بنتيجتها، وفتحها يعيد ورقة المسودة (حفظها أو تجاهلها).
  const draft = state.movements.find((m) => !m.saved);
  return (
    <Sheet label="عملية جديدة" onDismiss={onDismiss}>
      <SheetBody>
        {draft ? (
          <ReviewCard
            label={`مسودة ${draft.type === 'in' ? t('movement.in') : draft.type === 'out' ? t('movement.out') : 'تحويل'} · ${draft.note || 'بلا وصف'}`}
            caption="حركة لم تُحفظ — لا تدخل في أي رصيد"
            amount={{ value: filsToMoneyString(draft.amount) }}
            choices={[
              { value: 'open', label: 'أكمل المسودة' },
              { value: 'discard', label: 'تجاهل المسودة' },
            ]}
            onChoose={(v) => {
              if (v === 'open') dispatch({ type: 'ui/openSheet', id: `object:${draft.id}` });
              else dispatch({ type: 'draft/discard' });
            }}
          />
        ) : null}
        {/* QuickActions الحقيقية بlayout=list: العناصر نفسها وترتيب C-07
            (ورقة واحدة في DOM — الاختيار يفتح ورقة النموذج). */}
        <QuickActions
          layout="list"
          label="عملية جديدة"
          items={QUICK_ACTIONS.map((a) => ({
            value: a.value,
            label: a.label,
            fullLabel: a.fullLabel,
            icon:
              a.value === 'sale' ? (
                <OpSaleIcon />
              ) : a.value === 'collect_pay' ? (
                <OpCollectPayIcon />
              ) : a.value === 'expense' ? (
                <OpExpenseIcon />
              ) : (
                <OpOwnerIcon />
              ),
          }))}
          onPress={(value) =>
            // القرار 80ب: «بيع أو طلب» من «عملية جديدة» يفتح نموذج P-60.
            dispatch({ type: 'ui/openSheet', id: value === 'sale' ? 'saleOrder' : `movement:${value}` })
          }
        />
      </SheetBody>
    </Sheet>
  );
}

/** The movement form (2.7's ورقة «سجّل حركة») — جولة المستخدم: the form now
 *  WORKS end to end. The batch-2 controls that own type/fund/date are still
 *  markers, so until they mount the sim offers TEMPORARY real controls
 *  (built SegmentedControl rows) under each marker — documented in
 *  REPORT-SIM as a temporary accommodation; the save stays disabled with its
 *  reason until the form is complete. MC3: الأزرار السريعة و«عملية جديدة»
 *  تفتحها بمفتاح العملية (preset) فيصير النوع وورد مانج جاهزين. */
export function MovementSheet({ onDismiss, preset }: { onDismiss: () => void; preset?: { op: Movement['op']; type: 'in' | 'out' | 'transfer' } }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [form, setForm] = useState<{
    type: MovementInput['type'] | undefined;
    /** مانج §10.2: تصنيف المصروف من ChoiceGrid. */
    category: string | null;
    fund: FundId | undefined;
    from: FundId | undefined;
    to: FundId | undefined;
    amount: string;
    party: string;
    note: string;
    /** التاريخ ISO (DateLine تعيده). */
    day: string;
  }>({ type: preset?.type, category: null, fund: undefined, from: undefined, to: undefined, amount: '', party: '', note: '', day: SIM_TODAY });
  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً
   *  (W07). */
  const [initialForm] = useState(form);
  const [exitAsk, setExitAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const askClose = () =>
    !saved && JSON.stringify(form) !== JSON.stringify(initialForm) ? setExitAsk(true) : onDismiss();
  // خطأ «اختر النوع» عند المحاولة والحفظ بلا نوع (§1.5-4).
  const [touchedType, setTouchedType] = useState(false);
  const amountOk = Number.parseFloat(form.amount) > 0;
  const transferReady = form.type !== 'transfer' || (form.from !== undefined && form.to !== undefined && form.from !== form.to);
  const sameFund = form.type === 'transfer' && form.from !== undefined && form.to !== undefined && form.from === form.to;
  const complete = form.type !== undefined && amountOk && transferReady && (form.type === 'transfer' || form.fund !== undefined);
  // خيارات FundPicker: الصندوقان بأرصدتهما الحية (Money يخفيها بالمخفي).
  const fundOptions = FUNDS.map((f) => ({
    value: f.id,
    label: f.name,
    balance: moneyText(fundBalance(state.movements, f.id)),
  }));
  // خيارات PartyPicker: الأطراف المعروفون من بيانات المحاكاة.
  const partyOptions = [
    ...Object.values(OTHER_PARTIES),
    ...new Set(state.movements.filter((m) => m.party).map((m) => m.party!)),
    ...new Set(state.debts.map((d) => d.party)),
  ].map((p) => ({ value: p, label: p }));
  return (
    <Sheet
      label="سجّل حركة"
      size="full"
      onDismiss={askClose}
      // ح26 — إشارة اكتمال الخروج من المكوّن نفسه (bfb3b71a): ورقة الحفظ
      // تفعّل الوصل المعلّق لحظة خروجها (ت11) — الموزّع يتجاهله بلا معلّق.
      onClosed={() => dispatch({ type: 'ui/land/activate' })}
    >
      <SheetBody>
        {/* MovementTypeControl الحقيقي (§1.5): ثلاثة أجزاء بحالتها. */}
        <MovementTypeControl
          value={form.type}
          onChange={(v) => { setTouchedType(true); setForm((f) => ({ ...f, type: v as MovementInput['type'] })); }}
          state={touchedType && !form.type ? 'error' : 'idle'}
        />
        <AmountField
          label="المبلغ"
          value={form.amount}
          onChange={(amount) => setForm((f) => ({ ...f, amount }))}
        />
        {/* AmountKeypad الحقيقي (§1.4): المفاتيح تُطبَّق من التطبيق على
            قيمة الحقل — النقطة مرة، وثلاث كسور، والمسح الطويل يمسح الكل. */}
        <AmountKeypad
          value={form.amount}
          onChange={(key) =>
            setForm((f) => {
              if (key === 'backspace') return { ...f, amount: f.amount.slice(0, -1) };
              if (key === '.') return f.amount.includes('.') ? f : { ...f, amount: f.amount === '' ? '0.' : f.amount + '.' };
              if (key === '000') {
                const frac = f.amount.split('.')[1] ?? '';
                if (f.amount.includes('.') && frac.length + 3 > 3) return f;
                return { ...f, amount: f.amount + '000' };
              }
              const frac = f.amount.split('.')[1] ?? '';
              if (f.amount.includes('.') && frac.length + 1 > 3) return f;
              return { ...f, amount: f.amount + key };
            })
          }
          onLongPress={() => setForm((f) => ({ ...f, amount: '' }))}
        />
        {form.type === 'transfer' ? (
          <>
            {/* FundPicker الحقيقيان (§3.5): من/إلى بأرصدتهما، والخطأ
                المباشر عند تشابه الصندوقين. */}
            <FundPicker
              label="من"
              direction="transfer"
              items={fundOptions}
              value={form.from}
              state={sameFund ? 'error' : 'idle'}
              onChange={(v) => setForm((f) => ({ ...f, from: v as FundId }))}
            />
            <FundPicker
              label="إلى"
              direction="transfer"
              items={fundOptions}
              value={form.to}
              state={sameFund ? 'error' : 'idle'}
              onChange={(v) => setForm((f) => ({ ...f, to: v as FundId }))}
            />
            {sameFund ? <p className="sim-form-help sim-form-help--error">من وإلى لا يكونان الصندوق نفسه.</p> : null}
          </>
        ) : (
          <FundPicker
            label="الصندوق"
            direction={form.type === 'out' ? 'out' : 'in'}
            items={fundOptions}
            value={form.fund}
            onChange={(v) => setForm((f) => ({ ...f, fund: v as FundId }))}
          />
        )}
        {/* PartyPicker الحقيقي (§1.10): الأطراف المعروفون من بيانات
            المشروع، وصف الإضافة يقبل طرفًا جديدًا، والمسح يفرّغ الحقل. */}
        <PartyPicker
          label="الطرف"
          mode="party"
          items={partyOptions}
          value={form.party ? { value: form.party, label: form.party } : undefined}
          onChange={(p) => setForm((f) => ({ ...f, party: p?.label ?? '' }))}
        />
        {/* التصنيف مانج (§10.2): ChoiceGrid الحقيقية في رحلة المصروف
            فقط — صندوق مغلق بلا «توصيل طلب» (داخلي من الطلب). */}
        {form.type === 'out' ? (
          <ChoiceGrid
            label="تصنيف المصروف"
            items={EXPENSE_CATEGORIES}
            value={form.category}
            onChange={(v) => setForm((f) => ({ ...f, category: v }))}
          />
        ) : null}
        {/* DateLine الحقيقية (مانج 2.4): «التاريخ: اليوم» وفتح شبكة
            الشهر المقفولة عند اليوم المثبت للمحاكاة. */}
        <DateLine
          value={form.day}
          today={SIM_TODAY}
          onChange={(v) => setForm((f) => ({ ...f, day: v }))}
        />
        <TextArea
          label="ملاحظة"
          value={form.note}
          onChange={(note) => setForm((f) => ({ ...f, note }))}
          caption="اختياري"
        />
        <SaveState saveState="draft" />
        {!complete ? (
          <p className="sim-form-help">
            {sameFund
              ? 'اختر صندوقين مختلفين للتحويل.'
              : !form.type
                ? 'اختر النوع.'
                : !amountOk
                  ? 'أدخل المبلغ.'
                  : form.type === 'transfer'
                    ? 'اختر من وإلى.'
                    : 'اختر الصندوق.'}
          </p>
        ) : null}
        <SaveButton
          label="احفظ الحركة"
          disabled={!complete}
          save={() => {
            if (!complete || !form.type) return;
            const input: MovementInput = {
              type: form.type,
              ...(form.type === 'out' && form.category ? { category: form.category as MovementInput['category'] } : {}),
              ...(preset ? { op: preset.op } : {}),
              fund: form.type === 'transfer' ? undefined : form.fund,
              from: form.type === 'transfer' ? form.from : undefined,
              to: form.type === 'transfer' ? form.to : undefined,
              amount: Math.round(Number.parseFloat(form.amount) * 1000),
              party: form.party.trim() || null,
              note: form.note,
              date: form.day !== SIM_TODAY ? form.day : undefined,
            };
            setSaved(true);
            dispatch({ type: 'movement/save', input });
          }}
          closeSheetOnShown
        />
      </SheetBody>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDismiss}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}

/** The delivery form (م1 §4.10's ورقة «اطلب توصيلاً») — جولة المستخدم: the
 *  form WORKS with its real parts: من/إلى حقلا نص (مواصفة §4.10 نفسها —
 *  «LocationSlot «من» و«إلى» (حقلا نص)»)، واليوم بـDateQuickChips الحقيقية
 *  (اليوم/غدًا + «تاريخ آخر» من شبكة الشهر)، والوقت بـTimePicker الحقيقي،
 *  والسائق بـPartyPicker (السائقون المعتمدون — مواصفة §4.10 «بوضع
 *  السائقين المعتمدين»). */
export function NewDeliverySheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [form, setForm] = useState<{
    from: string;
    to: string;
    /** DD/MM/YYYY — صيغة رقائق التاريخ. */
    day: string;
    /** دقائق من منتصف الليل — صيغة حقل الوقت. */
    minutes: number | undefined;
    description: string;
    driver: string | null;
  }>({ from: '', to: '', day: isoToDisplay(SIM_TODAY), minutes: undefined, description: '', driver: null });
  /* 12-sheet-or-page (البند 10): من يكتب — شاشة كتابة كاملة و✕ فوق
   *  كتابة غير محفوظة يسأل أولاً. */
  const [initialForm] = useState(form);
  const [exitAsk, setExitAsk] = useState(false);
  /* الإرسال يغلق بui/openSheet مباشرة (لا عبر onDismiss) فلا يحتاج
   *  علم حفظ — السؤال لـ✕ وحده. */
  const askClose = () =>
    JSON.stringify(form) !== JSON.stringify(initialForm) ? setExitAsk(true) : onDismiss();
  const approvedDrivers = state.drivers.filter((d) => d.status === 'approved');
  const driverOptions = approvedDrivers.map((d) => ({ value: d.id, label: d.name, caption: d.phone }));
  // غد اليوم المثبت — رقاقة «غدًا» (DD/MM/YYYY).
  const tomorrowIso = (() => {
    const d = new Date(`${SIM_TODAY}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  })();
  const complete =
    form.from.trim() !== '' && form.to.trim() !== '' && form.driver !== null;
  return (
    <Sheet label="اطلب توصيلاً" size="full" onDismiss={askClose}>
      <SheetBody>
        <TextField label="من" placeholder="مثال: طبربور" value={form.from} onChange={(from) => setForm((f) => ({ ...f, from }))} />
        <TextField label="إلى" placeholder="مثال: الزرقاء، حي معصوم" value={form.to} onChange={(to) => setForm((f) => ({ ...f, to }))} />
        <DateQuickChips
          label="اليوم"
          items={[
            { value: isoToDisplay(SIM_TODAY), label: 'اليوم' },
            { value: isoToDisplay(tomorrowIso), label: 'غدًا' },
          ]}
          min={isoToDisplay(SIM_TODAY)}
          value={form.day}
          onChange={(v) => setForm((f) => ({ ...f, day: v }))}
        />
        <TimePicker
          label="وقت التوصيل"
          value={form.minutes}
          onChange={(v) => setForm((f) => ({ ...f, minutes: v }))}
        />
        <TextArea
          label="الوصف"
          value={form.description}
          onChange={(description) => setForm((f) => ({ ...f, description }))}
          caption="اختياري"
        />
        <PartyPicker
          label="السائق"
          items={driverOptions}
          value={form.driver ? { value: form.driver, label: form.driver } : undefined}
          onChange={(p) => setForm((f) => ({ ...f, driver: p?.label ?? null }))}
        />
        <SaveState saveState="draft" />
        {!complete ? (
          <p className="sim-form-help">
            {form.from.trim() === '' ? 'اكتب من أين يبدأ التوصيل.' : form.to.trim() === '' ? 'اكتب إلى أين.' : form.driver === null ? 'اختر السائق.' : ''}
          </p>
        ) : null}
        <ActionBar
          label="أرسل الطلب"
          disabled={!complete}
          onPress={() => {
            if (!complete || !form.driver) return;
            const input: DeliveryInput = {
              from: form.from.trim(),
              to: form.to.trim(),
              date: displayToIso(form.day),
              time: form.minutes !== undefined ? minutesToClock(form.minutes) : null,
              content: form.description,
              driver: form.driver,
            };
            dispatch({ type: 'delivery/create', input });
            dispatch({ type: 'ui/openSheet', id: null });
          }}
        />
      </SheetBody>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDismiss}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}

/** جولة المستخدم: the driver's quote form inside ت4's sheet — البطاقة
 *  الحقيقية على شاشة السائق تحمل النموذج نفسه (الوحدة 1)، وهذه نسخة
 *  الورقة بحقوله الحقيقية (المكون من الوحدة 1 أيضًا يفتح الورقة من
 *  البطاقة فتظل طريقًا ثانيًا للنموذج ذاته). */
function DriverQuoteForm({ deliveryId }: { deliveryId: string }) {
  const dispatch = useSimDispatch();
  const [amount, setAmount] = useState('');
  const fils = Math.round(Number.parseFloat(amount) * 1000);
  const ok = Number.isFinite(fils) && fils > 0;
  return (
    <>
      <AmountField label="سعرك" value={amount} onChange={setAmount} caption="بالدينار" />
      <ActionBar
        label="أرسل العرض"
        disabled={!ok}
        onPress={() => {
          if (!ok) return;
          dispatch({ type: 'quote/submit', deliveryId, amount: fils });
          dispatch({ type: 'ui/openSheet', id: null });
        }}
      />
    </>
  );
}

/** جولة المستخدم: the driver's completion on ت3 — الإثبات ببطاقة
 *  الالتقاط الحقيقية (EvidenceSlot §4.6 — التعذير/السحب الحقيقيان على
 *  البطاقة نفسها في شاشة السائق؛ هنا زر الإتمام معطّل حتى الصورة
 *  كبطاقة البطاقة نفسها). */
function DriverCompleteForm({ deliveryId }: { deliveryId: string }) {
  const dispatch = useSimDispatch();
  // الصورة في المحاكاة (SVG بيانات) — الكاميرا الحقيقية خارج المحاكاة.
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  return (
    <>
      {/* S-نقل (القرار 42): EvidenceSlot هُجر — الإثبات PhotoUploader
          single (صورة واحدة). في المحاكاة الكاميرا SVG بيانات: الإضافة
          تضع صورة المحاكاة والإزالة تمسحها. */}
      <PhotoUploader
        label="صورة الإثبات"
        single
        items={photo ? [{ value: 'evidence', url: photo }] : []}
        onChange={(items) => setPhoto(items.length ? items[0]!.url ?? items[0]!.value : undefined)}
      />
      <ActionBar
        label="تمّ التسليم"
        disabled={!photo}
        onPress={() => {
          if (!photo) return;
          dispatch({ type: 'delivery/complete', deliveryId, evidence: 'photo' });
          dispatch({ type: 'ui/openSheet', id: null });
        }}
      />
      {!photo ? <p className="sim-form-help">أضف صورة الإثبات أولاً.</p> : null}
      <Button variant="text" onPress={() => dispatch({ type: 'ui/openSheet', id: `issue:${deliveryId}` })}>
        {t('job.cannotDeliver')}
      </Button>
    </>
  );
}

/** ورقة التعذّر (ر4.4): the reason + the proposed action (the owner's
 *  recorded proposal texts) — «أرسل للمالك» closes the sheet; the SimBar
 *  then carries «بدّل إلى المالك». */
function IssueSheet({ deliveryId, onDismiss }: { deliveryId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [reason, setReason] = useState('');
  const [action, setAction] = useState<string | null>(null);
  /* 12-sheet-or-page (البند 10): من يكتب — شاشة كتابة كاملة و✕ فوق
   *  كتابة غير محفوظة يسأل أولاً. */
  const [exitAsk, setExitAsk] = useState(false);
  /* الإرسال يغلق بui/openSheet مباشرة (لا عبر onDismiss) فلا يحتاج
   *  علم حفظ — السؤال لـ✕ وحده. */
  const askClose = () => (reason.trim() !== '' || action !== null ? setExitAsk(true) : onDismiss());
  const ACTIONS: readonly SegmentOption[] = [
    { value: 'أعد المحاولة لاحقًا', label: 'أعد المحاولة لاحقًا' },
    { value: 'أرجع الطلب للورشة', label: 'أرجع الطلب للورشة' },
  ];
  const ok = reason.trim() !== '' && action !== null;
  return (
    <Sheet label="تعذّر التسليم" size="full" onDismiss={askClose}>
      <SheetBody>
        <TextArea label="السبب" value={reason} onChange={setReason} placeholder="مثال: المستلم لا يرد" />
        <p className="sim-form-help">الإجراء المقترح (صفوف اختيار):</p>
        <SegmentedControl leading={ACTIONS} value={action ?? ''} onChange={(v) => setAction(v)} label="الإجراء المقترح" />
        <ActionBar
          label={t('job.sendToOwner')}
          disabled={!ok}
          onPress={() => {
            if (!ok || !action) return;
            dispatch({ type: 'issue/propose', deliveryId, reason: reason.trim(), action });
            dispatch({ type: 'ui/openSheet', id: null });
          }}
        />
      </SheetBody>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDismiss}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}

/**
 * The router of the sheets driven by `ui.sheet` (+ `ui.openListing`) — the
 * single place every sheet opens from, so each screen only dispatches.
 */
// المجموعة 4 — أوراق التوصيل (O-02/O-03/O-05/O-07/O-11/O-12/G-06/G-09)
// وورقة «مبالغ لدى السائقين» المؤقتة حتى تُبنى O-15 في خطوة لاحقة.
import { SameDriverSheet } from './owner/BookingFormScreen';
import { DriverPickSheet } from './owner/DriverPickSheet';
import { GuestLoginSheet } from './market/GuestDelivery';
import { MarketSheets } from './market/MarketSheets';
import { ReturnFeeSheet, SuggestSheet } from './owner/SuggestSheet';
import { ReceivedMultiSheet } from './owner/BalancesScreen';
import { DriverAcceptAllSheet, DriverAcceptSheet, DriverCancelSheet, DriverDeclineSheet, DriverDeliverSheet, DriverFailSheet, DriverHandedMoneySheet, DriverObjectionSheet, DriverPickupSheet, DriverReturnSheet,  } from './driver/DriverSheets';
import { ApprovePriceSheet, ArrivedSheet, CancelBookingSheet, NoShowSheet, NotArrivedSheet, ProblemSheet, RateSheet, RejectPriceSheet, ReportBookingSheet, RoadRequestSheet,  } from './owner/OwnerDecisionSheets';

/** جسر توافق: أي مسار ما زال يفتح «bookingForm» ورقةً يُحوَّل إلى
 *  الشاشة (خطة 1.2 — L1.1 قاعدة 2: الورقة تُغلق ثم تُفتح الوجهة). */
function BookingFormRedirect() {
  const dispatch = useSimDispatch();
  // بعد التركيب: أغلق الورقة ثم افتح الشاشة (لا تحديث أثناء العرض).
  useEffect(() => {
    dispatch({ type: 'ui/openSheet', id: null });
    dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward' });
  }, [dispatch]);
  return null;
}

export function SharedSheets({ onNotice }: { onNotice?: (label: string) => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const close = () => dispatch({ type: 'ui/openSheet', id: null });

  /* FLASH-AUDIT-1 (الوكيل الثالث — طبقة الأوراق): كل ورقة تُرسم بمفتاحها
     من سلسلة الأوراق، فالتحتية تبقى مركّبة تحت العليا (مستويات المكتبة
     23.15 ترتّبها) وإغلاق العليا يكشفها بلا إعادة تركيب ولا إعادة تشغيل
     حركة الدخول. أوراق السوق وورقة الإعلان المفتوح خرج عن السلسلة لأن
     عقودها الحية تقرأ ui.sheet مباشرة. */
  const renderSheet = (sheet: string): ReactNode => {

  /* S4 (خطة 1.8): «اسأل مايكرو» شاشة كاملة — الشاشة في ds/sim/src/ask
     (AskScreen) تركّب هنا على المسار الموجود نفسه (زر «اسأل» في الشريط
     يفتح ui/openSheet 'ask'). الورقة القديمة (AskSheet) وصف استماعها
     (AskVoiceRow — ت16) حُذفا في جولة الثالث بعد S4: بلا مستهلك،
     والصوت في مربع الكتابة وحده (K2.5). */
  if (sheet === 'ask') return <AskScreen onDismiss={close} />;
  if (sheet === 'notifications') return <NotificationsSheet onDismiss={close} />;
  // المجموعة 3 (§5.4): ورقات اللوحة — صورة الحساب وصفحة المساعدة.
  // (D-01 تقديم كسائق صار شاشة يفتحها زرها في اللوحة مباشرة، وD-16
  //  شاشة «عدّل معلوماتي» من ملفي — S-سائق، خطة 1.3.)
  if (sheet === 'panelPhoto') return <PanelPhotoSheet onDismiss={close} />;
  if (sheet === 'help') {
    return (
      <PanelLaterSheet
        name="المساعدة"
        note="صفحة المساعدة ليست في المحاكاة"
        onDismiss={close}
      />
    );
  }
  if (sheet === 'source') return <SourceSheet onDismiss={close} />;
  if (sheet === 'needsYouAll') return <NeedsYouAllSheet onDismiss={close} />;
  if (sheet === 'needsYouAll:finance') return <NeedsYouAllSheet finance onDismiss={close} />;
  if (sheet === 'newOperation') return <NewOperationSheet onDismiss={close} />;
  // ── المطابقة P-50–P-53 (0.18.0): التدفق كله في ReconSheet، ومداخله
  //    كلها (تذكير المطابقة، وتنبيه الرصيد السالب، والصناديق) تفتحه. ──
  if (sheet === 'recon') return <ReconSheet onDismiss={close} />;
  // سؤال «هل بعت شيئاً لم تسجّله؟» — P-60 بوضع المطابقة (G-21):
  // التاريخ مقفل على اليوم، والزر الوحيد «حفظ وتم التسليم»،
  // والتحصيل «المبلغ كاملاً» على صندوق الفرق. حلّ محل النموذج
  // المصغّر المؤقت (البند 171/القرار 80).
  if (sheet.startsWith('recon:sale:')) {
    const [, , fund, amount] = sheet.split(':');
    return (
      <SaleOrderForm
        onDone={close}
        recon={{ fund: fund as FundId, amount: Number.parseInt(amount, 10) }}
      />
    );
  }
  // ── نماذج العمليات الأربعة (P-63/P-64/P-65/P-66 — 0.18.0): معرّف
  //    form:<اسم>[:recon:…] يفكّه parseFormSheetId، وورقة الحركة العامة
  //    تبقى للـ«بيع أو طلب» (P-60 للوكيل الثاني) وللورقة نفسها. ──────────
  {
    const form = parseFormSheetId(sheet);
    if (form?.name === 'collect') return <CollectPayForm onDismiss={close} recon={form.recon} />;
    if (form?.name === 'expense') return <ExpenseForm onDismiss={close} recon={form.recon} />;
    if (form?.name === 'owner') return <OwnerMoneyForm onDismiss={close} recon={form.recon} />;
    if (form?.name === 'transfer') return <TransferForm onDismiss={close} />;
  }
  /* أمر المالك 29/12/2026 (البند 9 — دين سابق مفتوح): مدخل قسمَي
   *  «مين عليه لك» و«لمين عليك» في المالية حين يكون القسم فارغاً. */
  if (sheet === 'priorDebt:collect') return <PriorDebtForm direction="collect" onDismiss={close} />;
  if (sheet === 'priorDebt:pay') return <PriorDebtForm direction="pay" onDismiss={close} />;
  if (sheet.startsWith('priorDebtFix:')) {
    return <PriorDebtFixSheet debtId={sheet.slice('priorDebtFix:'.length)} onDismiss={close} />;
  }
  if (sheet === 'movement') return <MovementSheet onDismiss={close} />;
  if (sheet === 'movement:transfer') {
    // القرار 79أ: «حوّل» يفتح نموذج التحويل P-66 (كان يفتح ورقة الحركة).
    return <TransferForm onDismiss={close} />;
  }
  if (sheet.startsWith('movement:')) {
    // MC3 + 0.18.0: الأزرار السريعة و«عملية جديدة» — «تحصيل أو سداد» و
    // «مصروف أو شراء» و«إيداع أو سحب» تفتح نماذجها (P-63/P-64/P-65)،
    // و«بيع أو طلب» يبقى على ورقة الحركة حتى يبني الوكيل الثاني P-60.
    const quick = sheet.slice('movement:'.length);
    // القرار 81ب: الدرج يفتح كل نموذج على
    // الخيار الصحيح مباشرةً — الاتجاه
    // مقفول من الزر (وسؤال التحصيل/السداد
    // أو الإيداع/السحب لا يظهر).
    if (quick === 'collect') return <CollectPayForm onDismiss={close} recon={null} initialDirection="collect" />;
    if (quick === 'pay') return <CollectPayForm onDismiss={close} recon={null} initialDirection="pay" />;
    if (quick === 'withdraw') return <OwnerMoneyForm onDismiss={close} recon={null} initialDirection="withdraw" />;
    if (quick === 'deposit') return <OwnerMoneyForm onDismiss={close} recon={null} initialDirection="deposit" />;
    if (quick === 'collect_pay') return <CollectPayForm onDismiss={close} recon={null} />;
    if (quick === 'expense') return <ExpenseForm onDismiss={close} recon={null} />;
    if (quick === 'owner') return <OwnerMoneyForm onDismiss={close} recon={null} />;
    const action = QUICK_ACTIONS.find((a) => a.value === quick);
    if (action) return <MovementSheet onDismiss={close} preset={{ op: action.op, type: action.type }} />;
  }
  // MICRO-R7 (05 §4): زر «سجّل التحصيل» من بطاقة «يحتاجك» — شاشة
  // «تحصيل» والاسم والمبلغ مكتوبان (الدين بمتبقيه، والطلب المسلّم غير
  // المدفوع بدينه المفتوح أو سعره الكامل — القاعدة نفسها في parts.tsx).
  if (sheet.startsWith('collect:')) {
    const ref = sheet.slice('collect:'.length);
    const debt = state.debts.find((d) => d.id === ref && d.side === 'forYou' && !d.settled);
    const order = state.orders.find((o) => o.id === ref && orderStatusOf(o) === 'deliveredUnpaid');
    const openDebt =
      debt ??
      (order
        ? state.debts.find((d) => (d.linkedOrderId === order.id || order.linkedDebtId === d.id) && d.side === 'forYou' && !d.settled)
        : undefined);
    const party = debt?.party ?? order?.customer;
    const amount = debt ? debt.remaining : openDebt ? openDebt.remaining : order?.price ?? undefined;
    if (party && amount !== undefined) {
      return (
        <CollectPayForm
          onDismiss={close}
          recon={null}
          initialDirection="collect"
          initialParty={party}
          initialAmountFils={amount}
        />
      );
    }
    return <CollectPayForm onDismiss={close} recon={null} initialDirection="collect" />;
  }
  // P-21: نوافذ صفحة الطلب — إلغاء P-73 ومرتجع P-74 (جاهزتان)
  // وتعديل P-60 بوضع التعديل.
  if (sheet.startsWith('cancelSale:')) {
    return <CancelSaleSheet orderId={sheet.slice('cancelSale:'.length)} onDone={close} />;
  }
  if (sheet.startsWith('returnOrder:')) {
    return <ReturnSheet orderId={sheet.slice('returnOrder:'.length)} onDone={close} />;
  }
  if (sheet.startsWith('editOrder:')) {
    return <SaleOrderForm onDone={close} editOrderId={sheet.slice('editOrder:'.length)} />;
  }

  // القرار 80ب — P-60 «بيع أو طلب»: نموذج واحد يحل محل NewOrderSheet
  // (ملاحظة المالك: الزر العام كان يفتح ورقة حركة بيدخل وخارج وتحويل).  // القرار 80ب — P-60 «بيع أو طلب»: نموذج واحد يحل محل NewOrderSheet
  // (ملاحظة المالك: الزر العام كان يفتح ورقة حركة بيدخل وخارج وتحويل).
  if (sheet === 'newOrder' || sheet === 'saleOrder' || sheet.startsWith('newOrder:')) {
    const dateInSheet = sheet.startsWith('newOrder:') ? sheet.slice('newOrder:'.length) : undefined;
    return <SaleOrderForm onDone={close} initialDate={dateInSheet} />;
  }
  if (sheet === 'newDelivery') return <NewDeliverySheet onDismiss={close} />;
  // «منتجاتي» (P-22 — الكونسبت §9): صارت شاشة كاملة (screen 'products')
  // من شاشة الطلبات — لا ورقة مؤقتة بعد الآن (0.19.0).
  if (sheet.startsWith('report:')) {
    const target = state.listings.find((l) => l.id === sheet.slice('report:'.length)) ?? state.listings[0]!;
    // §5.5-5: توست النجاح «أُرسل البلاغ» يعرضه التطبيق (Shell) لا الورقة.
    return <ReportSheetShell listing={target} onDismiss={close} onSent={() => onNotice?.('أُرسل البلاغ')} />;
  }
  if (sheet.startsWith('pay:')) {
    return <PaymentSheet debtId={sheet.slice('pay:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('issue:')) {
    return <IssueSheet deliveryId={sheet.slice('issue:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('decision:')) {
    const id = sheet.slice('decision:'.length);
    const listing = state.listings.find((l) => l.id === id);
    if (listing) return <DecisionSheet listing={listing} mode="queue" onDismiss={close} />;
  }
  if (sheet.startsWith('reports:')) {
    const id = sheet.slice('reports:'.length);
    const listing = state.listings.find((l) => l.id === id);
    if (listing) return <DecisionSheet listing={listing} mode="reports" onDismiss={close} />;
  }
  if (sheet.startsWith('driverDecision:')) {
    return <DriverDecisionSheet driverId={sheet.slice('driverDecision:'.length)} onDismiss={close} />;
  }
  // ── تعديل الحركة وإلغاؤها (MICRO-EDIT-MOVEMENT — خلف المفتاح) ──
  if (sheet.startsWith('edit:')) {
    return <EditMovementSheet key={sheet} id={sheet.slice('edit:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('cancelMove:')) {
    return <CancelMovementSheet key={sheet} id={sheet.slice('cancelMove:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('history:')) {
    return <HowItWasSheet key={sheet} id={sheet.slice('history:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('blocked:')) {
    const [, id, blocker] = sheet.split(':');
    return <EditBlockedSheet key={sheet} id={id ?? ''} blockedId={blocker ?? ''} onDismiss={close} />;
  }
  // ورقة «نزّل مايكرو على هاتفك» (MICRO-HELP-PHOTO-INSTALL §3) — مدخلها
  // صف اللوحة عند الثاني: ui/openSheet {id: 'install'}.
  if (sheet === 'install') {
    return <InstallSheet onDismiss={close} />;
  }
  if (sheet.startsWith('object:')) {
    const refId = sheet.slice('object:'.length);
    // المفتاح يعيد التركيب عند تبديل الكائن — تثبيت ح40 (حالة الفتح) يُحسب
    // من الكائن المفتوح فعلًا لا من الورقة السابقة.
    return <ObjectSheetShell key={refId} title={objectTitle(refId, state)} refId={refId} onDismiss={close} />;
  }
  // ── المجموعة 4: أوراق التوصيل ──
  // O-05 شاشة عمق الآن (L1.1/خطة 1.2) — لا ورقة: إن وصل معرّفها من
  // مسار قديم يُحوَّل إليها ويُغلق ما دونها.
  if (sheet === 'bookingForm') {
    return (
      <BookingFormRedirect />
    );
  }
  if (sheet === 'deliveryRoadRequest') return <RoadRequestSheet onDismiss={close} />;
  if (sheet === 'deliveryBalances') {
    // O-15 صفحة كاملة — الزر يحوّل إليها (لا ورقة بعد الآن).
    close();
    return null;
  }
  if (sheet.startsWith('receivedMulti:')) {
    return <ReceivedMultiSheet driverId={sheet.slice('receivedMulti:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('suggest:')) {
    return <SuggestSheet bookingId={sheet.slice('suggest:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('returnFee:')) {
    return <ReturnFeeSheet bookingId={sheet.slice('returnFee:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('rejectPrice:')) {
    return <RejectPriceSheet bookingId={sheet.slice('rejectPrice:'.length)} onDismiss={close} />;
  }
  // قرار 34: «وافق» على سعر جديد — ورقة تأكيد تسمي المبلغ.
  if (sheet.startsWith('approvePrice:')) {
    return <ApprovePriceSheet bookingId={sheet.slice('approvePrice:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('noShow:')) {
    return <NoShowSheet bookingId={sheet.slice('noShow:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('arrived:')) {
    return <ArrivedSheet bookingId={sheet.slice('arrived:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('notArrived:')) {
    return <NotArrivedSheet bookingId={sheet.slice('notArrived:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('problem:')) {
    return <ProblemSheet bookingId={sheet.slice('problem:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('rate:')) {
    return <RateSheet bookingId={sheet.slice('rate:'.length)} onDismiss={close} />;
  }
  // S-سائق (خطة 1.3): D-12 الاعتراض على تقييم — من صفوف «تقييماتي» (D-11).
  if (sheet.startsWith('ratingObjection:')) {
    return <DriverRatingObjectionSheet bookingId={sheet.slice('ratingObjection:'.length)} onDismiss={close} />;
  }
  // S-مراجع (خطة 1.5): A-10 قرار اعتراض (لم يحضر/تقييم) من A-08 —
  // مفتاحه adminObjection المستقل كي لا يبتلع ورقة اعتراض السائق
  // (objection: — D-10.6) التي سبقته في السلسلة.
  if (sheet.startsWith('adminObjection:')) {
    return <ObjectionDecisionSheet bookingId={sheet.slice('adminObjection:'.length)} onDismiss={close} />;
  }
  // A-16 نبّه — إلى سائق (من سجله A-06) أو مشروع (من A-15).
  if (sheet.startsWith('adminAlert:')) {
    const driver = liveDriver(state.bookingDrivers, sheet.slice('adminAlert:'.length));
    return driver ? (
      <AdminAlertSheet to="driver" name={driver.name} onDismiss={close} />
    ) : null;
  }
  if (sheet.startsWith('adminAlertProject:')) {
    const project = PROJECTS.find((p) => p.id === sheet.slice('adminAlertProject:'.length));
    return project ? <AdminAlertSheet to="owner" name={project.name} onDismiss={close} /> : null;
  }
  // A-17 دعوات السائقين — كما هي (موجودة من 3.3): ورقة الدعوات الحقيقية.
  if (sheet === 'adminInvites') {
    return <DriverInvitesSheet onDismiss={close} />;
  }
  if (sheet.startsWith('cancelBooking:')) {
    return <CancelBookingSheet bookingId={sheet.slice('cancelBooking:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('reportBooking:')) {
    return <ReportBookingSheet bookingId={sheet.slice('reportBooking:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('sameDriver:')) {
    return <SameDriverSheet bookingId={sheet.slice('sameDriver:'.length)} onDismiss={close} />;
  }
  // O-14: اختيار سائق من طلب في مانج (ر-ص10) — من زر «احجز توصيلاً».
  if (sheet.startsWith('driverPick:')) {
    return <DriverPickSheet orderId={sheet.slice('driverPick:'.length)} onDismiss={close} />;
  }
  // ── المجموعة 4: أوراق السائق (D-06ب/D-07/D-10/إلغاء 11.3) ──
  if (sheet.startsWith('accept:')) {
    return <DriverAcceptSheet bookingId={sheet.slice('accept:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('decline:')) {
    return <DriverDeclineSheet bookingId={sheet.slice('decline:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('acceptAll:')) {
    const rest = sheet.slice('acceptAll:'.length);
    const [day, project] = rest.split(':');
    return <DriverAcceptAllSheet day={day!} project={project!} onDismiss={close} />;
  }
  if (sheet.startsWith('pickup:')) {
    return <DriverPickupSheet bookingId={sheet.slice('pickup:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('deliver:')) {
    return <DriverDeliverSheet bookingId={sheet.slice('deliver:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('fail:')) {
    return <DriverFailSheet bookingId={sheet.slice('fail:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('returnGoods:')) {
    return <DriverReturnSheet bookingId={sheet.slice('returnGoods:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('handedMoney:')) {
    return <DriverHandedMoneySheet bookingId={sheet.slice('handedMoney:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('objection:')) {
    return <DriverObjectionSheet bookingId={sheet.slice('objection:'.length)} onDismiss={close} />;
  }
  if (sheet.startsWith('cancelDriver:')) {
    return <DriverCancelSheet bookingId={sheet.slice('cancelDriver:'.length)} onDismiss={close} />;
  }
  // V-03: بوابة دخول الزائر — النية من ملف السائق (حجز أو رؤية الرقم).
  if (sheet === 'guestLogin') {
    return <GuestLoginSheet intent="book" onDismiss={close} />;
  }
  // D-13: شارك ملفي (13.3) — مشاركة الهاتف إن وُجدت وإلا نسخ الرابط.
  if (sheet === 'driverShare') {
    void (async () => {
      const text = 'هاد ملفي كسائق على مايكرو. بتقدر تشوف أسعاري وخطوطي وتحجز معي من هون: /d/1042';
      try {
        if (navigator.share) await navigator.share({ text });
        else await navigator.clipboard.writeText(text);
      } catch {
        // المشاركة اختيارية — الإلغاء ليس خطأ.
      }
    })();
    return null;
  }
  // S-سائق (خطة 1.3) — D-15 خط ثابت (جديد وتعديل): ورقة كاملة بأيام
  // الأسبوع والوجهات ووقت الجلب وأسعار الوجهات بلا سعر. فتحها من
  // D-13 (أضف خطاً / ضغط الخط) ومن D-02.6 وD-04.
  if (sheet === 'driverRoute' || sheet.startsWith('driverRoute:')) {
    return <DriverRouteSheet editIndex={sheet.startsWith('driverRoute:') ? Number(sheet.slice('driverRoute:'.length)) : null} onDismiss={close} />;
  }
  if (sheet === 'driverNotifyTest') {
    return (
      <Sheet label="جرّب الإشعار" onDismiss={close}>
        <div className="sim-sheet__body">
          <LaterMark name="G-05 فعّل الإشعارات وجرّبها" note="يُركَّب لاحقًا في شاشات السائق" />
        </div>
      </Sheet>
    );
  }
  return null;
  };
  // O-02 (خطة 1.2): ورقة الفلاتر الموحدة — تركيبها الخاص بلا سلسلة.
  const listing = state.listings.find((l) => l.id === state.ui.openListing) ?? null;
  if (listing) {
    return (
      <ListingSheet listing={listing} onDismiss={() => dispatch({ type: 'ui/openListing', id: null })} />
    );
  }
  /* S-سوق: أوراق السوق كلها (M-05..M-08 وM-12..M-15 وS-02..S-10) —
     موزعها الخاص في شاشات السوق، ويقرأ ui.sheet بنفسه (بلا سلسلة). */
  if (state.ui.sheet !== null && state.ui.sheet.startsWith('market-')) return <MarketSheets />;
  const ids = [...new Set([...state.ui.sheetStack, ...(state.ui.sheet ? [state.ui.sheet] : [])])];
  return (
    <>
      {ids.map((id) => (
        <Fragment key={id}>{renderSheet(id)}</Fragment>
      ))}
    </>
  );
}

/* ── S-سائق (خطة 1.3) ────────────────────────────────────────────────── */

/** D-15 خط ثابت — ورقة كاملة: الأيام، ومن، وإلى (متعدد)، ووقت الجلب،
 *  وصف سعر لكل وجهة بلا سعر (إلزامي — الكونسبت §4.1)، وفي وضع التعديل
 *  حذف الخط بورقة تأكيد. النجاح ح40. */
function DriverRouteSheet({ editIndex, onDismiss }: { editIndex: number | null; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = state.bookingDrivers.find((d) => d.id === SIM_DRIVER_ID);
  const existing = editIndex != null ? driver?.routes[editIndex] : undefined;
  const [days, setDays] = useState<string[]>(existing ? existing.days.split(' و') : []);
  const [from, setFrom] = useState(existing?.fromGovernorate ?? driver?.home.governorate ?? 'عمّان');
  const [to, setTo] = useState<string[]>(existing ? existing.toGovernorates.split('، ') : []);
  const [pickup, setPickup] = useState<number | undefined>(
    existing ? toMinutes(existing.pickupTime) : undefined,
  );
  /* التنظيف (الجدول ١ج — «حقل سعر خام لكل خط توصيل يصير AmountField»):
   * القيمة نص الحقل (دينارات) وتُقرأ فلساً بfieldToFils عند الفحص —
   * المُدخل يقرأ ديناراً بكلها، والوحدة «د» داخل الحقل من المكتبة. */
  const [prices, setPrices] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  /* «من محافظاته»: محافظته ومن يوصّل إليها (كتاب أسعاره وخطوطه). */
  const mine = [
    ...new Set([driver?.home.governorate ?? 'عمّان', ...state.driverPrices.rows.flatMap((r) => [r.from, r.to])]),
  ];

  const toNoPrice = to.filter((t) => !priceOf(state.driverPrices, from, t));

  const save = () => {
    if (!days.length) return setError('اختر يوماً واحداً على الأقل.');
    if (!from) return setError('اختر محافظة الانطلاق.');
    if (!to.length) return setError('اختر وجهة واحدة على الأقل.');
    if (pickup == null) return setError('اختر وقت الجلب.');
    for (const t of toNoPrice) {
      if (fieldToFils(prices[t] ?? '') <= 0) return setError(`حدد سعر ${from} ← ${t}.`);
    }
    const route = {
      days: days.join(' و'),
      fromGovernorate: from,
      toGovernorates: to.join('، '),
      pickupTime: toClock(pickup),
      price: null as number | null,
    };
    if (editIndex != null) {
      dispatch({ type: 'driver/routeEdit', index: editIndex, route });
    } else {
      dispatch({ type: 'driver/routeAdd', route });
    }
    onDismiss();
  };

  return (
    <Sheet label={existing ? 'عدّل الخط' : 'خط جديد'} variant="full" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <FilterChips
          label="أيام الأسبوع"
          leading={WEEK_DAYS.map((d) => ({ value: d, label: d }))}
          value={days}
          onChange={setDays}
        />
        <ChoiceGrid label="من" items={mine.map((m) => ({ value: m, label: m }))} value={from} onChange={setFrom} />
        <FilterChips
          label="إلى"
          leading={[...new Set([...mine, ...to])].map((m) => ({ value: m, label: m }))}
          value={to}
          onChange={setTo}
        />
        <TimePicker label="وقت الجلب" value={pickup} onChange={setPickup} />
        {/* الجدول ١ج: AmountField المكتبة لكل وجهة بلا سعر — التسمية
            فوق الحقل والوحدة «د» داخله، ومساعدة «لا سعر لها» تحتها. */}
        {toNoPrice.map((t) => (
          <AmountField
            key={t}
            label={`سعر ${from} ← ${t}`}
            caption="لا سعر لها في كتاب أسعارك."
            value={prices[t] ?? ''}
            onChange={(v) => setPrices((p) => ({ ...p, [t]: v }))}
          />
        ))}
        <p className="sim-form-section__caption">يمكن أن يكون لديك أكثر من خط في اليوم نفسه.</p>
        {error ? <p className="sim-form-section__caption">{error}</p> : null}
        {existing ? (
          <Button variant="secondary" onPress={() => setConfirmDelete(true)}>
            احذف الخط
          </Button>
        ) : null}
      </div>
      <ActionBar label="احفظ الخط" onPress={save} />
      {confirmDelete ? (
        <ConfirmSheet
          label="هل تحذف هذا الخط؟"
          caption="لن يظهر في البحث على هذا الطريق في أيامه."
          value="احذف"
          onPress={() => {
            if (editIndex != null) dispatch({ type: 'driver/routeRemove', index: editIndex });
            setConfirmDelete(false);
            onDismiss();
          }}
          onDismiss={() => setConfirmDelete(false)}
        />
      ) : null}
    </Sheet>
  );
}

/** D-12 الاعتراض على تقييم — ورقة تأكيد بلا كتابة (مواصفة D-12). */
export function DriverRatingObjectionSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === bookingId);
  if (!b?.events.rating) return null;
  return (
    <Sheet label="هل تعترض على هذا التقييم؟" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Surface>
          <KeyValueList
            items={[
              { label: 'التقييم', value: `${b.events.rating.stars} نجوم` },
              { label: 'رقم الحجز', value: `الحجز ${bookingNumber(b.id)}` },
              { label: 'السبب', value: b.events.rating.note ?? '—' },
            ]}
          />
        </Surface>
        <p className="sim-apply-line">تراجع الإدارة الحجز. إن قررت، يُزال التقييم من معدّلك ويبقى في سجلّك.</p>
      </div>
      <div className="sim-sheet__actions">
        <Button
          variant="primary"
          onPress={() => {
            dispatch({ type: 'booking/ratingObjection', bookingId: b.id });
            onDismiss();
          }}
        >
          اعترض
        </Button>
        <Button variant="text" onPress={onDismiss}>
          رجوع
        </Button>
      </div>
    </Sheet>
  );
}

/* تحويلات وقت السائق (دقائق منذ منتصف الليل ↔ صيغة الساعة). */
function toMinutes(clock: string): number | undefined {
  const m = clock.match(/(\d{1,2}):(\d{2})/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : undefined;
}
function toClock(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const mm = String(minutes % 60).padStart(2, '0');
  return `${h}:${mm} ${h < 12 ? 'ص' : 'م'}`;
}
/** سعر الطريق من كتاب الأسعار إن وُجد (الاتجاهان واحد). */
function priceOf(book: { inside: number | null; rows: { from: string; to: string; amount: number }[] }, from: string, to: string): number | null {
  const row = book.rows.find((r) => (r.from === from && r.to === to) || (r.from === to && r.to === from));
  return row?.amount ?? null;
}
