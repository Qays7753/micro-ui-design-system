/**
 * ar.ts — the Arabic dictionary for the whole batch-1 library (plan D9,
 * BRIEF section 24). Every user-visible string in the library comes from here;
 * no component or lib file may contain Arabic text (BRIEF 16.20, 24.4).
 *
 * Entry shape: `{ kind, text }`. `kind` drives the copy gate (plan section 8-و)
 * word limits; `text` may contain `{param}` placeholders resolved by `t()`.
 *
 * Classification notes (documented deviations from the plan's kind table —
 * brief-verbatim sentences win over the heuristic, per plan 8-و):
 * - `banner.backOnline` / `banner.permission` / `confirm.deleteResult` /
 *   `metric.*` delta and `metric.updatedAt` are short informational sentences
 *   mandated verbatim by the brief; they use `help` (≤ 8 words), which fits.
 * - `banner.offline`, `sr.saveFailed` and `errorState.loadFailed` are
 *   what-happened + what-to-do sentences -> `error` (≤ 12 words).
 * - Money fragments (unit, debt words, missing dash) render inline next to
 *   numbers -> `badge`; aria-only words -> `screen-reader`.
 * - `saveState.failed` is a full failed-save sentence -> `error`.
 *
 * Word counts follow BRIEF 24: buttons ≤ 3 words (verb + object, imperative),
 * no exclamation marks, Arabic punctuation (، ؛ ؟ « » … —), Western digits,
 * and the fixed lexicon of 24.3.
 */

/** Copy kinds understood by the ds-copy gate (plan section 8-و). */
import type { PluralForms } from './plural';
import type { MoneyAriaTexts } from '../lib/format-money';
import { arDomains } from './ar-domains';

export type TextKind =
  | 'button'
  | 'title'
  | 'badge'
  | 'success'
  | 'error'
  | 'empty'
  | 'help'
  | 'placeholder'
  | 'screen-reader'
  | 'option'
  | 'caption'
  | 'sentence';

export interface TextEntry {
  readonly kind: TextKind;
  readonly text: string;
}

export const arBase = {
  // --- Buttons and links (BRIEF 24.1: verb + object, ≤ 3 words) ---
  'button.saveMovement': { kind: 'button', text: 'احفظ الحركة' },
  'button.acceptQuote': { kind: 'button', text: 'اقبل العرض' },
  'button.recordPayment': { kind: 'button', text: 'سجّل دفعة' },
  'button.deleteMovement': { kind: 'button', text: 'احذف الحركة' },
  'button.back': { kind: 'button', text: 'رجوع' },
  /* 79ج (MICRO-POLISH-R2 §7): نص زر الإلغاء في بحث الشريط — يحل محل
     سهم الرجوع داخل المربع. */
  'button.cancel': { kind: 'button', text: 'إلغاء' },
  'button.retry': { kind: 'button', text: 'أعد المحاولة' },
  'button.recordMovement': { kind: 'button', text: 'سجّل حركة' },
  'button.reviewAndSave': { kind: 'button', text: 'راجع واحفظ' },
  'button.all': { kind: 'button', text: 'الكل' },
  'button.undo': { kind: 'button', text: 'تراجع' },
  'button.howCalculated': { kind: 'button', text: 'كيف حُسب؟' },
  'button.hideAmounts': { kind: 'button', text: 'إخفاء المبالغ' },
  'button.showAmounts': { kind: 'button', text: 'إظهار المبالغ' },
  'metric.sourceFrom': { kind: 'button', text: 'من {counted}' },

  // --- Titles (BRIEF 24: ≤ 3 words) ---
  'title.today': { kind: 'title', text: 'اليوم' },
  'title.needsYou': { kind: 'title', text: 'يتطلب إجراءً' },
  'title.now': { kind: 'title', text: 'الآن' },
  'confirm.deleteTitle': { kind: 'title', text: 'حذف حركة {amount}؟' },

  // --- Badges: status words, nav labels, roles, movement types (≤ 2 words) ---
  'badge.done': { kind: 'badge', text: 'تمّ' },
  'badge.waiting': { kind: 'badge', text: 'قيد الانتظار' },
  'badge.problem': { kind: 'badge', text: 'مشكلة' },
  'badge.info': { kind: 'badge', text: 'معلومة' },
  'badge.neutral': { kind: 'badge', text: 'محايد' },
  'badge.cancelled': { kind: 'badge', text: 'ملغى' },
  'nav.today': { kind: 'badge', text: 'اليوم' },
  'nav.todayLong': { kind: 'badge', text: 'مشروعي الآن' }  /* البند 28 (تدقيق 2/1/2027): «مشروع اليوم» قديم */,
  'nav.agenda': { kind: 'badge', text: 'المواعيد' },
  'nav.finance': { kind: 'badge', text: 'المالية' },
  'nav.orders': { kind: 'badge', text: 'الطلبات' },
  'nav.delivery': { kind: 'badge', text: 'التوصيل' },
  'nav.market': { kind: 'badge', text: 'السوق' },
  'role.owner': { kind: 'badge', text: 'مالك' },
  'role.supplier': { kind: 'badge', text: 'مورد' },
  'role.driver': { kind: 'badge', text: 'سائق' },
  'role.reviewer': { kind: 'badge', text: 'مراجع' },
  'role.admin': { kind: 'badge', text: 'مسؤول' },
  'movement.in': { kind: 'badge', text: 'وارد' },
  'movement.counted': { kind: 'badge', text: '32 حركة' },
  'row.sampleTitle': { kind: 'title', text: 'سلمى الحوراني' },
  // القرار 83 (المنتج أولاً): عنوان الطلب ما يبيعه المشروع — للعينات
  // التي كان عنوانها اسم العميل.
  'row.sampleProduct': { kind: 'title', text: 'فستان سهرة' },
  'sheet.sampleTitle': { kind: 'title', text: 'تفاصيل الحركة' },
  // Lab demo sheets (2.1): every pressable opens its real sample sheet
  'sheet.projectTitle': { kind: 'title', text: 'تبديل المشروع' },
  'sheet.notificationsTitle': { kind: 'title', text: 'الإشعارات' },
  'sheet.askTitle': { kind: 'title', text: 'اسأل مايكرو' },
  'sheet.close': { kind: 'button', text: 'أغلق' },
  'sheet.sourceTitle': { kind: 'title', text: 'مصدر الرقم' },
  'sheet.allTitle': { kind: 'title', text: 'كل ما يتطلب إجراءً' },
  'sheet.objectTitle': { kind: 'title', text: 'طلب 1175' },
  'notif.quoteArrived': { kind: 'help', text: 'وصل عرض سعر من عمر الزعبي' },
  'notif.orderToday': { kind: 'help', text: 'طلب 1203 موعده اليوم 4:00 م' },
  'notif.paymentIn': { kind: 'help', text: 'دفعة 30 د من رنا العبادي' },
  'notif.timeAgo': { kind: 'help', text: 'قبل 5 دقائق' },
  'notif.timeToday': { kind: 'badge', text: '9:15 ص' },
  'notif.timeYesterday': { kind: 'help', text: 'أمس 5:10 م' },
  // NotificationCenter (BATCH2-SPECS §1.23): the «سابقاً» group title
  // and the empty sheet's one sentence (§1.23-8: اليوم، سابقاً).
  'notify.earlier': { kind: 'title', text: 'سابقاً' },
  /* micro-r5/2-notifications-search (القرار 91 — النسخ أولاً): نصوص
     مكوّنات الإشعارات والبحث الخمسة. مفاتيح الدفعة القديمة التي
     استبدلتها (countBell وtopCard وpageDemo وdueIn وapproveAt
     وemptyOwnerHint) حُذفت مع الخيارات الميتة التي كانت تخدمها،
     وبند 206 (سقف كلمات approveAt) أُغلق بالحذف لا بالصياغة. */
  'notify.yesterday': { kind: 'title', text: 'أمس' },
  'notify.markAllRead': { kind: 'button', text: 'تحديد الكل كمقروء' },
  'notify.emptyPage': { kind: 'empty', text: 'لا توجد إشعارات' },
  'notifications.arrive': { kind: 'button', text: 'وصل إشعار' },
  'notify.pageReset': { kind: 'button', text: 'أعد العينة' },
  'notify.pageApproved': { kind: 'sentence', text: 'وافقت. تأكد الحجز.' },
  'notify.pageOpened': { kind: 'sentence', text: 'فتحت الإشعار.' },
  'notify.pageAllFine': { kind: 'sentence', text: 'كل شيء سليم.' },
  'notify.reject': { kind: 'button', text: 'ارفض' },
  'notify.allFine': { kind: 'button', text: 'لا توجد مشكلة' },
  'notify.problem': { kind: 'button', text: 'توجد مشكلة' },
  'notify.empty': { kind: 'empty', text: 'ستظهر الإشعارات هنا.' },
  'notify.newItem': { kind: 'button', text: 'إشعار جديد' },
  'notify.footerLine': { kind: 'sentence', text: 'تبقى الإشعارات 30 يوماً' },
  'notify.emptyDriver': { kind: 'help', text: 'ستظهر هنا ردود السائقين وتحديثات التوصيل.' },
  'notify.noticeDemo': { kind: 'button', text: 'خبر الشبكة' },
  'notify.replayBanner': { kind: 'button', text: 'أعد البطاقة' },
  'notify.bannerDemo': { kind: 'badge', text: 'البطاقة النازلة' },
  'notify.bannerAmountDemo': { kind: 'badge', text: 'البطاقة بمبلغ' },
  'state.waitingYou': { kind: 'badge', text: 'بانتظارك' },
  'state.decided': { kind: 'badge', text: 'تم القرار' },
  'state.gone': { kind: 'badge', text: 'محذوف الهدف' },
  'state.returnedRow': { kind: 'badge', text: 'راجع إليه' },
  'title.notificationsBell': { kind: 'title', text: 'جرس الإشعارات' },
  'title.notificationBanner': { kind: 'title', text: 'بطاقة الإشعار' },
  'title.notificationsPage': { kind: 'title', text: 'صفحة الإشعارات' },
  'title.notificationRow': { kind: 'title', text: 'صف الإشعار' },
  'title.pageSearch': { kind: 'title', text: 'بحث الصفحة' },
  'lab.h.notificationsBell': { kind: 'title', text: 'جرس العدد' },
  'lab.h.notificationBanner': { kind: 'title', text: 'البطاقة النازلة' },
  'lab.h.notificationsPage': { kind: 'title', text: 'صفحة الإشعارات' },
  'lab.h.notificationRow': { kind: 'title', text: 'صف الإشعار' },
  'lab.h.pageSearch': { kind: 'title', text: 'مربع بحث الصفحة' },
  'lab.notificationBannerHint': { kind: 'help', text: 'تبقى خمس ثوانٍ ثم تصعد، وسحبها لأعلى يخفيها.' },
  'lab.notificationRowHint': { kind: 'help', text: 'الاسم عريض والمبلغ يخفى مع الصفحة.' },
  'lab.notificationsPageHint': { kind: 'help', text: 'مجموعات زمنية وبطاقة شبكة وفارغة برسم الجرس.' },
  'lab.pageSearchHint': { kind: 'help', text: 'الحقل دائماً موجود فلوحة المفاتيح تفتح فوراً.' },
  'title.searchFilters': { kind: 'title', text: 'تصفية النتائج' },
  'lab.h.searchFilters': { kind: 'title', text: 'شريط البحث والصفحة' },
  'lab.searchFiltersHint': { kind: 'help', text: 'الصفحة لا تُطبق إلا بالزر الثابت، والسريع فوري.' },
  'searchFilters.open': { kind: 'button', text: 'تصفية النتائج' },
  'searchFilters.quick': { kind: 'screen-reader', text: 'بحث سريع' },
  'searchFilters.savedOnly': { kind: 'screen-reader', text: 'المحفوظون' },
  'searchFilters.clearAll': { kind: 'button', text: 'امسح الكل' },
  'searchFilters.route': { kind: 'title', text: 'الطريق' },
  'searchFilters.fromWhere': { kind: 'caption', text: 'جهة الانطلاق' },
  'searchFilters.toWhere': { kind: 'caption', text: 'الوجهة' },
  'searchFilters.anywhere': { kind: 'caption', text: 'أي مكان' },
  'searchFilters.showDrivers': { kind: 'button', text: 'اعرض 8 سائقين' },
  'searchFilters.noResult': { kind: 'help', text: 'لا سائق بهذا التحديد. السبب: شاحنة صغيرة' },
  'searchFilters.removeCause': { kind: 'button', text: 'أزل «شاحنة صغيرة»' },
  'searchFilters.stNone': { kind: 'badge', text: 'بلا اختيار' },
  'searchFilters.stThree': { kind: 'badge', text: 'ثلاثة اختيارات' },
  'searchFilters.stGuest': { kind: 'help', text: 'الزائر: بلا زر الإشارة' },
  'searchFilters.stChosen': { kind: 'badge', text: 'القيمة مختارة' },
  'searchFilters.pageDemo': { kind: 'badge', text: 'الصفحة الكاملة' },
  'searchFilters.stNoResult': { kind: 'badge', text: 'لا نتيجة' },
  'ask.placeholder': { kind: 'placeholder', text: 'اسأل مايكرو' },
  'ask.amountLabel': { kind: 'badge', text: 'السؤال' },
  'button.askSend': { kind: 'button', text: 'أرسل' },
  'kv.orderTitle': { kind: 'badge', text: 'الطلب' },
  'kv.customer': { kind: 'badge', text: 'الزبون' },
  'kv.delivery': { kind: 'badge', text: 'التسليم' },
  'kv.phone': { kind: 'badge', text: 'الهاتف' },
  'title.sheet': { kind: 'title', text: 'الورقة' },
  'confirm.sampleTitle': { kind: 'title', text: 'حذف الحركة؟' },
  'confirm.sampleSentence': { kind: 'help', text: 'ستُحذف الحركة نهائياً ولا يمكن التراجع عنها.' },
  'title.confirmSheet': { kind: 'title', text: 'ورقة التأكيد' },
  'row.sampleCaption': { kind: 'help', text: 'فستان سهرة · الكاش' },
  'row.sampleTime': { kind: 'help', text: '10:24 ص' },
  'title.objectRow': { kind: 'title', text: 'الصف' },
  'state.oneLine': { kind: 'badge', text: 'سطر واحد' },
  'state.slideStatic': { kind: 'badge', text: 'قصير ساكن' },
  'state.slideWalks': { kind: 'badge', text: 'طويل يمشي' },
  'state.slideEnglish': { kind: 'badge', text: 'إنجليزي طويل' },
  'state.slideQueue': { kind: 'badge', text: 'طابور واحد' },
  'state.withBadge': { kind: 'badge', text: 'مع شارة' },
  'title.objectCard': { kind: 'title', text: 'بطاقة الكائن' },
  'title.slideName': { kind: 'title', text: 'الاسم المتحرك' },
  'state.withButton': { kind: 'badge', text: 'مع زر' },
  'title.metric': { kind: 'title', text: 'المقياس' },
  'title.metricSmall': { kind: 'title', text: 'المقياس الصغير' },
  'movement.out': { kind: 'badge', text: 'صادر' },
  'movement.transfer': { kind: 'badge', text: 'تحويل' },
  // A7 (`mark`† على الصفوف التشغيلية) — تسميات حدائق المختبر.
  'state.markOn': { kind: 'badge', text: 'بعلامة الطرف' },
  'state.markOff': { kind: 'badge', text: 'بلا علامة' },

  // --- SaveState (BRIEF 9.5, 11.1 — the four states, verbatim) ---
  'saveState.draft': { kind: 'badge', text: 'مسودة · لم تُحفظ' },
  'saveState.sending': { kind: 'badge', text: 'جارٍ الإرسال…' },
  'saveState.saved': { kind: 'badge', text: 'حُفظ' },
  'saveState.failed': { kind: 'error', text: 'لم يُحفظ — أعد المحاولة' },

  // --- Success toasts (BRIEF 24.4: passive past + object, ≤ 5 words) ---
  'toast.movementSaved': { kind: 'success', text: 'حُفظت الحركة' },
  'toast.movementDeleted': { kind: 'success', text: 'حُذفت الحركة' },
  'toast.quoteAccepted': { kind: 'success', text: 'قُبل العرض' },
  'toast.questionSent': { kind: 'success', text: 'أُرسل السؤال' },
  // Lab-only press responses for samples whose real destination is a full
  // screen the lab page cannot host (tiles → domain tabs, back → previous
  // screen): the Toast IS the documented press response (23.12).
  'toast.opens': { kind: 'help', text: 'تفتح {area}' },

  // --- InlineBanner / ErrorState (BRIEF 9.5, 11.3, 24.5) ---
  'banner.offline': { kind: 'error', text: 'انقطع الاتصال بالإنترنت' },
  'banner.backOnline': { kind: 'help', text: 'عاد الاتصال، لديك مسودة' },
  'banner.permission': { kind: 'help', text: 'هذا خارج صلاحياتك في هذا المشروع' },
  // إصلاح 86 (02/01/2027): نص شريط الانتظار كما في المحاكي المعتمد
  // (CommonScreens — الشاشات المشتركة): «الإشعارات مغلقة. قد تفوتك طلبات.»
  'banner.notificationsClosed': { kind: 'help', text: 'الإشعارات مغلقة. قد تفوتك طلبات.' },
  'errorState.loadFailed': { kind: 'error', text: 'تعذّر تحميل البيانات. أعد المحاولة.' },
  'errorState.updatedAt': { kind: 'help', text: 'آخر تحديث {time}' },

  // --- EmptyState (BRIEF 23.7, 24.6; و-1 item 14: one button max, and
  // none when the header carries the creation button) ---
  'empty.movements': { kind: 'empty', text: 'ستظهر حركات اليوم هنا.' },
  'empty.oneButtonMax': { kind: 'help', text: 'زر واحد كحد أقصى، حين يغيب زر الإنشاء' },

  // --- ConfirmSheet result sentence (BRIEF 24.3) ---
  'confirm.deleteResult': { kind: 'help', text: 'لن تُحتسب في رصيد {fund}.' },

  // --- Metric delta lines (BRIEF 23.8 + 23.22 hidden form) ---
  'metric.deltaHigher': { kind: 'help', text: '{percent} أعلى من أمس' },
  'metric.deltaLower': { kind: 'help', text: '{percent} أقل من أمس' },
  'metric.deltaHigherHidden': { kind: 'help', text: 'أعلى من أمس' },
  'metric.deltaLowerHidden': { kind: 'help', text: 'أقل من أمس' },

  // --- Money fragments (BRIEF 8; display fragments -> badge) ---
  'money.unit': { kind: 'badge', text: 'د' },
  'money.forYou': { kind: 'badge', text: 'لك' },
  'money.againstYou': { kind: 'badge', text: 'عليك' },
  'money.missing': { kind: 'badge', text: '—' },
  'money.hiddenGlyph': { kind: 'badge', text: '••••' },

  // --- Lab chrome and state names (plan K27/K32: the lab shows component and
  //     state names only; every word lives here, not in lab source) ---
  'lab.stamp': { kind: 'title', text: 'مختبر الدفعة الأولى' },
  // 2.2 (owner note §3): section headings in the product owner's language —
  // what it is and when it is used, two or three words; the technical name
  // renders small beside it (lab-title's .lab-tech).
  'lab.h.amountToggle': { kind: 'title', text: 'زر إخفاء الأرقام' },
  // 3ج.1 — the live override demo (the plan's own example: «سجّل حركة»).
  'title.textOverride': { kind: 'title', text: 'تجاوز النصوص' },
  'lab.h.textOverride': { kind: 'title', text: 'نصوص من التطبيق' },
  'lab.overrideHint': { kind: 'help', text: 'اضغط ليستبدل نص الزر، واضغط ثانية ليعود.' },
  'lab.overrideOn': { kind: 'button', text: 'فعّل التجاوز' },
  'lab.overrideOff': { kind: 'button', text: 'أعد نص المكتبة' },
  'lab.overrideTarget': { kind: 'help', text: 'الهدف الحي' },
  'lab.overrideReplacement': { kind: 'button', text: 'دبّر الحركة' },
  // AmountKeypad (§1.4-7): the SPOKEN names — the visible glyph stays a digit.
  'keypad.srGroup': { kind: 'screen-reader', text: 'لوحة المبالغ' },
  'keypad.sr0': { kind: 'screen-reader', text: 'صفر' },
  'keypad.sr1': { kind: 'screen-reader', text: 'واحد' },
  'keypad.sr2': { kind: 'screen-reader', text: 'اثنان' },
  'keypad.sr3': { kind: 'screen-reader', text: 'ثلاثة' },
  'keypad.sr4': { kind: 'screen-reader', text: 'أربعة' },
  'keypad.sr5': { kind: 'screen-reader', text: 'خمسة' },
  'keypad.sr6': { kind: 'screen-reader', text: 'ستة' },
  'keypad.sr7': { kind: 'screen-reader', text: 'سبعة' },
  'keypad.sr8': { kind: 'screen-reader', text: 'ثمانية' },
  'keypad.sr9': { kind: 'screen-reader', text: 'تسعة' },
  'keypad.sr000': { kind: 'screen-reader', text: 'ثلاثة أصفار' },
  'keypad.srDecimal': { kind: 'screen-reader', text: 'فاصلة' },
  'keypad.srBackspace': { kind: 'screen-reader', text: 'احذف' },
  // the keypad lab page (§1.4-10: typing 145.750 through the keys).
  'title.keypad': { kind: 'title', text: 'لوحة المبالغ' },
  'lab.h.keypad': { kind: 'title', text: 'لوحة أرقام المبالغ' },
  'lab.keypadHint': { kind: 'help', text: 'اضغط المفاتيح يدخل المبلغ في الحقل أعلاه.' },
  // MovementTypeControl (§1.5): the in/out/transfer switch of the movement
  // form. The group's name is a screen-reader word; the save-time error
  // under the control is a help sentence.
  'movementType.srGroup': { kind: 'screen-reader', text: 'نوع الحركة' },
  'movementType.choose': { kind: 'help', text: 'اختر نوع الحركة' },
  'title.movementTypeControl': { kind: 'title', text: 'نوع الحركة' },
  'lab.h.movementTypeControl': { kind: 'title', text: 'مبدّل نوع الحركة' },
  'lab.movementTypeHint': { kind: 'help', text: 'حاول الحفظ بلا اختيار يظهر خطأ الصياغة تحته.' },
  // QuantityStepper (§1.6): the stepper's screen-reader words (its only
  // own texts — everything else is the app's label).
  'quantity.increase': { kind: 'screen-reader', text: 'زيادة' },
  'quantity.decrease': { kind: 'screen-reader', text: 'إنقاص' },
  'field.quantity': { kind: 'badge', text: 'الكمية' },
  'title.quantityStepper': { kind: 'title', text: 'عداد الكمية' },
  'lab.h.quantityStepper': { kind: 'title', text: 'عداد كمية صحيحة' },
  'lab.quantityHint': { kind: 'help', text: 'اضغط مطولًا يتسارع العد، واكتب ما تشاء.' },
  // DateQuickChips (§1.8): the trailing chip's fixed word and the
  // save-time error line. The quick words (اليوم/أمس/غداً) are the app's
  // item labels; the date format is the component's own contract.
  'dateQuick.other': { kind: 'button', text: 'تاريخ آخر' },
  'dateQuick.choose': { kind: 'help', text: 'اختر التاريخ' },
  'dateQuick.chipName': { kind: 'screen-reader', text: '{label}، {value}' },
  'field.saleDate': { kind: 'badge', text: 'تاريخ البيع' },
  'field.dueDate': { kind: 'badge', text: 'تاريخ الاستحقاق' },
  'field.party': { kind: 'badge', text: 'اختر الزبون' },
  'field.supplierParty': { kind: 'badge', text: 'المورد' },
  'title.dateQuickChips': { kind: 'title', text: 'التواريخ السريعة' },
  'lab.h.dateQuickChips': { kind: 'title', text: 'رقائق تاريخ سريعة' },
  'lab.dateQuickHint': { kind: 'help', text: '«تاريخ آخر» يفتح منتقي التطبيق حتى ورقة الشهر.' },
  'dateWord.today': { kind: 'badge', text: 'اليوم' },
  'dateWord.yesterday': { kind: 'badge', text: 'أمس' },
  'dateWord.tomorrow': { kind: 'badge', text: 'غداً' },
  'state.customRow': { kind: 'badge', text: 'تاريخ مخصص' },
  // TimePicker (§1.9 + addendum §2.4): the period words (chip + spoken),
  // the grid titles, the apply action, the save-time error, and the field's
  // spoken name pattern.
  'time.am': { kind: 'badge', text: 'ص' },
  'time.pm': { kind: 'badge', text: 'م' },
  'time.amSpoken': { kind: 'screen-reader', text: 'صباحاً' },
  'time.pmSpoken': { kind: 'screen-reader', text: 'مساءً' },
  'time.periodGroup': { kind: 'screen-reader', text: 'الفترة' },
  'time.hour': { kind: 'title', text: 'الساعة' },
  'time.minutes': { kind: 'title', text: 'الدقائق' },
  'timePicker.apply': { kind: 'button', text: 'اعتمد الوقت' },
  'timePicker.add': { kind: 'button', text: 'أضف وقتاً' },
  'timePicker.morning': { kind: 'title', text: 'صباحاً' },
  'timePicker.noon': { kind: 'title', text: 'بعد الظهر' },
  'timePicker.evening': { kind: 'title', text: 'مساءً' },
  'timePicker.other': { kind: 'button', text: 'وقت آخر' },
  'timePicker.use': { kind: 'button', text: 'اختر {time}' },
  'durationPicker.add': { kind: 'button', text: 'أضف مدة' },
  'timePicker.choose': { kind: 'help', text: 'اختر الوقت' },
  'timePicker.srName': { kind: 'screen-reader', text: '{label}، {time}' },
  'field.deliveryTime': { kind: 'badge', text: 'وقت التسليم' },
  'title.timePicker': { kind: 'title', text: 'منتقي الوقت' },
  'lab.h.timePicker': { kind: 'title', text: 'حقل موعد بلحظة' },
  'lab.timePickerHint': { kind: 'help', text: 'اضغط الحقل تفتح الورقة، واعتمد منها.' },
  // DurationPicker (addendum §3.3): the duration words per the plural rules
  // of 24.1(8) — one/two bare, 3-10 counted plural, 11+ counted singular,
  // and «ونصف» for the half hour after an hour.
  'duration.hourOne': { kind: 'badge', text: 'ساعة' },
  'duration.hourTwo': { kind: 'badge', text: 'ساعتان' },
  'duration.hourFew': { kind: 'badge', text: 'ساعات' },
  'duration.hourMany': { kind: 'badge', text: 'ساعة' },
  'duration.minuteOne': { kind: 'badge', text: 'دقيقة' },
  'duration.minuteTwo': { kind: 'badge', text: 'دقيقتان' },
  'duration.minuteFew': { kind: 'badge', text: 'دقائق' },
  'duration.minuteMany': { kind: 'badge', text: 'دقيقة' },
  'duration.half': { kind: 'badge', text: 'ونصف' },
  'duration.and': { kind: 'badge', text: 'و' },
  'duration.common': { kind: 'title', text: 'مدد شائعة' },
  'duration.other': { kind: 'badge', text: 'مدة أخرى' },
  'durationPicker.apply': { kind: 'button', text: 'اعتمد المدة' },
  'durationPicker.srName': { kind: 'screen-reader', text: '{label}، {duration}' },
  'field.duration': { kind: 'badge', text: 'المدة' },
  'title.durationPicker': { kind: 'title', text: 'منتقي المدة' },
  'lab.h.durationPicker': { kind: 'title', text: 'حقل مدة الموعد' },
  'lab.durationPickerHint': { kind: 'help', text: 'المدة تظهر بعد اختيار الوقت، وتُعتمد من الورقة.' },
  // PeriodSwitcher (§1.27): the period sizes, the jump words, the size
  // sheet, and the screen-reader names. The spoken forms name the months
  // Levantine through month.1..12 (§0.2-6); the visible month stays
  // MM/YYYY with Western tabular digits.
  'period.day': { kind: 'badge', text: 'يوم' },
  'period.week': { kind: 'badge', text: 'أسبوع' },
  'period.month': { kind: 'badge', text: 'شهر' },
  'period.custom': { kind: 'button', text: 'فترة مخصصة' },
  'period.apply': { kind: 'button', text: 'اعرض الفترة' },
  'period.today': { kind: 'button', text: 'اليوم' },
  'period.thisWeek': { kind: 'button', text: 'هذا الأسبوع' },
  'period.thisMonth': { kind: 'button', text: 'هذا الشهر' },
  'period.sheetTitle': { kind: 'title', text: 'مدة الفترة' },
  'period.sizeGroup': { kind: 'screen-reader', text: 'مدة الفترة' },
  'period.srName': { kind: 'screen-reader', text: 'الفترة: {spoken}، غيّر الفترة' },
  'period.spokenTo': { kind: 'screen-reader', text: 'إلى' },
  'period.srDayPrev': { kind: 'screen-reader', text: 'اليوم السابق' },
  'period.srDayNext': { kind: 'screen-reader', text: 'اليوم التالي' },
  'period.srWeekPrev': { kind: 'screen-reader', text: 'الأسبوع السابق' },
  'period.srWeekNext': { kind: 'screen-reader', text: 'الأسبوع التالي' },
  'period.srMonthPrev': { kind: 'screen-reader', text: 'الشهر السابق' },
  'period.srMonthNext': { kind: 'screen-reader', text: 'الشهر التالي' },
  'period.srCustomPrev': { kind: 'screen-reader', text: 'الفترة السابقة' },
  'period.srCustomNext': { kind: 'screen-reader', text: 'الفترة التالية' },
  /* DIAGNOSIS 249 (الجولة 4 البند 7): كلمتا نزع «التالي/التالية» من
   *  عنوان المجموعة كانتا خامتين في PeriodSwitcher — الآن من القاموس.
   *  الشكل نفسه: «الشهر التالي» ← «الشهر». */
  'period.nextSuffixM': { kind: 'screen-reader', text: ' التالي' },
  'period.nextSuffixF': { kind: 'screen-reader', text: ' التالية' },
  /* DIAGNOSIS 249 (الجولة 4 البند 7): تركيب عنوان الميزان الراجع كان
   *  خاماً في ChartBalance («{title}، {srLabel}») — الآن من القاموس. */
  'chart.srTitleReturn': { kind: 'screen-reader', text: '{title}، {back}' },
  // MICRO-R7 (2/09-week-and-month §ب): وسط شريط الشهر يرجع لليوم —
  // التلميح «اليوم 27» في الشهر الحالي و«ارجع لليوم» في غيره، والقارئ
  // يسمع الشهر ثم الفعل.
  // OrdersCalendar (نُقل من المحاكي 02/01/2027، النصوص كما كانت فيه).
  'ordersCalendar.srAdd': { kind: 'screen-reader', text: 'أضف طلباً ليوم {day}' },
  'ordersCalendar.srProducts': { kind: 'screen-reader', text: 'المنتجات' },
  'ordersCalendar.srList': { kind: 'screen-reader', text: 'اعرض كقائمة' },
  'ordersCalendar.srCalendar': { kind: 'screen-reader', text: 'اعرض كتقويم' },
  'ordersCalendar.late': { kind: 'button', text: '{count} متأخرة' },
  'ordersCalendar.emptyDay': { kind: 'caption', text: 'لا توجد طلبات في هذا اليوم' },
  'period.backToToday': { kind: 'button', text: 'العودة إلى اليوم' },
  'period.todayHint': { kind: 'button', text: 'اليوم {day}' },
  'period.srNow': { kind: 'screen-reader', text: '{label}، العودة إلى اليوم' },
  'title.periodSwitcher': { kind: 'title', text: 'مبدّل الفترة' },
  'lab.h.periodSwitcher': { kind: 'title', text: 'تنقّل الفترات' },
  'lab.periodSwitcherHint': { kind: 'help', text: 'السابق والتالي يتنقّلان، والتسمية تفتح ورقة الحجم.' },
  // MonthGrid (§3.5): the grid's spoken month, the cell names, the lab.
  'month.srGrid': { kind: 'screen-reader', text: '{month} {year}' },
  'month.srCell': { kind: 'screen-reader', text: '{day} {month}، {weekday}' },
  'month.srCellToday': { kind: 'screen-reader', text: '{name}، {today}' },
  'month.srCellCount': { kind: 'screen-reader', text: '{name}، {counted}' },
  'month.srCellAttention': { kind: 'screen-reader', text: '{name}، يتضمن طلبات متأخرة' },
  // MICRO-ORDERS-CALENDAR ج5 (tile): the selected word rides the tile's
  // own cell name — «{name}، مختار».
  'month.srCellSelected': { kind: 'screen-reader', text: '{name}، محدّد' },
  // K3.2 (the collapse handle): the button's own names, exactly the
  // standard's words — «اطوِ إلى أسبوع» / «اعرض الشهر كاملاً».
  'month.collapseToWeek': { kind: 'button', text: 'عرض الأسبوع' },
  'month.expandToMonth': { kind: 'button', text: 'عرض الشهر كاملاً' },
  // MICRO-ADMIN ب (31/12/2026، الإصلاح 80): RecordTable وMetricSmall —
  // أُسطر 0-common.patch يدويًا قبل datePicker.srName كما في ملاحظات
  // APPROVAL.md (الملف تغيّر بعد بناء الرقعة).
  'recordTable.sort': { kind: 'button', text: 'رتّب' },
  'recordTable.textAsc': { kind: 'caption', text: 'من أ إلى ي' },
  'recordTable.textDesc': { kind: 'caption', text: 'من ي إلى أ' },
  'recordTable.numberAsc': { kind: 'caption', text: 'الأقل أولاً' },
  'recordTable.numberDesc': { kind: 'caption', text: 'الأكثر أولاً' },
  'recordTable.dateAsc': { kind: 'caption', text: 'الأقدم أولاً' },
  'recordTable.dateDesc': { kind: 'caption', text: 'الأحدث أولاً' },
  'recordTable.unknown': { kind: 'screen-reader', text: 'غير معروف' },
  'recordTable.of': { kind: 'caption', text: 'من' },
  'recordTable.all': { kind: 'caption', text: 'العدد:' },
  'recordTable.more': { kind: 'button', text: 'حمّل المزيد' },
  'recordTable.moreFailed': { kind: 'error', text: 'لم يُحمَّل الباقي.' },
  'metricSmall.more': { kind: 'caption', text: 'أكثر بـ' },
  'metricSmall.less': { kind: 'caption', text: 'أقل بـ' },
  'metricSmall.same': { kind: 'caption', text: 'لا تغيّر' },
  'metricSmall.unknown': { kind: 'caption', text: 'لا مقارنة بعد' },
  'metricSmall.failed': { kind: 'error', text: 'لم يُحمَّل الرقم.' },
  'datePicker.srName': { kind: 'screen-reader', text: '{label}، {date}' },
  // إصلاح 80: عناوين صفحة RecordTable في المختبر.
  'title.recordTable': { kind: 'title', text: 'جدول السجلات' },
  'lab.h.recordTable': { kind: 'title', text: 'قائمة طويلة تُقارن بأعمدتها ويُفتح منها سجل' },
  'lab.recordTableHint': { kind: 'sentence', text: 'على الهاتف سطران لكل سجل بأربعة أماكن يختارها التطبيق، والترتيب من زر واحد يفتح ورقة. على الحاسوب أعمدة.' },
  // PartyPicker (§1.10): the role words, the add row, the empty line.
  'party.roleClient': { kind: 'badge', text: 'زبوناً' },
  'party.roleSupplier': { kind: 'badge', text: 'مورداً' },
  'party.roleParty': { kind: 'badge', text: 'طرفاً' },
  'party.add': { kind: 'badge', text: 'أضف «{name}» {role} جديداً' },
  'party.srAdd': { kind: 'screen-reader', text: 'أضف {name} {role} جديداً' },
  'party.srName': { kind: 'screen-reader', text: '{label}، {name}' },
  'party.srNone': { kind: 'screen-reader', text: '{label}، لم يُختر' },
  'party.empty': { kind: 'empty', text: 'ستظهر قائمة الزبائن هنا. اكتب اسماً لإضافته.' },
  'party.choose': { kind: 'help', text: 'اختر الزبون أو المورد.' },
  // FundPicker (addendum §3.5): the words of the forms.
  'fund.from': { kind: 'badge', text: 'من:' },
  'fund.to': { kind: 'badge', text: 'إلى:' },
  'fund.srChip': { kind: 'screen-reader', text: '{name}، الرصيد {balance}' },
  'fund.srChipDisabled': { kind: 'screen-reader', text: '{name}، هذا صندوق المصدر' },
  'fund.choose': { kind: 'help', text: 'اختر الصندوق.' },
  'title.fundPicker': { kind: 'title', text: 'منتقي الصندوق' },
  'lab.h.fundPicker': { kind: 'title', text: 'اختيار الصندوق' },
  'lab.fundPickerHint': { kind: 'help', text: 'الشكل يتبع عدد الصناديق.' },
  'fundLab.oneFund': { kind: 'badge', text: 'صندوق واحد' },
  'fundLab.chipsFund': { kind: 'badge', text: 'صندوقان' },
  'fundLab.manyFunds': { kind: 'badge', text: 'خمسة صناديق' },
  'fundLab.transferPair': { kind: 'badge', text: 'زوج تحويل' },
  // PhotoUploader (§1.11 + addendum §2.3).
  'photo.add': { kind: 'button', text: 'أضف صورة' },
  'photo.cover': { kind: 'badge', text: 'الغلاف' },
  'photo.shootNow': { kind: 'button', text: 'التقط صورة' },
  'photo.pickFromPhone': { kind: 'button', text: 'اختر من الصور' },
  'photo.changePhoto': { kind: 'button', text: 'غيّر الصورة' },
  'photo.srSingle': { kind: 'screen-reader', text: 'صورة السائق' },
  'photo.makeCover': { kind: 'button', text: 'تعيين كغلاف' },
  'photo.moveEarlier': { kind: 'button', text: 'نقل إلى الأمام' },
  'photo.moveLater': { kind: 'button', text: 'نقل إلى الخلف' },
  'photo.delete': { kind: 'button', text: 'احذف الصورة' },
  'photo.more': { kind: 'button', text: 'خيارات الصورة' },
  'photo.retry': { kind: 'button', text: 'أعد المحاولة' },
  'photo.needOne': { kind: 'error', text: 'أضف صورة واحدة على الأقل.' },
  'photo.tooBig': { kind: 'error', text: 'لم تُضف الصورة، لأن حجمها أكبر من 5 ميغابايت.' },
  'photo.badType': { kind: 'error', text: 'صيغة غير مدعومة. اختر JPEG أو PNG أو WebP.' },
  'photo.tooMany': { kind: 'error', text: 'الحد الأقصى 6 صور.' },
  'photo.srTile': { kind: 'screen-reader', text: 'صورة {index} من {total}' },
  'photo.srTileCover': { kind: 'screen-reader', text: 'صورة {index} من {total}، {cover}' },
  'photo.srUploading': { kind: 'screen-reader', text: 'جارٍ رفع الصورة' },
  'photo.srFailed': { kind: 'screen-reader', text: 'تعذّر رفع الصورة' },
  'photo.srTileFailed': { kind: 'screen-reader', text: '{name}، تعذّر رفع الصورة' },
  'photo.confirmTitle': { kind: 'title', text: 'حذف الصورة' },
  'photo.confirmCaption': { kind: 'help', text: 'لا يمكن التراجع عن الحذف.' },
  'title.photoUploader': { kind: 'title', text: 'رفع الصور' },
  'lab.h.photoUploader': { kind: 'title', text: 'صور العرض' },
  'lab.photoUploaderHint': { kind: 'help', text: 'أضف بلاطة، والقائمة من زر الخيارات.' },
  // VoiceInput (§1.12 + addendum §2.13).
  'voice.start': { kind: 'button', text: 'ابدأ التسجيل' },
  'voice.stop': { kind: 'button', text: 'أنهِ التسجيل' },
  'voice.send': { kind: 'button', text: 'أرسل' },
  'voice.review': { kind: 'badge', text: 'راجع النص' },
  'voice.recording': { kind: 'badge', text: 'جارٍ التسجيل' },
  'voice.recordingWord': { kind: 'badge', text: 'جارٍ التسجيل' },
  // §6 (البند 7 كما عُدّل بحسب القرار 86): بعد ✓ يُعن النص نفسه ثم هذه
  // الجملة، والتركيز على زر الإرسال لا في الحقل. {text} يحمل النص
  // المؤلّف — نمط الاستبدال المعتمد نفسه (ask.contextPrefix).
  'voice.reviewAnnouncement': { kind: 'screen-reader', text: '{text}، راجع النص قبل الإرسال.' },
  'voice.tenLeft': { kind: 'help', text: 'تبقّت 10 ثوانٍ' },
  'voice.endedAtMinute': { kind: 'help', text: 'انتهى التسجيل بعد دقيقة.' },
  'voice.heardNothing': { kind: 'error', text: 'لم يُلتقط صوت واضح. حاول مرة أخرى.' },
  'voice.permission': { kind: 'error', text: 'لا يملك مايكرو إذن استخدام الميكروفون. فعّله من إعدادات المتصفح.' },
  // MICRO-ASK-VOICE-1.0 §4 حالة 11: المتصفح لا يدعم التسجيل — المحادثة
  // للكتابة، ولا زر mic أصلاً، وهذا السطر يقول لماذا.
  'voice.unsupported': { kind: 'error', text: 'التسجيل غير متاح في هذا المتصفح. اكتب طلبك.' },
  // §4 حالة 9: سمح والمتصفح لم يبدأ وحده — mic ظاهر والسطر يدعو إليه
  // (الضغطة الطويلة فتحت بلا تسجيل).
  'voice.pressToRecord': { kind: 'help', text: 'اضغط الميكروفون للتسجيل.' },
  // §5: التلميح مرة واحدة في العمر — بعد أول رسالة صوتية تُرسل من mic،
  // سطر فوق مربع الكتابة يختفي مع أول لمسة (من استعمل الاختصار قبلها لا
  // يراه). المضيف يحفظ أنه ظهر؛ المكتبة ترسمه فقط.
  'ask.voiceHint': { kind: 'sentence', text: 'للتسجيل مباشرةً، اضغط مطولاً على شعار مايكرو.' },
  'voice.started': { kind: 'screen-reader', text: 'بدأ التسجيل' },
  'voice.ended': { kind: 'screen-reader', text: 'انتهى التسجيل. راجع النص قبل الإرسال.' },
  // MICRO-ASK-VOICE-1.0 (القرار 86، §3 الخطوة 3): حالة «لحظة…» قبل أن
  // يلتقط الميكروفون فعلاً — بلا موجة ولا وقت ولا ✓ (القاعدة 4: لا موجة
  // قبل الالتقاط فلا يضيع أول الكلام). مسالمة كسلتها «يسجّل».
  'voice.moment': { kind: 'badge', text: 'جارٍ المعالجة…' },
  // «ألغِ» داخل المربع (3.2): يحذف التسجيل وحده — لا محادثة ولا بطاقة
  // ولا نصاً كان مكتوباً — ويُعالَج كإلغاء في تقارير بدأ/انتهى/أُلغي.
  'voice.cancel': { kind: 'button', text: 'ألغِ التسجيل' },
  // ASK-2-3: النص يصل بعد ✓. الانتظار، ثم التسجيل الذي لم يصبح نصاً.
  'voice.converting': { kind: 'help', text: 'جارٍ تحويل الصوت إلى نص…' },
  'voice.convertingLate': { kind: 'help', text: 'ما زال التحويل جارياً…' },
  'voice.convertFailed': { kind: 'error', text: 'تعذّر تحويل تسجيلك إلى نص. التسجيل محفوظ على هاتفك.' },
  'voice.savedOffline': { kind: 'sentence', text: 'تسجيلك محفوظ على هاتفك، ومدته {time}. حوّله إلى نص حين يعود الإنترنت.' },
  'voice.savedLine': { kind: 'sentence', text: 'لديك تسجيل لم يصبح نصاً، مدته {time}.' },
  'voice.convert': { kind: 'button', text: 'حوّله إلى نص' },
  'voice.remove': { kind: 'button', text: 'احذف التسجيل' },
  'title.voiceInput': { kind: 'title', text: 'الإدخال الصوتي' },
  // R6 (micro-r6، القرار 93): صفحة حركة الشعار في المختبر — كل كلماتها
  // من هنا. «اللحظة بالميلي ثانية» صيغة صفحة التجربة نفسها.
  'title.microLogo': { kind: 'title', text: 'حركة الشعار' },
  'lab.h.microLogo': { kind: 'title', text: 'شعار مايكرو المتحرك' },
  // MICRO-R7 (micro-r7/4/01-logo-first): صفحة حركة أول دخول في المختبر.
  'title.logoFirst': { kind: 'title', text: 'حركة أول دخول' },
  'lab.h.logoFirst': { kind: 'title', text: 'شعار أول دخول' },
  'microLogo.askButton': { kind: 'button', text: 'اسأل مايكرو' },
  'microLogo.atLabel': { kind: 'help', text: 'اللحظة بالميلي ثانية' },
  'microLogo.pinned': { kind: 'button', text: 'مثبّت' },
  'microLogo.playLive': { kind: 'button', text: 'حرّر التثبيت' },
  'microLogo.reduced': { kind: 'button', text: 'تقليل الحركة' },
  'microLogo.unread': { kind: 'button', text: 'نقطة غير مقروء' },
  'microLogo.splash': { kind: 'button', text: 'صورة البدء' },
  'microLogo.replay': { kind: 'button', text: 'أعد الحركة' },
  'microLogo.restLockup': { kind: 'caption', text: 'ساكن: الرمز والاسم' },
  'microLogo.restSymbol': { kind: 'caption', text: 'ساكن: الرمز وحده' },
  'microLogo.restUnread': { kind: 'caption', text: 'ساكن: مع غير مقروء' },
  'microLogo.pressHint': { kind: 'sentence', text: 'زر الشريط في المسرح يُضغط فعلاً: اضغطه واستمر لترى press.' },
  'microLogo.pressAndHold': { kind: 'button', text: 'اضغط زر الشريط' },
  'lab.h.voiceInput': { kind: 'title', text: 'تسجيل صوتي' },
  'lab.voiceInputHint': { kind: 'help', text: 'اضغط الميكروفون للتسجيل، ثم راجع النص.' },
  // SlideToConfirm (§1.13).
  'slide.srName': { kind: 'screen-reader', text: '{label}، اسحب أو اضغط مطولاً للتأكيد' },
  'slide.confirmCaption': { kind: 'help', text: 'يؤدي هذا الزر وظيفة السحب نفسها.' },
  'slide.confirmValue': { kind: 'button', text: 'تأكيد الخطوة' },
  'slide.delivered': { kind: 'button', text: 'اسحب: تمّ التسليم' },
  'title.slideToConfirm': { kind: 'title', text: 'شريط السحب للتأكيد' },
  'lab.h.slideToConfirm': { kind: 'title', text: 'تأكيد بالسحب للسائق' },
  'lab.slideToConfirmHint': { kind: 'help', text: 'خطوة السائق التي تغيّر حالة المهمة.' },
  // PriceTierBuilder (§1.14).
  'tier.addRow': { kind: 'button', text: 'أضف شريحة' },
  'tier.addFirst': { kind: 'button', text: 'أضف أول شريحة' },
  'tier.saveRow': { kind: 'button', text: 'احفظ الشريحة' },
  'tier.deleteRow': { kind: 'button', text: 'احذف الشريحة' },
  'tier.editRow': { kind: 'title', text: 'عدّل الشريحة' },
  'tier.from': { kind: 'badge', text: 'من كمية' },
  'tier.to': { kind: 'badge', text: 'إلى كمية' },
  'tier.price': { kind: 'title', text: 'سعر الوحدة' },
  'tier.upTo': { kind: 'badge', text: 'فما فوق' },
  'tier.range': { kind: 'title', text: '{from} إلى {to}' },
  'tier.rangeUp': { kind: 'title', text: '{from} فما فوق' },
  'tier.srRange': { kind: 'screen-reader', text: 'من {from} إلى {to}' },
  'tier.srRangeUp': { kind: 'screen-reader', text: 'من {from} فما فوق' },
  'tier.srRow': { kind: 'screen-reader', text: '{range}، {price}' },
  'tier.errorBelow': { kind: 'error', text: 'أدخل كمية أكبر من {min}' },
  'tier.errorNeedEnd': { kind: 'error', text: 'أدخل نهاية هذه الشريحة' },
  // A9 (السوق 2.1.11): نموذج «من كمية» وحدوده
  'tier.fromRow': { kind: 'title', text: 'من {from} {unit}' },
  'tier.priceOfUnit': { kind: 'badge', text: 'سعر {unit}' },
  'tier.priceOfArticle': { kind: 'badge', text: 'سعر ال{unit}' },
  'tier.firstFromCaption': { kind: 'help', text: 'تبدأ من الحد الأدنى للطلب.' },
  'tier.errorNeedStart': { kind: 'error', text: 'أدخل كمية البداية' },
  'tier.errorAbovePrev': { kind: 'error', text: 'أدخل كمية أكبر من {n}.' },
  'tier.errorBelowNext': { kind: 'error', text: 'أدخل كمية أقل من {n}.' },
  'tier.errorPriceAbove': { kind: 'error', text: 'سعر الوحدة هنا يجب ألا يزيد عن {price}.' },
  'tier.minItemsHint': { kind: 'help', text: 'أضف {count} على الأقل.' },
  'tier.confirmTitle': { kind: 'title', text: 'حذف الشريحة' },
  'tier.confirmCaption': { kind: 'help', text: 'لا يمكن التراجع عن الحذف.' },
  'title.priceTierBuilder': { kind: 'title', text: 'شرائح السعر' },
  'lab.h.priceTierBuilder': { kind: 'title', text: 'شرائح سعر المنتج' },
  'lab.priceTierBuilderHint': { kind: 'help', text: 'أسعار تتغير مع الكمية المطلوبة.' },
  // KeyValueList (§1.15).
  'title.keyValueList': { kind: 'title', text: 'قائمة المفتاح والقيمة' },
  'lab.h.keyValueList': { kind: 'title', text: 'تفاصيل داخل بئر' },
  'lab.keyValueListHint': { kind: 'help', text: 'تفاصيل ثابتة: هاتف وعنوان ومبلغ.' },
  // DataTable (§1.16).
  'title.dataTable': { kind: 'title', text: 'جدول البيانات' },
  'lab.h.dataTable': { kind: 'title', text: 'شرائح بجدول' },
  'lab.dataTableHint': { kind: 'help', text: 'جدول ثابت: شرائح السعر، والعمود الأول يثبت.' },
  // Disclosure (§1.26).
  'title.disclosure': { kind: 'title', text: 'الموسّع' },
  'lab.h.disclosure': { kind: 'title', text: 'تفاصيل مخفية بزر' },
  'lab.disclosureHint': { kind: 'help', text: 'عنوان يوسّع محتوى ثانويًا ويطويه.' },
  // ActivityLog (§1.18).
  'activity.fullLog': { kind: 'title', text: 'السجل كاملاً' },
  'title.activityLog': { kind: 'title', text: 'سجل الأحداث' },
  'lab.h.activityLog': { kind: 'title', text: 'سجل الكائن' },
  'lab.activityLogHint': { kind: 'help', text: 'أحدث خمسة أحداث، والباقي بالموسّع.' },
  // LinkedObjects (ADDENDUM §3.6).
  'linked.section': { kind: 'title', text: 'مرتبط بـ' },
  'linked.add': { kind: 'button', text: 'إضافة ارتباط' },
  'linked.unlink': { kind: 'button', text: 'إلغاء الارتباط' },
  'linked.types': { kind: 'title', text: 'النوع' },
  'linked.nothing': { kind: 'empty', text: 'لا توجد عناصر مطابقة.' },
  'linked.linked': { kind: 'badge', text: 'مرتبط' },
  'title.linkedObjects': { kind: 'title', text: 'الكائنات المرتبطة' },
  'lab.h.linkedObjects': { kind: 'title', text: 'ربط الكائنات' },
  'lab.linkedObjectsHint': { kind: 'help', text: 'رقائق داخل البطاقة، وصفوف وزر ربط بالورقة.' },
  'lab.linkedDetail': { kind: 'title', text: 'تفاصيل الكائن' },
  // ErrorState (§1.21).
  'errorState.offline': { kind: 'error', text: 'تعذّر تحميل الصفحة. انقطع الاتصال بالإنترنت.' },
  'errorState.later': { kind: 'error', text: 'تعذّر تحميل الصفحة. حاول بعد قليل.' },
  'errorState.retry': { kind: 'button', text: 'أعد المحاولة' },
  'errorState.updateFailed': { kind: 'error', text: 'تعذّر التحديث' },
  'title.errorState': { kind: 'title', text: 'حالة الفشل' },
  'lab.h.errorState': { kind: 'title', text: 'فشل تحميل المحتوى' },
  'lab.errorStateHint': { kind: 'help', text: 'جملة وزر إعادة، أو شريط فوق بيانات سابقة.' },
  // PermissionNotice (§1.22) — the spec's own sentence verbatim (with the
  // full stop), distinct from banner.permission (InlineBanner's shorter
  // form without it).
  'permissionNotice.sentence': { kind: 'help', text: 'هذا خارج صلاحياتك في هذا المشروع.' },
  'title.permissionNotice': { kind: 'title', text: 'إشعار الصلاحيات' },
  'lab.h.permissionNotice': { kind: 'title', text: 'محتوى خارج الصلاحية' },
  'lab.permissionNoticeHint': { kind: 'help', text: 'بئر بأيقونة مقفلة وجملة، بلا زر.' },
  'lab.permissionDriver': { kind: 'help', text: 'المالية خارج صلاحيات دورك.' },
  // ObjectSheet (§1.19).
  'title.objectSheet': { kind: 'title', text: 'تفاصيل الكائن' },
  'lab.h.objectSheet': { kind: 'title', text: 'ورقة الكائن' },
  'lab.objectSheetHint': { kind: 'help', text: 'الرأس والأجزاء والخطوة التالية بحالاتها.' },
  'lab.objectSheetMore': { kind: 'button', text: 'خيارات الكائن' },
  'lab.objectSheetNext': { kind: 'button', text: 'أكمل الطلب' },
  'lab.objectSheetEdit': { kind: 'button', text: 'تعديل الطلب' },
  'lab.objectSheetDelete': { kind: 'button', text: 'حذف الطلب' },
  'confirm.deleteOrderTitle': { kind: 'title', text: 'حذف الطلب؟' },
  'toast.orderCompleted': { kind: 'success', text: 'اكتمل الطلب' },
  'toast.orderDeleted': { kind: 'success', text: 'حُذف الطلب' },
  'state.error': { kind: 'badge', text: 'خطأ' },
  'state.locked': { kind: 'badge', text: 'مقفل' },
  // GoogleSignInSlot (§1.25).
  'googleSlot.error': { kind: 'error', text: 'تعذّر تسجيل الدخول. حاول مرة أخرى.' },
  'title.googleSlot': { kind: 'title', text: 'خانة دخول Google' },
  'lab.h.googleSlot': { kind: 'title', text: 'دخول Google' },
  'lab.googleSlotHint': { kind: 'help', text: 'حاوية زر Google وحدها، وهيكل ثم سطر خطأ.' },
  'lab.googleSlotBar': { kind: 'badge', text: 'وضع الشريط' },
  // LockedDetails (§1.20).
  // MANAGE (PLAN-MANAGE MA1): R-19's age words (§1.1 — formatManageAge
  // returns the key, t() renders it; texts verbatim from
  // MANAGE-TEXT-REFERENCE C-11).
  'a.today': { kind: 'title', text: 'اليوم' },
  'l.age_day1': { kind: 'help', text: 'منذ يوم' },
  'l.age_day2': { kind: 'help', text: 'منذ يومين' },
  'l.age_days': { kind: 'help', text: 'منذ {n} أيام' },
  'l.age_days_many': { kind: 'help', text: 'منذ {n} يوماً' },
  'l.age_week2': { kind: 'help', text: 'منذ أسبوعين' },
  'l.age_weeks': { kind: 'help', text: 'منذ {n} أسابيع' },
  'l.age_month1': { kind: 'help', text: 'منذ شهر' },
  'l.age_month2': { kind: 'help', text: 'منذ شهرين' },
  'l.age_months': { kind: 'help', text: 'منذ {n} أشهر' },
  'l.age_months_many': { kind: 'help', text: 'منذ {n} شهراً' },
  // MA3 lab labels (the manage options' garden).
  'lab.money79zTitle': { kind: 'title', text: '79ز: الشكل الواحد' },
  // القرار 85 (MICRO-MONEY-3.0): عينات ألوان المال في صفحة المال.
  'lab.money85Title': { kind: 'title', text: 'ألوان المال' },
  'lab.money85Loss': { kind: 'badge', text: 'خسارة' },
  'lab.money85Below': { kind: 'badge', text: 'تحت الصفر' },
  // القرار 89 (MICRO-R3-2 4-edit-movement §3 — BeforeAfter): جدول أثر
  // التعديل تحت النموذج — سطر الخمول حين لم يتغير شيء، وشارة العبور
  // تحت الصفر بجانب الرقم الآتي (V04). العنوان «بعد الحفظ»/«بعد
  // الإلغاء» من التطبيق (heading).
  'beforeAfter.idle': { kind: 'sentence', text: 'لا توجد تغييرات بعد.' },
  'beforeAfter.belowZero': { kind: 'badge', text: 'سالب' },
  // MICRO-ADMIN (31/12/2026)
  'beforeAfter.was': { kind: 'caption', text: 'كان' },
  'beforeAfter.now': { kind: 'caption', text: 'صار' },
  'gallery.new': { kind: 'badge', text: 'جديدة' },
  'gallery.rejected': { kind: 'badge', text: 'مرفوضة' },
  'gallery.photo': { kind: 'caption', text: 'صورة {n}' },
  'gallery.reject': { kind: 'button', text: 'ارفضها' },
  'gallery.restore': { kind: 'button', text: 'أعدها' },
  'gallery.srReject': { kind: 'screen-reader', text: 'ارفض الصورة {n}' },
  'gallery.srRestore': { kind: 'screen-reader', text: 'أعد الصورة {n}' },
  'gallery.srOpen': { kind: 'screen-reader', text: 'كبّر الصورة {n}' },
  'datePicker.format': { kind: 'error', text: 'اكتب التاريخ هكذا: 31/12/2029' },
  'datePicker.beforeMin': { kind: 'error', text: 'اختر تاريخاً بعد {min}' },
  'datePicker.afterMax': { kind: 'error', text: 'اختر تاريخاً قبل {max}' },
  'datePicker.openCalendar': { kind: 'screen-reader', text: '{label}، افتح التقويم' },
  'frame.menu': { kind: 'screen-reader', text: 'القائمة' },
  'frame.menuCount': { kind: 'screen-reader', text: 'القائمة، {count} بانتظارك' },
  'frame.new': { kind: 'screen-reader', text: 'فيه جديد' },
  'frame.skip': { kind: 'button', text: 'انتقل إلى المحتوى' },
  'lab.money85Zero': { kind: 'badge', text: 'صفر باتجاه' },
  'lab.money85Hero': { kind: 'badge', text: 'مقاس 40' },
  'lab.money85Long': { kind: 'badge', text: 'رقم طويل' },
  'lab.moneyTitle': { kind: 'badge', text: 'مقاس العنوان' },
  'lab.money85Circles': { kind: 'badge', text: 'الدوائر الثلاث' },
  'lab.moneyUnitNone': { kind: 'help', text: 'بلا «د» — رأس اليوم' },
  'lab.moneyUnitSmall': { kind: 'help', text: '«د» أصغر — سعر السوق الكبير' },
  // القرار 89 (MICRO-FINANCE-WEEK-1.0 §2.1): رأس البطاقة للمبدّل.
  'lab.periodCardRow': { kind: 'help', text: 'رأس البطاقة — الأسبوع الحالي' },
  'lab.periodCardFarRow': { kind: 'help', text: 'رأس البطاقة — قبل أسبوعين' },
  'lab.periodCardFarRowSub': { kind: 'help', text: 'قبل أسبوعين' },
  // القرار 89 (MICRO-EDIT-MOVEMENT-1.0 §3): جدول أثر التعديل.
  'lab.h.beforeAfter': { kind: 'title', text: 'جدول «بعد الحفظ»' },
  'lab.beforeAfterHint': { kind: 'help', text: 'ما الآن، ثم ما يصير بعد الحفظ.' },
  'lab.beforeAfterChanges': { kind: 'help', text: 'تغيّر الصندوقان' },
  'lab.beforeAfterBelow': { kind: 'help', text: 'عبور تحت الصفر' },
  'lab.beforeAfterIdle': { kind: 'help', text: 'لم يتغير شيء' },
  'lab.beforeAfterHidden': { kind: 'help', text: 'أرصدة مخفية' },
  'lab.metricMoneyNode': { kind: 'title', text: 'قيمة عقدة Money' },
  'lab.metricMoneyNodeLabel': { kind: 'caption', text: 'المجموع لديه' },
  'lab.reviewDirection': { kind: 'badge', text: 'مبلغ بمعنى' },
  'lab.money79zSep': { kind: 'badge', text: '—' },
  'lab.tileContentHeight': { kind: 'title', text: 'ارتفاع المحتوى 79أ' },
  'lab.chipsKinds': { kind: 'title', text: 'الأنواع الثلاثة ف12' },
  'lab.filtersCounter': { kind: 'button', text: 'الفلاتر' },
  'lab.chipsOneLine': { kind: 'title', text: 'سطر واحد ف20' },
  /* M-08 §2.2.3: عنوان عينة سطر الفلاتر المطبقة في المختبر. */
  'lab.chipsApplied': { kind: 'title', text: 'المطبقة، تُزال بضغطها' },
  'lab.tileAtCustomers': { kind: 'caption', text: 'عند 3 زبائن' },
  'lab.tileAtSuppliers': { kind: 'caption', text: 'عند 4 موردين' },
  /* MICRO-R7 (14-delivery §2): مربّعا التوصيل — شكل Tile الثاني
     layout="action" مع tone="anchor" للغامق (V01/V02/V04/V05). */
  'tile.actionBook': { kind: 'button', text: 'احجز توصيلاً' },
  'tile.actionBalances': { kind: 'button', text: 'مبالغ لدى السائقين' },
  'lab.tileActionAt3': { kind: 'caption', text: 'عند 3 سائقين' },
  'lab.tileActionAt14': { kind: 'caption', text: 'عند 14 سائقاً' },
  'lab.tileActionNothing': { kind: 'caption', text: 'لا شيء الآن' },
  'lab.tileActionLate': { kind: 'caption', text: 'متأخر' },
  'lab.tileActionLateHidden': { kind: 'caption', text: 'فيها متأخر' },
  'lab.h.tileAction': { kind: 'help', text: 'مربّعا التوصيل — layout="action" وtone="anchor"' },
  // القرار 88 (بطاقات المال — MICRO-MONEY-TILES-1.0): حديقة البطاقات
  // في صفحة Tile بحالات القسم 5 كلها. أسطر الوصف kind 'help' (سقف
  // 8 كلمات — ليست عناوين أقسام)، وأسطر «عند …» من المفاتيح القائمة
  // حتى دفعة الكلمات (القرار 88 §3.1: كلمة «زبون» تدخل مع دفعة
  // 0.21.0 واحدة، وقائمة الممنوعات تحكم حتى حين).
  'lab.moneyTilesGrid': { kind: 'help', text: 'بطاقات المال 88 — «فلوسك» الأربع' },
  'lab.moneyTilesBalance': { kind: 'help', text: '«رصيدك» — بلاطتان' },
  'lab.moneyTilesBelowZero': { kind: 'help', text: 'تحت الصفر — الشارة مكان الكلمة' },
  'lab.moneyTilesHidden': { kind: 'help', text: 'المبالغ مخفية — الدائرتان رماديتان بشكلهما' },
  'lab.moneyTilesUnknown': { kind: 'help', text: 'رصيد غير معروف — لا صفر' },
  'lab.moneyTilesZero': { kind: 'help', text: 'صفر معروف ولا أحد عليه لك' },
  'lab.moneyTilesLoading': { kind: 'help', text: 'تحميل — هيكل للمبلغ والاسم والأيقونة ظاهران' },
  'lab.moneyTilesBig': { kind: 'help', text: 'أرقام كبيرة — الشريط c' },
  'lab.moneyTilesEmpty': { kind: 'help', text: 'صندوق واحد (89) — مكان الثاني إطار متقطع' },
  'lab.fundsGhostWord': { kind: 'button', text: 'أضف الحساب' },
  'lab.fundsGhostSub': { kind: 'help', text: 'بنك أو محفظة' },
  'lab.moneyTilesNoOne': { kind: 'caption', text: 'لا أحد' },
  'lab.moneyTilesWriteBalance': { kind: 'caption', text: 'اكتب رصيدك' },
  'lab.moneyTilesUnsaved': { kind: 'caption', text: 'حركة لم تُحفظ' },
  'lab.muted': { kind: 'badge', text: 'مكتوم' },
  'lab.balance': { kind: 'badge', text: 'الرصيد' },
  'lab.fractionalQty': { kind: 'badge', text: 'كمية كسرية' },
  'lab.saveCycle': { kind: 'badge', text: 'دورة الحفظ' },
  'lab.kgUnit': { kind: 'badge', text: 'كغ' },
  // MANAGE (PLAN-MANAGE MA2): the full text catalog — every key of
  // MANAGE-TEXT-REFERENCE (§1-5) plus the spec §5 new keys, verbatim,
  // through the ONE mechanism (rule 3: this dictionary + t() +
  // overrideTexts() — no TextProvider). s.overdue_receivable carries
  // the §5.3 template fix ({age} — the age keys already say منذ).
    'a.add_box': { kind: 'badge', text: 'إضافة صندوق' },
  'a.add_component': { kind: 'badge', text: 'إضافة مكوّن' },
  'a.add_prior': { kind: 'title', text: 'إضافة مستحق سابق' },
  'a.add_prior_payable': { kind: 'title', text: 'إضافة التزام سابق' },
  'a.add_product': { kind: 'badge', text: 'إضافة منتج' },
  'a.add_to_tracker': { kind: 'help', text: 'إضافة إلى متتبّع الطلبات' },
  'a.archive': { kind: 'badge', text: 'أرشفة' },
  'a.back': { kind: 'badge', text: 'رجوع' },
  'a.cancel': { kind: 'badge', text: 'إلغاء' },
  'a.collect_now': { kind: 'badge', text: 'تحصيل' },
  'a.confirm': { kind: 'badge', text: 'تأكيد' },
  'a.delete_line': { kind: 'badge', text: 'حذف البند' },
  'a.deliver': { kind: 'badge', text: 'تم التسليم' },
  'a.deliver_now': { kind: 'title', text: 'حفظ وتم التسليم' },
  'a.edit': { kind: 'badge', text: 'تعديل' },
  'a.hide_tracker': { kind: 'title', text: 'حذف من المتتبّع' },
  'a.later': { kind: 'badge', text: 'لاحقاً' },
  'a.merge': { kind: 'badge', text: 'دمج الصندوقين' },
  'a.new_operation': { kind: 'button', text: 'عملية جديدة' },
  'a.next': { kind: 'badge', text: 'التالي' },
  'a.ok': { kind: 'badge', text: 'حسناً' },
  'a.open_sale': { kind: 'badge', text: 'فتح الطلب' },
  'a.prepayment': { kind: 'badge', text: 'دفعة مقدمة' },
  'a.price_correction': { kind: 'badge', text: 'تصحيح السعر' },
  'a.return': { kind: 'badge', text: 'مرتجع' },
  'a.save': { kind: 'badge', text: 'حفظ' },
  'a.save_only': { kind: 'badge', text: 'حفظ فقط' },
  'a.show_more': { kind: 'badge', text: 'إظهار المزيد' },
  'a.split': { kind: 'badge', text: 'فصل الصندوقين' },
  'a.start': { kind: 'badge', text: 'ابدأ' },
  'a.start_recon': { kind: 'badge', text: 'ابدأ المطابقة' },
  'a.tomorrow': { kind: 'badge', text: 'غداً' },
  'a.unarchive': { kind: 'badge', text: 'إلغاء الأرشفة' },
  'a.undo_delivery': { kind: 'badge', text: 'إلغاء التسليم' },
  'a.view_all': { kind: 'badge', text: 'عرض الكل' },
  'ads': { kind: 'badge', text: 'إعلانات' },
  'c.biggest_expense': { kind: 'help', text: '{category}: {amount} من أصل {total}' },
  'c.empty': { kind: 'help', text: 'سجّل أول عملية بيع، وستظهر مؤشراتك هنا' },
  'c.equipment': { kind: 'help', text: 'منها معدات بقيمة {amount}' },
  'c.materials_alert': { kind: 'error', text: 'مشتريات المواد في هذه الفترة {amount}، وقد تكفي لفترات قادمة' },
  'c.networth': { kind: 'help', text: 'إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك {amount}' },
  'c.networth_unknown': { kind: 'help', text: 'صافي قيمة المشروع: غير معروف حتى المطابقة' },
  'c.profit': { kind: 'title', text: 'صافي ربحك {amount}' },
  'c.ratio': { kind: 'error', text: 'من كل 10 دنانير مبيعات يتبقى لك {x} ربحاً. سحوباتك الشخصية {w}' },
  'c.title_biggest_expense': { kind: 'title', text: 'أكبر بند مصروف' },
  'c.title_ratio': { kind: 'badge', text: 'الربح والسحوبات' },
  'c.title_top_profit': { kind: 'badge', text: 'الأكثر ربحاً' },
  'c.title_top_sales': { kind: 'badge', text: 'الأكثر مبيعاً' },
  'c.top_profit': { kind: 'error', text: '{product}: {amount} ربح متوقع ({per_unit} للوحدة) — حسب تكلفة منتجاتك' },
  'c.top_sales': { kind: 'help', text: '{product}: {amount} ({qty} {unit})' },
  'c.withdrawals_only': { kind: 'title', text: 'سحوباتك الشخصية {w}' },
  'cal.weekday.0': { kind: 'badge', text: 'أحد' },
  'cal.weekday.1': { kind: 'badge', text: 'اثنين' },
  'cal.weekday.2': { kind: 'badge', text: 'ثلاثاء' },
  'cal.weekday.3': { kind: 'badge', text: 'أربعاء' },
  'cal.weekday.4': { kind: 'badge', text: 'خميس' },
  'cal.weekday.5': { kind: 'badge', text: 'جمعة' },
  'cal.weekday.6': { kind: 'badge', text: 'سبت' },
  'd.archive_product': { kind: 'help', text: 'سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر.' },
  'd.cancel_op': { kind: 'sentence', text: 'سيتم إلغاء هذه الحركة بحركة عكسية، وتبقى ظاهرة في السجل.' },
  'd.cancel_sale': { kind: 'badge', text: 'سيُلغى الطلب.' },
  'd.hide_tracker': { kind: 'sentence', text: 'سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي.' },
  'd.merge': { kind: 'help', text: 'سيصبح رصيد النقد {amount}.' },
  'd.price_hint': { kind: 'help', text: 'لتسجيل خصم، استخدم «لن يُحصَّل» أو «مرتجع»' },
  'd.recon_done': { kind: 'badge', text: 'الرصيد مطابق' },
  'd.recon_later': { kind: 'badge', text: 'لاحقاً' },
  'd.short_remaining': { kind: 'badge', text: 'المتبقي {amount}' },
  'd.undo_delivery': { kind: 'sentence', text: 'سيُلغى الإيراد ويعود الطلب «قادماً»، وتتحول المبالغ المحصَّلة إلى دفعات مقدمة. لن يتغير رصيد الصندوق.' },
  'd.writeoff_loan': { kind: 'help', text: 'سيُحتسب {amount} سحباً شخصياً.' },
  'd.writeoff_prior': { kind: 'help', text: 'سيُخصم {amount} من الرصيد الافتتاحي.' },
  'd.writeoff_sale': { kind: 'help', text: 'سيُخصم {amount} من إيراد الطلب.' },
  'e.empty_activity': { kind: 'error', text: 'لا توجد حركات في هذه الفترة' },
  'e.empty_orders_day': { kind: 'error', text: 'لا توجد طلبات في هذا اليوم' },
  'e.empty_payables': { kind: 'error', text: 'لا توجد التزامات عليك' },
  'e.empty_period': { kind: 'error', text: 'لا توجد بيانات لهذه الفترة' },
  'e.empty_products': { kind: 'error', text: 'لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع' },
  'e.empty_receivables': { kind: 'error', text: 'لا توجد مستحقات لك' },
  'e.empty_search': { kind: 'error', text: 'لا توجد نتائج' },
  'e.empty_tracker': { kind: 'error', text: 'لا توجد طلبات في المتتبّع' },
  'equipment': { kind: 'badge', text: 'معدات' },
  'f.account': { kind: 'badge', text: 'حساب' },
  'f.actual_date': { kind: 'title', text: 'تاريخ التسليم الفعلي' },
  'f.add_line': { kind: 'badge', text: 'إضافة منتج' },
  'f.amount': { kind: 'badge', text: 'المبلغ' },
  'f.box': { kind: 'badge', text: 'الصندوق' },
  'f.cash': { kind: 'badge', text: 'نقد' },
  'f.category': { kind: 'badge', text: 'التصنيف' },
  'f.component_cost': { kind: 'badge', text: 'التكلفة' },
  'f.component_name': { kind: 'badge', text: 'المكوّن' },
  'f.customer': { kind: 'badge', text: 'اسم الزبون' },
  'f.delivery_cost': { kind: 'badge', text: 'تكلفة التوصيل' },
  'f.final_price': { kind: 'badge', text: 'السعر النهائي' },
  'f.keep_amount': { kind: 'help', text: 'كم المبلغ الذي ستحتفظ به؟' },
  'f.lines': { kind: 'badge', text: 'البنود' },
  'f.name': { kind: 'badge', text: 'الاسم' },
  'f.no': { kind: 'badge', text: 'لا' },
  'f.note': { kind: 'badge', text: 'ملاحظة' },
  'f.paid_amount': { kind: 'badge', text: 'المبلغ المدفوع' },
  'f.pay_credit': { kind: 'badge', text: 'آجل' },
  'f.pay_full': { kind: 'badge', text: 'مدفوع بالكامل' },
  'f.pay_partial': { kind: 'badge', text: 'مدفوع جزئياً' },
  'f.personal_money': { kind: 'title', text: 'من مالي الشخصي' },
  'f.planned_date': { kind: 'title', text: 'تاريخ التسليم المخطط' },
  'f.prepayment_full': { kind: 'badge', text: 'المبلغ كاملاً' },
  'f.prepayment_part': { kind: 'badge', text: 'جزء' },
  'f.prepayment_q': { kind: 'title', text: 'هل استلمت دفعة؟' },
  'f.prior_payable': { kind: 'badge', text: 'التزام سابق' },
  'f.prior_receivable': { kind: 'badge', text: 'مستحق سابق' },
  'f.quantity': { kind: 'badge', text: 'الكمية' },
  'f.refund_later': { kind: 'badge', text: 'لاحقاً' },
  'f.refund_now': { kind: 'badge', text: 'تم الرد الآن' },
  'f.registered': { kind: 'badge', text: 'تاريخ التسجيل' },
  'f.sale_delivery': { kind: 'help', text: 'تكلفة التوصيل التي دفعتها' },
  'f.short_remain': { kind: 'badge', text: 'يبقى مستحقاً' },
  'f.short_writeoff': { kind: 'badge', text: 'لن يُحصَّل' },
  'f.source_borrowed': { kind: 'help', text: 'مبلغ مستدان من شخص' },
  'f.source_personal': { kind: 'title', text: 'من مالي الشخصي' },
  'f.supplier': { kind: 'badge', text: 'اسم المورد' },
  'f.track': { kind: 'help', text: 'إضافة إلى متتبّع الطلبات' },
  'f.unit_cost': { kind: 'badge', text: 'تكلفة الوحدة' },
  'f.unit_label': { kind: 'badge', text: 'الوحدة' },
  'f.unit_price': { kind: 'title', text: 'سعر البيع للوحدة' },
  'f.withdraw_loan': { kind: 'badge', text: 'سلفة لشخص' },
  'f.withdraw_personal': { kind: 'badge', text: 'سحب شخصي' },
  'gas': { kind: 'badge', text: 'غاز' },
  'l.archived': { kind: 'badge', text: 'مؤرشفة' },
  'l.cancelled_on': { kind: 'badge', text: 'أُلغيت {date}' },
  'l.cancelled_op': { kind: 'badge', text: 'ملغاة' },
  'l.currency': { kind: 'badge', text: 'د' },
  'l.delivery_part': { kind: 'title', text: 'منها توصيل {amount}' },
  'l.edited': { kind: 'badge', text: 'معدَّلة' },
  'l.expected_profit': { kind: 'badge', text: 'ربح متوقع' },
  'l.incomplete': { kind: 'title', text: 'بيانات غير مكتملة' },
  'l.kind_customer_refund': { kind: 'badge', text: 'مبلغ يُرد لزبون' },
  'l.kind_sale_remainder': { kind: 'title', text: 'متبقٍ على طلب' },
  'l.kind_supplier': { kind: 'badge', text: 'مورد' },
  'l.last_edit': { kind: 'title', text: 'آخر تعديل {date}' },
  'l.line_only_this': { kind: 'help', text: 'التعديل لهذا الطلب فقط' },
  'l.no_name': { kind: 'badge', text: 'بدون اسم' },
  'l.paid_of': { kind: 'help', text: 'المدفوع {X} من {Y}' },
  'l.paid_only': { kind: 'badge', text: 'المدفوع {X}' },
  'l.previous_versions': { kind: 'badge', text: 'النسخ السابقة' },
  'l.prior_no_profit': { kind: 'help', text: 'لا يؤثر على ربح الفترة' },
  'l.reversal_of': { kind: 'title', text: 'تلغي حركة {date}' },
  'l.unit_cost_unknown': { kind: 'badge', text: 'غير معروفة' },
  'l.unknown_balance': { kind: 'help', text: 'غير معروف حتى المطابقة' },
  'l.unknown_balance_short': { kind: 'help', text: 'غير معروف' },
  'materials_packaging': { kind: 'badge', text: 'مواد وتغليف' },
  'op.cancel_sale': { kind: 'badge', text: 'إلغاء طلب' },
  'op.collect': { kind: 'badge', text: 'تحصيل' },
  'op.collect_pay': { kind: 'title', text: 'تحصيل أو سداد' },
  'op.deliver': { kind: 'badge', text: 'تسليم' },
  'op.deposit': { kind: 'badge', text: 'إيداع' },
  'op.expense': { kind: 'title', text: 'مصروف أو شراء' },
  'op.owner': { kind: 'help', text: 'إيداع أو سحب شخصي' },
  'op.pay': { kind: 'badge', text: 'سداد' },
  'op.reconcile': { kind: 'badge', text: 'مطابقة الرصيد' },
  'op.sale': { kind: 'title', text: 'بيع أو طلب' },
  'op.transfer': { kind: 'badge', text: 'تحويل' },
  'op.withdraw': { kind: 'badge', text: 'سحب' },
  'other': { kind: 'badge', text: 'أخرى' },
  'qa.collect_pay': { kind: 'button', text: 'تحصيل أو سداد' },
  'qa.expense': { kind: 'button', text: 'مصروف' },
  'qa.owner': { kind: 'button', text: 'إيداع وسحب' },
  'qa.sale': { kind: 'button', text: 'بيع' },
  'qa.more': { kind: 'button', text: 'المزيد' },
  'qa.all_operations': { kind: 'title', text: 'كل العمليات' },
  'qa.all_operations_count': { kind: 'screen-reader', text: '{label}، {count}' },
  /* B3 (السوق 2.1.2): the categories grid's «المزيد» link — M-01 reads
     «كل الأقسام، 20» (a navigation link, never the operations sheet). */
  'qa.all_categories': { kind: 'title', text: 'كل الأقسام' },
  'qa.all_categories_count': { kind: 'screen-reader', text: 'كل الأقسام، {count}' },
  'r.absence_intro': { kind: 'error', text: 'مرّ {days} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.' },
  'r.all_places': { kind: 'help', text: 'هل راجعت كل الصناديق والحسابات؟' },
  'r.cancelled': { kind: 'badge', text: 'أُلغي' },
  'r.diff_less': { kind: 'title', text: 'يوجد نقص {amount}' },
  'r.diff_more': { kind: 'title', text: 'توجد زيادة {amount}' },
  'r.finish': { kind: 'badge', text: 'إنهاء' },
  'r.found': { kind: 'badge', text: 'الموجود' },
  'r.less.expense': { kind: 'help', text: 'هل دفعت مصروفاً لم تسجّله؟' },
  'r.less.lend': { kind: 'help', text: 'هل أعطيت سلفة لأحد؟' },
  'r.less.pay': { kind: 'title', text: 'هل سددت التزاماً؟' },
  'r.less.withdraw': { kind: 'help', text: 'هل سحبت مبلغاً لنفسك؟' },
  'r.match': { kind: 'badge', text: 'مطابق' },
  'r.mismatch': { kind: 'help', text: 'غير مطابق: كم الموجود؟' },
  'r.mismatch_short': { kind: 'badge', text: 'غير مطابق' },
  'r.more.borrow': { kind: 'help', text: 'هل استدنت مبلغاً من أحد؟' },
  'r.more.collect': { kind: 'help', text: 'هل حصّلت مبلغاً من أحد؟' },
  'r.more.deposit': { kind: 'help', text: 'هل أودعت من مالك الشخصي؟' },
  'r.more.sale': { kind: 'help', text: 'هل بعت شيئاً لم تسجّله؟' },
  'r.prompt': { kind: 'help', text: 'رصيدك المسجَّل {total} ({breakdown}). هل يطابق الموجود فعلاً؟' },
  'r.prompt_single': { kind: 'help', text: 'رصيدك المسجَّل {total}. هل يطابق الموجود فعلاً؟' },
  'r.recorded': { kind: 'badge', text: 'المسجَّل' },
  'r.settled': { kind: 'title', text: 'حُصِّل أو سُدِّد' },
  'r.still_open': { kind: 'title', text: 'ما زال قائماً' },
  'r.unexplained_less': { kind: 'help', text: 'يوجد نقص {amount} غير مفسَّر' },
  'r.unexplained_more': { kind: 'help', text: 'توجد زيادة {amount} غير مفسَّرة' },
  'rent': { kind: 'badge', text: 'إيجار' },
  'rep.deposits': { kind: 'badge', text: 'الإيداعات الشخصية' },
  'rep.expenses': { kind: 'badge', text: 'المصاريف' },
  'rep.expenses_by_category': { kind: 'title', text: 'المصاريف حسب التصنيف' },
  'rep.have': { kind: 'badge', text: 'ما لديك' },
  'rep.income': { kind: 'badge', text: 'قائمة الدخل' },
  'rep.income_open': { kind: 'badge', text: 'قائمة الدخل' },
  'rep.net_profit': { kind: 'badge', text: 'صافي الربح' },
  'rep.net_sales': { kind: 'badge', text: 'صافي المبيعات' },
  'rep.networth': { kind: 'title', text: 'صافي قيمة المشروع' },
  'rep.opening': { kind: 'badge', text: 'الرصيد الافتتاحي' },
  'rep.owe': { kind: 'badge', text: 'ما عليك' },
  'rep.position': { kind: 'badge', text: 'المركز المالي' },
  'rep.profit_since': { kind: 'help', text: 'صافي الربح منذ البداية' },
  'rep.returns': { kind: 'badge', text: 'المرتجعات والخصومات' },
  'rep.sales': { kind: 'badge', text: 'المبيعات' },
  'rep.sources': { kind: 'title', text: 'مصادر صافي القيمة' },
  'rep.unexplained': { kind: 'title', text: 'الفرق غير المفسَّر' },
  'rep.withdrawals': { kind: 'badge', text: 'السحوبات الشخصية' },
  's.activity': { kind: 'badge', text: 'الحركات' },
  's.balance': { kind: 'badge', text: 'رصيدك {amount}' },
  's.balance_unknown': { kind: 'help', text: 'رصيدك غير معروف حتى المطابقة' },
  's.balances': { kind: 'badge', text: 'المستحقات والالتزامات' },
  's.boxes': { kind: 'badge', text: 'الصناديق' },
  's.dashboard': { kind: 'badge', text: 'لوحة المؤشرات' },
  's.now': { kind: 'badge', text: 'مشروعي الآن' },
  's.overdue_orders': { kind: 'badge', text: 'الطلبات المتأخرة' },
  's.overdue_receivable': { kind: 'help', text: '{name}: {amount} منذ {age}' },
  's.overdue_receivables': { kind: 'badge', text: 'مستحقات متأخرة' },
  's.payables': { kind: 'error', text: 'الالتزامات عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)' },
  's.payables_no_pre': { kind: 'title', text: 'الالتزامات عليك {amount}' },
  's.products': { kind: 'badge', text: 'منتجاتي' },
  's.quick_actions': { kind: 'badge', text: 'عمليات سريعة' },
  's.receivables': { kind: 'title', text: 'المستحقات لك {amount}' },
  's.sale_history': { kind: 'badge', text: 'السجل المالي' },
  's.today_orders': { kind: 'title', text: 'طلبات اليوم والغد' },
  's.tracker': { kind: 'badge', text: 'متتبّع الطلبات' },
  'sale_delivery': { kind: 'badge', text: 'توصيل طلب' },
  'sr.and': { kind: 'screen-reader', text: 'و' },
  'sr.collapse': { kind: 'screen-reader', text: 'طي' },
  'sr.dinar': { kind: 'screen-reader', text: 'دينار' },
  'sr.dinars': { kind: 'screen-reader', text: 'دنانير (للأعداد 3–10)' },
  'sr.unknownAmount': { kind: 'screen-reader', text: 'غير معروف' },
  'sr.expand': { kind: 'screen-reader', text: 'توسيع' },
  'sr.fils': { kind: 'screen-reader', text: 'فلس' },
  'sr.has_orders': { kind: 'screen-reader', text: 'يتضمن طلبات' },
  'sr.hidden_amount': { kind: 'screen-reader', text: 'المبلغ مخفي' },
  // القرار 85 §6: «تحويل 20 ديناراً، من درج الكاش إلى الحساب» — كلمة
  // التحويل من المبلغ نفسه، والذيل من الصف.
  'sr.transfer': { kind: 'screen-reader', text: 'تحويل' },
  'sr.in': { kind: 'screen-reader', text: 'وارد' },
  'sr.month.1': { kind: 'screen-reader', text: 'كانون الثاني' },
  'sr.month.10': { kind: 'screen-reader', text: 'تشرين الأول' },
  'sr.month.11': { kind: 'screen-reader', text: 'تشرين الثاني' },
  'sr.month.12': { kind: 'screen-reader', text: 'كانون الأول' },
  'sr.month.2': { kind: 'screen-reader', text: 'شباط' },
  'sr.month.3': { kind: 'screen-reader', text: 'آذار' },
  'sr.month.4': { kind: 'screen-reader', text: 'نيسان' },
  'sr.month.5': { kind: 'screen-reader', text: 'أيار' },
  'sr.month.6': { kind: 'screen-reader', text: 'حزيران' },
  'sr.month.7': { kind: 'screen-reader', text: 'تموز' },
  'sr.month.8': { kind: 'screen-reader', text: 'آب' },
  'sr.month.9': { kind: 'screen-reader', text: 'أيلول' },
  'sr.next_month': { kind: 'screen-reader', text: 'الشهر التالي' },
  'sr.next_week': { kind: 'screen-reader', text: 'الأسبوع التالي' },
  'sr.out': { kind: 'screen-reader', text: 'صادر' },
  'sr.prev_month': { kind: 'screen-reader', text: 'الشهر السابق' },
  'sr.prev_week': { kind: 'screen-reader', text: 'الأسبوع السابق' },
  'sr.read_only': { kind: 'screen-reader', text: 'للقراءة فقط' },
  'sr.saved': { kind: 'screen-reader', text: 'حُفظ' },
  'sr.suggestions': { kind: 'screen-reader', text: '{n} اقتراحات' },
  'sr.total': { kind: 'screen-reader', text: 'المجموع' },
  'sr.weekday.0': { kind: 'screen-reader', text: 'الأحد' },
  'sr.weekday.1': { kind: 'screen-reader', text: 'الاثنين' },
  'sr.weekday.2': { kind: 'screen-reader', text: 'الثلاثاء' },
  'sr.weekday.3': { kind: 'screen-reader', text: 'الأربعاء' },
  'sr.weekday.4': { kind: 'screen-reader', text: 'الخميس' },
  'sr.weekday.5': { kind: 'screen-reader', text: 'الجمعة' },
  'sr.weekday.6': { kind: 'screen-reader', text: 'السبت' },
  'st.cancelled': { kind: 'badge', text: 'ملغى' },
  'st.completed': { kind: 'badge', text: 'مكتمل' },
  'st.delivered_unpaid': { kind: 'help', text: 'بانتظار الدفع' },
  'st.overdue': { kind: 'badge', text: 'متأخر' },
  'st.scheduled': { kind: 'badge', text: 'قادم' },
  't.all': { kind: 'badge', text: 'الكل' },
  't.archived_section': { kind: 'badge', text: 'المنتجات المؤرشفة' },
  't.boxes_q': { kind: 'title', text: 'كم صندوقاً تستخدم؟' },
  't.calendar': { kind: 'badge', text: 'تقويم' },
  't.cash_account': { kind: 'title', text: 'نقد + حساب' },
  't.cash_only': { kind: 'badge', text: 'نقد فقط' },
  't.collected_now': { kind: 'help', text: 'هل حصّلت مبلغاً الآن؟' },
  't.date_today': { kind: 'badge', text: 'التاريخ: اليوم' },
  't.date_value': { kind: 'badge', text: 'التاريخ: {date}' },
  't.description': { kind: 'badge', text: 'وصف نصي' },
  't.filter_period': { kind: 'badge', text: 'الفترة' },
  't.filter_type': { kind: 'badge', text: 'النوع' },
  't.from_to': { kind: 'help', text: 'من {from} إلى {to}' },
  't.line_search': { kind: 'help', text: 'اسم المنتج أو الوصف' },
  't.list': { kind: 'badge', text: 'قائمة' },
  't.new_order': { kind: 'badge', text: 'طلب جديد' },
  't.prepayments_group': { kind: 'help', text: 'الدفعات المقدمة لطلبات قادمة' },
  't.project_name': { kind: 'badge', text: 'اسم المشروع' },
  't.search': { kind: 'badge', text: 'بحث' },
  't.settings': { kind: 'badge', text: 'الإعدادات' },
  't.since_unit': { kind: 'badge', text: 'للوحدة' },
  't.split_amount': { kind: 'badge', text: 'مبلغ الحساب' },
  't.unknown_hint': { kind: 'help', text: 'يمكنك تحديده لاحقاً من المطابقة' },
  't.unknown_now': { kind: 'title', text: 'غير معروف حالياً' },
  'tab.finance': { kind: 'badge', text: 'المالية' },
  'tab.orders': { kind: 'badge', text: 'الطلبات' },
  'tools': { kind: 'badge', text: 'أدوات' },
  'transport': { kind: 'badge', text: 'تنقّل' },
  'utilities': { kind: 'badge', text: 'كهرباء ومياه' },
  'w.negative_box': { kind: 'error', text: 'الرصيد سالب، وقد توجد عملية غير مسجّلة.' },
  // NotificationCenter (§1.23) — the lab garden.
  'title.notificationCenter': { kind: 'title', text: 'مركز الإشعارات' },
  'lab.h.notificationCenter': { kind: 'title', text: 'ورقة الإشعارات' },
  'lab.notificationCenterHint': { kind: 'help', text: 'الجرس يفتحها: مجموعتان مثبتتان، والنقطة تنطفئ بعد القراءة.' },
  // MANAGE §3.7 (MA3.7) — the order-row badges' lab garden.
  'lab.orderRows': { kind: 'badge', text: 'صفوف الطلبات' },
  // MANAGE §3.6 (MA3.6) — the alert cards' lab garden: the reminder line's
  // fixed words (the template r.prompt carries Money nodes inside, so the
  // lab composes the prefix/suffix around them — the words themselves are
  // r.prompt's own, verbatim).
  'lab.alertCards': { kind: 'badge', text: 'بطاقات مانج' },
  'r.prompt_prefix': { kind: 'sentence', text: 'رصيدك المسجَّل' },
  'r.prompt_suffix': { kind: 'sentence', text: 'هل يطابق الموجود فعلاً؟' },
  // MANAGE §3.5 (MA3.5) — the fullscreen form sheet's lab garden.
  'lab.fullSheetOverlay': { kind: 'badge', text: 'بملء الشاشة' },
  'lab.fullSheetAnatomy': { kind: 'badge', text: 'تشريح الرأس' },
  'lab.fullSheetHint': { kind: 'help', text: '«رجوع» أول زر في الرأس، والشاشة كلها للورقة.' },
  // GuestShell (§1.24) — the lab garden.
  'lab.sheetNarrow': { kind: 'badge', text: 'ورقة ضيقة' },
  'title.guestShell': { kind: 'title', text: 'هيكل الزائر' },
  'lab.h.guestShell': { kind: 'title', text: 'شاشة الزائر' },
  'lab.guestShellHint': { kind: 'help', text: 'شريط الزائر: الرمز وحده، وحد مع التمرير.' },
  'lab.marketSearch': { kind: 'placeholder', text: 'ابحث في السوق' },
  'lab.marketCategories': { kind: 'badge', text: 'فئات السوق' },
  'toast.signInToSee': { kind: 'help', text: 'سجّل الدخول لرؤية السعر وطرق التواصل.' },
  'state.compact': { kind: 'badge', text: 'مختصر' },
  'fundLab.fromFund': { kind: 'badge', text: 'من الصندوق' },
  'fundLab.toFund': { kind: 'badge', text: 'إلى الصندوق' },
  'title.partyPicker': { kind: 'title', text: 'منتقي الطرف' },
  'lab.h.partyPicker': { kind: 'title', text: 'حقل اختيار الطرف' },
  'lab.partyPickerHint': { kind: 'help', text: 'الحقل يفتح ورقة البحث، والاختيار يغلقها.' },
  'title.datePicker': { kind: 'title', text: 'منتقي التاريخ' },
  'lab.h.datePicker': { kind: 'title', text: 'حقل تاريخ النموذج' },
  'lab.datePickerHint': { kind: 'help', text: 'التسمية تفتح ورقة الشهر، واختيار اليوم يغلقها.' },
  'title.monthGrid': { kind: 'title', text: 'شبكة الشهر' },
  'lab.h.monthGrid': { kind: 'title', text: 'تقويم الشهر' },
  'lab.monthGridHint': { kind: 'help', text: 'اختر يومًا، أو مدى في وضع المدى.' },
  'monthGrid.modeSingle': { kind: 'badge', text: 'اختيار يوم' },
  'monthGrid.modeRange': { kind: 'badge', text: 'اختيار مدى' },
  'monthGrid.modeView': { kind: 'badge', text: 'عرض فقط' },
  'monthGrid.squareOrders': { kind: 'badge', text: 'الطلبات بالمربعات' },
  'monthGrid.squareOrdersAway': { kind: 'badge', text: 'خارج الشهر' },
  // K3.1/K3.2 (A5): the plain-shape gardens and the collapse garden.
  'monthGrid.plainOrders': { kind: 'badge', text: 'طلبات سادة' },
  'monthGrid.plainView': { kind: 'badge', text: 'عرض سادة' },
  'monthGrid.collapsible': { kind: 'badge', text: 'قابل للطيّ' },
  // البند 157 (القرار 73أ): الطي المتتبع بالإصبع — درجات السلم المثبتة
  // والاكتساح الحي (المضيف يمرر التقدّم والمكتبة ترسمه فقط).
  'monthGrid.collapseP0': { kind: 'badge', text: 'تقدّم 0' },
  'monthGrid.collapsePHalf': { kind: 'badge', text: 'تقدّم ½' },
  'monthGrid.collapseP1': { kind: 'badge', text: 'تقدّم 1' },
  'monthGrid.collapseSweep': { kind: 'badge', text: 'اكتساح حي' },
  // MICRO-ORDERS-CALENDAR-1.0 (أ2/أ3): the tile gardens — the approved
  // orders calendar's own anatomy, its ten states, and the live fold.
  // (بند 180: سقف كلمات النوع — badge كلمتان وhelp ثمان — فاختُزلت
  // النصوص إلى سقفها وتفاصيل الحديقة في تعليقها بApp.tsx، وغابت كلمة
  // محظورة في مانج «قبض» من تلميح الطي.)
  'monthGrid.tileStates': { kind: 'badge', text: 'مربعات الطلبات' },
  'monthGrid.tileTodaySelected': { kind: 'badge', text: 'اليوم والمختار' },
  'monthGrid.tileFold': { kind: 'badge', text: 'الشهر ينطوي' },
  'monthGrid.tileFoldHint': { kind: 'help', text: 'مرّر داخل الصندوق فينطوي الشهر لأسبوع اليوم المختار' },
  'state.monthTitle': { kind: 'badge', text: 'عنوان الشهر' },
  'lab.periodDayRow': { kind: 'badge', text: 'تنقّل يومي' },
  'lab.periodMonthOnlyRow': { kind: 'badge', text: 'شهر فقط' },
  'lab.h.money': { kind: 'title', text: 'شكل المبلغ ووحدته' },
  'lab.h.statusBadge': { kind: 'title', text: 'شارة الحالة' },
  'lab.h.entityMark': { kind: 'title', text: 'حرف الطرف' },
  'lab.h.button': { kind: 'title', text: 'الأزرار' },
  'lab.h.iconButton': { kind: 'title', text: 'زر أيقونة دائري' },
  'lab.h.textField': { kind: 'title', text: 'حقل سطر واحد' },
  'lab.h.segmentedControl': { kind: 'title', text: 'مبدّل خيارات قليلة' },
  'lab.h.filterChips': { kind: 'title', text: 'رقائق تصفية القائمة' },
  'lab.h.surface': { kind: 'title', text: 'بطاقة محتوى بيضاء' },
  'lab.h.well': { kind: 'title', text: 'معلومات داخل بطاقة' },
  'lab.h.section': { kind: 'title', text: 'عنوان قسم وقائمته' },
  'lab.h.hero': { kind: 'title', text: 'البطاقة الرئيسية' },
  'lab.h.sheet': { kind: 'title', text: 'الورقة المنبثقة' },
  'lab.h.actionBar': { kind: 'title', text: 'شريط الحفظ السفلي' },
  'lab.h.skeleton': { kind: 'title', text: 'هيكل التحميل' },
  'lab.h.emptyState': { kind: 'title', text: 'شكل القائمة الفارغة' },
  'lab.h.inlineBanner': { kind: 'title', text: 'شريط معلومة علوي' },
  'lab.h.toast': { kind: 'title', text: 'رسالة نجاح سريعة' },
  'lab.h.saveState': { kind: 'title', text: 'حالة الحفظ' },
  'lab.h.pageHeader': { kind: 'title', text: 'العنوان وزر الإنشاء' },
  'lab.h.tabBar': { kind: 'title', text: 'تبويبات أسفل الشاشة' },
  'lab.h.contextBar': { kind: 'title', text: 'الشريط العلوي الثابت' },
  'lab.h.projectSwitcher': { kind: 'title', text: 'مبدّل المشروع والدور' },
  'lab.h.notificationsButton': { kind: 'title', text: 'جرس الإشعارات' },
  'lab.h.askButton': { kind: 'title', text: 'زر المساعد مايكرو' },
  'lab.h.confirmSheet': { kind: 'title', text: 'ورقة تأكيد الحذف' },
  // --- SidePanel / لوحة الحساب (ACCOUNT-PANEL-1.0، وحدة أ16) ---
  'title.sidePanel': { kind: 'title', text: 'اللوحة الجانبية' },
  'title.adminFrame': { kind: 'title', text: 'الإطار' },
  'title.splitView': { kind: 'title', text: 'القائمة والعنصر' },
  'lab.h.sidePanel': { kind: 'title', text: 'لوحة الحساب الجانبية' },
  'lab.h.adminFrame': { kind: 'title', text: 'إطار لوحة الإدارة' },
  'lab.h.splitView': { kind: 'title', text: 'العرض المقسوم' },
  'lab.adminFrameHint': { kind: 'sentence', text: 'على الهاتف: زر القائمة واسم الصفحة وزر البحث. ومن 1024: القائمة الثابتة والشريط العلوي.' },
  'account.myProjects': { kind: 'title', text: 'مشاريعي وأعمالي' },
  'account.settingsProject': { kind: 'badge', text: 'إعدادات المشروع' },
  'account.settingsApp': { kind: 'badge', text: 'إعدادات التطبيق' },
  'account.settingsAccount': { kind: 'badge', text: 'إعدادات الحساب' },
  'account.help': { kind: 'badge', text: 'المساعدة' },
  'account.signOut': { kind: 'button', text: 'سجّل الخروج' },
  'account.notifications': { kind: 'badge', text: 'الإشعارات' },
  'account.notificationsOn': { kind: 'badge', text: 'مفعّلة' },
  'account.notificationsClosed': { kind: 'badge', text: 'متوقفة' },
  'account.hideAmountsHint': { kind: 'help', text: 'لا تظهر الأرقام المالية في التطبيق.' },
  'account.versionLine': { kind: 'help', text: 'مايكرو، الإصدار {version}' },
  'account.driverLine': { kind: 'help', text: 'السائق {number}' },
  'account.changePhoto': { kind: 'badge', text: 'غيّر الصورة' },
  'account.addPhoto': { kind: 'badge', text: 'أضف صورة' },
  'account.entryHint': { kind: 'screen-reader', text: 'افتح الحساب والإعدادات' },
  'account.otherInterface': { kind: 'badge', text: 'واجهة أخرى' },
  'account.subjectProject': { kind: 'badge', text: 'بصفتك مشروعًا' },
  'account.state.open': { kind: 'badge', text: 'مفتوح' },
  'account.state.noPhoto': { kind: 'badge', text: 'بلا صورة' },
  'account.state.driverRole': { kind: 'help', text: 'دور شخصي (سائق)' },
  /* لوحة الحساب 2.0 (MICRO-PANEL-2.0 §2–§5، معتمد كما هو): صفوف اللسان — الوكيل الثالث، جولة الإصلاح 31/12/2026. */
  'panel.tools': { kind: 'badge', text: 'أدواتي' },
  'panel.myInfo': { kind: 'badge', text: 'معلوماتي' },
  'panel.myInfoLine': { kind: 'help', text: 'الاسم، ورقم الهاتف، وصورتك' },
  'panel.myProjectsRoles': { kind: 'badge', text: 'مشاريعي وأعمالي' }  /* البند 24: «أدوار» كلمة أنظمة */,
  'panel.myProjectsRolesLine': { kind: 'help', text: 'مشروع جديد، ومورّد، وسائق' },
  'panel.signInSecurity': { kind: 'badge', text: 'الدخول والأمان' },
  'panel.signInSecurityLine': { kind: 'help', text: 'حساب Google، وحذف الحساب' },
  'panel.amountsShownNow': { kind: 'help', text: 'المبالغ ظاهرة الآن' },
  'panel.amountsHiddenNow': { kind: 'help', text: 'المبالغ مخفية الآن' },
  'panel.notificationsLine': { kind: 'help', text: 'الطلبات، والمالية، والتوصيل' },
  'panel.notificationsWorks': { kind: 'badge', text: 'تعمل' },
  'panel.install': { kind: 'badge', text: 'نزّل مايكرو على هاتفك' }  /* البند 24: «نزّل» هي المستعملة */,
  'panel.installLine': { kind: 'help', text: 'ليفتح مثل أي تطبيق' },
  'panel.helpLine': { kind: 'help', text: 'أسئلة شائعة، وتواصل معنا' },
  'panel.about': { kind: 'badge', text: 'عن مايكرو' }  /* البند 24 */,
  'panel.aboutLine': { kind: 'help', text: 'الإصدار، والشروط، والخصوصية' },
  'panel.switchAccount': { kind: 'badge', text: 'بدّل الحساب' },
  'hero.stateLabel': { kind: 'badge', text: 'الحالة' },
  'hero.midValue': { kind: 'badge', text: 'قيمة متوسطة' },
  'hero.stateReceiving': { kind: 'badge', text: 'تستقبل الطلبات' },
  'hero.stateStopped': { kind: 'badge', text: 'استقبال الطلبات متوقف' },
  'hero.shownInGuide': { kind: 'help', text: 'تظهر في الدليل' },
  'hero.stopReceiving': { kind: 'button', text: 'أوقف الاستقبال' },
  'hero.resumeReceiving': { kind: 'button', text: 'استأنف الاستقبال' },
  'hero.updateFailed': { kind: 'error', text: 'تعذّر التحديث.' },
  'hero.retry': { kind: 'button', text: 'حاول مرة أخرى' },
  /* لوحة المؤشرات §2.1 (البند 1 من 1.2): الزران في مجموعة باسم
     «اختصارات» لقارئ الشاشة. */
  'hero.shortcutsSr': { kind: 'screen-reader', text: 'اختصارات' },
  'orders.showAsList': { kind: 'button', text: 'اعرض كقائمة' },
  'orders.showAsCalendar': { kind: 'button', text: 'اعرض كتقويم' },
  'orders.ordersOfDay': { kind: 'title', text: 'طلبات {day}' },
  /* صف الأدوات (micro-r3-2/1-orders §1 + micro-r3-2/3-market §1.3،
     دفعة 0.21.0): كلمات مختبر المكوّن وصف السوق. */
  'toolRow.group': { kind: 'title', text: 'أدوات الطلبات' },
  'toolRow.marketGroup': { kind: 'title', text: 'أدوات السوق' },
  'toolRow.calendarMode': { kind: 'badge', text: 'وضع التقويم' },
  'toolRow.listMode': { kind: 'badge', text: 'وضع القائمة' },
  'toolRow.viewMode': { kind: 'screen-reader', text: 'طريقة عرض الطلبات' },
  'toolRow.marketRow': { kind: 'badge', text: 'صف السوق' },
  'toolRow.location': { kind: 'button', text: 'كل الأردن' },
  'toolRow.saved': { kind: 'button', text: 'المحفوظة' },
  'toolRow.myAds': { kind: 'button', text: 'إعلاناتي' },
  'toolRow.products': { kind: 'button', text: 'المنتجات' },
  'toolRow.addOrder': { kind: 'button', text: 'أضف طلباً' },
  'toolRow.addListing': { kind: 'button', text: 'أضف إعلاناً' },
  /* 0.21.0 (MICRO-CARS-1.0 + §2.2): كلمات مختبر خلايا الفلاتر. */
  'filter.carTypes': { kind: 'sentence', text: 'أنواع السيارات السبع — القائمة 288 والاسم القصير في الخلية' },
  'filter.marketCells': { kind: 'sentence', text: 'فلاتر السوق — القائمة 216' },
  'filter.branch': { kind: 'caption', text: 'الفرع' },
  'filter.clearBranch': { kind: 'option', text: 'أي فرع' },
  'lab.h.objectRow': { kind: 'title', text: 'صف في قائمة' },
  'lab.h.objectCard': { kind: 'title', text: 'بطاقة كائن موسّعة' },
  'lab.h.slideName': { kind: 'title', text: 'الاسم الذي يمشي' },
  'lab.slideNameHint': { kind: 'help', text: 'اسم واحد يتحرك في الشاشة ثم يرجع' },
  'lab.h.metric': { kind: 'title', text: 'الرقم البطل' },
  'lab.h.metricSmall': { kind: 'title', text: 'رقم مصغّر بعنوانه' },
  'lab.h.tile': { kind: 'title', text: 'بلاطات اليوم الأربع' },
  'lab.fontScale': { kind: 'badge', text: 'حجم الخط' },
  'lab.scale100': { kind: 'button', text: '100%' },
  'lab.scale200': { kind: 'button', text: '200%' },
  'title.money': { kind: 'title', text: 'المبلغ' },
  'title.beforeAfter': { kind: 'title', text: 'BeforeAfter' },
  'title.amountToggle': { kind: 'title', text: 'إخفاء المبالغ وإظهارها' },
  'title.statusBadge': { kind: 'title', text: 'شارة الحالة' },
  'state.tones': { kind: 'badge', text: 'النغمات' },
  'title.entityMark': { kind: 'title', text: 'علامة الكيان' },
  'title.iconButton': { kind: 'title', text: 'زر الأيقونة' },
  'title.textField': { kind: 'title', text: 'حقل النص' },
  'field.supplier': { kind: 'badge', text: 'اسم المورد' },
  'field.amount': { kind: 'badge', text: 'المبلغ' },
  'amount.biggerThanZero': { kind: 'error', text: 'أدخل مبلغاً أكبر من صفر' },
  'field.optional': { kind: 'badge', text: 'اختياري' },
  'placeholder.amount': { kind: 'placeholder', text: '0.000' },
  'help.supplierName': { kind: 'help', text: 'أدخل الاسم كما في السجل الرسمي' },
  'error.phoneFormat': { kind: 'error', text: 'أدخل رقم الهاتف كاملاً بالأرقام 0-9' },
  'state.initial': { kind: 'badge', text: 'الحرف الأول' },
  'state.fundTypes': { kind: 'badge', text: 'أنواع الصناديق' },
  'state.badged': { kind: 'badge', text: 'بشارة تحقق' },
  'state.withImage': { kind: 'badge', text: 'صورة الكيان' },
  'state.accountSizes': { kind: 'badge', text: 'مقاسات صفحات الحساب' },
  'state.cameraBadge': { kind: 'badge', text: 'شارة الكاميرا' },
  'state.imageFallback': { kind: 'badge', text: 'حرف بديل' },
  'state.single': { kind: 'badge', text: 'صورة واحدة' },
  'title.button': { kind: 'title', text: 'الزر' },
  'variant.primary': { kind: 'badge', text: 'أساسي' },
  'variant.secondary': { kind: 'badge', text: 'ثانوي' },
  'variant.text': { kind: 'badge', text: 'نصي' },
  'variant.danger': { kind: 'badge', text: 'خطر' },
  'variant.dangerFilled': { kind: 'badge', text: 'خطر ممتلئ' },
  'variant.onDark': { kind: 'badge', text: 'فوق داكن' },
  'state.withIcon': { kind: 'badge', text: 'بأيقونة' },
  'title.segmentedControl': { kind: 'title', text: 'المبدّل المقسّم' },
  'state.twoSegments': { kind: 'badge', text: 'جزآن' },
  'state.threeSegments': { kind: 'badge', text: 'ثلاثة أجزاء' },
  'state.fourSegments': { kind: 'badge', text: 'أربعة أجزاء' },
  'title.filterChips': { kind: 'title', text: 'رقائق التصفية' },
  'filter.allFilters': { kind: 'title', text: 'كل الفلاتر' },
  /* M-08 §2.2.3: فعل إزالة رقاقة المختار — اسم الوصول لكل رقاقة مطبقة. */
  'filter.remove': { kind: 'button', text: 'أزل' },
  'filterChips.more': { kind: 'button', text: 'أظهر المزيد' },
  'ask.suggestions': { kind: 'title', text: 'اقتراحات' },
  'ask.allQuestions': { kind: 'title', text: 'كل الأسئلة' },
  'ask.advice': { kind: 'title', text: 'نصيحة عامة' },
  'ask.adviceSource': { kind: 'help', text: 'نصيحة عامة من المساعد الذكي. لم يطّلع على أرقامك، وقد يخطئ.' },
  'ask.consent.sent': { kind: 'title', text: 'يُرسل' },
  'ask.consent.kept': { kind: 'title', text: 'لا يُرسل' },
  'ask.consent.keptWhat': { kind: 'help', text: 'بياناتك المالية، وطلباتك، وأسماء زبائنك' },
  'ask.consent.note': { kind: 'help', text: 'ما تكتبه في السؤال نفسه يُرسل، ومنه الأسماء والمبالغ.' },
  'ask.consent.once': { kind: 'help', text: 'بعد موافقتك، تُرسل الأسئلة التي لا يفهمها مايكرو دون طلب الموافقة كل مرة. يمكنك إيقاف ذلك من «الخصوصية».' },
  'ask.consent.edit': { kind: 'button', text: 'عدّل' },
  'ask.consent.send': { kind: 'button', text: 'أرسل السؤال' },
  'ask.consent.refuse': { kind: 'button', text: 'لا ترسل' },
  'filter.clearFrom': { kind: 'option', text: 'أي محافظة' },
  'filter.clearTo': { kind: 'option', text: 'أي محافظة' },
  'filter.clearDay': { kind: 'option', text: 'أي يوم' },
  'filter.clearCar': { kind: 'option', text: 'أي نوع' },
  'filter.from': { kind: 'caption', text: 'من' },
  'filter.to': { kind: 'caption', text: 'إلى' },
  'filter.day': { kind: 'caption', text: 'اليوم' },
  'filter.car': { kind: 'caption', text: 'السيارة' },
  'filter.projectGovernorate': { kind: 'caption', text: 'محافظة مشروعك' },
  'filter.tomorrow': { kind: 'caption', text: 'غداً' },
  'filter.todayWord': { kind: 'caption', text: 'اليوم' },
  'filter.whatItCarries': { kind: 'caption', text: 'نوع الحمولة' },
  'title.surface': { kind: 'title', text: 'السطح' },
  'state.withHeader': { kind: 'badge', text: 'برأس' },
  'state.list': { kind: 'badge', text: 'قائمة' },
  'title.well': { kind: 'title', text: 'الحاوي الغائر' },
  'title.section': { kind: 'title', text: 'القسم' },
  'state.withCount': { kind: 'badge', text: 'مع عدد' },
  'state.waitingCount': { kind: 'badge', text: 'عدد بانتظارك' },
  'state.markLeadNode': { kind: 'badge', text: 'علامة قائمة' },
  'state.deliveryIcons': { kind: 'badge', text: 'أيقونات التوصيل' },
  // MAIN-SCREENS-1.1 §7.3 (unit ج1): the seven 7.3 icons at their documented
  // Regular 24 — view-list (ListBullets) is the one added; the other six
  // already existed as semantic names (the tray documents them together).
  'state.mainScreensIcons': { kind: 'badge', text: 'أيقونات 1.1' },
  // MAIN-SCREENS-1.1 §1.1 (unit ج2): the bar tile family specimen's row.
  'state.barTile': { kind: 'badge', text: 'بلاطة الشريط' },
  'state.focusSurface': { kind: 'badge', text: 'سطح التركيز' },
  'state.radiusXl': { kind: 'badge', text: 'استدارة أكبر' },
  'state.withText': { kind: 'badge', text: 'بنص' },
  'state.center': { kind: 'badge', text: 'نافذة' },
  'variant.dangerOutlined': { kind: 'badge', text: 'خطر محدَّد' },
  'variant.onAnchor': { kind: 'badge', text: 'فوق الإرساء' },
  'state.stretch': { kind: 'badge', text: 'بعرض الحاوية' },
  'state.results': { kind: 'badge', text: 'نتائج' },
  'state.message': { kind: 'badge', text: 'رسالة' },
  'state.drop': { kind: 'badge', text: 'لوحة منسدلة' },
  'state.driverDensity': { kind: 'badge', text: 'كثافة السائق' },
  'state.emptySection': { kind: 'badge', text: 'فارغ' },
  'title.tile': { kind: 'title', text: 'البلاطات' },
  'title.manageCompose': { kind: 'title', text: 'تركيب مانج' },
  'state.grid4': { kind: 'badge', text: 'شبكة 2×2' },
  'title.hero': { kind: 'title', text: 'السطح البطل' },
  'title.actionBar': { kind: 'title', text: 'شريط الإجراءات' },
  'state.withSecondary': { kind: 'badge', text: 'مع ثانوي' },
  'state.primaryOnly': { kind: 'badge', text: 'أساسي وحده' },
  'state.priceLine': { kind: 'badge', text: 'سطر السعر' },
  'state.inColumn': { kind: 'badge', text: 'في عمود' },
  'state.captionInfo': { kind: 'badge', text: 'ثانوي معلوماتي' },
  'state.contentMore': { kind: 'badge', text: 'بقي محتوى' },
  'state.scrolledToEnd': { kind: 'badge', text: 'انتهى التمرير' },
  'title.askButton': { kind: 'title', text: 'زر Ask' },
  'state.unread': { kind: 'badge', text: 'غير مقروء' },
  'title.notificationsButton': { kind: 'title', text: 'زر الإشعارات' },
  'state.noUnread': { kind: 'badge', text: 'بلا نقطة' },
  'title.projectSwitcher': { kind: 'title', text: 'مبدّل المشروع' },
  'state.singleRole': { kind: 'badge', text: 'دور واحد' },
  'title.contextBar': { kind: 'title', text: 'شريط السياق' },
  'state.mainScreens': { kind: 'badge', text: 'الشاشات الرئيسية' },
  'state.subScreens': { kind: 'badge', text: 'الشاشات الفرعية' },
  'sr.switchProject': { kind: 'screen-reader', text: 'تبديل المشروع' },
  'title.tabBar': { kind: 'title', text: 'شريط التبويبات' },
  'title.pageHeader': { kind: 'title', text: 'رأس الصفحة' },
  'title.movements': { kind: 'title', text: 'الحركات' },
  'button.new': { kind: 'button', text: 'جديد' },
  'state.scrolled': { kind: 'badge', text: 'عند التمرير' },
  'title.saveState': { kind: 'title', text: 'حالة الحفظ' },
  'title.toast': { kind: 'title', text: 'الإشعار العابر' },
  'title.inlineBanner': { kind: 'title', text: 'الشريط المثبت' },
  'title.emptyState': { kind: 'title', text: 'حالة الفراغ' },
  'title.skeleton': { kind: 'title', text: 'هيكل التحميل' },
  'lab.index': { kind: 'help', text: 'فهرس المكوّنات' },
  'state.defaultToast': { kind: 'badge', text: 'ثلاث ثوانٍ' },
  'state.draft': { kind: 'badge', text: 'مسودة' },
  'state.sending': { kind: 'badge', text: 'يُرسل' },
  'state.fiveTabs': { kind: 'badge', text: 'خمسة تبويبات' },
  'state.fiveTabsWide': { kind: 'badge', text: 'تبويبات عريضة' },
  'state.withCents': { kind: 'badge', text: 'مع فلوس' },
  'state.withSparkline': { kind: 'badge', text: 'بخط صغير' },
  'state.longNumber': { kind: 'badge', text: 'رقم طويل' },
  'state.multiSelect': { kind: 'badge', text: 'تحديد متعدد' },
  'state.scrollRow': { kind: 'badge', text: 'قابل للتمرير' },
  'lab.h.filterCells': { kind: 'title', text: 'نمط الفلتر — خلايا' },
  'filter.groupName': { kind: 'title', text: 'فلاتر الدليل' },
  'filter.provinces': { kind: 'sentence', text: 'المحافظات الثلاث عشرة' },
  'filter.days': { kind: 'sentence', text: 'أيام الأسبوع' },
  'filter.cars': { kind: 'sentence', text: 'أنواع السيارات' },
  'filter.applied': { kind: 'badge', text: 'مطبّق' },
  'state.driver': { kind: 'badge', text: 'وضع السائق' },
  'state.default': { kind: 'badge', text: 'افتراضي' },
  'state.landed': { kind: 'badge', text: 'وصل محفوظ' },
  'state.todayProject': { kind: 'badge', text: 'مشروع اليوم' },
  'today.date': { kind: 'badge', text: 'الجمعة 27/11/2026' },
  'section.now': { kind: 'title', text: 'الآن' },
  'now.in40': { kind: 'help', text: 'بعد 40 دقيقة' },
  'tile.fundsNow': { kind: 'help', text: 'في الصناديق الآن' },
  'tile.todayNext': { kind: 'help', text: 'اليوم\u00A0·\u00A0التالي 4:00 م' },
  'tile.running': { kind: 'badge', text: 'جارية' },
  'tile.offers': { kind: 'badge', text: 'عروض' },
  'state.debt': { kind: 'badge', text: 'دين' },
  'state.hidden': { kind: 'badge', text: 'مخفي' },
  'state.missing': { kind: 'badge', text: 'مفقود' },
  'state.loading': { kind: 'badge', text: 'تحميل' },
  'state.empty': { kind: 'badge', text: 'فراغ' },
  'state.normal': { kind: 'badge', text: 'عادي' },
  /* VISUAL-REVIEW-B item 7: the variant labels were raw English strings
     in the gardens — now dictionary keys like every other lab label. */
  'lab.variant.row': { kind: 'badge', text: 'صف' },
  'lab.variant.sentence': { kind: 'badge', text: 'جملة' },
  'lab.variant.navigate': { kind: 'badge', text: 'تنقل' },
  'lab.variant.code': { kind: 'badge', text: 'رمز' },
  'lab.variant.owner': { kind: 'badge', text: 'مالك' },
  'state.short': { kind: 'badge', text: 'قصيرة' },
  'state.disabled': { kind: 'badge', text: 'معطّل' },
  'state.longest': { kind: 'badge', text: 'أطول قيمة' },
  'state.sizes': { kind: 'badge', text: 'المقاسات' },
  'state.tabular': { kind: 'badge', text: 'أرقام جدولية' },

  // --- Money aria words (BRIEF 23.17; assembled in lib/format-money.ts) ---
  'money.ariaDinar': { kind: 'screen-reader', text: 'دينار' },
  'money.ariaFils': { kind: 'screen-reader', text: 'فلس' },
  'money.ariaAnd': { kind: 'screen-reader', text: 'و' },
  'money.ariaHidden': { kind: 'screen-reader', text: 'المبلغ مخفي' },
  // القرار 85 §6: «تحت الصفر بـ3 دنانير» — ف19: لا «سالب» ولا «ناقص»؛
  // البادئة تلتصق بالرقم مباشرة في lib/format-money.
  'money.ariaBelowZero': { kind: 'screen-reader', text: 'سالب' },
  'money.ariaMissing': { kind: 'screen-reader', text: 'القيمة غير متوفرة' },
  // القرار 85 §2.2/§5: شارة أي رصيد تحت الصفر (FundCard وHeroSurface
  // تعرضانها آلياً مع القيمة السالبة — توضيح 8: الشارات تتبع القيمة).
  'money.badgeBelowZero': { kind: 'badge', text: 'سالب' },

  // --- Screen-reader announcements (BRIEF 23.17, verbatim where quoted) ---
  'sr.notifications': { kind: 'screen-reader', text: 'الإشعارات' },
  'sr.notificationsCount': { kind: 'screen-reader', text: 'الإشعارات، {counted}' },
  'sr.askUnread': { kind: 'screen-reader', text: 'اسأل مايكرو، يوجد جواب جديد' },
  'sr.financeNeedsYou': { kind: 'screen-reader', text: 'المالية، يوجد ما يتطلب إجراءً' },
  'sr.askThinking': { kind: 'screen-reader', text: 'يعمل مايكرو على الجواب' },
  'sr.askAnswered': { kind: 'screen-reader', text: 'وصل الجواب' },
  'sr.quoteArrived': { kind: 'screen-reader', text: 'وصل عرض سعر من {name}' },
  'sr.searchResults': { kind: 'screen-reader', text: '{counted}' },
  'sr.ask': { kind: 'screen-reader', text: 'اسأل مايكرو' },
  'ask.label': { kind: 'button', text: 'اسأل' },
  'ask.stateLabeled': { kind: 'badge', text: 'بلاطة بتسمية' },
  'ask.foldAfterOpen': { kind: 'button', text: 'أوقف التسمية' },
  'ask.showLabelAgain': { kind: 'button', text: 'أعد التسمية' },
  /* القرار 74(هـ): أفعال الجواب — «انسخ» تحت آخر جواب مكتمل وحده. */
  'ask.actions': { kind: 'title', text: 'أفعال الجواب' },
  'ask.copyAnswer': { kind: 'button', text: 'انسخ' },
  'ask.stateInvite': { kind: 'badge', text: 'الدعوة (ح41)' },
  'ask.armInvite': { kind: 'button', text: 'سلّح الدعوة' },
  'ask.inviteTip': { kind: 'sentence', text: 'اسأل مايكرو' },
  'ask.disarmInvite': { kind: 'button', text: 'أنزل السلاح' },
  'sr.unread': { kind: 'screen-reader', text: 'غير مقروء' },
  'sr.close': { kind: 'screen-reader', text: 'إغلاق' },
  'sr.back': { kind: 'screen-reader', text: 'رجوع' },
  'sr.more': { kind: 'screen-reader', text: 'المزيد' },
  'sr.search': { kind: 'screen-reader', text: 'بحث' },
  'sr.clear': { kind: 'screen-reader', text: 'مسح' },
  'sr.saveSaved': { kind: 'screen-reader', text: 'حُفظت الحركة' },
  'sr.saveFailed': { kind: 'error', text: 'تعذّر حفظ الحركة. انقطع الاتصال بالإنترنت.' },

  // --- Field placeholder, format only (BRIEF 23.24(10)) ---
  'placeholder.phone': { kind: 'placeholder', text: '07X XXX XXXX' },
  // --- BATCH2 3.4: calendar, order states and marketplace vocabularies ---
  // Days WITHOUT «ال» (owner decision د5/1.1), in weekStart=0 order.
  'day.0': { kind: 'badge', text: 'أحد' },
  'day.1': { kind: 'badge', text: 'اثنين' },
  'day.2': { kind: 'badge', text: 'ثلاثاء' },
  'day.3': { kind: 'badge', text: 'أربعاء' },
  'day.4': { kind: 'badge', text: 'خميس' },
  'day.5': { kind: 'badge', text: 'جمعة' },
  'day.6': { kind: 'badge', text: 'سبت' },
  // The Levantine month names for the SCREEN-READER only (و-1: the screen
  // shows «07/2026»; the reader says «تموز 2026»).
  'month.1': { kind: 'screen-reader', text: 'كانون الثاني' },
  'month.2': { kind: 'screen-reader', text: 'شباط' },
  'month.3': { kind: 'screen-reader', text: 'آذار' },
  'month.4': { kind: 'screen-reader', text: 'نيسان' },
  'month.5': { kind: 'screen-reader', text: 'أيار' },
  'month.6': { kind: 'screen-reader', text: 'حزيران' },
  'month.7': { kind: 'screen-reader', text: 'تموز' },
  'month.8': { kind: 'screen-reader', text: 'آب' },
  'month.9': { kind: 'screen-reader', text: 'أيلول' },
  'month.10': { kind: 'screen-reader', text: 'تشرين الأول' },
  'month.11': { kind: 'screen-reader', text: 'تشرين الثاني' },
  'month.12': { kind: 'screen-reader', text: 'كانون الأول' },
  // The TEN order states + their «next step» texts (ADDENDUM 2.2.1 — the
  // badge text and the next-step label ride the SAME table).
  /* MICRO-R7 (06-rows TEXTS): فاصل السطر الثاني المشترك — «سلمى
   * الحوراني، طلب 1210». قطعة ترى لا تُقرأ (aria-hidden عند التركيب). */
  'order.captionSep': { kind: 'badge', text: '، ' },
  'order.captionComma': { kind: 'badge', text: '،' },
  /* DIAGNOSIS 240 (المتبقي — البند 7 من جولة 29/12 وصف الإصلاح ولم
   *  يُرفع معها؛ يُغلق الآن): فاصل وصف صف الحركة. */
  'movement.captionSep': { kind: 'badge', text: '، ' },
  'order.draft': { kind: 'badge', text: 'مسودة' },
  'order.tentative': { kind: 'badge', text: 'اتفاق مبدئي' },
  'order.confirmed': { kind: 'badge', text: 'مؤكد' },
  'order.inProgress': { kind: 'badge', text: 'قيد التنفيذ' },
  'order.ready': { kind: 'badge', text: 'جاهز' },
  'order.delivered': { kind: 'badge', text: 'تم التسليم' },
  'order.settled': { kind: 'badge', text: 'تمت التسوية' },
  'order.deferred': { kind: 'badge', text: 'مؤجل' },
  'order.cancelled': { kind: 'badge', text: 'ملغى' },
  'order.needsReview': { kind: 'badge', text: 'يتطلب مراجعة' },
  'next.draft': { kind: 'button', text: 'أضف السعر والموعد' },
  'next.tentative': { kind: 'button', text: 'ابدأ التنفيذ' },
  'next.confirmed': { kind: 'button', text: 'ابدأ التنفيذ' },
  'next.inProgress': { kind: 'button', text: 'أكمل التنفيذ' },
  'next.ready': { kind: 'button', text: 'سجّل التسليم' },
  'next.delivered': { kind: 'button', text: 'راجع التحصيل والنتيجة' },
  'next.settled': { kind: 'button', text: 'راجع نتيجة الطلب' },
  'next.deferred': { kind: 'button', text: 'راجع سبب التأجيل' },
  'next.cancelled': { kind: 'button', text: 'راجع تسوية الطلب' },
  'next.needsReview': { kind: 'button', text: 'راجع الطلب' },
  // Availability (ADDENDUM 2.5) and report reasons (ADDENDUM 2.8).
  'avail.available': { kind: 'badge', text: 'متوفر' },
  'avail.onRequest': { kind: 'badge', text: 'بالطلب' },
  'avail.unavailable': { kind: 'badge', text: 'غير متوفر مؤقتاً' },
  'report.misleading': { kind: 'badge', text: 'معلومات مضللة' },
  'report.offTopic': { kind: 'badge', text: 'خارج النطاق المسموح' },
  'report.spam': { kind: 'badge', text: 'إعلان مزعج' },
  'report.contact': { kind: 'badge', text: 'مشكلة في التواصل' },
  'report.other': { kind: 'badge', text: 'سبب آخر' },
  'report.writeReason': { kind: 'badge', text: 'اكتب السبب' },
  'checkbox.tickThis': { kind: 'help', text: 'حدّد هذا البند.' },
  'radio.choose': { kind: 'help', text: 'اختر {label}.' },
  'lab.h.radio': { kind: 'title', text: 'اختيار من قائمة' },
  'lab.tools': { kind: 'screen-reader', text: 'أدوات المختبر' },
  'lab.toolsTitle': { kind: 'title', text: 'أدوات المختبر' },
  'lab.h.toggle': { kind: 'title', text: 'إعداد يعمل فوراً' },
  /* 13-market (الجزء 2 بند 1): صفحات مختبر مكوّنات تفاصيل الإعلان —
     بطاقات الشرائح، والعدّاد مع «المجموع تقريباً»، وحالات زرّي S14. */
  'lab.h.marketKitTiers': { kind: 'title', text: 'بطاقات الشرائح S12' },
  'lab.h.marketKitStepper': { kind: 'title', text: 'الكمية والمجموع' },
  'lab.h.marketKitContact': { kind: 'title', text: 'حالات الاتصال S14' },
  'title.toggle': { kind: 'title', text: 'المفتاح' },
  'lab.h.switch': { kind: 'title', text: 'زر التشغيل والإطفاء' },
  'title.switch': { kind: 'title', text: 'الزر' },
  'title.radio': { kind: 'title', text: 'مجموعة الراديو' },
  'sr.clearSearch': { kind: 'screen-reader', text: 'امسح البحث' },
  // K1.2/K1.3 (DESIGN-STANDARD-4.0, A4): the bar's own search texts.
  'search.placeholder': { kind: 'placeholder', text: 'ابحث في {screen}' },
  'search.openHint': { kind: 'screen-reader', text: 'اضغط للبحث في {screen}' },
  'search.searching': { kind: 'help', text: 'جارٍ البحث…' },
  'search.empty': { kind: 'empty', text: 'لا توجد نتائج لـ«{query}» في {screen}.' },
  'search.emptyHint': { kind: 'help', text: 'جرّب كلمة أقصر أو تحقق من الإملاء.' },
  /* R4-3 (العين الجديدة): the first open with nothing to show — a light
     guidance line instead of a wordless dark scrim (one line, the field's
     own placeholder tone). */
  // search.idleHint حُذف: ف18 (79ج/R2 §7) حذف السطر الإرشادي من الشاشة — المفتاح مات بلا مستخدم.
  'search.error': { kind: 'error', text: 'تعذّر البحث.' },
  'search.applied': { kind: 'badge', text: 'بحث: {query}' },
  'search.resultsCount': { kind: 'screen-reader', text: '{count} نتائج في {screen}' },
  /* R2-S5 (العين الجديدة): the recents block's own section header — the
     rows floated nameless under the bar (a «سلمى» row read as a result,
     not a record), and the row's own remove names WHAT it removes (the
     old label «امسح البحث» is the field's action, not the row's). */
  'search.recentTitle': { kind: 'title', text: 'عمليات البحث الأخيرة' },
  'sr.removeRecent': { kind: 'screen-reader', text: 'إزالة «{text}» من عمليات البحث الأخيرة' },
  'search.in': { kind: 'placeholder', text: 'ابحث في {area}' },
  'lab.h.searchField': { kind: 'title', text: 'بحث داخل قسم' },
  'lab.h.textArea': { kind: 'title', text: 'نص متعدد الأسطر' },
  'lab.h.amountField': { kind: 'title', text: 'حقل المبالغ' },
  'title.amountField': { kind: 'title', text: 'حقل المبلغ' },
  'title.textArea': { kind: 'title', text: 'حقل الملاحظة' },
  'title.searchField': { kind: 'title', text: 'حقل البحث' },
  'lab.h.checkbox': { kind: 'title', text: 'بنود تُشَرّ مستقلة' },
  'state.errorRow': { kind: 'badge', text: 'حالة الخطأ' },
  'state.fieldReveal': { kind: 'badge', text: 'كشف الحقل' },
  'state.manageForm': { kind: 'badge', text: 'نموذج مانج' },
  'state.fractionFull': { kind: 'badge', text: 'خانات كاملة' },
  'title.checkbox': { kind: 'title', text: 'مربع الاختيار' },
  'steps-count': { kind: 'screen-reader', text: '{n} خطوات' },
  'start.stepBrowser': { kind: 'sentence', text: 'افتح متصفحك واكتب العنوان' },
  'start.stepGoogle': { kind: 'sentence', text: 'اضغط زر Google' },
  'start.stepEmail': { kind: 'sentence', text: 'اكتب بريدك' },
  'startCard.selectedSr': { kind: 'screen-reader', text: '{label}. محدّد' },
  'photo.crop.hint': { kind: 'screen-reader', text: 'حرّك الصورة بإصبعك أو بالأسهم، واستخدم زرّي التكبير والتصغير.' },
  'photo.crop.zoom': { kind: 'screen-reader', text: 'التكبير' },
  'photo.crop.zoomIn': { kind: 'screen-reader', text: 'كبّر' },
  'photo.crop.zoomOut': { kind: 'screen-reader', text: 'صغّر' },
  /** البند 230 (ds-copy): نص رسم بداية الرحلة الافتراضي — يُرسم داخل
   *  band-project.svg ويُستبدل باسم المشروع الممرَّر. */
  'start.art.projectSeed': { kind: 'sentence', text: 'ورشة الياسمين' }
} as const;

// --- Domains (plan B, stage 5): ar-domains.ts, one linking line (PLAN-B) ---

// ---------------------------------------------------------------------------


/* The domain dictionary (seven domains, agent-2 private file) joins `ar`
   here — one linking line; its keys become ArKey members and the copy
   override mechanism (3ج) sees them like any batch-1 key. */

export const ar = { ...arBase, ...arDomains };

export type ArKey = keyof typeof ar;

// ---------------------------------------------------------------------------
// 3ج.1 — host-app text overrides (owner note 2026-11-27: «ممكن زر من
// الأزرار أنا اسمه بدي يتغير»). The app passes ANY PART of the dictionary;
// every component, current and future, reads its texts through t() (and
// getMoneyTexts() for the money aria set), so an override set ONCE at app
// start flows everywhere. Keys are typed as ArKey — a wrong key name fails
// typecheck. Any key the app does not pass keeps the library text. Word
// limits (24.1) stay a DOCUMENTED RECOMMENDATION for the app and never
// block an override (the ds-copy gate judges the library dictionary, not
// the host app's wording).
// ---------------------------------------------------------------------------

/** What the host app may override: key -> replacement text. */
export type TextOverrides = Partial<Record<ArKey, string>>;

let overrides: TextOverrides = {};

/**
 * Replace fixed library texts from the host app. Call ONCE at startup
 * (before the first render — the values are read at render time, so a call
 * after mount still applies to the next render, but startup is the contract).
 * A later call REPLACES the whole override set (it is not additive).
 */
export function overrideTexts(next: TextOverrides): void {
  overrides = { ...next };
}

/** Drop every override (tests and the lab's live sample only). */
export function resetTextOverrides(): void {
  overrides = {};
}

/** The override for `key`, or undefined when the app passed none. */
export function overriddenText(key: ArKey): string | undefined {
  return overrides[key];
}

/**
 * Resolve a dictionary entry with `{param}` interpolation.
 * The host app's override (3ج.1) wins over the library text; unknown params
 * are left as-is; missing params throw nothing (defensive — the copy gate
 * checks completeness separately).
 */
export function t(key: ArKey, params?: Record<string, string | number>): string {
  let text: string = overrides[key] ?? ar[key].text;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

// ---------------------------------------------------------------------------
// Plural noun forms — morphology data for pluralAr() (BRIEF 24.8), not UI
// strings: pluralAr() itself prepends the number for few/many/other.
// 'movements' uses the genitive dual (حركتين) because it follows «من» in
// the source link; standalone announcements use the 24.8 nominative forms.
export const pluralNouns = {
  movements: { zero: 'لا حركات', one: 'حركة واحدة', two: 'حركتين', few: 'حركات', many: 'حركة' },
  orders: { zero: 'لا طلبات', one: 'طلب واحد', two: 'طلتان', few: 'طلبات', many: 'طلب' },
  quotes: { zero: 'لا عروض', one: 'عرض واحد', two: 'عرضان', few: 'عروض', many: 'عرض' },
  results: { zero: 'لا نتائج', one: 'نتيجة واحدة', two: 'نتيجتان', few: 'نتائج', many: 'نتيجة' },
  unread: { zero: 'لا شيء غير مقروء', one: 'غير مقروء واحد', two: 'غير مقروءان', few: 'غير مقروءة', many: 'غير مقروءة' },
  // micro-r4/1-notifications §2 (دفعة 0.21.0): «الإشعارات، 3 جديدة» —
  // الجدد منذ آخر فتح، لا غير المقروء.
  newNotifications: { zero: 'لا جديدة', one: 'واحد جديد', two: 'اثنان جديدان', few: 'جديدة', many: 'جديدة' },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: 'لا عناصر', one: 'عنصر واحد', two: 'عنصران', few: 'عناصر', many: 'عنصر' },
  // MICRO-ORDERS-CALENDAR أ5/ج5 (tile): the orders calendar's own count
  // words — «لا طلبات»، «طلب واحد»، «طلبان»، «3 طلبات»، «11 طلبًا».
  dayOrders: { zero: 'لا طلبات', one: 'طلب واحد', two: 'طلبان', few: 'طلبات', many: 'طلبًا' },
  // إصلاح 14 (02/01/2027): عدّ اقتراحات حقل الاسم بصيغة عربية صحيحة —
  // «اقتراح واحد» و«اقتراحان» بدل «1 اقتراحات» (24.8).
  suggestions: { zero: 'لا اقتراحات', one: 'اقتراح واحد', two: 'اقتراحان', few: 'اقتراحات', many: 'اقتراحًا' },
  // PriceTierBuilder (السوق 2.1.11): the counted tier of the minimum
  // hint «أضف {count} على الأقل» — the dual is the accusative after
  // «أضف» (like movements' genitive after «من», BRIEF 24.8's own note).
  tiers: { zero: 'شريحة', one: 'شريحة', two: 'شريحتين', few: 'شرائح', many: 'شريحة' },
  // FIX-LIBRARY 45/84 (13-market S05 وS12): «5 إعلانات»، «إعلانان»،
  // «11 إعلانًا»؛ وسطر المورّد «موثّق · 6 إعلانات أخرى».
  listings: { zero: 'لا إعلانات', one: 'إعلان واحد', two: 'إعلانان', few: 'إعلانات', many: 'إعلانًا' },
  otherListings: { zero: 'لا إعلانات أخرى', one: 'إعلان آخر', two: 'إعلانان آخران', few: 'إعلانات أخرى', many: 'إعلانًا آخر' },
} as const satisfies Record<string, PluralForms>;

export type PluralNoun = keyof typeof pluralNouns;

// ---------------------------------------------------------------------------
// Money aria texts — bound into lib/format-money.ts by callers (the lib itself
// stays free of Arabic; BRIEF 8 + 23.17 wording). 3ج.1: a FUNCTION, not a
// module-level snapshot — every caller reads it at render time so host-app
// overrides (overrideTexts) flow into the money aria set too.
// ---------------------------------------------------------------------------

export function getMoneyTexts(): MoneyAriaTexts {
  return {
    unit: t('money.unit'),
    dinar: t('money.ariaDinar'),
    fils: t('money.ariaFils'),
    and: t('money.ariaAnd'),
    forYou: t('money.forYou'),
    againstYou: t('money.againstYou'),
    hidden: t('money.ariaHidden'),
    missing: t('money.ariaMissing'),
    inWord: t('sr.in'),
    outWord: t('sr.out'),
    transferWord: t('sr.transfer'),
    belowZero: t('money.ariaBelowZero'),
    hiddenGlyph: t('money.hiddenGlyph'),
    missingGlyph: t('money.missing'),
  };
}
