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
import type { MoneyAriaTexts } from '../lib/format-money';
export type TextKind = 'button' | 'title' | 'badge' | 'success' | 'error' | 'empty' | 'help' | 'placeholder' | 'screen-reader' | 'option' | 'caption' | 'sentence';
export interface TextEntry {
    readonly kind: TextKind;
    readonly text: string;
}
export declare const arBase: {
    readonly 'button.saveMovement': {
        readonly kind: "button";
        readonly text: "احفظ الحركة";
    };
    readonly 'button.acceptQuote': {
        readonly kind: "button";
        readonly text: "اقبل العرض";
    };
    readonly 'button.recordPayment': {
        readonly kind: "button";
        readonly text: "سجّل دفعة";
    };
    readonly 'button.deleteMovement': {
        readonly kind: "button";
        readonly text: "احذف الحركة";
    };
    readonly 'button.back': {
        readonly kind: "button";
        readonly text: "رجوع";
    };
    readonly 'button.cancel': {
        readonly kind: "button";
        readonly text: "إلغاء";
    };
    readonly 'button.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    readonly 'button.recordMovement': {
        readonly kind: "button";
        readonly text: "سجّل حركة";
    };
    readonly 'button.reviewAndSave': {
        readonly kind: "button";
        readonly text: "راجع واحفظ";
    };
    readonly 'button.all': {
        readonly kind: "button";
        readonly text: "الكل";
    };
    readonly 'button.undo': {
        readonly kind: "button";
        readonly text: "تراجع";
    };
    readonly 'button.howCalculated': {
        readonly kind: "button";
        readonly text: "كيف حُسب؟";
    };
    readonly 'button.hideAmounts': {
        readonly kind: "button";
        readonly text: "إخفاء المبالغ";
    };
    readonly 'button.showAmounts': {
        readonly kind: "button";
        readonly text: "إظهار المبالغ";
    };
    readonly 'metric.sourceFrom': {
        readonly kind: "button";
        readonly text: "من {counted}";
    };
    readonly 'title.today': {
        readonly kind: "title";
        readonly text: "اليوم";
    };
    readonly 'title.needsYou': {
        readonly kind: "title";
        readonly text: "يتطلب إجراءً";
    };
    readonly 'title.now': {
        readonly kind: "title";
        readonly text: "الآن";
    };
    readonly 'confirm.deleteTitle': {
        readonly kind: "title";
        readonly text: "حذف حركة {amount}؟";
    };
    readonly 'badge.done': {
        readonly kind: "badge";
        readonly text: "تمّ";
    };
    readonly 'badge.waiting': {
        readonly kind: "badge";
        readonly text: "قيد الانتظار";
    };
    readonly 'badge.problem': {
        readonly kind: "badge";
        readonly text: "مشكلة";
    };
    readonly 'badge.info': {
        readonly kind: "badge";
        readonly text: "معلومة";
    };
    readonly 'badge.neutral': {
        readonly kind: "badge";
        readonly text: "محايد";
    };
    readonly 'badge.cancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    readonly 'nav.today': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    readonly 'nav.todayLong': {
        readonly kind: "badge";
        readonly text: "مشروعي الآن";
    };
    readonly 'nav.agenda': {
        readonly kind: "badge";
        readonly text: "المواعيد";
    };
    readonly 'nav.finance': {
        readonly kind: "badge";
        readonly text: "المالية";
    };
    readonly 'nav.orders': {
        readonly kind: "badge";
        readonly text: "الطلبات";
    };
    readonly 'nav.delivery': {
        readonly kind: "badge";
        readonly text: "التوصيل";
    };
    readonly 'nav.market': {
        readonly kind: "badge";
        readonly text: "السوق";
    };
    readonly 'role.owner': {
        readonly kind: "badge";
        readonly text: "مالك";
    };
    readonly 'role.supplier': {
        readonly kind: "badge";
        readonly text: "مورد";
    };
    readonly 'role.driver': {
        readonly kind: "badge";
        readonly text: "سائق";
    };
    readonly 'role.reviewer': {
        readonly kind: "badge";
        readonly text: "مراجع";
    };
    readonly 'role.admin': {
        readonly kind: "badge";
        readonly text: "مسؤول";
    };
    readonly 'movement.in': {
        readonly kind: "badge";
        readonly text: "وارد";
    };
    readonly 'movement.counted': {
        readonly kind: "badge";
        readonly text: "32 حركة";
    };
    readonly 'row.sampleTitle': {
        readonly kind: "title";
        readonly text: "سلمى الحوراني";
    };
    readonly 'row.sampleProduct': {
        readonly kind: "title";
        readonly text: "فستان سهرة";
    };
    readonly 'sheet.sampleTitle': {
        readonly kind: "title";
        readonly text: "تفاصيل الحركة";
    };
    readonly 'sheet.projectTitle': {
        readonly kind: "title";
        readonly text: "تبديل المشروع";
    };
    readonly 'sheet.notificationsTitle': {
        readonly kind: "title";
        readonly text: "الإشعارات";
    };
    readonly 'sheet.askTitle': {
        readonly kind: "title";
        readonly text: "اسأل مايكرو";
    };
    readonly 'sheet.close': {
        readonly kind: "button";
        readonly text: "أغلق";
    };
    readonly 'sheet.sourceTitle': {
        readonly kind: "title";
        readonly text: "مصدر الرقم";
    };
    readonly 'sheet.allTitle': {
        readonly kind: "title";
        readonly text: "كل ما يتطلب إجراءً";
    };
    readonly 'sheet.objectTitle': {
        readonly kind: "title";
        readonly text: "طلب 1175";
    };
    readonly 'notif.quoteArrived': {
        readonly kind: "help";
        readonly text: "وصل عرض سعر من عمر الزعبي";
    };
    readonly 'notif.orderToday': {
        readonly kind: "help";
        readonly text: "طلب 1203 موعده اليوم 4:00 م";
    };
    readonly 'notif.paymentIn': {
        readonly kind: "help";
        readonly text: "دفعة 30 د من رنا العبادي";
    };
    readonly 'notif.timeAgo': {
        readonly kind: "help";
        readonly text: "قبل 5 دقائق";
    };
    readonly 'notif.timeToday': {
        readonly kind: "badge";
        readonly text: "9:15 ص";
    };
    readonly 'notif.timeYesterday': {
        readonly kind: "help";
        readonly text: "أمس 5:10 م";
    };
    readonly 'notify.earlier': {
        readonly kind: "title";
        readonly text: "سابقاً";
    };
    readonly 'notify.yesterday': {
        readonly kind: "title";
        readonly text: "أمس";
    };
    readonly 'notify.markAllRead': {
        readonly kind: "button";
        readonly text: "تحديد الكل كمقروء";
    };
    readonly 'notify.emptyPage': {
        readonly kind: "empty";
        readonly text: "لا توجد إشعارات";
    };
    readonly 'notifications.arrive': {
        readonly kind: "button";
        readonly text: "وصل إشعار";
    };
    readonly 'notify.pageReset': {
        readonly kind: "button";
        readonly text: "أعد العينة";
    };
    readonly 'notify.pageApproved': {
        readonly kind: "sentence";
        readonly text: "وافقت. تأكد الحجز.";
    };
    readonly 'notify.pageOpened': {
        readonly kind: "sentence";
        readonly text: "فتحت الإشعار.";
    };
    readonly 'notify.pageAllFine': {
        readonly kind: "sentence";
        readonly text: "كل شيء سليم.";
    };
    readonly 'notify.reject': {
        readonly kind: "button";
        readonly text: "ارفض";
    };
    readonly 'notify.allFine': {
        readonly kind: "button";
        readonly text: "لا توجد مشكلة";
    };
    readonly 'notify.problem': {
        readonly kind: "button";
        readonly text: "توجد مشكلة";
    };
    readonly 'notify.empty': {
        readonly kind: "empty";
        readonly text: "ستظهر الإشعارات هنا.";
    };
    readonly 'notify.newItem': {
        readonly kind: "button";
        readonly text: "إشعار جديد";
    };
    readonly 'notify.footerLine': {
        readonly kind: "sentence";
        readonly text: "تبقى الإشعارات 30 يوماً";
    };
    readonly 'notify.emptyDriver': {
        readonly kind: "help";
        readonly text: "ستظهر هنا ردود السائقين وتحديثات التوصيل.";
    };
    readonly 'notify.noticeDemo': {
        readonly kind: "button";
        readonly text: "خبر الشبكة";
    };
    readonly 'notify.replayBanner': {
        readonly kind: "button";
        readonly text: "أعد البطاقة";
    };
    readonly 'notify.bannerDemo': {
        readonly kind: "badge";
        readonly text: "البطاقة النازلة";
    };
    readonly 'notify.bannerAmountDemo': {
        readonly kind: "badge";
        readonly text: "البطاقة بمبلغ";
    };
    readonly 'state.waitingYou': {
        readonly kind: "badge";
        readonly text: "بانتظارك";
    };
    readonly 'state.decided': {
        readonly kind: "badge";
        readonly text: "تم القرار";
    };
    readonly 'state.gone': {
        readonly kind: "badge";
        readonly text: "محذوف الهدف";
    };
    readonly 'state.returnedRow': {
        readonly kind: "badge";
        readonly text: "راجع إليه";
    };
    readonly 'title.notificationsBell': {
        readonly kind: "title";
        readonly text: "جرس الإشعارات";
    };
    readonly 'title.notificationBanner': {
        readonly kind: "title";
        readonly text: "بطاقة الإشعار";
    };
    readonly 'title.notificationsPage': {
        readonly kind: "title";
        readonly text: "صفحة الإشعارات";
    };
    readonly 'title.notificationRow': {
        readonly kind: "title";
        readonly text: "صف الإشعار";
    };
    readonly 'title.pageSearch': {
        readonly kind: "title";
        readonly text: "بحث الصفحة";
    };
    readonly 'lab.h.notificationsBell': {
        readonly kind: "title";
        readonly text: "جرس العدد";
    };
    readonly 'lab.h.notificationBanner': {
        readonly kind: "title";
        readonly text: "البطاقة النازلة";
    };
    readonly 'lab.h.notificationsPage': {
        readonly kind: "title";
        readonly text: "صفحة الإشعارات";
    };
    readonly 'lab.h.notificationRow': {
        readonly kind: "title";
        readonly text: "صف الإشعار";
    };
    readonly 'lab.h.pageSearch': {
        readonly kind: "title";
        readonly text: "مربع بحث الصفحة";
    };
    readonly 'lab.notificationBannerHint': {
        readonly kind: "help";
        readonly text: "تبقى خمس ثوانٍ ثم تصعد، وسحبها لأعلى يخفيها.";
    };
    readonly 'lab.notificationRowHint': {
        readonly kind: "help";
        readonly text: "الاسم عريض والمبلغ يخفى مع الصفحة.";
    };
    readonly 'lab.notificationsPageHint': {
        readonly kind: "help";
        readonly text: "مجموعات زمنية وبطاقة شبكة وفارغة برسم الجرس.";
    };
    readonly 'lab.pageSearchHint': {
        readonly kind: "help";
        readonly text: "الحقل دائماً موجود فلوحة المفاتيح تفتح فوراً.";
    };
    readonly 'title.searchFilters': {
        readonly kind: "title";
        readonly text: "تصفية النتائج";
    };
    readonly 'lab.h.searchFilters': {
        readonly kind: "title";
        readonly text: "شريط البحث والصفحة";
    };
    readonly 'lab.searchFiltersHint': {
        readonly kind: "help";
        readonly text: "الصفحة لا تُطبق إلا بالزر الثابت، والسريع فوري.";
    };
    readonly 'searchFilters.open': {
        readonly kind: "button";
        readonly text: "تصفية النتائج";
    };
    readonly 'searchFilters.quick': {
        readonly kind: "screen-reader";
        readonly text: "بحث سريع";
    };
    readonly 'searchFilters.savedOnly': {
        readonly kind: "screen-reader";
        readonly text: "المحفوظون";
    };
    readonly 'searchFilters.clearAll': {
        readonly kind: "button";
        readonly text: "امسح الكل";
    };
    readonly 'searchFilters.route': {
        readonly kind: "title";
        readonly text: "الطريق";
    };
    readonly 'searchFilters.fromWhere': {
        readonly kind: "caption";
        readonly text: "جهة الانطلاق";
    };
    readonly 'searchFilters.toWhere': {
        readonly kind: "caption";
        readonly text: "الوجهة";
    };
    readonly 'searchFilters.anywhere': {
        readonly kind: "caption";
        readonly text: "أي مكان";
    };
    readonly 'searchFilters.showDrivers': {
        readonly kind: "button";
        readonly text: "اعرض 8 سائقين";
    };
    readonly 'searchFilters.noResult': {
        readonly kind: "help";
        readonly text: "لا سائق بهذا التحديد. السبب: شاحنة صغيرة";
    };
    readonly 'searchFilters.removeCause': {
        readonly kind: "button";
        readonly text: "أزل «شاحنة صغيرة»";
    };
    readonly 'searchFilters.stNone': {
        readonly kind: "badge";
        readonly text: "بلا اختيار";
    };
    readonly 'searchFilters.stThree': {
        readonly kind: "badge";
        readonly text: "ثلاثة اختيارات";
    };
    readonly 'searchFilters.stGuest': {
        readonly kind: "help";
        readonly text: "الزائر: بلا زر الإشارة";
    };
    readonly 'searchFilters.stChosen': {
        readonly kind: "badge";
        readonly text: "القيمة مختارة";
    };
    readonly 'searchFilters.pageDemo': {
        readonly kind: "badge";
        readonly text: "الصفحة الكاملة";
    };
    readonly 'searchFilters.stNoResult': {
        readonly kind: "badge";
        readonly text: "لا نتيجة";
    };
    readonly 'ask.placeholder': {
        readonly kind: "placeholder";
        readonly text: "اسأل مايكرو";
    };
    readonly 'ask.amountLabel': {
        readonly kind: "badge";
        readonly text: "السؤال";
    };
    readonly 'button.askSend': {
        readonly kind: "button";
        readonly text: "أرسل";
    };
    readonly 'kv.orderTitle': {
        readonly kind: "badge";
        readonly text: "الطلب";
    };
    readonly 'kv.customer': {
        readonly kind: "badge";
        readonly text: "الزبون";
    };
    readonly 'kv.delivery': {
        readonly kind: "badge";
        readonly text: "التسليم";
    };
    readonly 'kv.phone': {
        readonly kind: "badge";
        readonly text: "الهاتف";
    };
    readonly 'title.sheet': {
        readonly kind: "title";
        readonly text: "الورقة";
    };
    readonly 'confirm.sampleTitle': {
        readonly kind: "title";
        readonly text: "حذف الحركة؟";
    };
    readonly 'confirm.sampleSentence': {
        readonly kind: "help";
        readonly text: "ستُحذف الحركة نهائياً ولا يمكن التراجع عنها.";
    };
    readonly 'title.confirmSheet': {
        readonly kind: "title";
        readonly text: "ورقة التأكيد";
    };
    readonly 'row.sampleCaption': {
        readonly kind: "help";
        readonly text: "فستان سهرة · الكاش";
    };
    readonly 'row.sampleTime': {
        readonly kind: "help";
        readonly text: "10:24 ص";
    };
    readonly 'title.objectRow': {
        readonly kind: "title";
        readonly text: "الصف";
    };
    readonly 'state.oneLine': {
        readonly kind: "badge";
        readonly text: "سطر واحد";
    };
    readonly 'state.slideStatic': {
        readonly kind: "badge";
        readonly text: "قصير ساكن";
    };
    readonly 'state.slideWalks': {
        readonly kind: "badge";
        readonly text: "طويل يمشي";
    };
    readonly 'state.slideEnglish': {
        readonly kind: "badge";
        readonly text: "إنجليزي طويل";
    };
    readonly 'state.slideQueue': {
        readonly kind: "badge";
        readonly text: "طابور واحد";
    };
    readonly 'state.withBadge': {
        readonly kind: "badge";
        readonly text: "مع شارة";
    };
    readonly 'title.objectCard': {
        readonly kind: "title";
        readonly text: "بطاقة الكائن";
    };
    readonly 'title.slideName': {
        readonly kind: "title";
        readonly text: "الاسم المتحرك";
    };
    readonly 'state.withButton': {
        readonly kind: "badge";
        readonly text: "مع زر";
    };
    readonly 'title.metric': {
        readonly kind: "title";
        readonly text: "المقياس";
    };
    readonly 'title.metricSmall': {
        readonly kind: "title";
        readonly text: "المقياس الصغير";
    };
    readonly 'movement.out': {
        readonly kind: "badge";
        readonly text: "صادر";
    };
    readonly 'movement.transfer': {
        readonly kind: "badge";
        readonly text: "تحويل";
    };
    readonly 'state.markOn': {
        readonly kind: "badge";
        readonly text: "بعلامة الطرف";
    };
    readonly 'state.markOff': {
        readonly kind: "badge";
        readonly text: "بلا علامة";
    };
    readonly 'saveState.draft': {
        readonly kind: "badge";
        readonly text: "مسودة · لم تُحفظ";
    };
    readonly 'saveState.sending': {
        readonly kind: "badge";
        readonly text: "جارٍ الإرسال…";
    };
    readonly 'saveState.saved': {
        readonly kind: "badge";
        readonly text: "حُفظ";
    };
    readonly 'saveState.failed': {
        readonly kind: "error";
        readonly text: "لم يُحفظ — أعد المحاولة";
    };
    readonly 'toast.movementSaved': {
        readonly kind: "success";
        readonly text: "حُفظت الحركة";
    };
    readonly 'toast.movementDeleted': {
        readonly kind: "success";
        readonly text: "حُذفت الحركة";
    };
    readonly 'toast.quoteAccepted': {
        readonly kind: "success";
        readonly text: "قُبل العرض";
    };
    readonly 'toast.questionSent': {
        readonly kind: "success";
        readonly text: "أُرسل السؤال";
    };
    readonly 'toast.opens': {
        readonly kind: "help";
        readonly text: "تفتح {area}";
    };
    readonly 'banner.offline': {
        readonly kind: "error";
        readonly text: "انقطع الاتصال بالإنترنت";
    };
    readonly 'banner.backOnline': {
        readonly kind: "help";
        readonly text: "عاد الاتصال، لديك مسودة";
    };
    readonly 'banner.permission': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع";
    };
    readonly 'banner.notificationsClosed': {
        readonly kind: "help";
        readonly text: "الإشعارات مغلقة. قد تفوتك طلبات.";
    };
    readonly 'errorState.loadFailed': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل البيانات. أعد المحاولة.";
    };
    readonly 'errorState.updatedAt': {
        readonly kind: "help";
        readonly text: "آخر تحديث {time}";
    };
    readonly 'empty.movements': {
        readonly kind: "empty";
        readonly text: "ستظهر حركات اليوم هنا.";
    };
    readonly 'empty.oneButtonMax': {
        readonly kind: "help";
        readonly text: "زر واحد كحد أقصى، حين يغيب زر الإنشاء";
    };
    readonly 'confirm.deleteResult': {
        readonly kind: "help";
        readonly text: "لن تُحتسب في رصيد {fund}.";
    };
    readonly 'metric.deltaHigher': {
        readonly kind: "help";
        readonly text: "{percent} أعلى من أمس";
    };
    readonly 'metric.deltaLower': {
        readonly kind: "help";
        readonly text: "{percent} أقل من أمس";
    };
    readonly 'metric.deltaHigherHidden': {
        readonly kind: "help";
        readonly text: "أعلى من أمس";
    };
    readonly 'metric.deltaLowerHidden': {
        readonly kind: "help";
        readonly text: "أقل من أمس";
    };
    readonly 'money.unit': {
        readonly kind: "badge";
        readonly text: "د";
    };
    readonly 'money.forYou': {
        readonly kind: "badge";
        readonly text: "لك";
    };
    readonly 'money.againstYou': {
        readonly kind: "badge";
        readonly text: "عليك";
    };
    readonly 'money.missing': {
        readonly kind: "badge";
        readonly text: "—";
    };
    readonly 'money.hiddenGlyph': {
        readonly kind: "badge";
        readonly text: "••••";
    };
    readonly 'lab.stamp': {
        readonly kind: "title";
        readonly text: "مختبر الدفعة الأولى";
    };
    readonly 'lab.h.amountToggle': {
        readonly kind: "title";
        readonly text: "زر إخفاء الأرقام";
    };
    readonly 'title.textOverride': {
        readonly kind: "title";
        readonly text: "تجاوز النصوص";
    };
    readonly 'lab.h.textOverride': {
        readonly kind: "title";
        readonly text: "نصوص من التطبيق";
    };
    readonly 'lab.overrideHint': {
        readonly kind: "help";
        readonly text: "اضغط ليستبدل نص الزر، واضغط ثانية ليعود.";
    };
    readonly 'lab.overrideOn': {
        readonly kind: "button";
        readonly text: "فعّل التجاوز";
    };
    readonly 'lab.overrideOff': {
        readonly kind: "button";
        readonly text: "أعد نص المكتبة";
    };
    readonly 'lab.overrideTarget': {
        readonly kind: "help";
        readonly text: "الهدف الحي";
    };
    readonly 'lab.overrideReplacement': {
        readonly kind: "button";
        readonly text: "دبّر الحركة";
    };
    readonly 'keypad.srGroup': {
        readonly kind: "screen-reader";
        readonly text: "لوحة المبالغ";
    };
    readonly 'keypad.sr0': {
        readonly kind: "screen-reader";
        readonly text: "صفر";
    };
    readonly 'keypad.sr1': {
        readonly kind: "screen-reader";
        readonly text: "واحد";
    };
    readonly 'keypad.sr2': {
        readonly kind: "screen-reader";
        readonly text: "اثنان";
    };
    readonly 'keypad.sr3': {
        readonly kind: "screen-reader";
        readonly text: "ثلاثة";
    };
    readonly 'keypad.sr4': {
        readonly kind: "screen-reader";
        readonly text: "أربعة";
    };
    readonly 'keypad.sr5': {
        readonly kind: "screen-reader";
        readonly text: "خمسة";
    };
    readonly 'keypad.sr6': {
        readonly kind: "screen-reader";
        readonly text: "ستة";
    };
    readonly 'keypad.sr7': {
        readonly kind: "screen-reader";
        readonly text: "سبعة";
    };
    readonly 'keypad.sr8': {
        readonly kind: "screen-reader";
        readonly text: "ثمانية";
    };
    readonly 'keypad.sr9': {
        readonly kind: "screen-reader";
        readonly text: "تسعة";
    };
    readonly 'keypad.sr000': {
        readonly kind: "screen-reader";
        readonly text: "ثلاثة أصفار";
    };
    readonly 'keypad.srDecimal': {
        readonly kind: "screen-reader";
        readonly text: "فاصلة";
    };
    readonly 'keypad.srBackspace': {
        readonly kind: "screen-reader";
        readonly text: "احذف";
    };
    readonly 'title.keypad': {
        readonly kind: "title";
        readonly text: "لوحة المبالغ";
    };
    readonly 'lab.h.keypad': {
        readonly kind: "title";
        readonly text: "لوحة أرقام المبالغ";
    };
    readonly 'lab.keypadHint': {
        readonly kind: "help";
        readonly text: "اضغط المفاتيح يدخل المبلغ في الحقل أعلاه.";
    };
    readonly 'movementType.srGroup': {
        readonly kind: "screen-reader";
        readonly text: "نوع الحركة";
    };
    readonly 'movementType.choose': {
        readonly kind: "help";
        readonly text: "اختر نوع الحركة";
    };
    readonly 'title.movementTypeControl': {
        readonly kind: "title";
        readonly text: "نوع الحركة";
    };
    readonly 'lab.h.movementTypeControl': {
        readonly kind: "title";
        readonly text: "مبدّل نوع الحركة";
    };
    readonly 'lab.movementTypeHint': {
        readonly kind: "help";
        readonly text: "حاول الحفظ بلا اختيار يظهر خطأ الصياغة تحته.";
    };
    readonly 'quantity.increase': {
        readonly kind: "screen-reader";
        readonly text: "زيادة";
    };
    readonly 'quantity.decrease': {
        readonly kind: "screen-reader";
        readonly text: "إنقاص";
    };
    readonly 'field.quantity': {
        readonly kind: "badge";
        readonly text: "الكمية";
    };
    readonly 'title.quantityStepper': {
        readonly kind: "title";
        readonly text: "عداد الكمية";
    };
    readonly 'lab.h.quantityStepper': {
        readonly kind: "title";
        readonly text: "عداد كمية صحيحة";
    };
    readonly 'lab.quantityHint': {
        readonly kind: "help";
        readonly text: "اضغط مطولًا يتسارع العد، واكتب ما تشاء.";
    };
    readonly 'dateQuick.other': {
        readonly kind: "button";
        readonly text: "تاريخ آخر";
    };
    readonly 'dateQuick.choose': {
        readonly kind: "help";
        readonly text: "اختر التاريخ";
    };
    readonly 'dateQuick.chipName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {value}";
    };
    readonly 'field.saleDate': {
        readonly kind: "badge";
        readonly text: "تاريخ البيع";
    };
    readonly 'field.dueDate': {
        readonly kind: "badge";
        readonly text: "تاريخ الاستحقاق";
    };
    readonly 'field.party': {
        readonly kind: "badge";
        readonly text: "اختر الزبون";
    };
    readonly 'field.supplierParty': {
        readonly kind: "badge";
        readonly text: "المورد";
    };
    readonly 'title.dateQuickChips': {
        readonly kind: "title";
        readonly text: "التواريخ السريعة";
    };
    readonly 'lab.h.dateQuickChips': {
        readonly kind: "title";
        readonly text: "رقائق تاريخ سريعة";
    };
    readonly 'lab.dateQuickHint': {
        readonly kind: "help";
        readonly text: "«تاريخ آخر» يفتح منتقي التطبيق حتى ورقة الشهر.";
    };
    readonly 'dateWord.today': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    readonly 'dateWord.yesterday': {
        readonly kind: "badge";
        readonly text: "أمس";
    };
    readonly 'dateWord.tomorrow': {
        readonly kind: "badge";
        readonly text: "غداً";
    };
    readonly 'state.customRow': {
        readonly kind: "badge";
        readonly text: "تاريخ مخصص";
    };
    readonly 'time.am': {
        readonly kind: "badge";
        readonly text: "ص";
    };
    readonly 'time.pm': {
        readonly kind: "badge";
        readonly text: "م";
    };
    readonly 'time.amSpoken': {
        readonly kind: "screen-reader";
        readonly text: "صباحاً";
    };
    readonly 'time.pmSpoken': {
        readonly kind: "screen-reader";
        readonly text: "مساءً";
    };
    readonly 'time.periodGroup': {
        readonly kind: "screen-reader";
        readonly text: "الفترة";
    };
    readonly 'time.hour': {
        readonly kind: "title";
        readonly text: "الساعة";
    };
    readonly 'time.minutes': {
        readonly kind: "title";
        readonly text: "الدقائق";
    };
    readonly 'timePicker.apply': {
        readonly kind: "button";
        readonly text: "اعتمد الوقت";
    };
    readonly 'timePicker.add': {
        readonly kind: "button";
        readonly text: "أضف وقتاً";
    };
    readonly 'timePicker.morning': {
        readonly kind: "title";
        readonly text: "صباحاً";
    };
    readonly 'timePicker.noon': {
        readonly kind: "title";
        readonly text: "بعد الظهر";
    };
    readonly 'timePicker.evening': {
        readonly kind: "title";
        readonly text: "مساءً";
    };
    readonly 'timePicker.other': {
        readonly kind: "button";
        readonly text: "وقت آخر";
    };
    readonly 'timePicker.use': {
        readonly kind: "button";
        readonly text: "اختر {time}";
    };
    readonly 'durationPicker.add': {
        readonly kind: "button";
        readonly text: "أضف مدة";
    };
    readonly 'timePicker.choose': {
        readonly kind: "help";
        readonly text: "اختر الوقت";
    };
    readonly 'timePicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {time}";
    };
    readonly 'field.deliveryTime': {
        readonly kind: "badge";
        readonly text: "وقت التسليم";
    };
    readonly 'title.timePicker': {
        readonly kind: "title";
        readonly text: "منتقي الوقت";
    };
    readonly 'lab.h.timePicker': {
        readonly kind: "title";
        readonly text: "حقل موعد بلحظة";
    };
    readonly 'lab.timePickerHint': {
        readonly kind: "help";
        readonly text: "اضغط الحقل تفتح الورقة، واعتمد منها.";
    };
    readonly 'duration.hourOne': {
        readonly kind: "badge";
        readonly text: "ساعة";
    };
    readonly 'duration.hourTwo': {
        readonly kind: "badge";
        readonly text: "ساعتان";
    };
    readonly 'duration.hourFew': {
        readonly kind: "badge";
        readonly text: "ساعات";
    };
    readonly 'duration.hourMany': {
        readonly kind: "badge";
        readonly text: "ساعة";
    };
    readonly 'duration.minuteOne': {
        readonly kind: "badge";
        readonly text: "دقيقة";
    };
    readonly 'duration.minuteTwo': {
        readonly kind: "badge";
        readonly text: "دقيقتان";
    };
    readonly 'duration.minuteFew': {
        readonly kind: "badge";
        readonly text: "دقائق";
    };
    readonly 'duration.minuteMany': {
        readonly kind: "badge";
        readonly text: "دقيقة";
    };
    readonly 'duration.half': {
        readonly kind: "badge";
        readonly text: "ونصف";
    };
    readonly 'duration.and': {
        readonly kind: "badge";
        readonly text: "و";
    };
    readonly 'duration.common': {
        readonly kind: "title";
        readonly text: "مدد شائعة";
    };
    readonly 'duration.other': {
        readonly kind: "badge";
        readonly text: "مدة أخرى";
    };
    readonly 'durationPicker.apply': {
        readonly kind: "button";
        readonly text: "اعتمد المدة";
    };
    readonly 'durationPicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {duration}";
    };
    readonly 'field.duration': {
        readonly kind: "badge";
        readonly text: "المدة";
    };
    readonly 'title.durationPicker': {
        readonly kind: "title";
        readonly text: "منتقي المدة";
    };
    readonly 'lab.h.durationPicker': {
        readonly kind: "title";
        readonly text: "حقل مدة الموعد";
    };
    readonly 'lab.durationPickerHint': {
        readonly kind: "help";
        readonly text: "المدة تظهر بعد اختيار الوقت، وتُعتمد من الورقة.";
    };
    readonly 'period.day': {
        readonly kind: "badge";
        readonly text: "يوم";
    };
    readonly 'period.week': {
        readonly kind: "badge";
        readonly text: "أسبوع";
    };
    readonly 'period.month': {
        readonly kind: "badge";
        readonly text: "شهر";
    };
    readonly 'period.custom': {
        readonly kind: "button";
        readonly text: "فترة مخصصة";
    };
    readonly 'period.apply': {
        readonly kind: "button";
        readonly text: "اعرض الفترة";
    };
    readonly 'period.today': {
        readonly kind: "button";
        readonly text: "اليوم";
    };
    readonly 'period.thisWeek': {
        readonly kind: "button";
        readonly text: "هذا الأسبوع";
    };
    readonly 'period.thisMonth': {
        readonly kind: "button";
        readonly text: "هذا الشهر";
    };
    readonly 'period.sheetTitle': {
        readonly kind: "title";
        readonly text: "مدة الفترة";
    };
    readonly 'period.sizeGroup': {
        readonly kind: "screen-reader";
        readonly text: "مدة الفترة";
    };
    readonly 'period.srName': {
        readonly kind: "screen-reader";
        readonly text: "الفترة: {spoken}، غيّر الفترة";
    };
    readonly 'period.spokenTo': {
        readonly kind: "screen-reader";
        readonly text: "إلى";
    };
    readonly 'period.srDayPrev': {
        readonly kind: "screen-reader";
        readonly text: "اليوم السابق";
    };
    readonly 'period.srDayNext': {
        readonly kind: "screen-reader";
        readonly text: "اليوم التالي";
    };
    readonly 'period.srWeekPrev': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع السابق";
    };
    readonly 'period.srWeekNext': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع التالي";
    };
    readonly 'period.srMonthPrev': {
        readonly kind: "screen-reader";
        readonly text: "الشهر السابق";
    };
    readonly 'period.srMonthNext': {
        readonly kind: "screen-reader";
        readonly text: "الشهر التالي";
    };
    readonly 'period.srCustomPrev': {
        readonly kind: "screen-reader";
        readonly text: "الفترة السابقة";
    };
    readonly 'period.srCustomNext': {
        readonly kind: "screen-reader";
        readonly text: "الفترة التالية";
    };
    readonly 'period.nextSuffixM': {
        readonly kind: "screen-reader";
        readonly text: " التالي";
    };
    readonly 'period.nextSuffixF': {
        readonly kind: "screen-reader";
        readonly text: " التالية";
    };
    readonly 'chart.srTitleReturn': {
        readonly kind: "screen-reader";
        readonly text: "{title}، {back}";
    };
    readonly 'ordersCalendar.srAdd': {
        readonly kind: "screen-reader";
        readonly text: "أضف طلباً ليوم {day}";
    };
    readonly 'ordersCalendar.srProducts': {
        readonly kind: "screen-reader";
        readonly text: "المنتجات";
    };
    readonly 'ordersCalendar.srList': {
        readonly kind: "screen-reader";
        readonly text: "اعرض كقائمة";
    };
    readonly 'ordersCalendar.srCalendar': {
        readonly kind: "screen-reader";
        readonly text: "اعرض كتقويم";
    };
    readonly 'ordersCalendar.late': {
        readonly kind: "button";
        readonly text: "{count} متأخرة";
    };
    readonly 'ordersCalendar.emptyDay': {
        readonly kind: "caption";
        readonly text: "لا توجد طلبات في هذا اليوم";
    };
    readonly 'period.backToToday': {
        readonly kind: "button";
        readonly text: "العودة إلى اليوم";
    };
    readonly 'period.todayHint': {
        readonly kind: "button";
        readonly text: "اليوم {day}";
    };
    readonly 'period.srNow': {
        readonly kind: "screen-reader";
        readonly text: "{label}، العودة إلى اليوم";
    };
    readonly 'title.periodSwitcher': {
        readonly kind: "title";
        readonly text: "مبدّل الفترة";
    };
    readonly 'lab.h.periodSwitcher': {
        readonly kind: "title";
        readonly text: "تنقّل الفترات";
    };
    readonly 'lab.periodSwitcherHint': {
        readonly kind: "help";
        readonly text: "السابق والتالي يتنقّلان، والتسمية تفتح ورقة الحجم.";
    };
    readonly 'month.srGrid': {
        readonly kind: "screen-reader";
        readonly text: "{month} {year}";
    };
    readonly 'month.srCell': {
        readonly kind: "screen-reader";
        readonly text: "{day} {month}، {weekday}";
    };
    readonly 'month.srCellToday': {
        readonly kind: "screen-reader";
        readonly text: "{name}، {today}";
    };
    readonly 'month.srCellCount': {
        readonly kind: "screen-reader";
        readonly text: "{name}، {counted}";
    };
    readonly 'month.srCellAttention': {
        readonly kind: "screen-reader";
        readonly text: "{name}، يتضمن طلبات متأخرة";
    };
    readonly 'month.srCellSelected': {
        readonly kind: "screen-reader";
        readonly text: "{name}، محدّد";
    };
    readonly 'month.collapseToWeek': {
        readonly kind: "button";
        readonly text: "عرض الأسبوع";
    };
    readonly 'month.expandToMonth': {
        readonly kind: "button";
        readonly text: "عرض الشهر كاملاً";
    };
    readonly 'recordTable.sort': {
        readonly kind: "button";
        readonly text: "رتّب";
    };
    readonly 'recordTable.textAsc': {
        readonly kind: "caption";
        readonly text: "من أ إلى ي";
    };
    readonly 'recordTable.textDesc': {
        readonly kind: "caption";
        readonly text: "من ي إلى أ";
    };
    readonly 'recordTable.numberAsc': {
        readonly kind: "caption";
        readonly text: "الأقل أولاً";
    };
    readonly 'recordTable.numberDesc': {
        readonly kind: "caption";
        readonly text: "الأكثر أولاً";
    };
    readonly 'recordTable.dateAsc': {
        readonly kind: "caption";
        readonly text: "الأقدم أولاً";
    };
    readonly 'recordTable.dateDesc': {
        readonly kind: "caption";
        readonly text: "الأحدث أولاً";
    };
    readonly 'recordTable.unknown': {
        readonly kind: "screen-reader";
        readonly text: "غير معروف";
    };
    readonly 'recordTable.of': {
        readonly kind: "caption";
        readonly text: "من";
    };
    readonly 'recordTable.all': {
        readonly kind: "caption";
        readonly text: "العدد:";
    };
    readonly 'recordTable.more': {
        readonly kind: "button";
        readonly text: "حمّل المزيد";
    };
    readonly 'recordTable.moreFailed': {
        readonly kind: "error";
        readonly text: "لم يُحمَّل الباقي.";
    };
    readonly 'metricSmall.more': {
        readonly kind: "caption";
        readonly text: "أكثر بـ";
    };
    readonly 'metricSmall.less': {
        readonly kind: "caption";
        readonly text: "أقل بـ";
    };
    readonly 'metricSmall.same': {
        readonly kind: "caption";
        readonly text: "لا تغيّر";
    };
    readonly 'metricSmall.unknown': {
        readonly kind: "caption";
        readonly text: "لا مقارنة بعد";
    };
    readonly 'metricSmall.failed': {
        readonly kind: "error";
        readonly text: "لم يُحمَّل الرقم.";
    };
    readonly 'datePicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {date}";
    };
    readonly 'title.recordTable': {
        readonly kind: "title";
        readonly text: "جدول السجلات";
    };
    readonly 'lab.h.recordTable': {
        readonly kind: "title";
        readonly text: "قائمة طويلة تُقارن بأعمدتها ويُفتح منها سجل";
    };
    readonly 'lab.recordTableHint': {
        readonly kind: "sentence";
        readonly text: "على الهاتف سطران لكل سجل بأربعة أماكن يختارها التطبيق، والترتيب من زر واحد يفتح ورقة. على الحاسوب أعمدة.";
    };
    readonly 'party.roleClient': {
        readonly kind: "badge";
        readonly text: "زبوناً";
    };
    readonly 'party.roleSupplier': {
        readonly kind: "badge";
        readonly text: "مورداً";
    };
    readonly 'party.roleParty': {
        readonly kind: "badge";
        readonly text: "طرفاً";
    };
    readonly 'party.add': {
        readonly kind: "badge";
        readonly text: "أضف «{name}» {role} جديداً";
    };
    readonly 'party.srAdd': {
        readonly kind: "screen-reader";
        readonly text: "أضف {name} {role} جديداً";
    };
    readonly 'party.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {name}";
    };
    readonly 'party.srNone': {
        readonly kind: "screen-reader";
        readonly text: "{label}، لم يُختر";
    };
    readonly 'party.empty': {
        readonly kind: "empty";
        readonly text: "ستظهر قائمة الزبائن هنا. اكتب اسماً لإضافته.";
    };
    readonly 'party.choose': {
        readonly kind: "help";
        readonly text: "اختر الزبون أو المورد.";
    };
    readonly 'fund.from': {
        readonly kind: "badge";
        readonly text: "من:";
    };
    readonly 'fund.to': {
        readonly kind: "badge";
        readonly text: "إلى:";
    };
    readonly 'fund.srChip': {
        readonly kind: "screen-reader";
        readonly text: "{name}، الرصيد {balance}";
    };
    readonly 'fund.srChipDisabled': {
        readonly kind: "screen-reader";
        readonly text: "{name}، هذا صندوق المصدر";
    };
    readonly 'fund.choose': {
        readonly kind: "help";
        readonly text: "اختر الصندوق.";
    };
    readonly 'title.fundPicker': {
        readonly kind: "title";
        readonly text: "منتقي الصندوق";
    };
    readonly 'lab.h.fundPicker': {
        readonly kind: "title";
        readonly text: "اختيار الصندوق";
    };
    readonly 'lab.fundPickerHint': {
        readonly kind: "help";
        readonly text: "الشكل يتبع عدد الصناديق.";
    };
    readonly 'fundLab.oneFund': {
        readonly kind: "badge";
        readonly text: "صندوق واحد";
    };
    readonly 'fundLab.chipsFund': {
        readonly kind: "badge";
        readonly text: "صندوقان";
    };
    readonly 'fundLab.manyFunds': {
        readonly kind: "badge";
        readonly text: "خمسة صناديق";
    };
    readonly 'fundLab.transferPair': {
        readonly kind: "badge";
        readonly text: "زوج تحويل";
    };
    readonly 'photo.add': {
        readonly kind: "button";
        readonly text: "أضف صورة";
    };
    readonly 'photo.cover': {
        readonly kind: "badge";
        readonly text: "الغلاف";
    };
    readonly 'photo.shootNow': {
        readonly kind: "button";
        readonly text: "التقط صورة";
    };
    readonly 'photo.pickFromPhone': {
        readonly kind: "button";
        readonly text: "اختر من الصور";
    };
    readonly 'photo.changePhoto': {
        readonly kind: "button";
        readonly text: "غيّر الصورة";
    };
    readonly 'photo.srSingle': {
        readonly kind: "screen-reader";
        readonly text: "صورة السائق";
    };
    readonly 'photo.makeCover': {
        readonly kind: "button";
        readonly text: "تعيين كغلاف";
    };
    readonly 'photo.moveEarlier': {
        readonly kind: "button";
        readonly text: "نقل إلى الأمام";
    };
    readonly 'photo.moveLater': {
        readonly kind: "button";
        readonly text: "نقل إلى الخلف";
    };
    readonly 'photo.delete': {
        readonly kind: "button";
        readonly text: "احذف الصورة";
    };
    readonly 'photo.more': {
        readonly kind: "button";
        readonly text: "خيارات الصورة";
    };
    readonly 'photo.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    readonly 'photo.needOne': {
        readonly kind: "error";
        readonly text: "أضف صورة واحدة على الأقل.";
    };
    readonly 'photo.tooBig': {
        readonly kind: "error";
        readonly text: "لم تُضف الصورة، لأن حجمها أكبر من 5 ميغابايت.";
    };
    readonly 'photo.badType': {
        readonly kind: "error";
        readonly text: "صيغة غير مدعومة. اختر JPEG أو PNG أو WebP.";
    };
    readonly 'photo.tooMany': {
        readonly kind: "error";
        readonly text: "الحد الأقصى 6 صور.";
    };
    readonly 'photo.srTile': {
        readonly kind: "screen-reader";
        readonly text: "صورة {index} من {total}";
    };
    readonly 'photo.srTileCover': {
        readonly kind: "screen-reader";
        readonly text: "صورة {index} من {total}، {cover}";
    };
    readonly 'photo.srUploading': {
        readonly kind: "screen-reader";
        readonly text: "جارٍ رفع الصورة";
    };
    readonly 'photo.srFailed': {
        readonly kind: "screen-reader";
        readonly text: "تعذّر رفع الصورة";
    };
    readonly 'photo.srTileFailed': {
        readonly kind: "screen-reader";
        readonly text: "{name}، تعذّر رفع الصورة";
    };
    readonly 'photo.confirmTitle': {
        readonly kind: "title";
        readonly text: "حذف الصورة";
    };
    readonly 'photo.confirmCaption': {
        readonly kind: "help";
        readonly text: "لا يمكن التراجع عن الحذف.";
    };
    readonly 'title.photoUploader': {
        readonly kind: "title";
        readonly text: "رفع الصور";
    };
    readonly 'lab.h.photoUploader': {
        readonly kind: "title";
        readonly text: "صور العرض";
    };
    readonly 'lab.photoUploaderHint': {
        readonly kind: "help";
        readonly text: "أضف بلاطة، والقائمة من زر الخيارات.";
    };
    readonly 'voice.start': {
        readonly kind: "button";
        readonly text: "ابدأ التسجيل";
    };
    readonly 'voice.stop': {
        readonly kind: "button";
        readonly text: "أنهِ التسجيل";
    };
    readonly 'voice.send': {
        readonly kind: "button";
        readonly text: "أرسل";
    };
    readonly 'voice.review': {
        readonly kind: "badge";
        readonly text: "راجع النص";
    };
    readonly 'voice.recording': {
        readonly kind: "badge";
        readonly text: "جارٍ التسجيل";
    };
    readonly 'voice.recordingWord': {
        readonly kind: "badge";
        readonly text: "جارٍ التسجيل";
    };
    readonly 'voice.reviewAnnouncement': {
        readonly kind: "screen-reader";
        readonly text: "{text}، راجع النص قبل الإرسال.";
    };
    readonly 'voice.tenLeft': {
        readonly kind: "help";
        readonly text: "تبقّت 10 ثوانٍ";
    };
    readonly 'voice.endedAtMinute': {
        readonly kind: "help";
        readonly text: "انتهى التسجيل بعد دقيقة.";
    };
    readonly 'voice.heardNothing': {
        readonly kind: "error";
        readonly text: "لم يُلتقط صوت واضح. حاول مرة أخرى.";
    };
    readonly 'voice.permission': {
        readonly kind: "error";
        readonly text: "لا يملك مايكرو إذن استخدام الميكروفون. فعّله من إعدادات المتصفح.";
    };
    readonly 'voice.unsupported': {
        readonly kind: "error";
        readonly text: "التسجيل غير متاح في هذا المتصفح. اكتب طلبك.";
    };
    readonly 'voice.pressToRecord': {
        readonly kind: "help";
        readonly text: "اضغط الميكروفون للتسجيل.";
    };
    readonly 'ask.voiceHint': {
        readonly kind: "sentence";
        readonly text: "للتسجيل مباشرةً، اضغط مطولاً على شعار مايكرو.";
    };
    readonly 'voice.started': {
        readonly kind: "screen-reader";
        readonly text: "بدأ التسجيل";
    };
    readonly 'voice.ended': {
        readonly kind: "screen-reader";
        readonly text: "انتهى التسجيل. راجع النص قبل الإرسال.";
    };
    readonly 'voice.moment': {
        readonly kind: "badge";
        readonly text: "جارٍ المعالجة…";
    };
    readonly 'voice.cancel': {
        readonly kind: "button";
        readonly text: "ألغِ التسجيل";
    };
    readonly 'voice.converting': {
        readonly kind: "help";
        readonly text: "جارٍ تحويل الصوت إلى نص…";
    };
    readonly 'voice.convertingLate': {
        readonly kind: "help";
        readonly text: "ما زال التحويل جارياً…";
    };
    readonly 'voice.convertFailed': {
        readonly kind: "error";
        readonly text: "تعذّر تحويل تسجيلك إلى نص. التسجيل محفوظ على هاتفك.";
    };
    readonly 'voice.savedOffline': {
        readonly kind: "sentence";
        readonly text: "تسجيلك محفوظ على هاتفك، ومدته {time}. حوّله إلى نص حين يعود الإنترنت.";
    };
    readonly 'voice.savedLine': {
        readonly kind: "sentence";
        readonly text: "لديك تسجيل لم يصبح نصاً، مدته {time}.";
    };
    readonly 'voice.convert': {
        readonly kind: "button";
        readonly text: "حوّله إلى نص";
    };
    readonly 'voice.remove': {
        readonly kind: "button";
        readonly text: "احذف التسجيل";
    };
    readonly 'title.voiceInput': {
        readonly kind: "title";
        readonly text: "الإدخال الصوتي";
    };
    readonly 'title.microLogo': {
        readonly kind: "title";
        readonly text: "حركة الشعار";
    };
    readonly 'lab.h.microLogo': {
        readonly kind: "title";
        readonly text: "شعار مايكرو المتحرك";
    };
    readonly 'title.logoFirst': {
        readonly kind: "title";
        readonly text: "حركة أول دخول";
    };
    readonly 'lab.h.logoFirst': {
        readonly kind: "title";
        readonly text: "شعار أول دخول";
    };
    readonly 'microLogo.askButton': {
        readonly kind: "button";
        readonly text: "اسأل مايكرو";
    };
    readonly 'microLogo.atLabel': {
        readonly kind: "help";
        readonly text: "اللحظة بالميلي ثانية";
    };
    readonly 'microLogo.pinned': {
        readonly kind: "button";
        readonly text: "مثبّت";
    };
    readonly 'microLogo.playLive': {
        readonly kind: "button";
        readonly text: "حرّر التثبيت";
    };
    readonly 'microLogo.reduced': {
        readonly kind: "button";
        readonly text: "تقليل الحركة";
    };
    readonly 'microLogo.unread': {
        readonly kind: "button";
        readonly text: "نقطة غير مقروء";
    };
    readonly 'microLogo.splash': {
        readonly kind: "button";
        readonly text: "صورة البدء";
    };
    readonly 'microLogo.replay': {
        readonly kind: "button";
        readonly text: "أعد الحركة";
    };
    readonly 'microLogo.restLockup': {
        readonly kind: "caption";
        readonly text: "ساكن: الرمز والاسم";
    };
    readonly 'microLogo.restSymbol': {
        readonly kind: "caption";
        readonly text: "ساكن: الرمز وحده";
    };
    readonly 'microLogo.restUnread': {
        readonly kind: "caption";
        readonly text: "ساكن: مع غير مقروء";
    };
    readonly 'microLogo.pressHint': {
        readonly kind: "sentence";
        readonly text: "زر الشريط في المسرح يُضغط فعلاً: اضغطه واستمر لترى press.";
    };
    readonly 'microLogo.pressAndHold': {
        readonly kind: "button";
        readonly text: "اضغط زر الشريط";
    };
    readonly 'lab.h.voiceInput': {
        readonly kind: "title";
        readonly text: "تسجيل صوتي";
    };
    readonly 'lab.voiceInputHint': {
        readonly kind: "help";
        readonly text: "اضغط الميكروفون للتسجيل، ثم راجع النص.";
    };
    readonly 'slide.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، اسحب أو اضغط مطولاً للتأكيد";
    };
    readonly 'slide.confirmCaption': {
        readonly kind: "help";
        readonly text: "يؤدي هذا الزر وظيفة السحب نفسها.";
    };
    readonly 'slide.confirmValue': {
        readonly kind: "button";
        readonly text: "تأكيد الخطوة";
    };
    readonly 'slide.delivered': {
        readonly kind: "button";
        readonly text: "اسحب: تمّ التسليم";
    };
    readonly 'title.slideToConfirm': {
        readonly kind: "title";
        readonly text: "شريط السحب للتأكيد";
    };
    readonly 'lab.h.slideToConfirm': {
        readonly kind: "title";
        readonly text: "تأكيد بالسحب للسائق";
    };
    readonly 'lab.slideToConfirmHint': {
        readonly kind: "help";
        readonly text: "خطوة السائق التي تغيّر حالة المهمة.";
    };
    readonly 'tier.addRow': {
        readonly kind: "button";
        readonly text: "أضف شريحة";
    };
    readonly 'tier.addFirst': {
        readonly kind: "button";
        readonly text: "أضف أول شريحة";
    };
    readonly 'tier.saveRow': {
        readonly kind: "button";
        readonly text: "احفظ الشريحة";
    };
    readonly 'tier.deleteRow': {
        readonly kind: "button";
        readonly text: "احذف الشريحة";
    };
    readonly 'tier.editRow': {
        readonly kind: "title";
        readonly text: "عدّل الشريحة";
    };
    readonly 'tier.from': {
        readonly kind: "badge";
        readonly text: "من كمية";
    };
    readonly 'tier.to': {
        readonly kind: "badge";
        readonly text: "إلى كمية";
    };
    readonly 'tier.price': {
        readonly kind: "title";
        readonly text: "سعر الوحدة";
    };
    readonly 'tier.upTo': {
        readonly kind: "badge";
        readonly text: "فما فوق";
    };
    readonly 'tier.range': {
        readonly kind: "title";
        readonly text: "{from} إلى {to}";
    };
    readonly 'tier.rangeUp': {
        readonly kind: "title";
        readonly text: "{from} فما فوق";
    };
    readonly 'tier.srRange': {
        readonly kind: "screen-reader";
        readonly text: "من {from} إلى {to}";
    };
    readonly 'tier.srRangeUp': {
        readonly kind: "screen-reader";
        readonly text: "من {from} فما فوق";
    };
    readonly 'tier.srRow': {
        readonly kind: "screen-reader";
        readonly text: "{range}، {price}";
    };
    readonly 'tier.errorBelow': {
        readonly kind: "error";
        readonly text: "أدخل كمية أكبر من {min}";
    };
    readonly 'tier.errorNeedEnd': {
        readonly kind: "error";
        readonly text: "أدخل نهاية هذه الشريحة";
    };
    readonly 'tier.fromRow': {
        readonly kind: "title";
        readonly text: "من {from} {unit}";
    };
    readonly 'tier.priceOfUnit': {
        readonly kind: "badge";
        readonly text: "سعر {unit}";
    };
    readonly 'tier.priceOfArticle': {
        readonly kind: "badge";
        readonly text: "سعر ال{unit}";
    };
    readonly 'tier.firstFromCaption': {
        readonly kind: "help";
        readonly text: "تبدأ من الحد الأدنى للطلب.";
    };
    readonly 'tier.errorNeedStart': {
        readonly kind: "error";
        readonly text: "أدخل كمية البداية";
    };
    readonly 'tier.errorAbovePrev': {
        readonly kind: "error";
        readonly text: "أدخل كمية أكبر من {n}.";
    };
    readonly 'tier.errorBelowNext': {
        readonly kind: "error";
        readonly text: "أدخل كمية أقل من {n}.";
    };
    readonly 'tier.errorPriceAbove': {
        readonly kind: "error";
        readonly text: "سعر الوحدة هنا يجب ألا يزيد عن {price}.";
    };
    readonly 'tier.minItemsHint': {
        readonly kind: "help";
        readonly text: "أضف {count} على الأقل.";
    };
    readonly 'tier.confirmTitle': {
        readonly kind: "title";
        readonly text: "حذف الشريحة";
    };
    readonly 'tier.confirmCaption': {
        readonly kind: "help";
        readonly text: "لا يمكن التراجع عن الحذف.";
    };
    readonly 'title.priceTierBuilder': {
        readonly kind: "title";
        readonly text: "شرائح السعر";
    };
    readonly 'lab.h.priceTierBuilder': {
        readonly kind: "title";
        readonly text: "شرائح سعر المنتج";
    };
    readonly 'lab.priceTierBuilderHint': {
        readonly kind: "help";
        readonly text: "أسعار تتغير مع الكمية المطلوبة.";
    };
    readonly 'title.keyValueList': {
        readonly kind: "title";
        readonly text: "قائمة المفتاح والقيمة";
    };
    readonly 'lab.h.keyValueList': {
        readonly kind: "title";
        readonly text: "تفاصيل داخل بئر";
    };
    readonly 'lab.keyValueListHint': {
        readonly kind: "help";
        readonly text: "تفاصيل ثابتة: هاتف وعنوان ومبلغ.";
    };
    readonly 'title.dataTable': {
        readonly kind: "title";
        readonly text: "جدول البيانات";
    };
    readonly 'lab.h.dataTable': {
        readonly kind: "title";
        readonly text: "شرائح بجدول";
    };
    readonly 'lab.dataTableHint': {
        readonly kind: "help";
        readonly text: "جدول ثابت: شرائح السعر، والعمود الأول يثبت.";
    };
    readonly 'title.disclosure': {
        readonly kind: "title";
        readonly text: "الموسّع";
    };
    readonly 'lab.h.disclosure': {
        readonly kind: "title";
        readonly text: "تفاصيل مخفية بزر";
    };
    readonly 'lab.disclosureHint': {
        readonly kind: "help";
        readonly text: "عنوان يوسّع محتوى ثانويًا ويطويه.";
    };
    readonly 'activity.fullLog': {
        readonly kind: "title";
        readonly text: "السجل كاملاً";
    };
    readonly 'title.activityLog': {
        readonly kind: "title";
        readonly text: "سجل الأحداث";
    };
    readonly 'lab.h.activityLog': {
        readonly kind: "title";
        readonly text: "سجل الكائن";
    };
    readonly 'lab.activityLogHint': {
        readonly kind: "help";
        readonly text: "أحدث خمسة أحداث، والباقي بالموسّع.";
    };
    readonly 'linked.section': {
        readonly kind: "title";
        readonly text: "مرتبط بـ";
    };
    readonly 'linked.add': {
        readonly kind: "button";
        readonly text: "إضافة ارتباط";
    };
    readonly 'linked.unlink': {
        readonly kind: "button";
        readonly text: "إلغاء الارتباط";
    };
    readonly 'linked.types': {
        readonly kind: "title";
        readonly text: "النوع";
    };
    readonly 'linked.nothing': {
        readonly kind: "empty";
        readonly text: "لا توجد عناصر مطابقة.";
    };
    readonly 'linked.linked': {
        readonly kind: "badge";
        readonly text: "مرتبط";
    };
    readonly 'title.linkedObjects': {
        readonly kind: "title";
        readonly text: "الكائنات المرتبطة";
    };
    readonly 'lab.h.linkedObjects': {
        readonly kind: "title";
        readonly text: "ربط الكائنات";
    };
    readonly 'lab.linkedObjectsHint': {
        readonly kind: "help";
        readonly text: "رقائق داخل البطاقة، وصفوف وزر ربط بالورقة.";
    };
    readonly 'lab.linkedDetail': {
        readonly kind: "title";
        readonly text: "تفاصيل الكائن";
    };
    readonly 'errorState.offline': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل الصفحة. انقطع الاتصال بالإنترنت.";
    };
    readonly 'errorState.later': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل الصفحة. حاول بعد قليل.";
    };
    readonly 'errorState.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    readonly 'errorState.updateFailed': {
        readonly kind: "error";
        readonly text: "تعذّر التحديث";
    };
    readonly 'title.errorState': {
        readonly kind: "title";
        readonly text: "حالة الفشل";
    };
    readonly 'lab.h.errorState': {
        readonly kind: "title";
        readonly text: "فشل تحميل المحتوى";
    };
    readonly 'lab.errorStateHint': {
        readonly kind: "help";
        readonly text: "جملة وزر إعادة، أو شريط فوق بيانات سابقة.";
    };
    readonly 'permissionNotice.sentence': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع.";
    };
    readonly 'title.permissionNotice': {
        readonly kind: "title";
        readonly text: "إشعار الصلاحيات";
    };
    readonly 'lab.h.permissionNotice': {
        readonly kind: "title";
        readonly text: "محتوى خارج الصلاحية";
    };
    readonly 'lab.permissionNoticeHint': {
        readonly kind: "help";
        readonly text: "بئر بأيقونة مقفلة وجملة، بلا زر.";
    };
    readonly 'lab.permissionDriver': {
        readonly kind: "help";
        readonly text: "المالية خارج صلاحيات دورك.";
    };
    readonly 'title.objectSheet': {
        readonly kind: "title";
        readonly text: "تفاصيل الكائن";
    };
    readonly 'lab.h.objectSheet': {
        readonly kind: "title";
        readonly text: "ورقة الكائن";
    };
    readonly 'lab.objectSheetHint': {
        readonly kind: "help";
        readonly text: "الرأس والأجزاء والخطوة التالية بحالاتها.";
    };
    readonly 'lab.objectSheetMore': {
        readonly kind: "button";
        readonly text: "خيارات الكائن";
    };
    readonly 'lab.objectSheetNext': {
        readonly kind: "button";
        readonly text: "أكمل الطلب";
    };
    readonly 'lab.objectSheetEdit': {
        readonly kind: "button";
        readonly text: "تعديل الطلب";
    };
    readonly 'lab.objectSheetDelete': {
        readonly kind: "button";
        readonly text: "حذف الطلب";
    };
    readonly 'confirm.deleteOrderTitle': {
        readonly kind: "title";
        readonly text: "حذف الطلب؟";
    };
    readonly 'toast.orderCompleted': {
        readonly kind: "success";
        readonly text: "اكتمل الطلب";
    };
    readonly 'toast.orderDeleted': {
        readonly kind: "success";
        readonly text: "حُذف الطلب";
    };
    readonly 'state.error': {
        readonly kind: "badge";
        readonly text: "خطأ";
    };
    readonly 'state.locked': {
        readonly kind: "badge";
        readonly text: "مقفل";
    };
    readonly 'googleSlot.error': {
        readonly kind: "error";
        readonly text: "تعذّر تسجيل الدخول. حاول مرة أخرى.";
    };
    readonly 'title.googleSlot': {
        readonly kind: "title";
        readonly text: "خانة دخول Google";
    };
    readonly 'lab.h.googleSlot': {
        readonly kind: "title";
        readonly text: "دخول Google";
    };
    readonly 'lab.googleSlotHint': {
        readonly kind: "help";
        readonly text: "حاوية زر Google وحدها، وهيكل ثم سطر خطأ.";
    };
    readonly 'lab.googleSlotBar': {
        readonly kind: "badge";
        readonly text: "وضع الشريط";
    };
    readonly 'a.today': {
        readonly kind: "title";
        readonly text: "اليوم";
    };
    readonly 'l.age_day1': {
        readonly kind: "help";
        readonly text: "منذ يوم";
    };
    readonly 'l.age_day2': {
        readonly kind: "help";
        readonly text: "منذ يومين";
    };
    readonly 'l.age_days': {
        readonly kind: "help";
        readonly text: "منذ {n} أيام";
    };
    readonly 'l.age_days_many': {
        readonly kind: "help";
        readonly text: "منذ {n} يوماً";
    };
    readonly 'l.age_week2': {
        readonly kind: "help";
        readonly text: "منذ أسبوعين";
    };
    readonly 'l.age_weeks': {
        readonly kind: "help";
        readonly text: "منذ {n} أسابيع";
    };
    readonly 'l.age_month1': {
        readonly kind: "help";
        readonly text: "منذ شهر";
    };
    readonly 'l.age_month2': {
        readonly kind: "help";
        readonly text: "منذ شهرين";
    };
    readonly 'l.age_months': {
        readonly kind: "help";
        readonly text: "منذ {n} أشهر";
    };
    readonly 'l.age_months_many': {
        readonly kind: "help";
        readonly text: "منذ {n} شهراً";
    };
    readonly 'lab.money79zTitle': {
        readonly kind: "title";
        readonly text: "79ز: الشكل الواحد";
    };
    readonly 'lab.money85Title': {
        readonly kind: "title";
        readonly text: "ألوان المال";
    };
    readonly 'lab.money85Loss': {
        readonly kind: "badge";
        readonly text: "خسارة";
    };
    readonly 'lab.money85Below': {
        readonly kind: "badge";
        readonly text: "تحت الصفر";
    };
    readonly 'beforeAfter.idle': {
        readonly kind: "sentence";
        readonly text: "لا توجد تغييرات بعد.";
    };
    readonly 'beforeAfter.belowZero': {
        readonly kind: "badge";
        readonly text: "سالب";
    };
    readonly 'beforeAfter.was': {
        readonly kind: "caption";
        readonly text: "كان";
    };
    readonly 'beforeAfter.now': {
        readonly kind: "caption";
        readonly text: "صار";
    };
    readonly 'gallery.new': {
        readonly kind: "badge";
        readonly text: "جديدة";
    };
    readonly 'gallery.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوضة";
    };
    readonly 'gallery.photo': {
        readonly kind: "caption";
        readonly text: "صورة {n}";
    };
    readonly 'gallery.reject': {
        readonly kind: "button";
        readonly text: "ارفضها";
    };
    readonly 'gallery.restore': {
        readonly kind: "button";
        readonly text: "أعدها";
    };
    readonly 'gallery.srReject': {
        readonly kind: "screen-reader";
        readonly text: "ارفض الصورة {n}";
    };
    readonly 'gallery.srRestore': {
        readonly kind: "screen-reader";
        readonly text: "أعد الصورة {n}";
    };
    readonly 'gallery.srOpen': {
        readonly kind: "screen-reader";
        readonly text: "كبّر الصورة {n}";
    };
    readonly 'datePicker.format': {
        readonly kind: "error";
        readonly text: "اكتب التاريخ هكذا: 31/12/2029";
    };
    readonly 'datePicker.beforeMin': {
        readonly kind: "error";
        readonly text: "اختر تاريخاً بعد {min}";
    };
    readonly 'datePicker.afterMax': {
        readonly kind: "error";
        readonly text: "اختر تاريخاً قبل {max}";
    };
    readonly 'datePicker.openCalendar': {
        readonly kind: "screen-reader";
        readonly text: "{label}، افتح التقويم";
    };
    readonly 'frame.menu': {
        readonly kind: "screen-reader";
        readonly text: "القائمة";
    };
    readonly 'frame.menuCount': {
        readonly kind: "screen-reader";
        readonly text: "القائمة، {count} بانتظارك";
    };
    readonly 'frame.new': {
        readonly kind: "screen-reader";
        readonly text: "فيه جديد";
    };
    readonly 'frame.skip': {
        readonly kind: "button";
        readonly text: "انتقل إلى المحتوى";
    };
    readonly 'lab.money85Zero': {
        readonly kind: "badge";
        readonly text: "صفر باتجاه";
    };
    readonly 'lab.money85Hero': {
        readonly kind: "badge";
        readonly text: "مقاس 40";
    };
    readonly 'lab.money85Long': {
        readonly kind: "badge";
        readonly text: "رقم طويل";
    };
    readonly 'lab.moneyTitle': {
        readonly kind: "badge";
        readonly text: "مقاس العنوان";
    };
    readonly 'lab.money85Circles': {
        readonly kind: "badge";
        readonly text: "الدوائر الثلاث";
    };
    readonly 'lab.moneyUnitNone': {
        readonly kind: "help";
        readonly text: "بلا «د» — رأس اليوم";
    };
    readonly 'lab.moneyUnitSmall': {
        readonly kind: "help";
        readonly text: "«د» أصغر — سعر السوق الكبير";
    };
    readonly 'lab.periodCardRow': {
        readonly kind: "help";
        readonly text: "رأس البطاقة — الأسبوع الحالي";
    };
    readonly 'lab.periodCardFarRow': {
        readonly kind: "help";
        readonly text: "رأس البطاقة — قبل أسبوعين";
    };
    readonly 'lab.periodCardFarRowSub': {
        readonly kind: "help";
        readonly text: "قبل أسبوعين";
    };
    readonly 'lab.h.beforeAfter': {
        readonly kind: "title";
        readonly text: "جدول «بعد الحفظ»";
    };
    readonly 'lab.beforeAfterHint': {
        readonly kind: "help";
        readonly text: "ما الآن، ثم ما يصير بعد الحفظ.";
    };
    readonly 'lab.beforeAfterChanges': {
        readonly kind: "help";
        readonly text: "تغيّر الصندوقان";
    };
    readonly 'lab.beforeAfterBelow': {
        readonly kind: "help";
        readonly text: "عبور تحت الصفر";
    };
    readonly 'lab.beforeAfterIdle': {
        readonly kind: "help";
        readonly text: "لم يتغير شيء";
    };
    readonly 'lab.beforeAfterHidden': {
        readonly kind: "help";
        readonly text: "أرصدة مخفية";
    };
    readonly 'lab.metricMoneyNode': {
        readonly kind: "title";
        readonly text: "قيمة عقدة Money";
    };
    readonly 'lab.metricMoneyNodeLabel': {
        readonly kind: "caption";
        readonly text: "المجموع لديه";
    };
    readonly 'lab.reviewDirection': {
        readonly kind: "badge";
        readonly text: "مبلغ بمعنى";
    };
    readonly 'lab.money79zSep': {
        readonly kind: "badge";
        readonly text: "—";
    };
    readonly 'lab.tileContentHeight': {
        readonly kind: "title";
        readonly text: "ارتفاع المحتوى 79أ";
    };
    readonly 'lab.chipsKinds': {
        readonly kind: "title";
        readonly text: "الأنواع الثلاثة ف12";
    };
    readonly 'lab.filtersCounter': {
        readonly kind: "button";
        readonly text: "الفلاتر";
    };
    readonly 'lab.chipsOneLine': {
        readonly kind: "title";
        readonly text: "سطر واحد ف20";
    };
    readonly 'lab.chipsApplied': {
        readonly kind: "title";
        readonly text: "المطبقة، تُزال بضغطها";
    };
    readonly 'lab.tileAtCustomers': {
        readonly kind: "caption";
        readonly text: "عند 3 زبائن";
    };
    readonly 'lab.tileAtSuppliers': {
        readonly kind: "caption";
        readonly text: "عند 4 موردين";
    };
    readonly 'tile.actionBook': {
        readonly kind: "button";
        readonly text: "احجز توصيلاً";
    };
    readonly 'tile.actionBalances': {
        readonly kind: "button";
        readonly text: "مبالغ لدى السائقين";
    };
    readonly 'lab.tileActionAt3': {
        readonly kind: "caption";
        readonly text: "عند 3 سائقين";
    };
    readonly 'lab.tileActionAt14': {
        readonly kind: "caption";
        readonly text: "عند 14 سائقاً";
    };
    readonly 'lab.tileActionNothing': {
        readonly kind: "caption";
        readonly text: "لا شيء الآن";
    };
    readonly 'lab.tileActionLate': {
        readonly kind: "caption";
        readonly text: "متأخر";
    };
    readonly 'lab.tileActionLateHidden': {
        readonly kind: "caption";
        readonly text: "فيها متأخر";
    };
    readonly 'lab.h.tileAction': {
        readonly kind: "help";
        readonly text: "مربّعا التوصيل — layout=\"action\" وtone=\"anchor\"";
    };
    readonly 'lab.moneyTilesGrid': {
        readonly kind: "help";
        readonly text: "بطاقات المال 88 — «فلوسك» الأربع";
    };
    readonly 'lab.moneyTilesBalance': {
        readonly kind: "help";
        readonly text: "«رصيدك» — بلاطتان";
    };
    readonly 'lab.moneyTilesBelowZero': {
        readonly kind: "help";
        readonly text: "تحت الصفر — الشارة مكان الكلمة";
    };
    readonly 'lab.moneyTilesHidden': {
        readonly kind: "help";
        readonly text: "المبالغ مخفية — الدائرتان رماديتان بشكلهما";
    };
    readonly 'lab.moneyTilesUnknown': {
        readonly kind: "help";
        readonly text: "رصيد غير معروف — لا صفر";
    };
    readonly 'lab.moneyTilesZero': {
        readonly kind: "help";
        readonly text: "صفر معروف ولا أحد عليه لك";
    };
    readonly 'lab.moneyTilesLoading': {
        readonly kind: "help";
        readonly text: "تحميل — هيكل للمبلغ والاسم والأيقونة ظاهران";
    };
    readonly 'lab.moneyTilesBig': {
        readonly kind: "help";
        readonly text: "أرقام كبيرة — الشريط c";
    };
    readonly 'lab.moneyTilesEmpty': {
        readonly kind: "help";
        readonly text: "صندوق واحد (89) — مكان الثاني إطار متقطع";
    };
    readonly 'lab.fundsGhostWord': {
        readonly kind: "button";
        readonly text: "أضف الحساب";
    };
    readonly 'lab.fundsGhostSub': {
        readonly kind: "help";
        readonly text: "بنك أو محفظة";
    };
    readonly 'lab.moneyTilesNoOne': {
        readonly kind: "caption";
        readonly text: "لا أحد";
    };
    readonly 'lab.moneyTilesWriteBalance': {
        readonly kind: "caption";
        readonly text: "اكتب رصيدك";
    };
    readonly 'lab.moneyTilesUnsaved': {
        readonly kind: "caption";
        readonly text: "حركة لم تُحفظ";
    };
    readonly 'lab.muted': {
        readonly kind: "badge";
        readonly text: "مكتوم";
    };
    readonly 'lab.balance': {
        readonly kind: "badge";
        readonly text: "الرصيد";
    };
    readonly 'lab.fractionalQty': {
        readonly kind: "badge";
        readonly text: "كمية كسرية";
    };
    readonly 'lab.saveCycle': {
        readonly kind: "badge";
        readonly text: "دورة الحفظ";
    };
    readonly 'lab.kgUnit': {
        readonly kind: "badge";
        readonly text: "كغ";
    };
    readonly 'a.add_box': {
        readonly kind: "badge";
        readonly text: "إضافة صندوق";
    };
    readonly 'a.add_component': {
        readonly kind: "badge";
        readonly text: "إضافة مكوّن";
    };
    readonly 'a.add_prior': {
        readonly kind: "title";
        readonly text: "إضافة مستحق سابق";
    };
    readonly 'a.add_prior_payable': {
        readonly kind: "title";
        readonly text: "إضافة التزام سابق";
    };
    readonly 'a.add_product': {
        readonly kind: "badge";
        readonly text: "إضافة منتج";
    };
    readonly 'a.add_to_tracker': {
        readonly kind: "help";
        readonly text: "إضافة إلى متتبّع الطلبات";
    };
    readonly 'a.archive': {
        readonly kind: "badge";
        readonly text: "أرشفة";
    };
    readonly 'a.back': {
        readonly kind: "badge";
        readonly text: "رجوع";
    };
    readonly 'a.cancel': {
        readonly kind: "badge";
        readonly text: "إلغاء";
    };
    readonly 'a.collect_now': {
        readonly kind: "badge";
        readonly text: "تحصيل";
    };
    readonly 'a.confirm': {
        readonly kind: "badge";
        readonly text: "تأكيد";
    };
    readonly 'a.delete_line': {
        readonly kind: "badge";
        readonly text: "حذف البند";
    };
    readonly 'a.deliver': {
        readonly kind: "badge";
        readonly text: "تم التسليم";
    };
    readonly 'a.deliver_now': {
        readonly kind: "title";
        readonly text: "حفظ وتم التسليم";
    };
    readonly 'a.edit': {
        readonly kind: "badge";
        readonly text: "تعديل";
    };
    readonly 'a.hide_tracker': {
        readonly kind: "title";
        readonly text: "حذف من المتتبّع";
    };
    readonly 'a.later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    readonly 'a.merge': {
        readonly kind: "badge";
        readonly text: "دمج الصندوقين";
    };
    readonly 'a.new_operation': {
        readonly kind: "button";
        readonly text: "عملية جديدة";
    };
    readonly 'a.next': {
        readonly kind: "badge";
        readonly text: "التالي";
    };
    readonly 'a.ok': {
        readonly kind: "badge";
        readonly text: "حسناً";
    };
    readonly 'a.open_sale': {
        readonly kind: "badge";
        readonly text: "فتح الطلب";
    };
    readonly 'a.prepayment': {
        readonly kind: "badge";
        readonly text: "دفعة مقدمة";
    };
    readonly 'a.price_correction': {
        readonly kind: "badge";
        readonly text: "تصحيح السعر";
    };
    readonly 'a.return': {
        readonly kind: "badge";
        readonly text: "مرتجع";
    };
    readonly 'a.save': {
        readonly kind: "badge";
        readonly text: "حفظ";
    };
    readonly 'a.save_only': {
        readonly kind: "badge";
        readonly text: "حفظ فقط";
    };
    readonly 'a.show_more': {
        readonly kind: "badge";
        readonly text: "إظهار المزيد";
    };
    readonly 'a.split': {
        readonly kind: "badge";
        readonly text: "فصل الصندوقين";
    };
    readonly 'a.start': {
        readonly kind: "badge";
        readonly text: "ابدأ";
    };
    readonly 'a.start_recon': {
        readonly kind: "badge";
        readonly text: "ابدأ المطابقة";
    };
    readonly 'a.tomorrow': {
        readonly kind: "badge";
        readonly text: "غداً";
    };
    readonly 'a.unarchive': {
        readonly kind: "badge";
        readonly text: "إلغاء الأرشفة";
    };
    readonly 'a.undo_delivery': {
        readonly kind: "badge";
        readonly text: "إلغاء التسليم";
    };
    readonly 'a.view_all': {
        readonly kind: "badge";
        readonly text: "عرض الكل";
    };
    readonly ads: {
        readonly kind: "badge";
        readonly text: "إعلانات";
    };
    readonly 'c.biggest_expense': {
        readonly kind: "help";
        readonly text: "{category}: {amount} من أصل {total}";
    };
    readonly 'c.empty': {
        readonly kind: "help";
        readonly text: "سجّل أول عملية بيع، وستظهر مؤشراتك هنا";
    };
    readonly 'c.equipment': {
        readonly kind: "help";
        readonly text: "منها معدات بقيمة {amount}";
    };
    readonly 'c.materials_alert': {
        readonly kind: "error";
        readonly text: "مشتريات المواد في هذه الفترة {amount}، وقد تكفي لفترات قادمة";
    };
    readonly 'c.networth': {
        readonly kind: "help";
        readonly text: "إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك {amount}";
    };
    readonly 'c.networth_unknown': {
        readonly kind: "help";
        readonly text: "صافي قيمة المشروع: غير معروف حتى المطابقة";
    };
    readonly 'c.profit': {
        readonly kind: "title";
        readonly text: "صافي ربحك {amount}";
    };
    readonly 'c.ratio': {
        readonly kind: "error";
        readonly text: "من كل 10 دنانير مبيعات يتبقى لك {x} ربحاً. سحوباتك الشخصية {w}";
    };
    readonly 'c.title_biggest_expense': {
        readonly kind: "title";
        readonly text: "أكبر بند مصروف";
    };
    readonly 'c.title_ratio': {
        readonly kind: "badge";
        readonly text: "الربح والسحوبات";
    };
    readonly 'c.title_top_profit': {
        readonly kind: "badge";
        readonly text: "الأكثر ربحاً";
    };
    readonly 'c.title_top_sales': {
        readonly kind: "badge";
        readonly text: "الأكثر مبيعاً";
    };
    readonly 'c.top_profit': {
        readonly kind: "error";
        readonly text: "{product}: {amount} ربح متوقع ({per_unit} للوحدة) — حسب تكلفة منتجاتك";
    };
    readonly 'c.top_sales': {
        readonly kind: "help";
        readonly text: "{product}: {amount} ({qty} {unit})";
    };
    readonly 'c.withdrawals_only': {
        readonly kind: "title";
        readonly text: "سحوباتك الشخصية {w}";
    };
    readonly 'cal.weekday.0': {
        readonly kind: "badge";
        readonly text: "أحد";
    };
    readonly 'cal.weekday.1': {
        readonly kind: "badge";
        readonly text: "اثنين";
    };
    readonly 'cal.weekday.2': {
        readonly kind: "badge";
        readonly text: "ثلاثاء";
    };
    readonly 'cal.weekday.3': {
        readonly kind: "badge";
        readonly text: "أربعاء";
    };
    readonly 'cal.weekday.4': {
        readonly kind: "badge";
        readonly text: "خميس";
    };
    readonly 'cal.weekday.5': {
        readonly kind: "badge";
        readonly text: "جمعة";
    };
    readonly 'cal.weekday.6': {
        readonly kind: "badge";
        readonly text: "سبت";
    };
    readonly 'd.archive_product': {
        readonly kind: "help";
        readonly text: "سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر.";
    };
    readonly 'd.cancel_op': {
        readonly kind: "sentence";
        readonly text: "سيتم إلغاء هذه الحركة بحركة عكسية، وتبقى ظاهرة في السجل.";
    };
    readonly 'd.cancel_sale': {
        readonly kind: "badge";
        readonly text: "سيُلغى الطلب.";
    };
    readonly 'd.hide_tracker': {
        readonly kind: "sentence";
        readonly text: "سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي.";
    };
    readonly 'd.merge': {
        readonly kind: "help";
        readonly text: "سيصبح رصيد النقد {amount}.";
    };
    readonly 'd.price_hint': {
        readonly kind: "help";
        readonly text: "لتسجيل خصم، استخدم «لن يُحصَّل» أو «مرتجع»";
    };
    readonly 'd.recon_done': {
        readonly kind: "badge";
        readonly text: "الرصيد مطابق";
    };
    readonly 'd.recon_later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    readonly 'd.short_remaining': {
        readonly kind: "badge";
        readonly text: "المتبقي {amount}";
    };
    readonly 'd.undo_delivery': {
        readonly kind: "sentence";
        readonly text: "سيُلغى الإيراد ويعود الطلب «قادماً»، وتتحول المبالغ المحصَّلة إلى دفعات مقدمة. لن يتغير رصيد الصندوق.";
    };
    readonly 'd.writeoff_loan': {
        readonly kind: "help";
        readonly text: "سيُحتسب {amount} سحباً شخصياً.";
    };
    readonly 'd.writeoff_prior': {
        readonly kind: "help";
        readonly text: "سيُخصم {amount} من الرصيد الافتتاحي.";
    };
    readonly 'd.writeoff_sale': {
        readonly kind: "help";
        readonly text: "سيُخصم {amount} من إيراد الطلب.";
    };
    readonly 'e.empty_activity': {
        readonly kind: "error";
        readonly text: "لا توجد حركات في هذه الفترة";
    };
    readonly 'e.empty_orders_day': {
        readonly kind: "error";
        readonly text: "لا توجد طلبات في هذا اليوم";
    };
    readonly 'e.empty_payables': {
        readonly kind: "error";
        readonly text: "لا توجد التزامات عليك";
    };
    readonly 'e.empty_period': {
        readonly kind: "error";
        readonly text: "لا توجد بيانات لهذه الفترة";
    };
    readonly 'e.empty_products': {
        readonly kind: "error";
        readonly text: "لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع";
    };
    readonly 'e.empty_receivables': {
        readonly kind: "error";
        readonly text: "لا توجد مستحقات لك";
    };
    readonly 'e.empty_search': {
        readonly kind: "error";
        readonly text: "لا توجد نتائج";
    };
    readonly 'e.empty_tracker': {
        readonly kind: "error";
        readonly text: "لا توجد طلبات في المتتبّع";
    };
    readonly equipment: {
        readonly kind: "badge";
        readonly text: "معدات";
    };
    readonly 'f.account': {
        readonly kind: "badge";
        readonly text: "حساب";
    };
    readonly 'f.actual_date': {
        readonly kind: "title";
        readonly text: "تاريخ التسليم الفعلي";
    };
    readonly 'f.add_line': {
        readonly kind: "badge";
        readonly text: "إضافة منتج";
    };
    readonly 'f.amount': {
        readonly kind: "badge";
        readonly text: "المبلغ";
    };
    readonly 'f.box': {
        readonly kind: "badge";
        readonly text: "الصندوق";
    };
    readonly 'f.cash': {
        readonly kind: "badge";
        readonly text: "نقد";
    };
    readonly 'f.category': {
        readonly kind: "badge";
        readonly text: "التصنيف";
    };
    readonly 'f.component_cost': {
        readonly kind: "badge";
        readonly text: "التكلفة";
    };
    readonly 'f.component_name': {
        readonly kind: "badge";
        readonly text: "المكوّن";
    };
    readonly 'f.customer': {
        readonly kind: "badge";
        readonly text: "اسم الزبون";
    };
    readonly 'f.delivery_cost': {
        readonly kind: "badge";
        readonly text: "تكلفة التوصيل";
    };
    readonly 'f.final_price': {
        readonly kind: "badge";
        readonly text: "السعر النهائي";
    };
    readonly 'f.keep_amount': {
        readonly kind: "help";
        readonly text: "كم المبلغ الذي ستحتفظ به؟";
    };
    readonly 'f.lines': {
        readonly kind: "badge";
        readonly text: "البنود";
    };
    readonly 'f.name': {
        readonly kind: "badge";
        readonly text: "الاسم";
    };
    readonly 'f.no': {
        readonly kind: "badge";
        readonly text: "لا";
    };
    readonly 'f.note': {
        readonly kind: "badge";
        readonly text: "ملاحظة";
    };
    readonly 'f.paid_amount': {
        readonly kind: "badge";
        readonly text: "المبلغ المدفوع";
    };
    readonly 'f.pay_credit': {
        readonly kind: "badge";
        readonly text: "آجل";
    };
    readonly 'f.pay_full': {
        readonly kind: "badge";
        readonly text: "مدفوع بالكامل";
    };
    readonly 'f.pay_partial': {
        readonly kind: "badge";
        readonly text: "مدفوع جزئياً";
    };
    readonly 'f.personal_money': {
        readonly kind: "title";
        readonly text: "من مالي الشخصي";
    };
    readonly 'f.planned_date': {
        readonly kind: "title";
        readonly text: "تاريخ التسليم المخطط";
    };
    readonly 'f.prepayment_full': {
        readonly kind: "badge";
        readonly text: "المبلغ كاملاً";
    };
    readonly 'f.prepayment_part': {
        readonly kind: "badge";
        readonly text: "جزء";
    };
    readonly 'f.prepayment_q': {
        readonly kind: "title";
        readonly text: "هل استلمت دفعة؟";
    };
    readonly 'f.prior_payable': {
        readonly kind: "badge";
        readonly text: "التزام سابق";
    };
    readonly 'f.prior_receivable': {
        readonly kind: "badge";
        readonly text: "مستحق سابق";
    };
    readonly 'f.quantity': {
        readonly kind: "badge";
        readonly text: "الكمية";
    };
    readonly 'f.refund_later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    readonly 'f.refund_now': {
        readonly kind: "badge";
        readonly text: "تم الرد الآن";
    };
    readonly 'f.registered': {
        readonly kind: "badge";
        readonly text: "تاريخ التسجيل";
    };
    readonly 'f.sale_delivery': {
        readonly kind: "help";
        readonly text: "تكلفة التوصيل التي دفعتها";
    };
    readonly 'f.short_remain': {
        readonly kind: "badge";
        readonly text: "يبقى مستحقاً";
    };
    readonly 'f.short_writeoff': {
        readonly kind: "badge";
        readonly text: "لن يُحصَّل";
    };
    readonly 'f.source_borrowed': {
        readonly kind: "help";
        readonly text: "مبلغ مستدان من شخص";
    };
    readonly 'f.source_personal': {
        readonly kind: "title";
        readonly text: "من مالي الشخصي";
    };
    readonly 'f.supplier': {
        readonly kind: "badge";
        readonly text: "اسم المورد";
    };
    readonly 'f.track': {
        readonly kind: "help";
        readonly text: "إضافة إلى متتبّع الطلبات";
    };
    readonly 'f.unit_cost': {
        readonly kind: "badge";
        readonly text: "تكلفة الوحدة";
    };
    readonly 'f.unit_label': {
        readonly kind: "badge";
        readonly text: "الوحدة";
    };
    readonly 'f.unit_price': {
        readonly kind: "title";
        readonly text: "سعر البيع للوحدة";
    };
    readonly 'f.withdraw_loan': {
        readonly kind: "badge";
        readonly text: "سلفة لشخص";
    };
    readonly 'f.withdraw_personal': {
        readonly kind: "badge";
        readonly text: "سحب شخصي";
    };
    readonly gas: {
        readonly kind: "badge";
        readonly text: "غاز";
    };
    readonly 'l.archived': {
        readonly kind: "badge";
        readonly text: "مؤرشفة";
    };
    readonly 'l.cancelled_on': {
        readonly kind: "badge";
        readonly text: "أُلغيت {date}";
    };
    readonly 'l.cancelled_op': {
        readonly kind: "badge";
        readonly text: "ملغاة";
    };
    readonly 'l.currency': {
        readonly kind: "badge";
        readonly text: "د";
    };
    readonly 'l.delivery_part': {
        readonly kind: "title";
        readonly text: "منها توصيل {amount}";
    };
    readonly 'l.edited': {
        readonly kind: "badge";
        readonly text: "معدَّلة";
    };
    readonly 'l.expected_profit': {
        readonly kind: "badge";
        readonly text: "ربح متوقع";
    };
    readonly 'l.incomplete': {
        readonly kind: "title";
        readonly text: "بيانات غير مكتملة";
    };
    readonly 'l.kind_customer_refund': {
        readonly kind: "badge";
        readonly text: "مبلغ يُرد لزبون";
    };
    readonly 'l.kind_sale_remainder': {
        readonly kind: "title";
        readonly text: "متبقٍ على طلب";
    };
    readonly 'l.kind_supplier': {
        readonly kind: "badge";
        readonly text: "مورد";
    };
    readonly 'l.last_edit': {
        readonly kind: "title";
        readonly text: "آخر تعديل {date}";
    };
    readonly 'l.line_only_this': {
        readonly kind: "help";
        readonly text: "التعديل لهذا الطلب فقط";
    };
    readonly 'l.no_name': {
        readonly kind: "badge";
        readonly text: "بدون اسم";
    };
    readonly 'l.paid_of': {
        readonly kind: "help";
        readonly text: "المدفوع {X} من {Y}";
    };
    readonly 'l.paid_only': {
        readonly kind: "badge";
        readonly text: "المدفوع {X}";
    };
    readonly 'l.previous_versions': {
        readonly kind: "badge";
        readonly text: "النسخ السابقة";
    };
    readonly 'l.prior_no_profit': {
        readonly kind: "help";
        readonly text: "لا يؤثر على ربح الفترة";
    };
    readonly 'l.reversal_of': {
        readonly kind: "title";
        readonly text: "تلغي حركة {date}";
    };
    readonly 'l.unit_cost_unknown': {
        readonly kind: "badge";
        readonly text: "غير معروفة";
    };
    readonly 'l.unknown_balance': {
        readonly kind: "help";
        readonly text: "غير معروف حتى المطابقة";
    };
    readonly 'l.unknown_balance_short': {
        readonly kind: "help";
        readonly text: "غير معروف";
    };
    readonly materials_packaging: {
        readonly kind: "badge";
        readonly text: "مواد وتغليف";
    };
    readonly 'op.cancel_sale': {
        readonly kind: "badge";
        readonly text: "إلغاء طلب";
    };
    readonly 'op.collect': {
        readonly kind: "badge";
        readonly text: "تحصيل";
    };
    readonly 'op.collect_pay': {
        readonly kind: "title";
        readonly text: "تحصيل أو سداد";
    };
    readonly 'op.deliver': {
        readonly kind: "badge";
        readonly text: "تسليم";
    };
    readonly 'op.deposit': {
        readonly kind: "badge";
        readonly text: "إيداع";
    };
    readonly 'op.expense': {
        readonly kind: "title";
        readonly text: "مصروف أو شراء";
    };
    readonly 'op.owner': {
        readonly kind: "help";
        readonly text: "إيداع أو سحب شخصي";
    };
    readonly 'op.pay': {
        readonly kind: "badge";
        readonly text: "سداد";
    };
    readonly 'op.reconcile': {
        readonly kind: "badge";
        readonly text: "مطابقة الرصيد";
    };
    readonly 'op.sale': {
        readonly kind: "title";
        readonly text: "بيع أو طلب";
    };
    readonly 'op.transfer': {
        readonly kind: "badge";
        readonly text: "تحويل";
    };
    readonly 'op.withdraw': {
        readonly kind: "badge";
        readonly text: "سحب";
    };
    readonly other: {
        readonly kind: "badge";
        readonly text: "أخرى";
    };
    readonly 'qa.collect_pay': {
        readonly kind: "button";
        readonly text: "تحصيل أو سداد";
    };
    readonly 'qa.expense': {
        readonly kind: "button";
        readonly text: "مصروف";
    };
    readonly 'qa.owner': {
        readonly kind: "button";
        readonly text: "إيداع وسحب";
    };
    readonly 'qa.sale': {
        readonly kind: "button";
        readonly text: "بيع";
    };
    readonly 'qa.more': {
        readonly kind: "button";
        readonly text: "المزيد";
    };
    readonly 'qa.all_operations': {
        readonly kind: "title";
        readonly text: "كل العمليات";
    };
    readonly 'qa.all_operations_count': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {count}";
    };
    readonly 'qa.all_categories': {
        readonly kind: "title";
        readonly text: "كل الأقسام";
    };
    readonly 'qa.all_categories_count': {
        readonly kind: "screen-reader";
        readonly text: "كل الأقسام، {count}";
    };
    readonly 'r.absence_intro': {
        readonly kind: "error";
        readonly text: "مرّ {days} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.";
    };
    readonly 'r.all_places': {
        readonly kind: "help";
        readonly text: "هل راجعت كل الصناديق والحسابات؟";
    };
    readonly 'r.cancelled': {
        readonly kind: "badge";
        readonly text: "أُلغي";
    };
    readonly 'r.diff_less': {
        readonly kind: "title";
        readonly text: "يوجد نقص {amount}";
    };
    readonly 'r.diff_more': {
        readonly kind: "title";
        readonly text: "توجد زيادة {amount}";
    };
    readonly 'r.finish': {
        readonly kind: "badge";
        readonly text: "إنهاء";
    };
    readonly 'r.found': {
        readonly kind: "badge";
        readonly text: "الموجود";
    };
    readonly 'r.less.expense': {
        readonly kind: "help";
        readonly text: "هل دفعت مصروفاً لم تسجّله؟";
    };
    readonly 'r.less.lend': {
        readonly kind: "help";
        readonly text: "هل أعطيت سلفة لأحد؟";
    };
    readonly 'r.less.pay': {
        readonly kind: "title";
        readonly text: "هل سددت التزاماً؟";
    };
    readonly 'r.less.withdraw': {
        readonly kind: "help";
        readonly text: "هل سحبت مبلغاً لنفسك؟";
    };
    readonly 'r.match': {
        readonly kind: "badge";
        readonly text: "مطابق";
    };
    readonly 'r.mismatch': {
        readonly kind: "help";
        readonly text: "غير مطابق: كم الموجود؟";
    };
    readonly 'r.mismatch_short': {
        readonly kind: "badge";
        readonly text: "غير مطابق";
    };
    readonly 'r.more.borrow': {
        readonly kind: "help";
        readonly text: "هل استدنت مبلغاً من أحد؟";
    };
    readonly 'r.more.collect': {
        readonly kind: "help";
        readonly text: "هل حصّلت مبلغاً من أحد؟";
    };
    readonly 'r.more.deposit': {
        readonly kind: "help";
        readonly text: "هل أودعت من مالك الشخصي؟";
    };
    readonly 'r.more.sale': {
        readonly kind: "help";
        readonly text: "هل بعت شيئاً لم تسجّله؟";
    };
    readonly 'r.prompt': {
        readonly kind: "help";
        readonly text: "رصيدك المسجَّل {total} ({breakdown}). هل يطابق الموجود فعلاً؟";
    };
    readonly 'r.prompt_single': {
        readonly kind: "help";
        readonly text: "رصيدك المسجَّل {total}. هل يطابق الموجود فعلاً؟";
    };
    readonly 'r.recorded': {
        readonly kind: "badge";
        readonly text: "المسجَّل";
    };
    readonly 'r.settled': {
        readonly kind: "title";
        readonly text: "حُصِّل أو سُدِّد";
    };
    readonly 'r.still_open': {
        readonly kind: "title";
        readonly text: "ما زال قائماً";
    };
    readonly 'r.unexplained_less': {
        readonly kind: "help";
        readonly text: "يوجد نقص {amount} غير مفسَّر";
    };
    readonly 'r.unexplained_more': {
        readonly kind: "help";
        readonly text: "توجد زيادة {amount} غير مفسَّرة";
    };
    readonly rent: {
        readonly kind: "badge";
        readonly text: "إيجار";
    };
    readonly 'rep.deposits': {
        readonly kind: "badge";
        readonly text: "الإيداعات الشخصية";
    };
    readonly 'rep.expenses': {
        readonly kind: "badge";
        readonly text: "المصاريف";
    };
    readonly 'rep.expenses_by_category': {
        readonly kind: "title";
        readonly text: "المصاريف حسب التصنيف";
    };
    readonly 'rep.have': {
        readonly kind: "badge";
        readonly text: "ما لديك";
    };
    readonly 'rep.income': {
        readonly kind: "badge";
        readonly text: "قائمة الدخل";
    };
    readonly 'rep.income_open': {
        readonly kind: "badge";
        readonly text: "قائمة الدخل";
    };
    readonly 'rep.net_profit': {
        readonly kind: "badge";
        readonly text: "صافي الربح";
    };
    readonly 'rep.net_sales': {
        readonly kind: "badge";
        readonly text: "صافي المبيعات";
    };
    readonly 'rep.networth': {
        readonly kind: "title";
        readonly text: "صافي قيمة المشروع";
    };
    readonly 'rep.opening': {
        readonly kind: "badge";
        readonly text: "الرصيد الافتتاحي";
    };
    readonly 'rep.owe': {
        readonly kind: "badge";
        readonly text: "ما عليك";
    };
    readonly 'rep.position': {
        readonly kind: "badge";
        readonly text: "المركز المالي";
    };
    readonly 'rep.profit_since': {
        readonly kind: "help";
        readonly text: "صافي الربح منذ البداية";
    };
    readonly 'rep.returns': {
        readonly kind: "badge";
        readonly text: "المرتجعات والخصومات";
    };
    readonly 'rep.sales': {
        readonly kind: "badge";
        readonly text: "المبيعات";
    };
    readonly 'rep.sources': {
        readonly kind: "title";
        readonly text: "مصادر صافي القيمة";
    };
    readonly 'rep.unexplained': {
        readonly kind: "title";
        readonly text: "الفرق غير المفسَّر";
    };
    readonly 'rep.withdrawals': {
        readonly kind: "badge";
        readonly text: "السحوبات الشخصية";
    };
    readonly 's.activity': {
        readonly kind: "badge";
        readonly text: "الحركات";
    };
    readonly 's.balance': {
        readonly kind: "badge";
        readonly text: "رصيدك {amount}";
    };
    readonly 's.balance_unknown': {
        readonly kind: "help";
        readonly text: "رصيدك غير معروف حتى المطابقة";
    };
    readonly 's.balances': {
        readonly kind: "badge";
        readonly text: "المستحقات والالتزامات";
    };
    readonly 's.boxes': {
        readonly kind: "badge";
        readonly text: "الصناديق";
    };
    readonly 's.dashboard': {
        readonly kind: "badge";
        readonly text: "لوحة المؤشرات";
    };
    readonly 's.now': {
        readonly kind: "badge";
        readonly text: "مشروعي الآن";
    };
    readonly 's.overdue_orders': {
        readonly kind: "badge";
        readonly text: "الطلبات المتأخرة";
    };
    readonly 's.overdue_receivable': {
        readonly kind: "help";
        readonly text: "{name}: {amount} منذ {age}";
    };
    readonly 's.overdue_receivables': {
        readonly kind: "badge";
        readonly text: "مستحقات متأخرة";
    };
    readonly 's.payables': {
        readonly kind: "error";
        readonly text: "الالتزامات عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)";
    };
    readonly 's.payables_no_pre': {
        readonly kind: "title";
        readonly text: "الالتزامات عليك {amount}";
    };
    readonly 's.products': {
        readonly kind: "badge";
        readonly text: "منتجاتي";
    };
    readonly 's.quick_actions': {
        readonly kind: "badge";
        readonly text: "عمليات سريعة";
    };
    readonly 's.receivables': {
        readonly kind: "title";
        readonly text: "المستحقات لك {amount}";
    };
    readonly 's.sale_history': {
        readonly kind: "badge";
        readonly text: "السجل المالي";
    };
    readonly 's.today_orders': {
        readonly kind: "title";
        readonly text: "طلبات اليوم والغد";
    };
    readonly 's.tracker': {
        readonly kind: "badge";
        readonly text: "متتبّع الطلبات";
    };
    readonly sale_delivery: {
        readonly kind: "badge";
        readonly text: "توصيل طلب";
    };
    readonly 'sr.and': {
        readonly kind: "screen-reader";
        readonly text: "و";
    };
    readonly 'sr.collapse': {
        readonly kind: "screen-reader";
        readonly text: "طي";
    };
    readonly 'sr.dinar': {
        readonly kind: "screen-reader";
        readonly text: "دينار";
    };
    readonly 'sr.dinars': {
        readonly kind: "screen-reader";
        readonly text: "دنانير (للأعداد 3–10)";
    };
    readonly 'sr.unknownAmount': {
        readonly kind: "screen-reader";
        readonly text: "غير معروف";
    };
    readonly 'sr.expand': {
        readonly kind: "screen-reader";
        readonly text: "توسيع";
    };
    readonly 'sr.fils': {
        readonly kind: "screen-reader";
        readonly text: "فلس";
    };
    readonly 'sr.has_orders': {
        readonly kind: "screen-reader";
        readonly text: "يتضمن طلبات";
    };
    readonly 'sr.hidden_amount': {
        readonly kind: "screen-reader";
        readonly text: "المبلغ مخفي";
    };
    readonly 'sr.transfer': {
        readonly kind: "screen-reader";
        readonly text: "تحويل";
    };
    readonly 'sr.in': {
        readonly kind: "screen-reader";
        readonly text: "وارد";
    };
    readonly 'sr.month.1': {
        readonly kind: "screen-reader";
        readonly text: "كانون الثاني";
    };
    readonly 'sr.month.10': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الأول";
    };
    readonly 'sr.month.11': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الثاني";
    };
    readonly 'sr.month.12': {
        readonly kind: "screen-reader";
        readonly text: "كانون الأول";
    };
    readonly 'sr.month.2': {
        readonly kind: "screen-reader";
        readonly text: "شباط";
    };
    readonly 'sr.month.3': {
        readonly kind: "screen-reader";
        readonly text: "آذار";
    };
    readonly 'sr.month.4': {
        readonly kind: "screen-reader";
        readonly text: "نيسان";
    };
    readonly 'sr.month.5': {
        readonly kind: "screen-reader";
        readonly text: "أيار";
    };
    readonly 'sr.month.6': {
        readonly kind: "screen-reader";
        readonly text: "حزيران";
    };
    readonly 'sr.month.7': {
        readonly kind: "screen-reader";
        readonly text: "تموز";
    };
    readonly 'sr.month.8': {
        readonly kind: "screen-reader";
        readonly text: "آب";
    };
    readonly 'sr.month.9': {
        readonly kind: "screen-reader";
        readonly text: "أيلول";
    };
    readonly 'sr.next_month': {
        readonly kind: "screen-reader";
        readonly text: "الشهر التالي";
    };
    readonly 'sr.next_week': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع التالي";
    };
    readonly 'sr.out': {
        readonly kind: "screen-reader";
        readonly text: "صادر";
    };
    readonly 'sr.prev_month': {
        readonly kind: "screen-reader";
        readonly text: "الشهر السابق";
    };
    readonly 'sr.prev_week': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع السابق";
    };
    readonly 'sr.read_only': {
        readonly kind: "screen-reader";
        readonly text: "للقراءة فقط";
    };
    readonly 'sr.saved': {
        readonly kind: "screen-reader";
        readonly text: "حُفظ";
    };
    readonly 'sr.suggestions': {
        readonly kind: "screen-reader";
        readonly text: "{n} اقتراحات";
    };
    readonly 'sr.total': {
        readonly kind: "screen-reader";
        readonly text: "المجموع";
    };
    readonly 'sr.weekday.0': {
        readonly kind: "screen-reader";
        readonly text: "الأحد";
    };
    readonly 'sr.weekday.1': {
        readonly kind: "screen-reader";
        readonly text: "الاثنين";
    };
    readonly 'sr.weekday.2': {
        readonly kind: "screen-reader";
        readonly text: "الثلاثاء";
    };
    readonly 'sr.weekday.3': {
        readonly kind: "screen-reader";
        readonly text: "الأربعاء";
    };
    readonly 'sr.weekday.4': {
        readonly kind: "screen-reader";
        readonly text: "الخميس";
    };
    readonly 'sr.weekday.5': {
        readonly kind: "screen-reader";
        readonly text: "الجمعة";
    };
    readonly 'sr.weekday.6': {
        readonly kind: "screen-reader";
        readonly text: "السبت";
    };
    readonly 'st.cancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    readonly 'st.completed': {
        readonly kind: "badge";
        readonly text: "مكتمل";
    };
    readonly 'st.delivered_unpaid': {
        readonly kind: "help";
        readonly text: "بانتظار الدفع";
    };
    readonly 'st.overdue': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    readonly 'st.scheduled': {
        readonly kind: "badge";
        readonly text: "قادم";
    };
    readonly 't.all': {
        readonly kind: "badge";
        readonly text: "الكل";
    };
    readonly 't.archived_section': {
        readonly kind: "badge";
        readonly text: "المنتجات المؤرشفة";
    };
    readonly 't.boxes_q': {
        readonly kind: "title";
        readonly text: "كم صندوقاً تستخدم؟";
    };
    readonly 't.calendar': {
        readonly kind: "badge";
        readonly text: "تقويم";
    };
    readonly 't.cash_account': {
        readonly kind: "title";
        readonly text: "نقد + حساب";
    };
    readonly 't.cash_only': {
        readonly kind: "badge";
        readonly text: "نقد فقط";
    };
    readonly 't.collected_now': {
        readonly kind: "help";
        readonly text: "هل حصّلت مبلغاً الآن؟";
    };
    readonly 't.date_today': {
        readonly kind: "badge";
        readonly text: "التاريخ: اليوم";
    };
    readonly 't.date_value': {
        readonly kind: "badge";
        readonly text: "التاريخ: {date}";
    };
    readonly 't.description': {
        readonly kind: "badge";
        readonly text: "وصف نصي";
    };
    readonly 't.filter_period': {
        readonly kind: "badge";
        readonly text: "الفترة";
    };
    readonly 't.filter_type': {
        readonly kind: "badge";
        readonly text: "النوع";
    };
    readonly 't.from_to': {
        readonly kind: "help";
        readonly text: "من {from} إلى {to}";
    };
    readonly 't.line_search': {
        readonly kind: "help";
        readonly text: "اسم المنتج أو الوصف";
    };
    readonly 't.list': {
        readonly kind: "badge";
        readonly text: "قائمة";
    };
    readonly 't.new_order': {
        readonly kind: "badge";
        readonly text: "طلب جديد";
    };
    readonly 't.prepayments_group': {
        readonly kind: "help";
        readonly text: "الدفعات المقدمة لطلبات قادمة";
    };
    readonly 't.project_name': {
        readonly kind: "badge";
        readonly text: "اسم المشروع";
    };
    readonly 't.search': {
        readonly kind: "badge";
        readonly text: "بحث";
    };
    readonly 't.settings': {
        readonly kind: "badge";
        readonly text: "الإعدادات";
    };
    readonly 't.since_unit': {
        readonly kind: "badge";
        readonly text: "للوحدة";
    };
    readonly 't.split_amount': {
        readonly kind: "badge";
        readonly text: "مبلغ الحساب";
    };
    readonly 't.unknown_hint': {
        readonly kind: "help";
        readonly text: "يمكنك تحديده لاحقاً من المطابقة";
    };
    readonly 't.unknown_now': {
        readonly kind: "title";
        readonly text: "غير معروف حالياً";
    };
    readonly 'tab.finance': {
        readonly kind: "badge";
        readonly text: "المالية";
    };
    readonly 'tab.orders': {
        readonly kind: "badge";
        readonly text: "الطلبات";
    };
    readonly tools: {
        readonly kind: "badge";
        readonly text: "أدوات";
    };
    readonly transport: {
        readonly kind: "badge";
        readonly text: "تنقّل";
    };
    readonly utilities: {
        readonly kind: "badge";
        readonly text: "كهرباء ومياه";
    };
    readonly 'w.negative_box': {
        readonly kind: "error";
        readonly text: "الرصيد سالب، وقد توجد عملية غير مسجّلة.";
    };
    readonly 'title.notificationCenter': {
        readonly kind: "title";
        readonly text: "مركز الإشعارات";
    };
    readonly 'lab.h.notificationCenter': {
        readonly kind: "title";
        readonly text: "ورقة الإشعارات";
    };
    readonly 'lab.notificationCenterHint': {
        readonly kind: "help";
        readonly text: "الجرس يفتحها: مجموعتان مثبتتان، والنقطة تنطفئ بعد القراءة.";
    };
    readonly 'lab.orderRows': {
        readonly kind: "badge";
        readonly text: "صفوف الطلبات";
    };
    readonly 'lab.alertCards': {
        readonly kind: "badge";
        readonly text: "بطاقات مانج";
    };
    readonly 'r.prompt_prefix': {
        readonly kind: "sentence";
        readonly text: "رصيدك المسجَّل";
    };
    readonly 'r.prompt_suffix': {
        readonly kind: "sentence";
        readonly text: "هل يطابق الموجود فعلاً؟";
    };
    readonly 'lab.fullSheetOverlay': {
        readonly kind: "badge";
        readonly text: "بملء الشاشة";
    };
    readonly 'lab.fullSheetAnatomy': {
        readonly kind: "badge";
        readonly text: "تشريح الرأس";
    };
    readonly 'lab.fullSheetHint': {
        readonly kind: "help";
        readonly text: "«رجوع» أول زر في الرأس، والشاشة كلها للورقة.";
    };
    readonly 'lab.sheetNarrow': {
        readonly kind: "badge";
        readonly text: "ورقة ضيقة";
    };
    readonly 'title.guestShell': {
        readonly kind: "title";
        readonly text: "هيكل الزائر";
    };
    readonly 'lab.h.guestShell': {
        readonly kind: "title";
        readonly text: "شاشة الزائر";
    };
    readonly 'lab.guestShellHint': {
        readonly kind: "help";
        readonly text: "شريط الزائر: الرمز وحده، وحد مع التمرير.";
    };
    readonly 'lab.marketSearch': {
        readonly kind: "placeholder";
        readonly text: "ابحث في السوق";
    };
    readonly 'lab.marketCategories': {
        readonly kind: "badge";
        readonly text: "فئات السوق";
    };
    readonly 'toast.signInToSee': {
        readonly kind: "help";
        readonly text: "سجّل الدخول لرؤية السعر وطرق التواصل.";
    };
    readonly 'state.compact': {
        readonly kind: "badge";
        readonly text: "مختصر";
    };
    readonly 'fundLab.fromFund': {
        readonly kind: "badge";
        readonly text: "من الصندوق";
    };
    readonly 'fundLab.toFund': {
        readonly kind: "badge";
        readonly text: "إلى الصندوق";
    };
    readonly 'title.partyPicker': {
        readonly kind: "title";
        readonly text: "منتقي الطرف";
    };
    readonly 'lab.h.partyPicker': {
        readonly kind: "title";
        readonly text: "حقل اختيار الطرف";
    };
    readonly 'lab.partyPickerHint': {
        readonly kind: "help";
        readonly text: "الحقل يفتح ورقة البحث، والاختيار يغلقها.";
    };
    readonly 'title.datePicker': {
        readonly kind: "title";
        readonly text: "منتقي التاريخ";
    };
    readonly 'lab.h.datePicker': {
        readonly kind: "title";
        readonly text: "حقل تاريخ النموذج";
    };
    readonly 'lab.datePickerHint': {
        readonly kind: "help";
        readonly text: "التسمية تفتح ورقة الشهر، واختيار اليوم يغلقها.";
    };
    readonly 'title.monthGrid': {
        readonly kind: "title";
        readonly text: "شبكة الشهر";
    };
    readonly 'lab.h.monthGrid': {
        readonly kind: "title";
        readonly text: "تقويم الشهر";
    };
    readonly 'lab.monthGridHint': {
        readonly kind: "help";
        readonly text: "اختر يومًا، أو مدى في وضع المدى.";
    };
    readonly 'monthGrid.modeSingle': {
        readonly kind: "badge";
        readonly text: "اختيار يوم";
    };
    readonly 'monthGrid.modeRange': {
        readonly kind: "badge";
        readonly text: "اختيار مدى";
    };
    readonly 'monthGrid.modeView': {
        readonly kind: "badge";
        readonly text: "عرض فقط";
    };
    readonly 'monthGrid.squareOrders': {
        readonly kind: "badge";
        readonly text: "الطلبات بالمربعات";
    };
    readonly 'monthGrid.squareOrdersAway': {
        readonly kind: "badge";
        readonly text: "خارج الشهر";
    };
    readonly 'monthGrid.plainOrders': {
        readonly kind: "badge";
        readonly text: "طلبات سادة";
    };
    readonly 'monthGrid.plainView': {
        readonly kind: "badge";
        readonly text: "عرض سادة";
    };
    readonly 'monthGrid.collapsible': {
        readonly kind: "badge";
        readonly text: "قابل للطيّ";
    };
    readonly 'monthGrid.collapseP0': {
        readonly kind: "badge";
        readonly text: "تقدّم 0";
    };
    readonly 'monthGrid.collapsePHalf': {
        readonly kind: "badge";
        readonly text: "تقدّم ½";
    };
    readonly 'monthGrid.collapseP1': {
        readonly kind: "badge";
        readonly text: "تقدّم 1";
    };
    readonly 'monthGrid.collapseSweep': {
        readonly kind: "badge";
        readonly text: "اكتساح حي";
    };
    readonly 'monthGrid.tileStates': {
        readonly kind: "badge";
        readonly text: "مربعات الطلبات";
    };
    readonly 'monthGrid.tileTodaySelected': {
        readonly kind: "badge";
        readonly text: "اليوم والمختار";
    };
    readonly 'monthGrid.tileFold': {
        readonly kind: "badge";
        readonly text: "الشهر ينطوي";
    };
    readonly 'monthGrid.tileFoldHint': {
        readonly kind: "help";
        readonly text: "مرّر داخل الصندوق فينطوي الشهر لأسبوع اليوم المختار";
    };
    readonly 'state.monthTitle': {
        readonly kind: "badge";
        readonly text: "عنوان الشهر";
    };
    readonly 'lab.periodDayRow': {
        readonly kind: "badge";
        readonly text: "تنقّل يومي";
    };
    readonly 'lab.periodMonthOnlyRow': {
        readonly kind: "badge";
        readonly text: "شهر فقط";
    };
    readonly 'lab.h.money': {
        readonly kind: "title";
        readonly text: "شكل المبلغ ووحدته";
    };
    readonly 'lab.h.statusBadge': {
        readonly kind: "title";
        readonly text: "شارة الحالة";
    };
    readonly 'lab.h.entityMark': {
        readonly kind: "title";
        readonly text: "حرف الطرف";
    };
    readonly 'lab.h.button': {
        readonly kind: "title";
        readonly text: "الأزرار";
    };
    readonly 'lab.h.iconButton': {
        readonly kind: "title";
        readonly text: "زر أيقونة دائري";
    };
    readonly 'lab.h.textField': {
        readonly kind: "title";
        readonly text: "حقل سطر واحد";
    };
    readonly 'lab.h.segmentedControl': {
        readonly kind: "title";
        readonly text: "مبدّل خيارات قليلة";
    };
    readonly 'lab.h.filterChips': {
        readonly kind: "title";
        readonly text: "رقائق تصفية القائمة";
    };
    readonly 'lab.h.surface': {
        readonly kind: "title";
        readonly text: "بطاقة محتوى بيضاء";
    };
    readonly 'lab.h.well': {
        readonly kind: "title";
        readonly text: "معلومات داخل بطاقة";
    };
    readonly 'lab.h.section': {
        readonly kind: "title";
        readonly text: "عنوان قسم وقائمته";
    };
    readonly 'lab.h.hero': {
        readonly kind: "title";
        readonly text: "البطاقة الرئيسية";
    };
    readonly 'lab.h.sheet': {
        readonly kind: "title";
        readonly text: "الورقة المنبثقة";
    };
    readonly 'lab.h.actionBar': {
        readonly kind: "title";
        readonly text: "شريط الحفظ السفلي";
    };
    readonly 'lab.h.skeleton': {
        readonly kind: "title";
        readonly text: "هيكل التحميل";
    };
    readonly 'lab.h.emptyState': {
        readonly kind: "title";
        readonly text: "شكل القائمة الفارغة";
    };
    readonly 'lab.h.inlineBanner': {
        readonly kind: "title";
        readonly text: "شريط معلومة علوي";
    };
    readonly 'lab.h.toast': {
        readonly kind: "title";
        readonly text: "رسالة نجاح سريعة";
    };
    readonly 'lab.h.saveState': {
        readonly kind: "title";
        readonly text: "حالة الحفظ";
    };
    readonly 'lab.h.pageHeader': {
        readonly kind: "title";
        readonly text: "العنوان وزر الإنشاء";
    };
    readonly 'lab.h.tabBar': {
        readonly kind: "title";
        readonly text: "تبويبات أسفل الشاشة";
    };
    readonly 'lab.h.contextBar': {
        readonly kind: "title";
        readonly text: "الشريط العلوي الثابت";
    };
    readonly 'lab.h.projectSwitcher': {
        readonly kind: "title";
        readonly text: "مبدّل المشروع والدور";
    };
    readonly 'lab.h.notificationsButton': {
        readonly kind: "title";
        readonly text: "جرس الإشعارات";
    };
    readonly 'lab.h.askButton': {
        readonly kind: "title";
        readonly text: "زر المساعد مايكرو";
    };
    readonly 'lab.h.confirmSheet': {
        readonly kind: "title";
        readonly text: "ورقة تأكيد الحذف";
    };
    readonly 'title.sidePanel': {
        readonly kind: "title";
        readonly text: "اللوحة الجانبية";
    };
    readonly 'title.adminFrame': {
        readonly kind: "title";
        readonly text: "الإطار";
    };
    readonly 'title.splitView': {
        readonly kind: "title";
        readonly text: "القائمة والعنصر";
    };
    readonly 'lab.h.sidePanel': {
        readonly kind: "title";
        readonly text: "لوحة الحساب الجانبية";
    };
    readonly 'lab.h.adminFrame': {
        readonly kind: "title";
        readonly text: "إطار لوحة الإدارة";
    };
    readonly 'lab.h.splitView': {
        readonly kind: "title";
        readonly text: "العرض المقسوم";
    };
    readonly 'lab.adminFrameHint': {
        readonly kind: "sentence";
        readonly text: "على الهاتف: زر القائمة واسم الصفحة وزر البحث. ومن 1024: القائمة الثابتة والشريط العلوي.";
    };
    readonly 'account.myProjects': {
        readonly kind: "title";
        readonly text: "مشاريعي وأعمالي";
    };
    readonly 'account.settingsProject': {
        readonly kind: "badge";
        readonly text: "إعدادات المشروع";
    };
    readonly 'account.settingsApp': {
        readonly kind: "badge";
        readonly text: "إعدادات التطبيق";
    };
    readonly 'account.settingsAccount': {
        readonly kind: "badge";
        readonly text: "إعدادات الحساب";
    };
    readonly 'account.help': {
        readonly kind: "badge";
        readonly text: "المساعدة";
    };
    readonly 'account.signOut': {
        readonly kind: "button";
        readonly text: "سجّل الخروج";
    };
    readonly 'account.notifications': {
        readonly kind: "badge";
        readonly text: "الإشعارات";
    };
    readonly 'account.notificationsOn': {
        readonly kind: "badge";
        readonly text: "مفعّلة";
    };
    readonly 'account.notificationsClosed': {
        readonly kind: "badge";
        readonly text: "متوقفة";
    };
    readonly 'account.hideAmountsHint': {
        readonly kind: "help";
        readonly text: "لا تظهر الأرقام المالية في التطبيق.";
    };
    readonly 'account.versionLine': {
        readonly kind: "help";
        readonly text: "مايكرو، الإصدار {version}";
    };
    readonly 'account.driverLine': {
        readonly kind: "help";
        readonly text: "السائق {number}";
    };
    readonly 'account.changePhoto': {
        readonly kind: "badge";
        readonly text: "غيّر الصورة";
    };
    readonly 'account.addPhoto': {
        readonly kind: "badge";
        readonly text: "أضف صورة";
    };
    readonly 'account.entryHint': {
        readonly kind: "screen-reader";
        readonly text: "افتح الحساب والإعدادات";
    };
    readonly 'account.otherInterface': {
        readonly kind: "badge";
        readonly text: "واجهة أخرى";
    };
    readonly 'account.subjectProject': {
        readonly kind: "badge";
        readonly text: "بصفتك مشروعًا";
    };
    readonly 'account.state.open': {
        readonly kind: "badge";
        readonly text: "مفتوح";
    };
    readonly 'account.state.noPhoto': {
        readonly kind: "badge";
        readonly text: "بلا صورة";
    };
    readonly 'account.state.driverRole': {
        readonly kind: "help";
        readonly text: "دور شخصي (سائق)";
    };
    readonly 'panel.tools': {
        readonly kind: "badge";
        readonly text: "أدواتي";
    };
    readonly 'panel.myInfo': {
        readonly kind: "badge";
        readonly text: "معلوماتي";
    };
    readonly 'panel.myInfoLine': {
        readonly kind: "help";
        readonly text: "الاسم، ورقم الهاتف، وصورتك";
    };
    readonly 'panel.myProjectsRoles': {
        readonly kind: "badge";
        readonly text: "مشاريعي وأعمالي";
    };
    readonly 'panel.myProjectsRolesLine': {
        readonly kind: "help";
        readonly text: "مشروع جديد، ومورّد، وسائق";
    };
    readonly 'panel.signInSecurity': {
        readonly kind: "badge";
        readonly text: "الدخول والأمان";
    };
    readonly 'panel.signInSecurityLine': {
        readonly kind: "help";
        readonly text: "حساب Google، وحذف الحساب";
    };
    readonly 'panel.amountsShownNow': {
        readonly kind: "help";
        readonly text: "المبالغ ظاهرة الآن";
    };
    readonly 'panel.amountsHiddenNow': {
        readonly kind: "help";
        readonly text: "المبالغ مخفية الآن";
    };
    readonly 'panel.notificationsLine': {
        readonly kind: "help";
        readonly text: "الطلبات، والمالية، والتوصيل";
    };
    readonly 'panel.notificationsWorks': {
        readonly kind: "badge";
        readonly text: "تعمل";
    };
    readonly 'panel.install': {
        readonly kind: "badge";
        readonly text: "نزّل مايكرو على هاتفك";
    };
    readonly 'panel.installLine': {
        readonly kind: "help";
        readonly text: "ليفتح مثل أي تطبيق";
    };
    readonly 'panel.helpLine': {
        readonly kind: "help";
        readonly text: "أسئلة شائعة، وتواصل معنا";
    };
    readonly 'panel.about': {
        readonly kind: "badge";
        readonly text: "عن مايكرو";
    };
    readonly 'panel.aboutLine': {
        readonly kind: "help";
        readonly text: "الإصدار، والشروط، والخصوصية";
    };
    readonly 'panel.switchAccount': {
        readonly kind: "badge";
        readonly text: "بدّل الحساب";
    };
    readonly 'hero.stateLabel': {
        readonly kind: "badge";
        readonly text: "الحالة";
    };
    readonly 'hero.midValue': {
        readonly kind: "badge";
        readonly text: "قيمة متوسطة";
    };
    readonly 'hero.stateReceiving': {
        readonly kind: "badge";
        readonly text: "تستقبل الطلبات";
    };
    readonly 'hero.stateStopped': {
        readonly kind: "badge";
        readonly text: "استقبال الطلبات متوقف";
    };
    readonly 'hero.shownInGuide': {
        readonly kind: "help";
        readonly text: "تظهر في الدليل";
    };
    readonly 'hero.stopReceiving': {
        readonly kind: "button";
        readonly text: "أوقف الاستقبال";
    };
    readonly 'hero.resumeReceiving': {
        readonly kind: "button";
        readonly text: "استأنف الاستقبال";
    };
    readonly 'hero.updateFailed': {
        readonly kind: "error";
        readonly text: "تعذّر التحديث.";
    };
    readonly 'hero.retry': {
        readonly kind: "button";
        readonly text: "حاول مرة أخرى";
    };
    readonly 'hero.shortcutsSr': {
        readonly kind: "screen-reader";
        readonly text: "اختصارات";
    };
    readonly 'orders.showAsList': {
        readonly kind: "button";
        readonly text: "اعرض كقائمة";
    };
    readonly 'orders.showAsCalendar': {
        readonly kind: "button";
        readonly text: "اعرض كتقويم";
    };
    readonly 'orders.ordersOfDay': {
        readonly kind: "title";
        readonly text: "طلبات {day}";
    };
    readonly 'toolRow.group': {
        readonly kind: "title";
        readonly text: "أدوات الطلبات";
    };
    readonly 'toolRow.marketGroup': {
        readonly kind: "title";
        readonly text: "أدوات السوق";
    };
    readonly 'toolRow.calendarMode': {
        readonly kind: "badge";
        readonly text: "وضع التقويم";
    };
    readonly 'toolRow.listMode': {
        readonly kind: "badge";
        readonly text: "وضع القائمة";
    };
    readonly 'toolRow.viewMode': {
        readonly kind: "screen-reader";
        readonly text: "طريقة عرض الطلبات";
    };
    readonly 'toolRow.marketRow': {
        readonly kind: "badge";
        readonly text: "صف السوق";
    };
    readonly 'toolRow.location': {
        readonly kind: "button";
        readonly text: "كل الأردن";
    };
    readonly 'toolRow.saved': {
        readonly kind: "button";
        readonly text: "المحفوظة";
    };
    readonly 'toolRow.myAds': {
        readonly kind: "button";
        readonly text: "إعلاناتي";
    };
    readonly 'toolRow.products': {
        readonly kind: "button";
        readonly text: "المنتجات";
    };
    readonly 'toolRow.addOrder': {
        readonly kind: "button";
        readonly text: "أضف طلباً";
    };
    readonly 'toolRow.addListing': {
        readonly kind: "button";
        readonly text: "أضف إعلاناً";
    };
    readonly 'filter.carTypes': {
        readonly kind: "sentence";
        readonly text: "أنواع السيارات السبع — القائمة 288 والاسم القصير في الخلية";
    };
    readonly 'filter.marketCells': {
        readonly kind: "sentence";
        readonly text: "فلاتر السوق — القائمة 216";
    };
    readonly 'filter.branch': {
        readonly kind: "caption";
        readonly text: "الفرع";
    };
    readonly 'filter.clearBranch': {
        readonly kind: "option";
        readonly text: "أي فرع";
    };
    readonly 'lab.h.objectRow': {
        readonly kind: "title";
        readonly text: "صف في قائمة";
    };
    readonly 'lab.h.objectCard': {
        readonly kind: "title";
        readonly text: "بطاقة كائن موسّعة";
    };
    readonly 'lab.h.slideName': {
        readonly kind: "title";
        readonly text: "الاسم الذي يمشي";
    };
    readonly 'lab.slideNameHint': {
        readonly kind: "help";
        readonly text: "اسم واحد يتحرك في الشاشة ثم يرجع";
    };
    readonly 'lab.h.metric': {
        readonly kind: "title";
        readonly text: "الرقم البطل";
    };
    readonly 'lab.h.metricSmall': {
        readonly kind: "title";
        readonly text: "رقم مصغّر بعنوانه";
    };
    readonly 'lab.h.tile': {
        readonly kind: "title";
        readonly text: "بلاطات اليوم الأربع";
    };
    readonly 'lab.fontScale': {
        readonly kind: "badge";
        readonly text: "حجم الخط";
    };
    readonly 'lab.scale100': {
        readonly kind: "button";
        readonly text: "100%";
    };
    readonly 'lab.scale200': {
        readonly kind: "button";
        readonly text: "200%";
    };
    readonly 'title.money': {
        readonly kind: "title";
        readonly text: "المبلغ";
    };
    readonly 'title.beforeAfter': {
        readonly kind: "title";
        readonly text: "BeforeAfter";
    };
    readonly 'title.amountToggle': {
        readonly kind: "title";
        readonly text: "إخفاء المبالغ وإظهارها";
    };
    readonly 'title.statusBadge': {
        readonly kind: "title";
        readonly text: "شارة الحالة";
    };
    readonly 'state.tones': {
        readonly kind: "badge";
        readonly text: "النغمات";
    };
    readonly 'title.entityMark': {
        readonly kind: "title";
        readonly text: "علامة الكيان";
    };
    readonly 'title.iconButton': {
        readonly kind: "title";
        readonly text: "زر الأيقونة";
    };
    readonly 'title.textField': {
        readonly kind: "title";
        readonly text: "حقل النص";
    };
    readonly 'field.supplier': {
        readonly kind: "badge";
        readonly text: "اسم المورد";
    };
    readonly 'field.amount': {
        readonly kind: "badge";
        readonly text: "المبلغ";
    };
    readonly 'amount.biggerThanZero': {
        readonly kind: "error";
        readonly text: "أدخل مبلغاً أكبر من صفر";
    };
    readonly 'field.optional': {
        readonly kind: "badge";
        readonly text: "اختياري";
    };
    readonly 'placeholder.amount': {
        readonly kind: "placeholder";
        readonly text: "0.000";
    };
    readonly 'help.supplierName': {
        readonly kind: "help";
        readonly text: "أدخل الاسم كما في السجل الرسمي";
    };
    readonly 'error.phoneFormat': {
        readonly kind: "error";
        readonly text: "أدخل رقم الهاتف كاملاً بالأرقام 0-9";
    };
    readonly 'state.initial': {
        readonly kind: "badge";
        readonly text: "الحرف الأول";
    };
    readonly 'state.fundTypes': {
        readonly kind: "badge";
        readonly text: "أنواع الصناديق";
    };
    readonly 'state.badged': {
        readonly kind: "badge";
        readonly text: "بشارة تحقق";
    };
    readonly 'state.withImage': {
        readonly kind: "badge";
        readonly text: "صورة الكيان";
    };
    readonly 'state.accountSizes': {
        readonly kind: "badge";
        readonly text: "مقاسات صفحات الحساب";
    };
    readonly 'state.cameraBadge': {
        readonly kind: "badge";
        readonly text: "شارة الكاميرا";
    };
    readonly 'state.imageFallback': {
        readonly kind: "badge";
        readonly text: "حرف بديل";
    };
    readonly 'state.single': {
        readonly kind: "badge";
        readonly text: "صورة واحدة";
    };
    readonly 'title.button': {
        readonly kind: "title";
        readonly text: "الزر";
    };
    readonly 'variant.primary': {
        readonly kind: "badge";
        readonly text: "أساسي";
    };
    readonly 'variant.secondary': {
        readonly kind: "badge";
        readonly text: "ثانوي";
    };
    readonly 'variant.text': {
        readonly kind: "badge";
        readonly text: "نصي";
    };
    readonly 'variant.danger': {
        readonly kind: "badge";
        readonly text: "خطر";
    };
    readonly 'variant.dangerFilled': {
        readonly kind: "badge";
        readonly text: "خطر ممتلئ";
    };
    readonly 'variant.onDark': {
        readonly kind: "badge";
        readonly text: "فوق داكن";
    };
    readonly 'state.withIcon': {
        readonly kind: "badge";
        readonly text: "بأيقونة";
    };
    readonly 'title.segmentedControl': {
        readonly kind: "title";
        readonly text: "المبدّل المقسّم";
    };
    readonly 'state.twoSegments': {
        readonly kind: "badge";
        readonly text: "جزآن";
    };
    readonly 'state.threeSegments': {
        readonly kind: "badge";
        readonly text: "ثلاثة أجزاء";
    };
    readonly 'state.fourSegments': {
        readonly kind: "badge";
        readonly text: "أربعة أجزاء";
    };
    readonly 'title.filterChips': {
        readonly kind: "title";
        readonly text: "رقائق التصفية";
    };
    readonly 'filter.allFilters': {
        readonly kind: "title";
        readonly text: "كل الفلاتر";
    };
    readonly 'filter.remove': {
        readonly kind: "button";
        readonly text: "أزل";
    };
    readonly 'filterChips.more': {
        readonly kind: "button";
        readonly text: "أظهر المزيد";
    };
    readonly 'ask.suggestions': {
        readonly kind: "title";
        readonly text: "اقتراحات";
    };
    readonly 'ask.allQuestions': {
        readonly kind: "title";
        readonly text: "كل الأسئلة";
    };
    readonly 'ask.advice': {
        readonly kind: "title";
        readonly text: "نصيحة عامة";
    };
    readonly 'ask.adviceSource': {
        readonly kind: "help";
        readonly text: "نصيحة عامة من المساعد الذكي. لم يطّلع على أرقامك، وقد يخطئ.";
    };
    readonly 'ask.consent.sent': {
        readonly kind: "title";
        readonly text: "يُرسل";
    };
    readonly 'ask.consent.kept': {
        readonly kind: "title";
        readonly text: "لا يُرسل";
    };
    readonly 'ask.consent.keptWhat': {
        readonly kind: "help";
        readonly text: "بياناتك المالية، وطلباتك، وأسماء زبائنك";
    };
    readonly 'ask.consent.note': {
        readonly kind: "help";
        readonly text: "ما تكتبه في السؤال نفسه يُرسل، ومنه الأسماء والمبالغ.";
    };
    readonly 'ask.consent.once': {
        readonly kind: "help";
        readonly text: "بعد موافقتك، تُرسل الأسئلة التي لا يفهمها مايكرو دون طلب الموافقة كل مرة. يمكنك إيقاف ذلك من «الخصوصية».";
    };
    readonly 'ask.consent.edit': {
        readonly kind: "button";
        readonly text: "عدّل";
    };
    readonly 'ask.consent.send': {
        readonly kind: "button";
        readonly text: "أرسل السؤال";
    };
    readonly 'ask.consent.refuse': {
        readonly kind: "button";
        readonly text: "لا ترسل";
    };
    readonly 'filter.clearFrom': {
        readonly kind: "option";
        readonly text: "أي محافظة";
    };
    readonly 'filter.clearTo': {
        readonly kind: "option";
        readonly text: "أي محافظة";
    };
    readonly 'filter.clearDay': {
        readonly kind: "option";
        readonly text: "أي يوم";
    };
    readonly 'filter.clearCar': {
        readonly kind: "option";
        readonly text: "أي نوع";
    };
    readonly 'filter.from': {
        readonly kind: "caption";
        readonly text: "من";
    };
    readonly 'filter.to': {
        readonly kind: "caption";
        readonly text: "إلى";
    };
    readonly 'filter.day': {
        readonly kind: "caption";
        readonly text: "اليوم";
    };
    readonly 'filter.car': {
        readonly kind: "caption";
        readonly text: "السيارة";
    };
    readonly 'filter.projectGovernorate': {
        readonly kind: "caption";
        readonly text: "محافظة مشروعك";
    };
    readonly 'filter.tomorrow': {
        readonly kind: "caption";
        readonly text: "غداً";
    };
    readonly 'filter.todayWord': {
        readonly kind: "caption";
        readonly text: "اليوم";
    };
    readonly 'filter.whatItCarries': {
        readonly kind: "caption";
        readonly text: "نوع الحمولة";
    };
    readonly 'title.surface': {
        readonly kind: "title";
        readonly text: "السطح";
    };
    readonly 'state.withHeader': {
        readonly kind: "badge";
        readonly text: "برأس";
    };
    readonly 'state.list': {
        readonly kind: "badge";
        readonly text: "قائمة";
    };
    readonly 'title.well': {
        readonly kind: "title";
        readonly text: "الحاوي الغائر";
    };
    readonly 'title.section': {
        readonly kind: "title";
        readonly text: "القسم";
    };
    readonly 'state.withCount': {
        readonly kind: "badge";
        readonly text: "مع عدد";
    };
    readonly 'state.waitingCount': {
        readonly kind: "badge";
        readonly text: "عدد بانتظارك";
    };
    readonly 'state.markLeadNode': {
        readonly kind: "badge";
        readonly text: "علامة قائمة";
    };
    readonly 'state.deliveryIcons': {
        readonly kind: "badge";
        readonly text: "أيقونات التوصيل";
    };
    readonly 'state.mainScreensIcons': {
        readonly kind: "badge";
        readonly text: "أيقونات 1.1";
    };
    readonly 'state.barTile': {
        readonly kind: "badge";
        readonly text: "بلاطة الشريط";
    };
    readonly 'state.focusSurface': {
        readonly kind: "badge";
        readonly text: "سطح التركيز";
    };
    readonly 'state.radiusXl': {
        readonly kind: "badge";
        readonly text: "استدارة أكبر";
    };
    readonly 'state.withText': {
        readonly kind: "badge";
        readonly text: "بنص";
    };
    readonly 'state.center': {
        readonly kind: "badge";
        readonly text: "نافذة";
    };
    readonly 'variant.dangerOutlined': {
        readonly kind: "badge";
        readonly text: "خطر محدَّد";
    };
    readonly 'variant.onAnchor': {
        readonly kind: "badge";
        readonly text: "فوق الإرساء";
    };
    readonly 'state.stretch': {
        readonly kind: "badge";
        readonly text: "بعرض الحاوية";
    };
    readonly 'state.results': {
        readonly kind: "badge";
        readonly text: "نتائج";
    };
    readonly 'state.message': {
        readonly kind: "badge";
        readonly text: "رسالة";
    };
    readonly 'state.drop': {
        readonly kind: "badge";
        readonly text: "لوحة منسدلة";
    };
    readonly 'state.driverDensity': {
        readonly kind: "badge";
        readonly text: "كثافة السائق";
    };
    readonly 'state.emptySection': {
        readonly kind: "badge";
        readonly text: "فارغ";
    };
    readonly 'title.tile': {
        readonly kind: "title";
        readonly text: "البلاطات";
    };
    readonly 'title.manageCompose': {
        readonly kind: "title";
        readonly text: "تركيب مانج";
    };
    readonly 'state.grid4': {
        readonly kind: "badge";
        readonly text: "شبكة 2×2";
    };
    readonly 'title.hero': {
        readonly kind: "title";
        readonly text: "السطح البطل";
    };
    readonly 'title.actionBar': {
        readonly kind: "title";
        readonly text: "شريط الإجراءات";
    };
    readonly 'state.withSecondary': {
        readonly kind: "badge";
        readonly text: "مع ثانوي";
    };
    readonly 'state.primaryOnly': {
        readonly kind: "badge";
        readonly text: "أساسي وحده";
    };
    readonly 'state.priceLine': {
        readonly kind: "badge";
        readonly text: "سطر السعر";
    };
    readonly 'state.inColumn': {
        readonly kind: "badge";
        readonly text: "في عمود";
    };
    readonly 'state.captionInfo': {
        readonly kind: "badge";
        readonly text: "ثانوي معلوماتي";
    };
    readonly 'state.contentMore': {
        readonly kind: "badge";
        readonly text: "بقي محتوى";
    };
    readonly 'state.scrolledToEnd': {
        readonly kind: "badge";
        readonly text: "انتهى التمرير";
    };
    readonly 'title.askButton': {
        readonly kind: "title";
        readonly text: "زر Ask";
    };
    readonly 'state.unread': {
        readonly kind: "badge";
        readonly text: "غير مقروء";
    };
    readonly 'title.notificationsButton': {
        readonly kind: "title";
        readonly text: "زر الإشعارات";
    };
    readonly 'state.noUnread': {
        readonly kind: "badge";
        readonly text: "بلا نقطة";
    };
    readonly 'title.projectSwitcher': {
        readonly kind: "title";
        readonly text: "مبدّل المشروع";
    };
    readonly 'state.singleRole': {
        readonly kind: "badge";
        readonly text: "دور واحد";
    };
    readonly 'title.contextBar': {
        readonly kind: "title";
        readonly text: "شريط السياق";
    };
    readonly 'state.mainScreens': {
        readonly kind: "badge";
        readonly text: "الشاشات الرئيسية";
    };
    readonly 'state.subScreens': {
        readonly kind: "badge";
        readonly text: "الشاشات الفرعية";
    };
    readonly 'sr.switchProject': {
        readonly kind: "screen-reader";
        readonly text: "تبديل المشروع";
    };
    readonly 'title.tabBar': {
        readonly kind: "title";
        readonly text: "شريط التبويبات";
    };
    readonly 'title.pageHeader': {
        readonly kind: "title";
        readonly text: "رأس الصفحة";
    };
    readonly 'title.movements': {
        readonly kind: "title";
        readonly text: "الحركات";
    };
    readonly 'button.new': {
        readonly kind: "button";
        readonly text: "جديد";
    };
    readonly 'state.scrolled': {
        readonly kind: "badge";
        readonly text: "عند التمرير";
    };
    readonly 'title.saveState': {
        readonly kind: "title";
        readonly text: "حالة الحفظ";
    };
    readonly 'title.toast': {
        readonly kind: "title";
        readonly text: "الإشعار العابر";
    };
    readonly 'title.inlineBanner': {
        readonly kind: "title";
        readonly text: "الشريط المثبت";
    };
    readonly 'title.emptyState': {
        readonly kind: "title";
        readonly text: "حالة الفراغ";
    };
    readonly 'title.skeleton': {
        readonly kind: "title";
        readonly text: "هيكل التحميل";
    };
    readonly 'lab.index': {
        readonly kind: "help";
        readonly text: "فهرس المكوّنات";
    };
    readonly 'state.defaultToast': {
        readonly kind: "badge";
        readonly text: "ثلاث ثوانٍ";
    };
    readonly 'state.draft': {
        readonly kind: "badge";
        readonly text: "مسودة";
    };
    readonly 'state.sending': {
        readonly kind: "badge";
        readonly text: "يُرسل";
    };
    readonly 'state.fiveTabs': {
        readonly kind: "badge";
        readonly text: "خمسة تبويبات";
    };
    readonly 'state.fiveTabsWide': {
        readonly kind: "badge";
        readonly text: "تبويبات عريضة";
    };
    readonly 'state.withCents': {
        readonly kind: "badge";
        readonly text: "مع فلوس";
    };
    readonly 'state.withSparkline': {
        readonly kind: "badge";
        readonly text: "بخط صغير";
    };
    readonly 'state.longNumber': {
        readonly kind: "badge";
        readonly text: "رقم طويل";
    };
    readonly 'state.multiSelect': {
        readonly kind: "badge";
        readonly text: "تحديد متعدد";
    };
    readonly 'state.scrollRow': {
        readonly kind: "badge";
        readonly text: "قابل للتمرير";
    };
    readonly 'lab.h.filterCells': {
        readonly kind: "title";
        readonly text: "نمط الفلتر — خلايا";
    };
    readonly 'filter.groupName': {
        readonly kind: "title";
        readonly text: "فلاتر الدليل";
    };
    readonly 'filter.provinces': {
        readonly kind: "sentence";
        readonly text: "المحافظات الثلاث عشرة";
    };
    readonly 'filter.days': {
        readonly kind: "sentence";
        readonly text: "أيام الأسبوع";
    };
    readonly 'filter.cars': {
        readonly kind: "sentence";
        readonly text: "أنواع السيارات";
    };
    readonly 'filter.applied': {
        readonly kind: "badge";
        readonly text: "مطبّق";
    };
    readonly 'state.driver': {
        readonly kind: "badge";
        readonly text: "وضع السائق";
    };
    readonly 'state.default': {
        readonly kind: "badge";
        readonly text: "افتراضي";
    };
    readonly 'state.landed': {
        readonly kind: "badge";
        readonly text: "وصل محفوظ";
    };
    readonly 'state.todayProject': {
        readonly kind: "badge";
        readonly text: "مشروع اليوم";
    };
    readonly 'today.date': {
        readonly kind: "badge";
        readonly text: "الجمعة 27/11/2026";
    };
    readonly 'section.now': {
        readonly kind: "title";
        readonly text: "الآن";
    };
    readonly 'now.in40': {
        readonly kind: "help";
        readonly text: "بعد 40 دقيقة";
    };
    readonly 'tile.fundsNow': {
        readonly kind: "help";
        readonly text: "في الصناديق الآن";
    };
    readonly 'tile.todayNext': {
        readonly kind: "help";
        readonly text: "اليوم · التالي 4:00 م";
    };
    readonly 'tile.running': {
        readonly kind: "badge";
        readonly text: "جارية";
    };
    readonly 'tile.offers': {
        readonly kind: "badge";
        readonly text: "عروض";
    };
    readonly 'state.debt': {
        readonly kind: "badge";
        readonly text: "دين";
    };
    readonly 'state.hidden': {
        readonly kind: "badge";
        readonly text: "مخفي";
    };
    readonly 'state.missing': {
        readonly kind: "badge";
        readonly text: "مفقود";
    };
    readonly 'state.loading': {
        readonly kind: "badge";
        readonly text: "تحميل";
    };
    readonly 'state.empty': {
        readonly kind: "badge";
        readonly text: "فراغ";
    };
    readonly 'state.normal': {
        readonly kind: "badge";
        readonly text: "عادي";
    };
    readonly 'lab.variant.row': {
        readonly kind: "badge";
        readonly text: "صف";
    };
    readonly 'lab.variant.sentence': {
        readonly kind: "badge";
        readonly text: "جملة";
    };
    readonly 'lab.variant.navigate': {
        readonly kind: "badge";
        readonly text: "تنقل";
    };
    readonly 'lab.variant.code': {
        readonly kind: "badge";
        readonly text: "رمز";
    };
    readonly 'lab.variant.owner': {
        readonly kind: "badge";
        readonly text: "مالك";
    };
    readonly 'state.short': {
        readonly kind: "badge";
        readonly text: "قصيرة";
    };
    readonly 'state.disabled': {
        readonly kind: "badge";
        readonly text: "معطّل";
    };
    readonly 'state.longest': {
        readonly kind: "badge";
        readonly text: "أطول قيمة";
    };
    readonly 'state.sizes': {
        readonly kind: "badge";
        readonly text: "المقاسات";
    };
    readonly 'state.tabular': {
        readonly kind: "badge";
        readonly text: "أرقام جدولية";
    };
    readonly 'money.ariaDinar': {
        readonly kind: "screen-reader";
        readonly text: "دينار";
    };
    readonly 'money.ariaFils': {
        readonly kind: "screen-reader";
        readonly text: "فلس";
    };
    readonly 'money.ariaAnd': {
        readonly kind: "screen-reader";
        readonly text: "و";
    };
    readonly 'money.ariaHidden': {
        readonly kind: "screen-reader";
        readonly text: "المبلغ مخفي";
    };
    readonly 'money.ariaBelowZero': {
        readonly kind: "screen-reader";
        readonly text: "سالب";
    };
    readonly 'money.ariaMissing': {
        readonly kind: "screen-reader";
        readonly text: "القيمة غير متوفرة";
    };
    readonly 'money.badgeBelowZero': {
        readonly kind: "badge";
        readonly text: "سالب";
    };
    readonly 'sr.notifications': {
        readonly kind: "screen-reader";
        readonly text: "الإشعارات";
    };
    readonly 'sr.notificationsCount': {
        readonly kind: "screen-reader";
        readonly text: "الإشعارات، {counted}";
    };
    readonly 'sr.askUnread': {
        readonly kind: "screen-reader";
        readonly text: "اسأل مايكرو، يوجد جواب جديد";
    };
    readonly 'sr.financeNeedsYou': {
        readonly kind: "screen-reader";
        readonly text: "المالية، يوجد ما يتطلب إجراءً";
    };
    readonly 'sr.askThinking': {
        readonly kind: "screen-reader";
        readonly text: "يعمل مايكرو على الجواب";
    };
    readonly 'sr.askAnswered': {
        readonly kind: "screen-reader";
        readonly text: "وصل الجواب";
    };
    readonly 'sr.quoteArrived': {
        readonly kind: "screen-reader";
        readonly text: "وصل عرض سعر من {name}";
    };
    readonly 'sr.searchResults': {
        readonly kind: "screen-reader";
        readonly text: "{counted}";
    };
    readonly 'sr.ask': {
        readonly kind: "screen-reader";
        readonly text: "اسأل مايكرو";
    };
    readonly 'ask.label': {
        readonly kind: "button";
        readonly text: "اسأل";
    };
    readonly 'ask.stateLabeled': {
        readonly kind: "badge";
        readonly text: "بلاطة بتسمية";
    };
    readonly 'ask.foldAfterOpen': {
        readonly kind: "button";
        readonly text: "أوقف التسمية";
    };
    readonly 'ask.showLabelAgain': {
        readonly kind: "button";
        readonly text: "أعد التسمية";
    };
    readonly 'ask.actions': {
        readonly kind: "title";
        readonly text: "أفعال الجواب";
    };
    readonly 'ask.copyAnswer': {
        readonly kind: "button";
        readonly text: "انسخ";
    };
    readonly 'ask.stateInvite': {
        readonly kind: "badge";
        readonly text: "الدعوة (ح41)";
    };
    readonly 'ask.armInvite': {
        readonly kind: "button";
        readonly text: "سلّح الدعوة";
    };
    readonly 'ask.inviteTip': {
        readonly kind: "sentence";
        readonly text: "اسأل مايكرو";
    };
    readonly 'ask.disarmInvite': {
        readonly kind: "button";
        readonly text: "أنزل السلاح";
    };
    readonly 'sr.unread': {
        readonly kind: "screen-reader";
        readonly text: "غير مقروء";
    };
    readonly 'sr.close': {
        readonly kind: "screen-reader";
        readonly text: "إغلاق";
    };
    readonly 'sr.back': {
        readonly kind: "screen-reader";
        readonly text: "رجوع";
    };
    readonly 'sr.more': {
        readonly kind: "screen-reader";
        readonly text: "المزيد";
    };
    readonly 'sr.search': {
        readonly kind: "screen-reader";
        readonly text: "بحث";
    };
    readonly 'sr.clear': {
        readonly kind: "screen-reader";
        readonly text: "مسح";
    };
    readonly 'sr.saveSaved': {
        readonly kind: "screen-reader";
        readonly text: "حُفظت الحركة";
    };
    readonly 'sr.saveFailed': {
        readonly kind: "error";
        readonly text: "تعذّر حفظ الحركة. انقطع الاتصال بالإنترنت.";
    };
    readonly 'placeholder.phone': {
        readonly kind: "placeholder";
        readonly text: "07X XXX XXXX";
    };
    readonly 'day.0': {
        readonly kind: "badge";
        readonly text: "أحد";
    };
    readonly 'day.1': {
        readonly kind: "badge";
        readonly text: "اثنين";
    };
    readonly 'day.2': {
        readonly kind: "badge";
        readonly text: "ثلاثاء";
    };
    readonly 'day.3': {
        readonly kind: "badge";
        readonly text: "أربعاء";
    };
    readonly 'day.4': {
        readonly kind: "badge";
        readonly text: "خميس";
    };
    readonly 'day.5': {
        readonly kind: "badge";
        readonly text: "جمعة";
    };
    readonly 'day.6': {
        readonly kind: "badge";
        readonly text: "سبت";
    };
    readonly 'month.1': {
        readonly kind: "screen-reader";
        readonly text: "كانون الثاني";
    };
    readonly 'month.2': {
        readonly kind: "screen-reader";
        readonly text: "شباط";
    };
    readonly 'month.3': {
        readonly kind: "screen-reader";
        readonly text: "آذار";
    };
    readonly 'month.4': {
        readonly kind: "screen-reader";
        readonly text: "نيسان";
    };
    readonly 'month.5': {
        readonly kind: "screen-reader";
        readonly text: "أيار";
    };
    readonly 'month.6': {
        readonly kind: "screen-reader";
        readonly text: "حزيران";
    };
    readonly 'month.7': {
        readonly kind: "screen-reader";
        readonly text: "تموز";
    };
    readonly 'month.8': {
        readonly kind: "screen-reader";
        readonly text: "آب";
    };
    readonly 'month.9': {
        readonly kind: "screen-reader";
        readonly text: "أيلول";
    };
    readonly 'month.10': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الأول";
    };
    readonly 'month.11': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الثاني";
    };
    readonly 'month.12': {
        readonly kind: "screen-reader";
        readonly text: "كانون الأول";
    };
    readonly 'order.captionSep': {
        readonly kind: "badge";
        readonly text: "، ";
    };
    readonly 'order.captionComma': {
        readonly kind: "badge";
        readonly text: "،";
    };
    readonly 'movement.captionSep': {
        readonly kind: "badge";
        readonly text: "، ";
    };
    readonly 'order.draft': {
        readonly kind: "badge";
        readonly text: "مسودة";
    };
    readonly 'order.tentative': {
        readonly kind: "badge";
        readonly text: "اتفاق مبدئي";
    };
    readonly 'order.confirmed': {
        readonly kind: "badge";
        readonly text: "مؤكد";
    };
    readonly 'order.inProgress': {
        readonly kind: "badge";
        readonly text: "قيد التنفيذ";
    };
    readonly 'order.ready': {
        readonly kind: "badge";
        readonly text: "جاهز";
    };
    readonly 'order.delivered': {
        readonly kind: "badge";
        readonly text: "تم التسليم";
    };
    readonly 'order.settled': {
        readonly kind: "badge";
        readonly text: "تمت التسوية";
    };
    readonly 'order.deferred': {
        readonly kind: "badge";
        readonly text: "مؤجل";
    };
    readonly 'order.cancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    readonly 'order.needsReview': {
        readonly kind: "badge";
        readonly text: "يتطلب مراجعة";
    };
    readonly 'next.draft': {
        readonly kind: "button";
        readonly text: "أضف السعر والموعد";
    };
    readonly 'next.tentative': {
        readonly kind: "button";
        readonly text: "ابدأ التنفيذ";
    };
    readonly 'next.confirmed': {
        readonly kind: "button";
        readonly text: "ابدأ التنفيذ";
    };
    readonly 'next.inProgress': {
        readonly kind: "button";
        readonly text: "أكمل التنفيذ";
    };
    readonly 'next.ready': {
        readonly kind: "button";
        readonly text: "سجّل التسليم";
    };
    readonly 'next.delivered': {
        readonly kind: "button";
        readonly text: "راجع التحصيل والنتيجة";
    };
    readonly 'next.settled': {
        readonly kind: "button";
        readonly text: "راجع نتيجة الطلب";
    };
    readonly 'next.deferred': {
        readonly kind: "button";
        readonly text: "راجع سبب التأجيل";
    };
    readonly 'next.cancelled': {
        readonly kind: "button";
        readonly text: "راجع تسوية الطلب";
    };
    readonly 'next.needsReview': {
        readonly kind: "button";
        readonly text: "راجع الطلب";
    };
    readonly 'avail.available': {
        readonly kind: "badge";
        readonly text: "متوفر";
    };
    readonly 'avail.onRequest': {
        readonly kind: "badge";
        readonly text: "بالطلب";
    };
    readonly 'avail.unavailable': {
        readonly kind: "badge";
        readonly text: "غير متوفر مؤقتاً";
    };
    readonly 'report.misleading': {
        readonly kind: "badge";
        readonly text: "معلومات مضللة";
    };
    readonly 'report.offTopic': {
        readonly kind: "badge";
        readonly text: "خارج النطاق المسموح";
    };
    readonly 'report.spam': {
        readonly kind: "badge";
        readonly text: "إعلان مزعج";
    };
    readonly 'report.contact': {
        readonly kind: "badge";
        readonly text: "مشكلة في التواصل";
    };
    readonly 'report.other': {
        readonly kind: "badge";
        readonly text: "سبب آخر";
    };
    readonly 'report.writeReason': {
        readonly kind: "badge";
        readonly text: "اكتب السبب";
    };
    readonly 'checkbox.tickThis': {
        readonly kind: "help";
        readonly text: "حدّد هذا البند.";
    };
    readonly 'radio.choose': {
        readonly kind: "help";
        readonly text: "اختر {label}.";
    };
    readonly 'lab.h.radio': {
        readonly kind: "title";
        readonly text: "اختيار من قائمة";
    };
    readonly 'lab.tools': {
        readonly kind: "screen-reader";
        readonly text: "أدوات المختبر";
    };
    readonly 'lab.toolsTitle': {
        readonly kind: "title";
        readonly text: "أدوات المختبر";
    };
    readonly 'lab.h.toggle': {
        readonly kind: "title";
        readonly text: "إعداد يعمل فوراً";
    };
    readonly 'lab.h.marketKitTiers': {
        readonly kind: "title";
        readonly text: "بطاقات الشرائح S12";
    };
    readonly 'lab.h.marketKitStepper': {
        readonly kind: "title";
        readonly text: "الكمية والمجموع";
    };
    readonly 'lab.h.marketKitContact': {
        readonly kind: "title";
        readonly text: "حالات الاتصال S14";
    };
    readonly 'title.toggle': {
        readonly kind: "title";
        readonly text: "المفتاح";
    };
    readonly 'lab.h.switch': {
        readonly kind: "title";
        readonly text: "زر التشغيل والإطفاء";
    };
    readonly 'title.switch': {
        readonly kind: "title";
        readonly text: "الزر";
    };
    readonly 'title.radio': {
        readonly kind: "title";
        readonly text: "مجموعة الراديو";
    };
    readonly 'sr.clearSearch': {
        readonly kind: "screen-reader";
        readonly text: "امسح البحث";
    };
    readonly 'search.placeholder': {
        readonly kind: "placeholder";
        readonly text: "ابحث في {screen}";
    };
    readonly 'search.openHint': {
        readonly kind: "screen-reader";
        readonly text: "اضغط للبحث في {screen}";
    };
    readonly 'search.searching': {
        readonly kind: "help";
        readonly text: "جارٍ البحث…";
    };
    readonly 'search.empty': {
        readonly kind: "empty";
        readonly text: "لا توجد نتائج لـ«{query}» في {screen}.";
    };
    readonly 'search.emptyHint': {
        readonly kind: "help";
        readonly text: "جرّب كلمة أقصر أو تحقق من الإملاء.";
    };
    readonly 'search.error': {
        readonly kind: "error";
        readonly text: "تعذّر البحث.";
    };
    readonly 'search.applied': {
        readonly kind: "badge";
        readonly text: "بحث: {query}";
    };
    readonly 'search.resultsCount': {
        readonly kind: "screen-reader";
        readonly text: "{count} نتائج في {screen}";
    };
    readonly 'search.recentTitle': {
        readonly kind: "title";
        readonly text: "عمليات البحث الأخيرة";
    };
    readonly 'sr.removeRecent': {
        readonly kind: "screen-reader";
        readonly text: "إزالة «{text}» من عمليات البحث الأخيرة";
    };
    readonly 'search.in': {
        readonly kind: "placeholder";
        readonly text: "ابحث في {area}";
    };
    readonly 'lab.h.searchField': {
        readonly kind: "title";
        readonly text: "بحث داخل قسم";
    };
    readonly 'lab.h.textArea': {
        readonly kind: "title";
        readonly text: "نص متعدد الأسطر";
    };
    readonly 'lab.h.amountField': {
        readonly kind: "title";
        readonly text: "حقل المبالغ";
    };
    readonly 'title.amountField': {
        readonly kind: "title";
        readonly text: "حقل المبلغ";
    };
    readonly 'title.textArea': {
        readonly kind: "title";
        readonly text: "حقل الملاحظة";
    };
    readonly 'title.searchField': {
        readonly kind: "title";
        readonly text: "حقل البحث";
    };
    readonly 'lab.h.checkbox': {
        readonly kind: "title";
        readonly text: "بنود تُشَرّ مستقلة";
    };
    readonly 'state.errorRow': {
        readonly kind: "badge";
        readonly text: "حالة الخطأ";
    };
    readonly 'state.fieldReveal': {
        readonly kind: "badge";
        readonly text: "كشف الحقل";
    };
    readonly 'state.manageForm': {
        readonly kind: "badge";
        readonly text: "نموذج مانج";
    };
    readonly 'state.fractionFull': {
        readonly kind: "badge";
        readonly text: "خانات كاملة";
    };
    readonly 'title.checkbox': {
        readonly kind: "title";
        readonly text: "مربع الاختيار";
    };
    readonly 'steps-count': {
        readonly kind: "screen-reader";
        readonly text: "{n} خطوات";
    };
    readonly 'start.stepBrowser': {
        readonly kind: "sentence";
        readonly text: "افتح متصفحك واكتب العنوان";
    };
    readonly 'start.stepGoogle': {
        readonly kind: "sentence";
        readonly text: "اضغط زر Google";
    };
    readonly 'start.stepEmail': {
        readonly kind: "sentence";
        readonly text: "اكتب بريدك";
    };
    readonly 'startCard.selectedSr': {
        readonly kind: "screen-reader";
        readonly text: "{label}. محدّد";
    };
    readonly 'photo.crop.hint': {
        readonly kind: "screen-reader";
        readonly text: "حرّك الصورة بإصبعك أو بالأسهم، واستخدم زرّي التكبير والتصغير.";
    };
    readonly 'photo.crop.zoom': {
        readonly kind: "screen-reader";
        readonly text: "التكبير";
    };
    readonly 'photo.crop.zoomIn': {
        readonly kind: "screen-reader";
        readonly text: "كبّر";
    };
    readonly 'photo.crop.zoomOut': {
        readonly kind: "screen-reader";
        readonly text: "صغّر";
    };
    /** البند 230 (ds-copy): نص رسم بداية الرحلة الافتراضي — يُرسم داخل
     *  band-project.svg ويُستبدل باسم المشروع الممرَّر. */
    readonly 'start.art.projectSeed': {
        readonly kind: "sentence";
        readonly text: "ورشة الياسمين";
    };
};
export declare const ar: {
    'fund.lastMovement': {
        readonly kind: "badge";
        readonly text: "آخر حركة:";
    };
    'fund.cashDrawer': {
        readonly kind: "badge";
        readonly text: "درج النقد";
    };
    'fund.bankAccount': {
        readonly kind: "badge";
        readonly text: "الحساب البنكي";
    };
    'fund.walletName': {
        readonly kind: "badge";
        readonly text: "المحفظة";
    };
    'fund.balanceWord': {
        readonly kind: "screen-reader";
        readonly text: "الرصيد";
    };
    'fund.negativeBalance': {
        readonly kind: "badge";
        readonly text: "رصيد سالب";
    };
    'debt.forYou': {
        readonly kind: "badge";
        readonly text: "لك";
    };
    'debt.againstYou': {
        readonly kind: "badge";
        readonly text: "عليك";
    };
    'debt.dueOn': {
        readonly kind: "help";
        readonly text: "يستحق {date}";
    };
    'debt.overdue': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    'debt.settled': {
        readonly kind: "badge";
        readonly text: "سُدّد";
    };
    'balance.withYouNow': {
        readonly kind: "badge";
        readonly text: "الرصيد المتاح";
    };
    'balance.inFundsCounted': {
        readonly kind: "caption";
        readonly text: "في {counted} صناديق";
    };
    'debt.oneOverdue': {
        readonly kind: "badge";
        readonly text: "مبلغ متأخر واحد";
    };
    'metric.weekIn': {
        readonly kind: "title";
        readonly text: "الوارد هذا الأسبوع";
    };
    'payment.paid': {
        readonly kind: "badge";
        readonly text: "المدفوع";
    };
    'payment.remaining': {
        readonly kind: "badge";
        readonly text: "المتبقي";
    };
    'sr.listSeparator': {
        readonly kind: "screen-reader";
        readonly text: "، ";
    };
    'transfer.arrow': {
        readonly kind: "badge";
        readonly text: "←";
    };
    'sr.transferRoute': {
        readonly kind: "screen-reader";
        readonly text: "من {from} إلى {to}";
    };
    'transfer.routeTitle': {
        readonly kind: "caption";
        readonly text: "من {from} إلى {to}";
    };
    'sr.fundHasDraft': {
        readonly kind: "screen-reader";
        readonly text: "يتضمن مسودة";
    };
    'sr.debtProgress': {
        readonly kind: "screen-reader";
        readonly text: "دُفع {paid} من {total}";
    };
    'title.funds': {
        readonly kind: "title";
        readonly text: "الصناديق";
    };
    'title.debts': {
        readonly kind: "title";
        readonly text: "الديون";
    };
    'state.negativeBalance': {
        readonly kind: "badge";
        readonly text: "رصيد سالب";
    };
    'state.opened': {
        readonly kind: "badge";
        readonly text: "فُتح:";
    };
    'state.pressed': {
        readonly kind: "badge";
        readonly text: "مرات الضغط:";
    };
    'lab.h.movementRow': {
        readonly kind: "title";
        readonly text: "صف حركة مالية";
    };
    'movement.badgeUnsaved': {
        readonly kind: "badge";
        readonly text: "لم يُحفظ";
    };
    'movement.badgeCancelled': {
        readonly kind: "badge";
        readonly text: "ملغاة";
    };
    'movement.badgeBelowZero': {
        readonly kind: "badge";
        readonly text: "رصيد سالب";
    };
    'movement.wasAmount': {
        readonly kind: "screen-reader";
        readonly text: "كان المبلغ";
    };
    'lab.h.transferRow': {
        readonly kind: "title";
        readonly text: "صف تحويل صندوقين";
    };
    'lab.h.fundCard': {
        readonly kind: "title";
        readonly text: "بطاقة صندوق ورصيده";
    };
    'lab.h.debtCard': {
        readonly kind: "title";
        readonly text: "بطاقة دين ودفعاته";
    };
    'lab.h.debtSummary': {
        readonly kind: "title";
        readonly text: "ملخص الديون";
    };
    'lab.h.paymentProgress': {
        readonly kind: "title";
        readonly text: "شريط تقدم السداد";
    };
    'lab.h.financeCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة المالية";
    };
    'lab.h.actionRow': {
        readonly kind: "title";
        readonly text: "صف الأفعال (P6.1)";
    };
    'actionRow.ordersPrimary': {
        readonly kind: "button";
        readonly text: "أضف طلباً لليوم";
    };
    'actionRow.ordersPrimaryThursday': {
        readonly kind: "help";
        readonly text: "أضف طلباً ليوم الخميس";
    };
    'actionRow.ordersSecondary': {
        readonly kind: "button";
        readonly text: "المنتجات";
    };
    'actionRow.bookDelivery': {
        readonly kind: "button";
        readonly text: "احجز توصيلاً";
    };
    'actionRow.driverBalances': {
        readonly kind: "button";
        readonly text: "مبالغ لدى السائقين";
    };
    'actionRow.ordersGroup': {
        readonly kind: "screen-reader";
        readonly text: "إجراءات الطلبات";
    };
    'actionRow.deliveryGroup': {
        readonly kind: "screen-reader";
        readonly text: "إجراءات التوصيل";
    };
    'actionRow.addFull': {
        readonly kind: "screen-reader";
        readonly text: "أضف طلباً ليوم الخميس 24/12/2026";
    };
    'actionRow.heroPendingYou': {
        readonly kind: "badge";
        readonly text: "بانتظار قرارك";
    };
    'state.oneButton': {
        readonly kind: "badge";
        readonly text: "زر واحد";
    };
    'state.twoButtons': {
        readonly kind: "badge";
        readonly text: "زران";
    };
    'state.withHero': {
        readonly kind: "help";
        readonly text: "مع بطل — الأول tone=anchor";
    };
    'state.noHero': {
        readonly kind: "help";
        readonly text: "بلا بطل — الأول primary";
    };
    'state.rowDisabled': {
        readonly kind: "badge";
        readonly text: "الأول معطّل";
    };
    'order.delivery': {
        readonly kind: "badge";
        readonly text: "التسليم";
    };
    'order.deliver': {
        readonly kind: "button";
        readonly text: "سلّم الطلب";
    };
    'order.duration': {
        readonly kind: "badge";
        readonly text: "موعد بمدة";
    };
    'order.today': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    'order.tomorrow': {
        readonly kind: "badge";
        readonly text: "غداً";
    };
    'order.yesterday': {
        readonly kind: "badge";
        readonly text: "أمس";
    };
    'agenda.noTime': {
        readonly kind: "title";
        readonly text: "بلا وقت";
    };
    'agenda.emptyDay': {
        readonly kind: "empty";
        readonly text: "لا توجد مواعيد في هذا اليوم.";
    };
    'agenda.emptyAll': {
        readonly kind: "empty";
        readonly text: "لا توجد مواعيد في هذه الفترة.";
    };
    'slot.morning': {
        readonly kind: "title";
        readonly text: "صباحاً";
    };
    'slot.evening': {
        readonly kind: "title";
        readonly text: "مساءً";
    };
    'slot.empty': {
        readonly kind: "empty";
        readonly text: "لا توجد أوقات متاحة في هذا اليوم.";
    };
    'minute.one': {
        readonly kind: "badge";
        readonly text: "دقيقة";
    };
    'minute.few': {
        readonly kind: "badge";
        readonly text: "دقائق";
    };
    'hour.one': {
        readonly kind: "badge";
        readonly text: "ساعة";
    };
    'hour.two': {
        readonly kind: "badge";
        readonly text: "ساعتان";
    };
    'hour.few': {
        readonly kind: "badge";
        readonly text: "ساعات";
    };
    'sr.weekStripToday': {
        readonly kind: "screen-reader";
        readonly text: "اليوم";
    };
    'sr.weekStripItems': {
        readonly kind: "screen-reader";
        readonly text: "{counted}";
    };
    'sr.slotUnavailable': {
        readonly kind: "screen-reader";
        readonly text: "غير متاح";
    };
    'sr.statusTrackStages': {
        readonly kind: "screen-reader";
        readonly text: "المراحل";
    };
    'sr.statusTrackStep': {
        readonly kind: "screen-reader";
        readonly text: "المرحلة {n} من {m}";
    };
    'sr.statusTrackOf': {
        readonly kind: "screen-reader";
        readonly text: "من {m}";
    };
    'sr.timelineItems': {
        readonly kind: "screen-reader";
        readonly text: "عناصر اليوم بالترتيب";
    };
    'sr.timelineNow': {
        readonly kind: "screen-reader";
        readonly text: "الآن";
    };
    'orders.listView': {
        readonly kind: "badge";
        readonly text: "القائمة";
    };
    'orders.calendarView': {
        readonly kind: "badge";
        readonly text: "التقويم";
    };
    'orders.all': {
        readonly kind: "badge";
        readonly text: "الكل";
    };
    'orders.active': {
        readonly kind: "badge";
        readonly text: "الجارية";
    };
    'orders.log': {
        readonly kind: "badge";
        readonly text: "السجل";
    };
    'state.selected': {
        readonly kind: "badge";
        readonly text: "المحدد:";
    };
    'lab.h.orderCard': {
        readonly kind: "title";
        readonly text: "بطاقة طلب";
    };
    'lab.h.weekStrip': {
        readonly kind: "title";
        readonly text: "شريط أيام الأسبوع";
    };
    'lab.h.dayTimeline': {
        readonly kind: "title";
        readonly text: "جدول اليوم بالساعات";
    };
    'lab.h.agendaList': {
        readonly kind: "title";
        readonly text: "قائمة عناصر بالأيام";
    };
    'lab.h.slotPicker': {
        readonly kind: "title";
        readonly text: "أوقات متاحة للاختيار";
    };
    'lab.h.ordersCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة الطلبات";
    };
    'delivery.to': {
        readonly kind: "badge";
        readonly text: "إلى";
    };
    'delivery.fromWord': {
        readonly kind: "badge";
        readonly text: "من";
    };
    'delivery.from': {
        readonly kind: "help";
        readonly text: "من {area} · {desc}";
    };
    'delivery.reviewQuotes': {
        readonly kind: "button";
        readonly text: "راجع العروض";
    };
    'quote.offerFrom': {
        readonly kind: "screen-reader";
        readonly text: "عرض من {label}";
    };
    'quote.approved': {
        readonly kind: "screen-reader";
        readonly text: "معتمد";
    };
    'quote.resultSentence': {
        readonly kind: "help";
        readonly text: "بالقبول يبدأ السائق المهمة.";
    };
    'quote.accept': {
        readonly kind: "button";
        readonly text: "اقبل العرض";
    };
    'quote.reject': {
        readonly kind: "button";
        readonly text: "ارفض";
    };
    'quote.expiry': {
        readonly kind: "help";
        readonly text: "ينتهي {time}";
    };
    'quote.expiringSoon': {
        readonly kind: "badge";
        readonly text: "ينتهي قريباً";
    };
    'quote.acceptOutcome': {
        readonly kind: "help";
        readonly text: "بالقبول يبدأ السائق المهمة.";
    };
    'quote.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوض";
    };
    'quote.superseded': {
        readonly kind: "badge";
        readonly text: "مستبدل";
    };
    'quote.expired': {
        readonly kind: "badge";
        readonly text: "انتهى";
    };
    'issue.title': {
        readonly kind: "title";
        readonly text: "تعذّر التسليم";
    };
    'issue.reason': {
        readonly kind: "badge";
        readonly text: "السبب";
    };
    'issue.proposed': {
        readonly kind: "badge";
        readonly text: "الإجراء المقترح";
    };
    'issue.awaitingOwner': {
        readonly kind: "help";
        readonly text: "بانتظار موافقة المالك";
    };
    'issue.agreedAt': {
        readonly kind: "help";
        readonly text: "وافقت · {time}";
    };
    'issue.rejectedAt': {
        readonly kind: "help";
        readonly text: "رفضت · {time}";
    };
    'contact.call': {
        readonly kind: "button";
        readonly text: "اتصل";
    };
    'contact.whatsapp': {
        readonly kind: "button";
        readonly text: "واتساب";
    };
    'contact.marketNote': {
        readonly kind: "help";
        readonly text: "الشراء والتواصل خارج مايكرو.";
    };
    'contact.copyNumber': {
        readonly kind: "button";
        readonly text: "انسخ رقم {name}";
    };
    'contact.copied': {
        readonly kind: "help";
        readonly text: "تم النسخ";
    };
    'contact.callSheetTitle': {
        readonly kind: "title";
        readonly text: "اتصل بـ{name}";
    };
    'contact.cannotCallHere': {
        readonly kind: "help";
        readonly text: "لا يمكن الاتصال من هذا الجهاز.";
    };
    'contact.copyNumberAction': {
        readonly kind: "button";
        readonly text: "انسخ الرقم";
    };
    'contact.callFromDevice': {
        readonly kind: "help";
        readonly text: "اتصل من هاتفك بعد النسخ";
    };
    'contact.closeSheet': {
        readonly kind: "button";
        readonly text: "أغلق";
    };
    'contact.a5Number': {
        readonly kind: "help";
        readonly text: "أ5: سطر الرقم مع النسخ";
    };
    'contact.a5NumberDriver': {
        readonly kind: "help";
        readonly text: "أ5: الرقم عند السائق (56)";
    };
    'contact.a5Message': {
        readonly kind: "help";
        readonly text: "أ5: رسالة واتساب جاهزة";
    };
    'contact.a5WaLabel': {
        readonly kind: "help";
        readonly text: "أ5: تسمية واتساب مخصصة";
    };
    'contact.a5WaLabelValue': {
        readonly kind: "button";
        readonly text: "ذكّره عبر واتساب";
    };
    'contact.a5CallOnly': {
        readonly kind: "help";
        readonly text: "أ5: الاتصال وحده (قنوات)";
    };
    'contact.a5NoCall': {
        readonly kind: "help";
        readonly text: "أ5: جهاز لا يتصل — ورقة";
    };
    'contact.outOfHours': {
        readonly kind: "help";
        readonly text: "خارج ساعات التواصل ({hours})، قد يتأخر الرد.";
    };
    'contact.dailyLimit': {
        readonly kind: "help";
        readonly text: "تجاوزت حد التواصل اليومي. حاول غداً.";
    };
    'contact.numberError': {
        readonly kind: "error";
        readonly text: "تعذّر عرض الرقم. حاول مرة أخرى.";
    };
    'contact.copiedSr': {
        readonly kind: "screen-reader";
        readonly text: "نُسخ الرقم";
    };
    'contact.m09Sticky': {
        readonly kind: "help";
        readonly text: "M-09: ثابت أسفل الشاشة الفرعية";
    };
    'contact.a9Primary': {
        readonly kind: "help";
        readonly text: "A9: القناة الممتلئة أولاً";
    };
    'contact.prefersWhatsapp': {
        readonly kind: "help";
        readonly text: "يفضّل المورد واتساب";
    };
    'contact.prefersCall': {
        readonly kind: "help";
        readonly text: "يفضّل المورد الاتصال";
    };
    'contact.a9Status': {
        readonly kind: "help";
        readonly text: "A9: سطر حالة فوق الزرين";
    };
    'contact.a9NumberBottom': {
        readonly kind: "help";
        readonly text: "A9: سطر الرقم تحت الزرين";
    };
    'contact.a9Disabled': {
        readonly kind: "help";
        readonly text: "A9: الحد اليومي معطّل";
    };
    'order.attentionSr': {
        readonly kind: "screen-reader";
        readonly text: "يتطلب إجراءً منك";
    };
    'order.routeArrow': {
        readonly kind: "screen-reader";
        readonly text: "إلى";
    };
    'order.a6Route': {
        readonly kind: "help";
        readonly text: "أ6: صف بمسار";
    };
    'order.a6Attention': {
        readonly kind: "help";
        readonly text: "أ6: مسار + مطلوب منك";
    };
    'order.a6Full': {
        readonly kind: "help";
        readonly text: "أ6: الصف الكامل (2.2.12)";
    };
    'rating.groupName': {
        readonly kind: "screen-reader";
        readonly text: "التقييم";
    };
    'rating.starOf': {
        readonly kind: "screen-reader";
        readonly text: "{value} من 5، {label}";
    };
    'rating.displayOf': {
        readonly kind: "screen-reader";
        readonly text: "{value} من 5";
    };
    'rating.w1': {
        readonly kind: "help";
        readonly text: "سيئ جداً";
    };
    'rating.w2': {
        readonly kind: "help";
        readonly text: "سيئ";
    };
    'rating.w3': {
        readonly kind: "help";
        readonly text: "مقبول";
    };
    'rating.w4': {
        readonly kind: "help";
        readonly text: "جيد";
    };
    'rating.w5': {
        readonly kind: "help";
        readonly text: "ممتاز";
    };
    'common.comma': {
        readonly kind: "screen-reader";
        readonly text: "،";
    };
    'rating.a7Title': {
        readonly kind: "title";
        readonly text: "النجوم — التقييم (أ7)";
    };
    'rating.a7Input': {
        readonly kind: "help";
        readonly text: "أ7: إدخال بلا قيمة";
    };
    'rating.a7Input2': {
        readonly kind: "help";
        readonly text: "أ7: إدخال قيمة 4";
    };
    'rating.a7Display': {
        readonly kind: "help";
        readonly text: "أ7: عرض 4";
    };
    'rating.a7DisplayZero': {
        readonly kind: "help";
        readonly text: "أ7: عرض بلا قيمة";
    };
    'route.fullDay': {
        readonly kind: "help";
        readonly text: "يوم كامل";
    };
    'route.srFrom': {
        readonly kind: "screen-reader";
        readonly text: "من:";
    };
    'route.srTo': {
        readonly kind: "screen-reader";
        readonly text: "إلى:";
    };
    'route.srBefore': {
        readonly kind: "screen-reader";
        readonly text: "لم يُستلم بعد";
    };
    'route.srCarrying': {
        readonly kind: "screen-reader";
        readonly text: "مع السائق";
    };
    'route.srDelivered': {
        readonly kind: "screen-reader";
        readonly text: "سُلِّم";
    };
    'route.openMaps': {
        readonly kind: "help";
        readonly text: "افتح عنوان {area} في الخرائط";
    };
    'route.a8Title': {
        readonly kind: "title";
        readonly text: "مسار التوصيل (أ8)";
    };
    'route.a8Before': {
        readonly kind: "help";
        readonly text: "أ8: قبل الجلب";
    };
    'route.a8Carrying': {
        readonly kind: "help";
        readonly text: "أ8: مع السائق";
    };
    'route.a8Problem': {
        readonly kind: "help";
        readonly text: "أ8: تعذّر";
    };
    'route.a8Delivered': {
        readonly kind: "help";
        readonly text: "أ8: سُلِّم";
    };
    'route.a8Compact': {
        readonly kind: "help";
        readonly text: "أ8: السطر المضغوط";
    };
    'route.a8Provinces': {
        readonly kind: "help";
        readonly text: "أ8: المحافظات";
    };
    'route.a8FullDay': {
        readonly kind: "help";
        readonly text: "أ8: يوم كامل";
    };
    'route.a8MapsQuery': {
        readonly kind: "help";
        readonly text: "أ8: روابط الخرائط (د1)";
    };
    'driver.self': {
        readonly kind: "badge";
        readonly text: "أنت";
    };
    'driver.newDriver': {
        readonly kind: "badge";
        readonly text: "سائق جديد";
    };
    'driver.fixedRoute': {
        readonly kind: "badge";
        readonly text: "خط ثابت";
    };
    'driver.favoriteOf': {
        readonly kind: "screen-reader";
        readonly text: "أضف {name} إلى المفضلين";
    };
    'driver.a9Title': {
        readonly kind: "title";
        readonly text: "بطاقة السائق (أ9)";
    };
    'driver.a9Normal': {
        readonly kind: "help";
        readonly text: "أ9: سكون (مع مفضل)";
    };
    'driver.a9New': {
        readonly kind: "help";
        readonly text: "أ9: سائق جديد";
    };
    'driver.a9Self': {
        readonly kind: "help";
        readonly text: "أ9: أنت";
    };
    'driver.a9Route': {
        readonly kind: "help";
        readonly text: "أ9: مع إشارة الخط";
    };
    'driver.a9Preview': {
        readonly kind: "help";
        readonly text: "أ9: معاينة";
    };
    'driver.a9Fallback': {
        readonly kind: "help";
        readonly text: "أ9: بلا صورة (الحرف)";
    };
    'driver.a9PhotoFailed': {
        readonly kind: "help";
        readonly text: "أ9: فشل الصورة (الحرف)";
    };
    'driver.a9Fav': {
        readonly kind: "help";
        readonly text: "أ9: مفضّل محبوب";
    };
    'driver.a9Guest': {
        readonly kind: "help";
        readonly text: "أ9: زائر (بلا قلب)";
    };
    'nextAction.region': {
        readonly kind: "screen-reader";
        readonly text: "الخطوة التالية";
    };
    'nextAction.a10Label': {
        readonly kind: "help";
        readonly text: "أ10: تسمية ت8 — بانتظار قرارك";
    };
    'nextAction.a10Title': {
        readonly kind: "title";
        readonly text: "الخطوة التالية (أ10)";
    };
    'nextAction.a10Confirm': {
        readonly kind: "help";
        readonly text: "أ10: قرار (مؤكد)";
    };
    'nextAction.a10Suggest': {
        readonly kind: "help";
        readonly text: "أ10: مع اقتراح مفتوح";
    };
    'nextAction.a10Own': {
        readonly kind: "help";
        readonly text: "أ10: الطرف المقترِح";
    };
    'nextAction.a10Saving': {
        readonly kind: "help";
        readonly text: "أ10: إرسال وحفظ";
    };
    'nextAction.a10Skeleton': {
        readonly kind: "help";
        readonly text: "أ10: تحميل";
    };
    'nextAction.a10NoAsk': {
        readonly kind: "help";
        readonly text: "أ10: بلا مطلوب من هذا الطرف";
    };
    'nextAction.suggestionRows': {
        readonly kind: "help";
        readonly text: "الحالي · المقترح";
    };
    'booking.expectedPrice': {
        readonly kind: "badge";
        readonly text: "السعر المتوقع";
    };
    'booking.driverSetsPrice': {
        readonly kind: "help";
        readonly text: "يحدد السائق السعر";
    };
    'evidence.title': {
        readonly kind: "title";
        readonly text: "إثبات التسليم";
    };
    'evidence.takePhoto': {
        readonly kind: "button";
        readonly text: "التقط صورة";
    };
    'evidence.codeLabel': {
        readonly kind: "help";
        readonly text: "الرمز من المستلم";
    };
    'evidence.ownerSentence': {
        readonly kind: "help";
        readonly text: "المالك يؤكد التسليم.";
    };
    'evidence.confirm': {
        readonly kind: "button";
        readonly text: "أكّد التسليم";
    };
    'evidence.codeError': {
        readonly kind: "error";
        readonly text: "الرمز غير صحيح. تحقق منه مع المستلم.";
    };
    'evidence.entered': {
        readonly kind: "help";
        readonly text: "أُدخل الرمز ✓";
    };
    'evidence.retake': {
        readonly kind: "help";
        readonly text: "أعد الالتقاط";
    };
    'evidence.photoMissing': {
        readonly kind: "help";
        readonly text: "لم تُلتقط بعد";
    };
    'evidence.photoTaken': {
        readonly kind: "help";
        readonly text: "صورة مُلتقطة";
    };
    'location.openMaps': {
        readonly kind: "button";
        readonly text: "افتح في الخرائط";
    };
    'job.priceLabel': {
        readonly kind: "badge";
        readonly text: "سعرك";
    };
    'job.sendQuote': {
        readonly kind: "button";
        readonly text: "أرسل العرض";
    };
    'job.cannotDeliver': {
        readonly kind: "button";
        readonly text: "تعذّر التسليم";
    };
    'job.sendToOwner': {
        readonly kind: "button";
        readonly text: "أرسل إلى المالك";
    };
    'job.slideDelivered': {
        readonly kind: "button";
        readonly text: "اسحب: تمّ التسليم";
    };
    'driver.pending': {
        readonly kind: "badge";
        readonly text: "بانتظار الاعتماد";
    };
    'driver.approved': {
        readonly kind: "badge";
        readonly text: "معتمد";
    };
    'driver.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوض";
    };
    'driver.pendingSentence': {
        readonly kind: "help";
        readonly text: "طلبك قيد المراجعة. ستصلك الطلبات بعد الاعتماد.";
    };
    'sr.contactCall': {
        readonly kind: "screen-reader";
        readonly text: "اتصل بـ{name}";
    };
    'sr.contactWhatsapp': {
        readonly kind: "screen-reader";
        readonly text: "واتساب {name}، يفتح تطبيقاً آخر";
    };
    'sr.openMaps': {
        readonly kind: "screen-reader";
        readonly text: "افتح العنوان في الخرائط، يفتح تطبيقاً آخر";
    };
    'sr.jobTrack': {
        readonly kind: "screen-reader";
        readonly text: "مراحل التوصيل: المرحلة {current} من {total}";
    };
    'sr.evidenceNotTaken': {
        readonly kind: "screen-reader";
        readonly text: "لم تُلتقط بعد";
    };
    'sr.evidencePhoto': {
        readonly kind: "screen-reader";
        readonly text: "صورة";
    };
    'state.assigned': {
        readonly kind: "badge";
        readonly text: "سائق معيّن";
    };
    'state.decided': {
        readonly kind: "badge";
        readonly text: "تم القرار";
    };
    'state.awaitingOwner': {
        readonly kind: "badge";
        readonly text: "بانتظار المالك";
    };
    'state.driverBlocked': {
        readonly kind: "badge";
        readonly text: "تعذّر";
    };
    'state.driverActive': {
        readonly kind: "badge";
        readonly text: "قيد التنفيذ";
    };
    'state.driver': {
        readonly kind: "badge";
        readonly text: "السائق";
    };
    'state.stage': {
        readonly kind: "badge";
        readonly text: "المرحلة";
    };
    'visitor.locked': {
        readonly kind: "badge";
        readonly text: "زائر";
    };
    'delivery.requests': {
        readonly kind: "badge";
        readonly text: "الطلبات";
    };
    'delivery.drivers': {
        readonly kind: "badge";
        readonly text: "السائقون";
    };
    'delivery.myBookings': {
        readonly kind: "badge";
        readonly text: "حجوزاتي";
    };
    'delivery.bookingDetail': {
        readonly kind: "badge";
        readonly text: "تفاصيل الحجز";
    };
    'delivery.fFrom': {
        readonly kind: "button";
        readonly text: "من: أي محافظة";
    };
    'delivery.fTo': {
        readonly kind: "button";
        readonly text: "إلى: أي محافظة";
    };
    'delivery.fToday': {
        readonly kind: "button";
        readonly text: "اليوم: أي يوم";
    };
    'delivery.fCar': {
        readonly kind: "button";
        readonly text: "السيارة: أي نوع";
    };
    'delivery.fFavorites': {
        readonly kind: "badge";
        readonly text: "المفضلون";
    };
    'delivery.resultCount': {
        readonly kind: "help";
        readonly text: "12 سائقاً";
    };
    'delivery.priceChange': {
        readonly kind: "badge";
        readonly text: "سعر جديد";
    };
    'delivery.arrived': {
        readonly kind: "badge";
        readonly text: "وصل";
    };
    'delivery.approve': {
        readonly kind: "button";
        readonly text: "وافق";
    };
    'delivery.allFine': {
        readonly kind: "button";
        readonly text: "لا توجد مشكلة";
    };
    'delivery.upcoming': {
        readonly kind: "title";
        readonly text: "القادمة";
    };
    'delivery.stConfirmed': {
        readonly kind: "badge";
        readonly text: "مؤكد";
    };
    'delivery.stAwaiting': {
        readonly kind: "badge";
        readonly text: "بانتظار السائق";
    };
    'delivery.deadlineLine': {
        readonly kind: "help";
        readonly text: "ينتهي الرد بعد ساعتين";
    };
    'delivery.waMessage': {
        readonly kind: "help";
        readonly text: "مرحباً عمر، سؤال عن الطلب 20931";
    };
    'delivery.plateLabel': {
        readonly kind: "badge";
        readonly text: "اللوحة 23-4567";
    };
    'delivery.plateHint': {
        readonly kind: "help";
        readonly text: "تأكد منها قبل تسليم الغرض.";
    };
    'delivery.orderType': {
        readonly kind: "badge";
        readonly text: "توصيل";
    };
    'delivery.pickupAt': {
        readonly kind: "help";
        readonly text: "الجلب";
    };
    'delivery.arriveBy': {
        readonly kind: "help";
        readonly text: "الوصول";
    };
    'delivery.loadLabel': {
        readonly kind: "help";
        readonly text: "الحمولة";
    };
    'delivery.driverView': {
        readonly kind: "badge";
        readonly text: "وضع السائق";
    };
    'lab.h.statusTrack': {
        readonly kind: "title";
        readonly text: "مسار الحالة";
    };
    'lab.h.contactBar': {
        readonly kind: "title";
        readonly text: "اتصال وواتساب";
    };
    'lab.h.driverApprovalStatus': {
        readonly kind: "title";
        readonly text: "حالة اعتماد السائق";
    };
    'lab.h.deliveryCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة التوصيل";
    };
    'listing.perUnit': {
        readonly kind: "badge";
        readonly text: "/ {unit}";
    };
    'listing.from': {
        readonly kind: "badge";
        readonly text: "من";
    };
    'listing.unavailable': {
        readonly kind: "badge";
        readonly text: "غير متوفر";
    };
    'listing.byRequest': {
        readonly kind: "badge";
        readonly text: "بالطلب";
    };
    'tier.from': {
        readonly kind: "badge";
        readonly text: "من";
    };
    'tier.to': {
        readonly kind: "badge";
        readonly text: "إلى";
    };
    'tier.andAbove': {
        readonly kind: "badge";
        readonly text: "فما فوق";
    };
    'tier.tableName': {
        readonly kind: "title";
        readonly text: "شرائح السعر";
    };
    'tier.quantity': {
        readonly kind: "badge";
        readonly text: "الكمية";
    };
    'tier.unitPrice': {
        readonly kind: "badge";
        readonly text: "سعر الوحدة";
    };
    'tier.fromQty': {
        readonly kind: "title";
        readonly text: "من {n} {unit}";
    };
    'tier.yours': {
        readonly kind: "badge";
        readonly text: "كميتك";
    };
    'tier.highlightSr': {
        readonly kind: "screen-reader";
        readonly text: "الشريحة المطابقة لكميتك";
    };
    'supplier.oneOffer': {
        readonly kind: "badge";
        readonly text: "عرض واحد";
    };
    'supplier.twoOffers': {
        readonly kind: "badge";
        readonly text: "عرضان";
    };
    'supplier.offers': {
        readonly kind: "badge";
        readonly text: "{n} عروض";
    };
    'supplier.offersMany': {
        readonly kind: "badge";
        readonly text: "{n} عرضاً";
    };
    'supplier.verified': {
        readonly kind: "badge";
        readonly text: "موثّق";
    };
    'searchFilters.showListings': {
        readonly kind: "button";
        readonly text: "اعرض {count}";
    };
    'searchFilters.sortLatest': {
        readonly kind: "button";
        readonly text: "الأحدث";
    };
    'searchFilters.groupType': {
        readonly kind: "title";
        readonly text: "النوع";
    };
    'searchFilters.groupPlace': {
        readonly kind: "title";
        readonly text: "المكان";
    };
    'searchFilters.groupPrice': {
        readonly kind: "title";
        readonly text: "السعر بالدينار";
    };
    'searchFilters.groupPayment': {
        readonly kind: "title";
        readonly text: "طرق الدفع";
    };
    'searchFilters.groupPosted': {
        readonly kind: "title";
        readonly text: "وقت النشر";
    };
    'searchFilters.groupPricing': {
        readonly kind: "title";
        readonly text: "التسعير";
    };
    'searchFilters.groupCondition': {
        readonly kind: "title";
        readonly text: "الحالة والتوفر";
    };
    'searchFilters.city': {
        readonly kind: "caption";
        readonly text: "المدينة";
    };
    'searchFilters.deliversTo': {
        readonly kind: "caption";
        readonly text: "يوصّل إلى";
    };
    'searchFilters.verifiedOnly': {
        readonly kind: "title";
        readonly text: "موثّق فقط";
    };
    'searchFilters.madeInJordan': {
        readonly kind: "title";
        readonly text: "صنع في الأردن";
    };
    'searchFilters.quickCity': {
        readonly kind: "option";
        readonly text: "في عمان";
    };
    'searchFilters.quickUnder10': {
        readonly kind: "badge";
        readonly text: "أقل من 10 د";
    };
    'searchFilters.quickWeek': {
        readonly kind: "option";
        readonly text: "آخر أسبوع";
    };
    'searchFilters.quickVerified': {
        readonly kind: "option";
        readonly text: "موثّق";
    };
    'searchFilters.quickJordan': {
        readonly kind: "option";
        readonly text: "صنع في الأردن";
    };
    'searchFilters.noResultMarket': {
        readonly kind: "help";
        readonly text: "لا إعلان بهذا التحديد. السبب: «في عمان»";
    };
    'searchFilters.removeCauseMarket': {
        readonly kind: "button";
        readonly text: "أزل «في عمان»";
    };
    'searchFilters.typeCartons': {
        readonly kind: "option";
        readonly text: "كراتين";
    };
    'searchFilters.typeBags': {
        readonly kind: "option";
        readonly text: "أكياس وعلب";
    };
    'searchFilters.typeRolls': {
        readonly kind: "option";
        readonly text: "لُفّ وملفّات";
    };
    'searchFilters.payCash': {
        readonly kind: "option";
        readonly text: "كاش";
    };
    'searchFilters.payCliq': {
        readonly kind: "option";
        readonly text: "CliQ أو تحويل";
    };
    'searchFilters.payLater': {
        readonly kind: "option";
        readonly text: "آجل";
    };
    'searchFilters.payCheque': {
        readonly kind: "option";
        readonly text: "شيكات";
    };
    'searchFilters.postedDay': {
        readonly kind: "option";
        readonly text: "آخر 24 ساعة";
    };
    'searchFilters.postedWeek': {
        readonly kind: "option";
        readonly text: "آخر أسبوع";
    };
    'searchFilters.postedMonth': {
        readonly kind: "option";
        readonly text: "آخر شهر";
    };
    'searchFilters.pricingFixed': {
        readonly kind: "option";
        readonly text: "سعر ثابت";
    };
    'searchFilters.pricingTiers': {
        readonly kind: "option";
        readonly text: "حسب الكمية";
    };
    'searchFilters.pricingFrom': {
        readonly kind: "option";
        readonly text: "يبدأ من";
    };
    'searchFilters.pricingRequest': {
        readonly kind: "option";
        readonly text: "السعر عند التواصل";
    };
    'searchFilters.condNew': {
        readonly kind: "option";
        readonly text: "جديد";
    };
    'searchFilters.condUsed': {
        readonly kind: "option";
        readonly text: "مستعمل";
    };
    'searchFilters.condAvailable': {
        readonly kind: "option";
        readonly text: "متوفر";
    };
    'searchFilters.condOnDemand': {
        readonly kind: "option";
        readonly text: "حسب الطلب";
    };
    'gallery.imageOf': {
        readonly kind: "screen-reader";
        readonly text: "صورة {current} من {total}";
    };
    'gallery.prev': {
        readonly kind: "screen-reader";
        readonly text: "السابق";
    };
    'gallery.next': {
        readonly kind: "screen-reader";
        readonly text: "التالي";
    };
    'gallery.close': {
        readonly kind: "screen-reader";
        readonly text: "أغلق الصور";
    };
    'gallery.zoomIn': {
        readonly kind: "screen-reader";
        readonly text: "كبّر";
    };
    'gallery.zoomOut': {
        readonly kind: "screen-reader";
        readonly text: "صغّر";
    };
    'gallery.loadFailed': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل الصورة.";
    };
    'report.title': {
        readonly kind: "title";
        readonly text: "أبلغ عن العرض";
    };
    'report.details': {
        readonly kind: "badge";
        readonly text: "تفاصيل";
    };
    'report.detailsOptional': {
        readonly kind: "help";
        readonly text: "اختياري";
    };
    'report.detailsRequired': {
        readonly kind: "error";
        readonly text: "اكتب تفاصيل السبب.";
    };
    'report.send': {
        readonly kind: "button";
        readonly text: "أرسل البلاغ";
    };
    'report.chooseReason': {
        readonly kind: "error";
        readonly text: "اختر سبب البلاغ";
    };
    'report.sent': {
        readonly kind: "success";
        readonly text: "أُرسل البلاغ";
    };
    'editor.photos': {
        readonly kind: "badge";
        readonly text: "الصور";
    };
    'editor.listingName': {
        readonly kind: "badge";
        readonly text: "اسم العرض";
    };
    'editor.unit': {
        readonly kind: "badge";
        readonly text: "العبوة";
    };
    'editor.singlePrice': {
        readonly kind: "badge";
        readonly text: "سعر واحد";
    };
    'editor.tiers': {
        readonly kind: "badge";
        readonly text: "شرائح";
    };
    'editor.pricePerUnit': {
        readonly kind: "badge";
        readonly text: "السعر للعبوة";
    };
    'editor.sendReview': {
        readonly kind: "button";
        readonly text: "أرسل للمراجعة";
    };
    'editor.sendEdit': {
        readonly kind: "button";
        readonly text: "أرسل التعديل";
    };
    'editor.editTitle': {
        readonly kind: "title";
        readonly text: "عدّل العرض";
    };
    'editor.newTitle': {
        readonly kind: "title";
        readonly text: "عرض جديد";
    };
    'editor.unitHint': {
        readonly kind: "placeholder";
        readonly text: "كرتونة 12 قطعة";
    };
    'editor.priceMode': {
        readonly kind: "badge";
        readonly text: "السعر";
    };
    'editor.available': {
        readonly kind: "badge";
        readonly text: "متوفر";
    };
    'editor.description': {
        readonly kind: "badge";
        readonly text: "الوصف";
    };
    'editor.nameRequired': {
        readonly kind: "error";
        readonly text: "أدخل اسم العرض.";
    };
    'editor.unitRequired': {
        readonly kind: "error";
        readonly text: "أدخل العبوة.";
    };
    'editor.priceRequired': {
        readonly kind: "error";
        readonly text: "أدخل السعر.";
    };
    'editor.photoRequired': {
        readonly kind: "error";
        readonly text: "أضف صورة واحدة على الأقل.";
    };
    'listing.reviewPending': {
        readonly kind: "badge";
        readonly text: "قيد المراجعة";
    };
    'listing.approved': {
        readonly kind: "badge";
        readonly text: "معتمد";
    };
    'listing.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوض";
    };
    'listing.editPending': {
        readonly kind: "help";
        readonly text: "تعديل قيد المراجعة";
    };
    'listing.editRejected': {
        readonly kind: "badge";
        readonly text: "رُفض التعديل";
    };
    'listing.priceOnRequest': {
        readonly kind: "help";
        readonly text: "السعر عند التواصل";
    };
    'listing.staleHint': {
        readonly kind: "help";
        readonly text: "قد لا يكون محدّثاً";
    };
    'listing.noLonger': {
        readonly kind: "help";
        readonly text: "لم يعد متاحاً";
    };
    'listing.unavailablePrice': {
        readonly kind: "help";
        readonly text: "غير متاح";
    };
    'lab.h.placeLine': {
        readonly kind: "title";
        readonly text: "سطر المكان";
    };
    'sellerLine.title': {
        readonly kind: "title";
        readonly text: "تبيع بالجملة؟";
    };
    'sellerLine.body': {
        readonly kind: "help";
        readonly text: "أضف إعلانك، ويصلك أصحاب المشاريع";
    };
    'lab.h.sellerLine': {
        readonly kind: "title";
        readonly text: "سطر البائع";
    };
    'lab.h.listingHeader': {
        readonly kind: "title";
        readonly text: "رأس تفاصيل الإعلان";
    };
    'lab.h.resultLine': {
        readonly kind: "title";
        readonly text: "سطر النتائج";
    };
    'listing.remove': {
        readonly kind: "button";
        readonly text: "أزل";
    };
    'listing.saveOf': {
        readonly kind: "screen-reader";
        readonly text: "احفظ الإعلان، {name}";
    };
    'listing.verifiedWord': {
        readonly kind: "screen-reader";
        readonly text: "موثّق";
    };
    'listing.deliversWord': {
        readonly kind: "screen-reader";
        readonly text: "توصيل متاح";
    };
    'sr.galleryRegion': {
        readonly kind: "screen-reader";
        readonly text: "معرض";
    };
    'sr.tierTable': {
        readonly kind: "screen-reader";
        readonly text: "شرائح السعر";
    };
    'lab.h.listingCard': {
        readonly kind: "title";
        readonly text: "بطاقة عرض";
    };
    'lab.h.gallery': {
        readonly kind: "title";
        readonly text: "صور العرض والعارض";
    };
    'lab.gallery.review': {
        readonly kind: "help";
        readonly text: "أدمون: مراجعة الصور — كلها معاً، برقمها وبزر الرفض";
    };
    'lab.stepList.keys': {
        readonly kind: "help";
        readonly text: "R3/8: خطوات التنزيل — أيقونة الطرف والفاصل بين السطور";
    };
    'lab.actionBar.choices': {
        readonly kind: "help";
        readonly text: "MICRO-ADMIN: شريط القرار — choices وplacement=\"pane\" وguardKey";
    };
    'lab.reviewQueueItem.admin': {
        readonly kind: "help";
        readonly text: "MICRO-ADMIN: العمر المتجاوز (ageTone=\"problem\") والعنصر المفتوح (selected)";
    };
    'lab.startCard.tiles': {
        readonly kind: "help";
        readonly text: "tile (J07) — بطاقات أول يوم برسوم النموذج";
    };
    'lab.stepList.lg': {
        readonly kind: "help";
        readonly text: "size=\"lg\" — خطوات رحلة الدخول (J04/J16)";
    };
    'lab.inlineBanner.sm': {
        readonly kind: "help";
        readonly text: "size=\"sm\" — الشريط المدمج في تدفق الصفحة (J13/J14/J15)";
    };
    'lab.quantityStepper.lg': {
        readonly kind: "help";
        readonly text: "size=\"lg\" — عدّاد تفاصيل الإعلان (S12)";
    };
    'lab.h.priceTierTable': {
        readonly kind: "title";
        readonly text: "جدول شرائح السعر";
    };
    'lab.h.supplierHeader': {
        readonly kind: "title";
        readonly text: "رأس صفحة المورد";
    };
    'lab.h.reportSheet': {
        readonly kind: "title";
        readonly text: "ورقة الإبلاغ";
    };
    'lab.h.listingStatusBadge': {
        readonly kind: "title";
        readonly text: "شارة حالة العرض";
    };
    'lab.h.marketCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة السوق";
    };
    'lab.h.categoriesGrid': {
        readonly kind: "title";
        readonly text: "شبكة الأقسام (M-01)";
    };
    'market.categoriesGrid': {
        readonly kind: "help";
        readonly text: "صفّان من 4، و«المزيد» رابط";
    };
    'market.categoriesGridRow1': {
        readonly kind: "help";
        readonly text: "الافتراضي صف واحد (العمليات)";
    };
    'market.categoriesGroup': {
        readonly kind: "screen-reader";
        readonly text: "الأقسام";
    };
    'lab.h.marketCard': {
        readonly kind: "title";
        readonly text: "بطاقة السوق (2.1.1)";
    };
    'market.marketCard': {
        readonly kind: "help";
        readonly text: "المربعة بخياراتها وزر الحفظ الحي";
    };
    'market.miniRail': {
        readonly kind: "help";
        readonly text: "البطاقة المصغرة (شاهدتها مؤخراً)";
    };
    'lab.h.marketTierBuilder': {
        readonly kind: "title";
        readonly text: "باني الشرائح (2.1.11)";
    };
    'market.tierFromModel': {
        readonly kind: "help";
        readonly text: "نموذج «من كمية» بحدود السوق (2 و6)";
    };
    'market.tierMinOrder': {
        readonly kind: "badge";
        readonly text: "الحد الأدنى للطلب";
    };
    'market.tierCount': {
        readonly kind: "badge";
        readonly text: "الشرائح:";
    };
    'lab.h.m09': {
        readonly kind: "title";
        readonly text: "تفاصيل الإعلان (M-09)";
    };
    'market.m09Hint': {
        readonly kind: "sentence";
        readonly text: "الشريط الفرعي بـmore†، والمعرض تحت الشريط، والحفظ وحده فوق الصورة، واللاصق بلا TabBar";
    };
    'market.detailTitle': {
        readonly kind: "title";
        readonly text: "تفاصيل الإعلان";
    };
    'market.moreOptions': {
        readonly kind: "title";
        readonly text: "خيارات الإعلان";
    };
    'market.share': {
        readonly kind: "button";
        readonly text: "شارك";
    };
    'market.reportListing': {
        readonly kind: "button";
        readonly text: "أبلغ عن الإعلان";
    };
    'market.shared': {
        readonly kind: "success";
        readonly text: "نُسخ الرابط";
    };
    'market.reported': {
        readonly kind: "success";
        readonly text: "أبلغت عن هذا الإعلان.";
    };
    'market.dealInfo': {
        readonly kind: "title";
        readonly text: "معلومات التعامل";
    };
    'market.quantityLabel': {
        readonly kind: "title";
        readonly text: "الكمية ({unit})";
    };
    'market.estimate': {
        readonly kind: "help";
        readonly text: "القيمة التقديرية:";
    };
    'market.nonBinding': {
        readonly kind: "sentence";
        readonly text: "تقدير غير ملزم، السعر النهائي يُتفق عليه مع المورد.";
    };
    'market.similar': {
        readonly kind: "title";
        readonly text: "إعلانات مشابهة";
    };
    'market.bridgeNote': {
        readonly kind: "sentence";
        readonly text: "مايكرو يربطك بالمورد فقط، ولا يتدخل في الاتفاق أو الدفع.";
    };
    'market.showMore': {
        readonly kind: "button";
        readonly text: "عرض المزيد";
    };
    'market.showLess': {
        readonly kind: "button";
        readonly text: "عرض أقل";
    };
    'market.saveToggled': {
        readonly kind: "screen-reader";
        readonly text: "محفوظ";
    };
    'review.newListing': {
        readonly kind: "badge";
        readonly text: "عرض جديد";
    };
    'review.editListing': {
        readonly kind: "badge";
        readonly text: "تعديل عرض";
    };
    'review.newDriver': {
        readonly kind: "badge";
        readonly text: "سائق جديد";
    };
    'review.report': {
        readonly kind: "badge";
        readonly text: "بلاغ";
    };
    'review.sinceAgo': {
        readonly kind: "help";
        readonly text: "منذ {duration}";
    };
    'review.emptyQueue': {
        readonly kind: "empty";
        readonly text: "لا توجد عناصر بانتظار المراجعة.";
    };
    'review.emptyReports': {
        readonly kind: "empty";
        readonly text: "لا توجد بلاغات.";
    };
    'review.beforeApprove': {
        readonly kind: "title";
        readonly text: "بنود التحقق";
    };
    'review.firstListing': {
        readonly kind: "badge";
        readonly text: "أول عرض";
    };
    'review.verificationCall': {
        readonly kind: "help";
        readonly text: "أجريت اتصال التحقق مع المورد";
    };
    'review.tickAllFirst': {
        readonly kind: "help";
        readonly text: "حدّد جميع البنود أولاً.";
    };
    'review.decisionReason': {
        readonly kind: "badge";
        readonly text: "سبب القرار";
    };
    'review.approve': {
        readonly kind: "button";
        readonly text: "اعتمد العرض";
    };
    'review.reject': {
        readonly kind: "button";
        readonly text: "ارفض العرض";
    };
    'review.sendRejection': {
        readonly kind: "button";
        readonly text: "أرسل الرفض";
    };
    'review.approvedToast': {
        readonly kind: "success";
        readonly text: "اعتُمد العرض";
    };
    'review.rejectedToast': {
        readonly kind: "success";
        readonly text: "رُفض العرض";
    };
    'review.writeReason': {
        readonly kind: "error";
        readonly text: "اكتب سبب القرار.";
    };
    'reportItem.one': {
        readonly kind: "badge";
        readonly text: "بلاغ";
    };
    'reportItem.two': {
        readonly kind: "badge";
        readonly text: "بلاغان";
    };
    'reportItem.few': {
        readonly kind: "badge";
        readonly text: "{count} بلاغات";
    };
    'driverReview.approve': {
        readonly kind: "button";
        readonly text: "اعتمد السائق";
    };
    'driverReview.reject': {
        readonly kind: "button";
        readonly text: "ارفض";
    };
    'driverReview.approvedToast': {
        readonly kind: "success";
        readonly text: "اعتُمد السائق";
    };
    'driverReview.attachments': {
        readonly kind: "title";
        readonly text: "المرفقات";
    };
    'sr.unread': {
        readonly kind: "screen-reader";
        readonly text: "غير مقروء";
    };
    'sr.reviewItems': {
        readonly kind: "screen-reader";
        readonly text: "{count} بنود، حُدّد منها {ticked}";
    };
    'lab.h.reviewQueueItem': {
        readonly kind: "title";
        readonly text: "صف طابور المراجعة";
    };
    'lab.h.decisionCard': {
        readonly kind: "title";
        readonly text: "ورقة قرار الاعتماد";
    };
    'lab.h.driverApprovalCard': {
        readonly kind: "title";
        readonly text: "ورقة اعتماد سائق";
    };
    'lab.h.reportItem': {
        readonly kind: "title";
        readonly text: "صف عرض مبلَّغاً";
    };
    'lab.h.reviewCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة المراجعة";
    };
    'ask.title': {
        readonly kind: "title";
        readonly text: "اسأل مايكرو";
    };
    'ask.askMicro': {
        readonly kind: "screen-reader";
        readonly text: "اكتب سؤالك لمايكرو";
    };
    'ask.contextPrefix': {
        readonly kind: "help";
        readonly text: "تسأل عن: {context}";
    };
    'ask.you': {
        readonly kind: "screen-reader";
        readonly text: "أنت:";
    };
    'ask.notSent': {
        readonly kind: "error";
        readonly text: "لم يُرسل";
    };
    'ask.resend': {
        readonly kind: "button";
        readonly text: "أعد الإرسال";
    };
    'ask.microPrefix': {
        readonly kind: "screen-reader";
        readonly text: "مايكرو:";
    };
    'ask.incomplete': {
        readonly kind: "error";
        readonly text: "لم يكتمل الجواب.";
    };
    'ask.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    'ask.howCalculated': {
        readonly kind: "button";
        readonly text: "كيف حُسب؟";
    };
    'ask.numberSource': {
        readonly kind: "title";
        readonly text: "كيف حُسب الرقم";
    };
    'ask.opinion': {
        readonly kind: "title";
        readonly text: "رأي المساعد الذكي";
    };
    'ask.explainWorking': {
        readonly kind: "help";
        readonly text: "جارٍ إعداد الشرح…";
    };
    'ask.explainLate': {
        readonly kind: "help";
        readonly text: "ما زال الشرح قيد الإعداد…";
    };
    'ask.explainFailed': {
        readonly kind: "error";
        readonly text: "تعذّر إعداد الشرح، والرقم أعلاه لا يتأثر.";
    };
    'ask.operations': {
        readonly kind: "title";
        readonly text: "العمليات";
    };
    'ask.operationsCount': {
        readonly kind: "title";
        readonly text: "العمليات ({count})";
    };
    'ask.showAll': {
        readonly kind: "button";
        readonly text: "عرض الكل";
    };
    'ask.mayMiss': {
        readonly kind: "title";
        readonly text: "ما قد ينقص";
    };
    'ask.navStatus': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {status}";
    };
    'ask.assistant.title': {
        readonly kind: "title";
        readonly text: "إذن المساعد الذكي";
    };
    'ask.assistant.returned': {
        readonly kind: "sentence";
        readonly text: "وافقت سابقاً على إرسال السؤال وحده. صارت أرقام مشروعك تُرسل معه، فنطلب إذنك من جديد.";
    };
    'ask.assistant.sentQuestion': {
        readonly kind: "help";
        readonly text: "سؤالك";
    };
    'ask.assistant.sentNumbers': {
        readonly kind: "help";
        readonly text: "ما يحتاجه السؤال من أرقام مشروعك وطلباتك";
    };
    'ask.assistant.sentNotes': {
        readonly kind: "help";
        readonly text: "ملاحظاتك، حين يحتاجها السؤال";
    };
    'ask.assistant.sentNotesLine': {
        readonly kind: "sentence";
        readonly text: "قد يبقى فيها ما كتبته بنفسك، مثل اسم غير مسجّل.";
    };
    'ask.assistant.sentMemory': {
        readonly kind: "help";
        readonly text: "ما طلبت من المساعد أن يتذكّره";
    };
    'ask.assistant.sentVoice': {
        readonly kind: "help";
        readonly text: "تسجيلك الصوتي، ليصير نصاً";
    };
    'ask.assistant.keptNames': {
        readonly kind: "help";
        readonly text: "أسماء الزبائن والموردين المسجّلة";
    };
    'ask.assistant.keptNamesLine': {
        readonly kind: "help";
        readonly text: "يُرسل رمز بدل كل اسم، مثل «زبون 1».";
    };
    'ask.assistant.keptPhones': {
        readonly kind: "help";
        readonly text: "أرقام الهواتف";
    };
    'ask.assistant.keptPhonesLine': {
        readonly kind: "help";
        readonly text: "تُحذف قبل الإرسال.";
    };
    'ask.assistant.note': {
        readonly kind: "sentence";
        readonly text: "المساعد الذكي خدمة خارج مايكرو. توقفه متى شئت من «الخصوصية».";
    };
    'ask.assistant.agree': {
        readonly kind: "button";
        readonly text: "أوافق";
    };
    'ask.assistant.refuse': {
        readonly kind: "button";
        readonly text: "لا أوافق";
    };
    'ask.remember.title': {
        readonly kind: "title";
        readonly text: "هل أتذكّر هذا؟";
    };
    'ask.remember.note': {
        readonly kind: "sentence";
        readonly text: "قد يُرسل مع أسئلتك إلى المساعد الذكي. تحذفه متى شئت من الإعدادات.";
    };
    'ask.remember.project': {
        readonly kind: "sentence";
        readonly text: "يُحفظ لمشروع {name} وحده.";
    };
    'ask.remember.fullTitle': {
        readonly kind: "title";
        readonly text: "القائمة ممتلئة";
    };
    'ask.remember.full': {
        readonly kind: "sentence";
        readonly text: "يتذكّر المساعد {count} معلومة لكل مشروع. احذف واحدة لتحفظ هذه.";
    };
    'ask.remember.open': {
        readonly kind: "button";
        readonly text: "افتح القائمة";
    };
    'ask.remember.field': {
        readonly kind: "title";
        readonly text: "ما سأتذكّره";
    };
    'ask.remember.yes': {
        readonly kind: "button";
        readonly text: "نعم";
    };
    'ask.remember.no': {
        readonly kind: "button";
        readonly text: "لا";
    };
    'ask.remember.done': {
        readonly kind: "success";
        readonly text: "سأتذكّر هذا";
    };
    'ask.remember.failed': {
        readonly kind: "error";
        readonly text: "تعذّر الحفظ. حاول مرة أخرى.";
    };
    'ask.improve.title': {
        readonly kind: "sentence";
        readonly text: "أرسل السؤال لتحسين مايكرو";
    };
    'ask.improve.note': {
        readonly kind: "sentence";
        readonly text: "يُرسل هذا النص وحده. احذف منه أي اسم أو رقم لا تريد إرساله.";
    };
    'ask.improve.field': {
        readonly kind: "title";
        readonly text: "النص الذي سيُرسل";
    };
    'ask.improve.send': {
        readonly kind: "button";
        readonly text: "أرسل النص";
    };
    'ask.improve.cancel': {
        readonly kind: "button";
        readonly text: "لا ترسل";
    };
    'ask.improve.done': {
        readonly kind: "success";
        readonly text: "أُرسل السؤال، شكراً لك";
    };
    'ask.improve.failed': {
        readonly kind: "error";
        readonly text: "تعذّر الإرسال. لم يُرسل شيء.";
    };
    'ask.limit.one': {
        readonly kind: "help";
        readonly text: "بقي لك اليوم جواب واحد من المساعد الذكي.";
    };
    'ask.limit.two': {
        readonly kind: "help";
        readonly text: "بقي لك اليوم جوابان من المساعد الذكي.";
    };
    'ask.limit.few': {
        readonly kind: "help";
        readonly text: "بقي لك اليوم {count} أجوبة من المساعد الذكي.";
    };
    'ask.limit.over': {
        readonly kind: "help";
        readonly text: "انتهت أجوبة المساعد الذكي لليوم.";
    };
    'ask.limit.back': {
        readonly kind: "help";
        readonly text: "تعود {time}.";
    };
    'ask.limit.works': {
        readonly kind: "help";
        readonly text: "الأرقام والبحث والتسجيل تعمل الآن كالمعتاد.";
    };
    'ask.staleNumber': {
        readonly kind: "help";
        readonly text: "حُسب في {time}";
    };
    'ask.staleOpinion': {
        readonly kind: "help";
        readonly text: "كُتب في {time}";
    };
    'ask.reckonNow': {
        readonly kind: "button";
        readonly text: "احسبه الآن";
    };
    'ask.askAgain': {
        readonly kind: "button";
        readonly text: "اسأل من جديد";
    };
    'askDraft.previous': {
        readonly kind: "help";
        readonly text: "سجّلت عملية مثلها {time}";
    };
    'askDraft.recordSecond': {
        readonly kind: "button";
        readonly text: "سجّل عملية ثانية";
    };
    'ask.fullTable': {
        readonly kind: "button";
        readonly text: "الجدول كاملاً";
    };
    'ask.gone': {
        readonly kind: "help";
        readonly text: "لم يعد متاحاً";
    };
    'ask.limitPermission': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع.";
    };
    'ask.limitData': {
        readonly kind: "help";
        readonly text: "لا تتوفر بيانات كافية للإجابة عن هذا السؤال.";
    };
    'ask.recordVoice': {
        readonly kind: "screen-reader";
        readonly text: "سجّل صوتاً";
    };
    'ask.send': {
        readonly kind: "screen-reader";
        readonly text: "أرسل";
    };
    'ask.close': {
        readonly kind: "button";
        readonly text: "أغلق اسأل مايكرو";
    };
    'ask.historyTitle': {
        readonly kind: "button";
        readonly text: "المحادثات السابقة";
    };
    'ask.button_name': {
        readonly kind: "button";
        readonly text: "اسأل مايكرو";
    };
    'ask.fieldPlaceholder': {
        readonly kind: "placeholder";
        readonly text: "اكتب سؤالك…";
    };
    'ask.thinkingStill': {
        readonly kind: "help";
        readonly text: "ما زال البحث جارياً…";
    };
    'ask.jumpLatest': {
        readonly kind: "screen-reader";
        readonly text: "الانتقال إلى آخر المحادثة";
    };
    'ask.hintNormal': {
        readonly kind: "placeholder";
        readonly text: "اسأل أو اطلب…";
    };
    'ask.hintQuestion': {
        readonly kind: "placeholder";
        readonly text: "أو اكتب جوابك…";
    };
    'ask.hintCard': {
        readonly kind: "placeholder";
        readonly text: "أو اكتب ما تريد تغييره…";
    };
    'ask.amountEntry': {
        readonly kind: "screen-reader";
        readonly text: "أدخل المبلغ";
    };
    'ask.amountPlaceholder': {
        readonly kind: "placeholder";
        readonly text: "0.000";
    };
    'ask.backToWriting': {
        readonly kind: "button";
        readonly text: "رجوع إلى الكتابة";
    };
    'askReplies.group': {
        readonly kind: "screen-reader";
        readonly text: "اختر جوابك";
    };
    'lab.h.askReplies': {
        readonly kind: "title";
        readonly text: "أزرار جواب مايكرو";
    };
    'lab.h.askTrial': {
        readonly kind: "title";
        readonly text: "تجربة داخل المحادثة";
    };
    'lab.h.askConsent': {
        readonly kind: "title";
        readonly text: "إذن المساعد الذكي";
    };
    'askDraft.badgeUnsaved': {
        readonly kind: "badge";
        readonly text: "لم يُحفظ";
    };
    'askDraft.badgeSaved': {
        readonly kind: "badge";
        readonly text: "حُفظ";
    };
    'askDraft.badgeMissing': {
        readonly kind: "badge";
        readonly text: "غير مكتمل";
    };
    'askDraft.badgeEditing': {
        readonly kind: "badge";
        readonly text: "تعديل";
    };
    'askDraft.badgeUnknown': {
        readonly kind: "badge";
        readonly text: "غير مؤكد";
    };
    'askDraft.badgeNotDone': {
        readonly kind: "badge";
        readonly text: "لم يُنفَّذ";
    };
    'askDraft.confirm': {
        readonly kind: "button";
        readonly text: "تأكيد";
    };
    'askDraft.confirmAll': {
        readonly kind: "button";
        readonly text: "تأكيد الكل ({count})";
    };
    'askDraft.completeMissing': {
        readonly kind: "button";
        readonly text: "أكمل البيانات";
    };
    'askDraft.done': {
        readonly kind: "button";
        readonly text: "تم";
    };
    'askDraft.saving': {
        readonly kind: "button";
        readonly text: "جارٍ الحفظ…";
    };
    'askDraft.retryRest': {
        readonly kind: "button";
        readonly text: "أعد محاولة الباقي";
    };
    'askDraft.verify': {
        readonly kind: "button";
        readonly text: "تحقّق";
    };
    'askDraft.prepare': {
        readonly kind: "button";
        readonly text: "تجهيز";
    };
    'askDraft.open': {
        readonly kind: "button";
        readonly text: "فتح";
    };
    'askDraft.undo': {
        readonly kind: "button";
        readonly text: "تراجع";
    };
    'askDraft.edit': {
        readonly kind: "button";
        readonly text: "تعديل";
    };
    'askDraft.cancel': {
        readonly kind: "button";
        readonly text: "إلغاء";
    };
    'askDraft.back': {
        readonly kind: "button";
        readonly text: "رجوع";
    };
    'askDraft.undoEdit': {
        readonly kind: "button";
        readonly text: "تراجع عن التعديل";
    };
    'askDraft.choose': {
        readonly kind: "button";
        readonly text: "اختر";
    };
    'askDraft.allDetails': {
        readonly kind: "button";
        readonly text: "كل التفاصيل ({count})";
    };
    'askDraft.allThings': {
        readonly kind: "button";
        readonly text: "كل العناصر ({count})";
    };
    'askDraft.confirmIt': {
        readonly kind: "help";
        readonly text: "يتطلب التحقق";
    };
    'askDraft.warningIrreversible': {
        readonly kind: "help";
        readonly text: "لا يمكن التراجع بعد التنفيذ.";
    };
    'askDraft.unknownLine': {
        readonly kind: "help";
        readonly text: "انقطع الاتصال. جارٍ التحقق من حفظ العملية.";
    };
    'askDraft.offlineLine': {
        readonly kind: "help";
        readonly text: "لا يوجد اتصال بالإنترنت. ستبقى البطاقة هنا لتؤكدها بعد عودته.";
    };
    'askDraft.failedLine': {
        readonly kind: "error";
        readonly text: "لم يكتمل الحفظ، ولم تتغير أرقامك.";
    };
    'askDraft.receiptSaved': {
        readonly kind: "help";
        readonly text: "حُفظ";
    };
    'askDraft.receiptCancelled': {
        readonly kind: "help";
        readonly text: "أُلغيت العملية، ولم يُحفظ شيء";
    };
    'askDraft.receiptUndone': {
        readonly kind: "help";
        readonly text: "تم التراجع";
    };
    'askDraft.receiptHeld': {
        readonly kind: "help";
        readonly text: "لم يُحفظ، بانتظار تأكيدك";
    };
    'askDraft.receiptExpired': {
        readonly kind: "help";
        readonly text: "انتهت مهلة التأكيد";
    };
    'ask.stopAnswer': {
        readonly kind: "button";
        readonly text: "أوقف الإجابة";
    };
    'ask.stateBusy': {
        readonly kind: "badge";
        readonly text: "مايكرو يعمل";
    };
    'ask.stateScreen': {
        readonly kind: "badge";
        readonly text: "الشاشة الكاملة";
    };
    'state.offline': {
        readonly kind: "badge";
        readonly text: "بلا اتصال";
    };
    'ask.offline': {
        readonly kind: "error";
        readonly text: "انقطع الاتصال بالإنترنت.";
    };
    'ask.thinkingSr': {
        readonly kind: "screen-reader";
        readonly text: "يعمل مايكرو على الجواب";
    };
    'sr.howCalculated': {
        readonly kind: "screen-reader";
        readonly text: "كيف حُسب {label}";
    };
    'sr.askAbout': {
        readonly kind: "screen-reader";
        readonly text: "اسأل مايكرو عن {label}";
    };
    'lab.h.askPanel': {
        readonly kind: "title";
        readonly text: "لوحة المساعد Ask";
    };
    'lab.h.askContextChip': {
        readonly kind: "title";
        readonly text: "رقاقة سياق السؤال";
    };
    'lab.h.askContextChipCaption': {
        readonly kind: "title";
        readonly text: "سطران: المشروع والتعليق";
    };
    'lab.h.askUserMessage': {
        readonly kind: "title";
        readonly text: "رسالة المستخدم";
    };
    'lab.h.askAnswer': {
        readonly kind: "title";
        readonly text: "جواب مايكرو النصي";
    };
    'lab.h.askComputedResult': {
        readonly kind: "title";
        readonly text: "رقم محسوب ومصدره";
    };
    'lab.h.askInlineTable': {
        readonly kind: "title";
        readonly text: "جدول داخل الجواب";
    };
    'lab.h.askNavResult': {
        readonly kind: "title";
        readonly text: "كائن من الجواب";
    };
    'lab.h.askDraftCard': {
        readonly kind: "title";
        readonly text: "مسودة من الجواب";
    };
    'lab.h.askLimit': {
        readonly kind: "title";
        readonly text: "جواب خارج الصلاحيات";
    };
    'lab.h.askThinking': {
        readonly kind: "title";
        readonly text: "انتظار الجواب";
    };
    'lab.h.askAboutThis': {
        readonly kind: "title";
        readonly text: "زر اسأل عنه";
    };
    'lab.h.askCompose': {
        readonly kind: "title";
        readonly text: "تركيب محادثة Ask";
    };
    'chart.table': {
        readonly kind: "screen-reader";
        readonly text: "جدول";
    };
    'chart.chart': {
        readonly kind: "screen-reader";
        readonly text: "رسم بياني";
    };
    'chart.empty': {
        readonly kind: "empty";
        readonly text: "لا توجد بيانات لهذه الفترة.";
    };
    'chart.thisWeek': {
        readonly kind: "badge";
        readonly text: "هذا الأسبوع";
    };
    'chart.lastWeek': {
        readonly kind: "badge";
        readonly text: "الأسبوع الماضي";
    };
    'chart.other': {
        readonly kind: "badge";
        readonly text: "أخرى";
    };
    'chart.all': {
        readonly kind: "button";
        readonly text: "الكل";
    };
    'chart.incomplete': {
        readonly kind: "help";
        readonly text: "بيانات غير مكتملة";
    };
    'chart.previousPeriod': {
        readonly kind: "help";
        readonly text: "الفترة الماضية";
    };
    'chart.thisPeriod': {
        readonly kind: "help";
        readonly text: "هذه الفترة";
    };
    'chart.previousShort': {
        readonly kind: "help";
        readonly text: "الماضي";
    };
    'chart.srPrevious': {
        readonly kind: "screen-reader";
        readonly text: "والفترة الماضية {value}";
    };
    'chart.incompleteSr': {
        readonly kind: "screen-reader";
        readonly text: "بيانات غير مكتملة";
    };
    'lab.h.chartCard': {
        readonly kind: "title";
        readonly text: "غلاف الرسم المشترك";
    };
    'lab.h.chartBars': {
        readonly kind: "title";
        readonly text: "أعمدة مبيعات الأيام";
    };
    'lab.h.chartNegative': {
        readonly kind: "title";
        readonly text: "أعمدة فيها خسارة";
    };
    'lab.h.chartRanked': {
        readonly kind: "title";
        readonly text: "أعلى الزبائن بالقيمة";
    };
    'lab.h.chartLine': {
        readonly kind: "title";
        readonly text: "خط تغير سنة";
    };
    'lab.h.chartStacked': {
        readonly kind: "title";
        readonly text: "توزيع الخارج بالنسب";
    };
    'lab.h.chartCompare': {
        readonly kind: "title";
        readonly text: "مقارنة أسبوعين";
    };
    'lab.h.chartBalance': {
        readonly kind: "title";
        readonly text: "ميزان الدخل والخرج";
    };
    'lab.h.chartQuad': {
        readonly kind: "title";
        readonly text: "أرقام حول رقم";
    };
    'lab.h.chartRing': {
        readonly kind: "title";
        readonly text: "حلقة المصاريف";
    };
    'lab.h.chartTanks': {
        readonly kind: "title";
        readonly text: "نسب الإنجاز";
    };
    'lab.h.chartsCompose': {
        readonly kind: "title";
        readonly text: "تركيب الرسوم";
    };
    'manage.unknownBalance': {
        readonly kind: "badge";
        readonly text: "غير معروف";
    };
    'manage.emptyPeriod': {
        readonly kind: "empty";
        readonly text: "لا توجد بيانات لهذه الفترة.";
    };
    'manage.srTotal': {
        readonly kind: "screen-reader";
        readonly text: "المجموع";
    };
    'manage.srExpand': {
        readonly kind: "screen-reader";
        readonly text: "توسيع";
    };
    'manage.srCollapse': {
        readonly kind: "screen-reader";
        readonly text: "طي";
    };
    'manage.srHasOrders': {
        readonly kind: "screen-reader";
        readonly text: "يتضمن طلبات";
    };
    'manage.srPrevWeek': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع السابق";
    };
    'manage.srNextWeek': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع التالي";
    };
    'manage.srMonth': {
        readonly kind: "screen-reader";
        readonly text: "الشهر";
    };
    'manage.today': {
        readonly kind: "button";
        readonly text: "اليوم";
    };
    'manage.reversalOf': {
        readonly kind: "help";
        readonly text: "تلغي حركة {date}";
    };
    'manage.cancelledOn': {
        readonly kind: "badge";
        readonly text: "أُلغيت {date}";
    };
    'manage.aDeliver': {
        readonly kind: "button";
        readonly text: "تم التسليم";
    };
    'manage.aCollectNow': {
        readonly kind: "button";
        readonly text: "تحصيل";
    };
    'manage.aHideTracker': {
        readonly kind: "button";
        readonly text: "حذف من المتتبّع";
    };
    'manage.stCancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    'manage.stScheduled': {
        readonly kind: "badge";
        readonly text: "قادمة";
    };
    'manage.stLate': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    'manage.ageToday': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    'manage.ageYesterday': {
        readonly kind: "badge";
        readonly text: "أمس";
    };
    'manage.ageTwoDays': {
        readonly kind: "badge";
        readonly text: "منذ يومين";
    };
    'manage.ageDays': {
        readonly kind: "help";
        readonly text: "منذ {days} أيام";
    };
    'manage.ageDaysAcc': {
        readonly kind: "help";
        readonly text: "منذ {days} يوماً";
    };
    'manage.ageBeforeTwoDays': {
        readonly kind: "badge";
        readonly text: "قبل يومين";
    };
    'manage.ageBeforeDays': {
        readonly kind: "help";
        readonly text: "قبل {days} أيام";
    };
    'manage.ageBeforeDaysAcc': {
        readonly kind: "help";
        readonly text: "قبل {days} يوماً";
    };
    'manage.gonePair': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {gone}";
    };
    'manage.actionPair': {
        readonly kind: "screen-reader";
        readonly text: "{action}، {name}";
    };
    'manage.morePair': {
        readonly kind: "screen-reader";
        readonly text: "خيارات أخرى، {name}";
    };
    'order.srAdLabel': {
        readonly kind: "screen-reader";
        readonly text: "الإعلان {number}";
    };
    'manage.compareSlot': {
        readonly kind: "screen-reader";
        readonly text: "{label}: {current} {value}، {previous} {prev}";
    };
    'manage.arrowSr': {
        readonly kind: "screen-reader";
        readonly text: "،";
    };
    'decision.title': {
        readonly kind: "title";
        readonly text: "مراجعة العرض";
    };
    'decision.before': {
        readonly kind: "title";
        readonly text: "قبل الاعتماد";
    };
    'decision.reason': {
        readonly kind: "badge";
        readonly text: "سبب الرفض";
    };
    'decision.reasonOptional': {
        readonly kind: "help";
        readonly text: "اختياري مع سبب جاهز";
    };
    'driver.title': {
        readonly kind: "title";
        readonly text: "مراجعة السائق";
    };
    'report.reasonPrefix': {
        readonly kind: "screen-reader";
        readonly text: "السبب: ";
    };
    's.quick_actions': {
        readonly kind: "screen-reader";
        readonly text: "عمليات سريعة";
    };
    'sr.suggestions': {
        readonly kind: "screen-reader";
        readonly text: "{n} اقتراحات";
    };
    'sr.expand': {
        readonly kind: "screen-reader";
        readonly text: "توسيع";
    };
    'sr.collapse': {
        readonly kind: "screen-reader";
        readonly text: "طي";
    };
    'sr.read_only': {
        readonly kind: "screen-reader";
        readonly text: "للقراءة فقط";
    };
    'sr.prev_month': {
        readonly kind: "screen-reader";
        readonly text: "الشهر السابق";
    };
    'sr.next_month': {
        readonly kind: "screen-reader";
        readonly text: "الشهر التالي";
    };
    't.date_today': {
        readonly kind: "help";
        readonly text: "التاريخ: اليوم";
    };
    't.date_value': {
        readonly kind: "help";
        readonly text: "التاريخ: {date}";
    };
    'sr.month.1': {
        readonly kind: "screen-reader";
        readonly text: "كانون الثاني";
    };
    'sr.month.2': {
        readonly kind: "screen-reader";
        readonly text: "شباط";
    };
    'sr.month.3': {
        readonly kind: "screen-reader";
        readonly text: "آذار";
    };
    'sr.month.4': {
        readonly kind: "screen-reader";
        readonly text: "نيسان";
    };
    'sr.month.5': {
        readonly kind: "screen-reader";
        readonly text: "أيار";
    };
    'sr.month.6': {
        readonly kind: "screen-reader";
        readonly text: "حزيران";
    };
    'sr.month.7': {
        readonly kind: "screen-reader";
        readonly text: "تموز";
    };
    'sr.month.8': {
        readonly kind: "screen-reader";
        readonly text: "آب";
    };
    'sr.month.9': {
        readonly kind: "screen-reader";
        readonly text: "أيلول";
    };
    'sr.month.10': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الأول";
    };
    'sr.month.11': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الثاني";
    };
    'sr.month.12': {
        readonly kind: "screen-reader";
        readonly text: "كانون الأول";
    };
    'manage.qaSale': {
        readonly kind: "button";
        readonly text: "بيع";
    };
    'manage.qaCollectPay': {
        readonly kind: "button";
        readonly text: "تحصيل أو سداد";
    };
    'manage.qaExpense': {
        readonly kind: "button";
        readonly text: "مصروف";
    };
    'manage.qaOwner': {
        readonly kind: "button";
        readonly text: "إيداع وسحب";
    };
    'manage.opSale': {
        readonly kind: "help";
        readonly text: "بيع أو طلب";
    };
    'manage.opCollectPay': {
        readonly kind: "help";
        readonly text: "تحصيل أو سداد";
    };
    'manage.opExpense': {
        readonly kind: "help";
        readonly text: "مصروف أو شراء";
    };
    'manage.opOwner': {
        readonly kind: "help";
        readonly text: "إيداع وسحب";
    };
    'manage.aNewOperation': {
        readonly kind: "button";
        readonly text: "عملية جديدة";
    };
    'lab.h.quickActions': {
        readonly kind: "title";
        readonly text: "الأزرار السريعة";
    };
    'lab.h.qaList': {
        readonly kind: "title";
        readonly text: "قائمة الورقة";
    };
    'lab.h.choiceGrid': {
        readonly kind: "title";
        readonly text: "شبكة التصنيف";
    };
    'lab.h.nameField': {
        readonly kind: "title";
        readonly text: "اسم بحفر اقتراحات";
    };
    'lab.h.dateLine': {
        readonly kind: "title";
        readonly text: "سطر التاريخ";
    };
    'lab.h.lineItemRow': {
        readonly kind: "title";
        readonly text: "بند في النموذج";
    };
    'lab.h.reviewCard': {
        readonly kind: "title";
        readonly text: "بطاقة مراجعة";
    };
    'manage.fCategory': {
        readonly kind: "help";
        readonly text: "التصنيف";
    };
    'manage.catMaterials': {
        readonly kind: "help";
        readonly text: "مواد وتغليف";
    };
    'manage.catUtilities': {
        readonly kind: "help";
        readonly text: "كهرباء ومياه";
    };
    'manage.catGas': {
        readonly kind: "help";
        readonly text: "غاز";
    };
    'manage.catRent': {
        readonly kind: "help";
        readonly text: "إيجار";
    };
    'manage.catTransport': {
        readonly kind: "help";
        readonly text: "تنقّل";
    };
    'manage.catAds': {
        readonly kind: "help";
        readonly text: "إعلانات";
    };
    'manage.catTools': {
        readonly kind: "help";
        readonly text: "أدوات";
    };
    'manage.catEquipment': {
        readonly kind: "help";
        readonly text: "معدات";
    };
    'manage.catOther': {
        readonly kind: "help";
        readonly text: "أخرى";
    };
    'manage.fCustomer': {
        readonly kind: "help";
        readonly text: "الزبون";
    };
    'manage.fSupplier': {
        readonly kind: "help";
        readonly text: "المورد";
    };
    'manage.fName': {
        readonly kind: "help";
        readonly text: "الاسم";
    };
    'manage.errNameRequired': {
        readonly kind: "error";
        readonly text: "الاسم مطلوب.";
    };
    'manage.shortRemaining': {
        readonly kind: "help";
        readonly text: "المتبقي {amount}";
    };
    'manage.fDate': {
        readonly kind: "help";
        readonly text: "التاريخ";
    };
    'manage.errFutureDate': {
        readonly kind: "error";
        readonly text: "لا يمكن اختيار تاريخ في المستقبل.";
    };
    'manage.linesTitle': {
        readonly kind: "title";
        readonly text: "البنود";
    };
    'manage.qtyUnitPiece': {
        readonly kind: "help";
        readonly text: "قطعة";
    };
    'manage.qtyUnitMeter': {
        readonly kind: "help";
        readonly text: "م";
    };
    'manage.qtyUnitKg': {
        readonly kind: "help";
        readonly text: "كغ";
    };
    'manage.aEdit': {
        readonly kind: "button";
        readonly text: "تعديل";
    };
    'lineItem.quantity': {
        readonly kind: "screen-reader";
        readonly text: "الكمية";
    };
    'manage.errQty': {
        readonly kind: "error";
        readonly text: "الكمية غير صالحة.";
    };
    'manage.rCancelled': {
        readonly kind: "button";
        readonly text: "أُلغي";
    };
    'manage.rStillOpen': {
        readonly kind: "button";
        readonly text: "ما زال قائماً";
    };
    'manage.rSettled': {
        readonly kind: "button";
        readonly text: "سُدّد";
    };
    'manage.sending': {
        readonly kind: "help";
        readonly text: "جارٍ الحفظ…";
    };
    'manage.failedSave': {
        readonly kind: "error";
        readonly text: "تعذّر الحفظ. حاول مرة أخرى.";
    };
    'button.saveMovement': {
        readonly kind: "button";
        readonly text: "احفظ الحركة";
    };
    'button.acceptQuote': {
        readonly kind: "button";
        readonly text: "اقبل العرض";
    };
    'button.recordPayment': {
        readonly kind: "button";
        readonly text: "سجّل دفعة";
    };
    'button.deleteMovement': {
        readonly kind: "button";
        readonly text: "احذف الحركة";
    };
    'button.back': {
        readonly kind: "button";
        readonly text: "رجوع";
    };
    'button.cancel': {
        readonly kind: "button";
        readonly text: "إلغاء";
    };
    'button.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    'button.recordMovement': {
        readonly kind: "button";
        readonly text: "سجّل حركة";
    };
    'button.reviewAndSave': {
        readonly kind: "button";
        readonly text: "راجع واحفظ";
    };
    'button.all': {
        readonly kind: "button";
        readonly text: "الكل";
    };
    'button.undo': {
        readonly kind: "button";
        readonly text: "تراجع";
    };
    'button.howCalculated': {
        readonly kind: "button";
        readonly text: "كيف حُسب؟";
    };
    'button.hideAmounts': {
        readonly kind: "button";
        readonly text: "إخفاء المبالغ";
    };
    'button.showAmounts': {
        readonly kind: "button";
        readonly text: "إظهار المبالغ";
    };
    'metric.sourceFrom': {
        readonly kind: "button";
        readonly text: "من {counted}";
    };
    'title.today': {
        readonly kind: "title";
        readonly text: "اليوم";
    };
    'title.needsYou': {
        readonly kind: "title";
        readonly text: "يتطلب إجراءً";
    };
    'title.now': {
        readonly kind: "title";
        readonly text: "الآن";
    };
    'confirm.deleteTitle': {
        readonly kind: "title";
        readonly text: "حذف حركة {amount}؟";
    };
    'badge.done': {
        readonly kind: "badge";
        readonly text: "تمّ";
    };
    'badge.waiting': {
        readonly kind: "badge";
        readonly text: "قيد الانتظار";
    };
    'badge.problem': {
        readonly kind: "badge";
        readonly text: "مشكلة";
    };
    'badge.info': {
        readonly kind: "badge";
        readonly text: "معلومة";
    };
    'badge.neutral': {
        readonly kind: "badge";
        readonly text: "محايد";
    };
    'badge.cancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    'nav.today': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    'nav.todayLong': {
        readonly kind: "badge";
        readonly text: "مشروعي الآن";
    };
    'nav.agenda': {
        readonly kind: "badge";
        readonly text: "المواعيد";
    };
    'nav.finance': {
        readonly kind: "badge";
        readonly text: "المالية";
    };
    'nav.orders': {
        readonly kind: "badge";
        readonly text: "الطلبات";
    };
    'nav.delivery': {
        readonly kind: "badge";
        readonly text: "التوصيل";
    };
    'nav.market': {
        readonly kind: "badge";
        readonly text: "السوق";
    };
    'role.owner': {
        readonly kind: "badge";
        readonly text: "مالك";
    };
    'role.supplier': {
        readonly kind: "badge";
        readonly text: "مورد";
    };
    'role.driver': {
        readonly kind: "badge";
        readonly text: "سائق";
    };
    'role.reviewer': {
        readonly kind: "badge";
        readonly text: "مراجع";
    };
    'role.admin': {
        readonly kind: "badge";
        readonly text: "مسؤول";
    };
    'movement.in': {
        readonly kind: "badge";
        readonly text: "وارد";
    };
    'movement.counted': {
        readonly kind: "badge";
        readonly text: "32 حركة";
    };
    'row.sampleTitle': {
        readonly kind: "title";
        readonly text: "سلمى الحوراني";
    };
    'row.sampleProduct': {
        readonly kind: "title";
        readonly text: "فستان سهرة";
    };
    'sheet.sampleTitle': {
        readonly kind: "title";
        readonly text: "تفاصيل الحركة";
    };
    'sheet.projectTitle': {
        readonly kind: "title";
        readonly text: "تبديل المشروع";
    };
    'sheet.notificationsTitle': {
        readonly kind: "title";
        readonly text: "الإشعارات";
    };
    'sheet.askTitle': {
        readonly kind: "title";
        readonly text: "اسأل مايكرو";
    };
    'sheet.close': {
        readonly kind: "button";
        readonly text: "أغلق";
    };
    'sheet.sourceTitle': {
        readonly kind: "title";
        readonly text: "مصدر الرقم";
    };
    'sheet.allTitle': {
        readonly kind: "title";
        readonly text: "كل ما يتطلب إجراءً";
    };
    'sheet.objectTitle': {
        readonly kind: "title";
        readonly text: "طلب 1175";
    };
    'notif.quoteArrived': {
        readonly kind: "help";
        readonly text: "وصل عرض سعر من عمر الزعبي";
    };
    'notif.orderToday': {
        readonly kind: "help";
        readonly text: "طلب 1203 موعده اليوم 4:00 م";
    };
    'notif.paymentIn': {
        readonly kind: "help";
        readonly text: "دفعة 30 د من رنا العبادي";
    };
    'notif.timeAgo': {
        readonly kind: "help";
        readonly text: "قبل 5 دقائق";
    };
    'notif.timeToday': {
        readonly kind: "badge";
        readonly text: "9:15 ص";
    };
    'notif.timeYesterday': {
        readonly kind: "help";
        readonly text: "أمس 5:10 م";
    };
    'notify.earlier': {
        readonly kind: "title";
        readonly text: "سابقاً";
    };
    'notify.yesterday': {
        readonly kind: "title";
        readonly text: "أمس";
    };
    'notify.markAllRead': {
        readonly kind: "button";
        readonly text: "تحديد الكل كمقروء";
    };
    'notify.emptyPage': {
        readonly kind: "empty";
        readonly text: "لا توجد إشعارات";
    };
    'notifications.arrive': {
        readonly kind: "button";
        readonly text: "وصل إشعار";
    };
    'notify.pageReset': {
        readonly kind: "button";
        readonly text: "أعد العينة";
    };
    'notify.pageApproved': {
        readonly kind: "sentence";
        readonly text: "وافقت. تأكد الحجز.";
    };
    'notify.pageOpened': {
        readonly kind: "sentence";
        readonly text: "فتحت الإشعار.";
    };
    'notify.pageAllFine': {
        readonly kind: "sentence";
        readonly text: "كل شيء سليم.";
    };
    'notify.reject': {
        readonly kind: "button";
        readonly text: "ارفض";
    };
    'notify.allFine': {
        readonly kind: "button";
        readonly text: "لا توجد مشكلة";
    };
    'notify.problem': {
        readonly kind: "button";
        readonly text: "توجد مشكلة";
    };
    'notify.empty': {
        readonly kind: "empty";
        readonly text: "ستظهر الإشعارات هنا.";
    };
    'notify.newItem': {
        readonly kind: "button";
        readonly text: "إشعار جديد";
    };
    'notify.footerLine': {
        readonly kind: "sentence";
        readonly text: "تبقى الإشعارات 30 يوماً";
    };
    'notify.emptyDriver': {
        readonly kind: "help";
        readonly text: "ستظهر هنا ردود السائقين وتحديثات التوصيل.";
    };
    'notify.noticeDemo': {
        readonly kind: "button";
        readonly text: "خبر الشبكة";
    };
    'notify.replayBanner': {
        readonly kind: "button";
        readonly text: "أعد البطاقة";
    };
    'notify.bannerDemo': {
        readonly kind: "badge";
        readonly text: "البطاقة النازلة";
    };
    'notify.bannerAmountDemo': {
        readonly kind: "badge";
        readonly text: "البطاقة بمبلغ";
    };
    'state.waitingYou': {
        readonly kind: "badge";
        readonly text: "بانتظارك";
    };
    'state.gone': {
        readonly kind: "badge";
        readonly text: "محذوف الهدف";
    };
    'state.returnedRow': {
        readonly kind: "badge";
        readonly text: "راجع إليه";
    };
    'title.notificationsBell': {
        readonly kind: "title";
        readonly text: "جرس الإشعارات";
    };
    'title.notificationBanner': {
        readonly kind: "title";
        readonly text: "بطاقة الإشعار";
    };
    'title.notificationsPage': {
        readonly kind: "title";
        readonly text: "صفحة الإشعارات";
    };
    'title.notificationRow': {
        readonly kind: "title";
        readonly text: "صف الإشعار";
    };
    'title.pageSearch': {
        readonly kind: "title";
        readonly text: "بحث الصفحة";
    };
    'lab.h.notificationsBell': {
        readonly kind: "title";
        readonly text: "جرس العدد";
    };
    'lab.h.notificationBanner': {
        readonly kind: "title";
        readonly text: "البطاقة النازلة";
    };
    'lab.h.notificationsPage': {
        readonly kind: "title";
        readonly text: "صفحة الإشعارات";
    };
    'lab.h.notificationRow': {
        readonly kind: "title";
        readonly text: "صف الإشعار";
    };
    'lab.h.pageSearch': {
        readonly kind: "title";
        readonly text: "مربع بحث الصفحة";
    };
    'lab.notificationBannerHint': {
        readonly kind: "help";
        readonly text: "تبقى خمس ثوانٍ ثم تصعد، وسحبها لأعلى يخفيها.";
    };
    'lab.notificationRowHint': {
        readonly kind: "help";
        readonly text: "الاسم عريض والمبلغ يخفى مع الصفحة.";
    };
    'lab.notificationsPageHint': {
        readonly kind: "help";
        readonly text: "مجموعات زمنية وبطاقة شبكة وفارغة برسم الجرس.";
    };
    'lab.pageSearchHint': {
        readonly kind: "help";
        readonly text: "الحقل دائماً موجود فلوحة المفاتيح تفتح فوراً.";
    };
    'title.searchFilters': {
        readonly kind: "title";
        readonly text: "تصفية النتائج";
    };
    'lab.h.searchFilters': {
        readonly kind: "title";
        readonly text: "شريط البحث والصفحة";
    };
    'lab.searchFiltersHint': {
        readonly kind: "help";
        readonly text: "الصفحة لا تُطبق إلا بالزر الثابت، والسريع فوري.";
    };
    'searchFilters.open': {
        readonly kind: "button";
        readonly text: "تصفية النتائج";
    };
    'searchFilters.quick': {
        readonly kind: "screen-reader";
        readonly text: "بحث سريع";
    };
    'searchFilters.savedOnly': {
        readonly kind: "screen-reader";
        readonly text: "المحفوظون";
    };
    'searchFilters.clearAll': {
        readonly kind: "button";
        readonly text: "امسح الكل";
    };
    'searchFilters.route': {
        readonly kind: "title";
        readonly text: "الطريق";
    };
    'searchFilters.fromWhere': {
        readonly kind: "caption";
        readonly text: "جهة الانطلاق";
    };
    'searchFilters.toWhere': {
        readonly kind: "caption";
        readonly text: "الوجهة";
    };
    'searchFilters.anywhere': {
        readonly kind: "caption";
        readonly text: "أي مكان";
    };
    'searchFilters.showDrivers': {
        readonly kind: "button";
        readonly text: "اعرض 8 سائقين";
    };
    'searchFilters.noResult': {
        readonly kind: "help";
        readonly text: "لا سائق بهذا التحديد. السبب: شاحنة صغيرة";
    };
    'searchFilters.removeCause': {
        readonly kind: "button";
        readonly text: "أزل «شاحنة صغيرة»";
    };
    'searchFilters.stNone': {
        readonly kind: "badge";
        readonly text: "بلا اختيار";
    };
    'searchFilters.stThree': {
        readonly kind: "badge";
        readonly text: "ثلاثة اختيارات";
    };
    'searchFilters.stGuest': {
        readonly kind: "help";
        readonly text: "الزائر: بلا زر الإشارة";
    };
    'searchFilters.stChosen': {
        readonly kind: "badge";
        readonly text: "القيمة مختارة";
    };
    'searchFilters.pageDemo': {
        readonly kind: "badge";
        readonly text: "الصفحة الكاملة";
    };
    'searchFilters.stNoResult': {
        readonly kind: "badge";
        readonly text: "لا نتيجة";
    };
    'ask.placeholder': {
        readonly kind: "placeholder";
        readonly text: "اسأل مايكرو";
    };
    'ask.amountLabel': {
        readonly kind: "badge";
        readonly text: "السؤال";
    };
    'button.askSend': {
        readonly kind: "button";
        readonly text: "أرسل";
    };
    'kv.orderTitle': {
        readonly kind: "badge";
        readonly text: "الطلب";
    };
    'kv.customer': {
        readonly kind: "badge";
        readonly text: "الزبون";
    };
    'kv.delivery': {
        readonly kind: "badge";
        readonly text: "التسليم";
    };
    'kv.phone': {
        readonly kind: "badge";
        readonly text: "الهاتف";
    };
    'title.sheet': {
        readonly kind: "title";
        readonly text: "الورقة";
    };
    'confirm.sampleTitle': {
        readonly kind: "title";
        readonly text: "حذف الحركة؟";
    };
    'confirm.sampleSentence': {
        readonly kind: "help";
        readonly text: "ستُحذف الحركة نهائياً ولا يمكن التراجع عنها.";
    };
    'title.confirmSheet': {
        readonly kind: "title";
        readonly text: "ورقة التأكيد";
    };
    'row.sampleCaption': {
        readonly kind: "help";
        readonly text: "فستان سهرة · الكاش";
    };
    'row.sampleTime': {
        readonly kind: "help";
        readonly text: "10:24 ص";
    };
    'title.objectRow': {
        readonly kind: "title";
        readonly text: "الصف";
    };
    'state.oneLine': {
        readonly kind: "badge";
        readonly text: "سطر واحد";
    };
    'state.slideStatic': {
        readonly kind: "badge";
        readonly text: "قصير ساكن";
    };
    'state.slideWalks': {
        readonly kind: "badge";
        readonly text: "طويل يمشي";
    };
    'state.slideEnglish': {
        readonly kind: "badge";
        readonly text: "إنجليزي طويل";
    };
    'state.slideQueue': {
        readonly kind: "badge";
        readonly text: "طابور واحد";
    };
    'state.withBadge': {
        readonly kind: "badge";
        readonly text: "مع شارة";
    };
    'title.objectCard': {
        readonly kind: "title";
        readonly text: "بطاقة الكائن";
    };
    'title.slideName': {
        readonly kind: "title";
        readonly text: "الاسم المتحرك";
    };
    'state.withButton': {
        readonly kind: "badge";
        readonly text: "مع زر";
    };
    'title.metric': {
        readonly kind: "title";
        readonly text: "المقياس";
    };
    'title.metricSmall': {
        readonly kind: "title";
        readonly text: "المقياس الصغير";
    };
    'movement.out': {
        readonly kind: "badge";
        readonly text: "صادر";
    };
    'movement.transfer': {
        readonly kind: "badge";
        readonly text: "تحويل";
    };
    'state.markOn': {
        readonly kind: "badge";
        readonly text: "بعلامة الطرف";
    };
    'state.markOff': {
        readonly kind: "badge";
        readonly text: "بلا علامة";
    };
    'saveState.draft': {
        readonly kind: "badge";
        readonly text: "مسودة · لم تُحفظ";
    };
    'saveState.sending': {
        readonly kind: "badge";
        readonly text: "جارٍ الإرسال…";
    };
    'saveState.saved': {
        readonly kind: "badge";
        readonly text: "حُفظ";
    };
    'saveState.failed': {
        readonly kind: "error";
        readonly text: "لم يُحفظ — أعد المحاولة";
    };
    'toast.movementSaved': {
        readonly kind: "success";
        readonly text: "حُفظت الحركة";
    };
    'toast.movementDeleted': {
        readonly kind: "success";
        readonly text: "حُذفت الحركة";
    };
    'toast.quoteAccepted': {
        readonly kind: "success";
        readonly text: "قُبل العرض";
    };
    'toast.questionSent': {
        readonly kind: "success";
        readonly text: "أُرسل السؤال";
    };
    'toast.opens': {
        readonly kind: "help";
        readonly text: "تفتح {area}";
    };
    'banner.offline': {
        readonly kind: "error";
        readonly text: "انقطع الاتصال بالإنترنت";
    };
    'banner.backOnline': {
        readonly kind: "help";
        readonly text: "عاد الاتصال، لديك مسودة";
    };
    'banner.permission': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع";
    };
    'banner.notificationsClosed': {
        readonly kind: "help";
        readonly text: "الإشعارات مغلقة. قد تفوتك طلبات.";
    };
    'errorState.loadFailed': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل البيانات. أعد المحاولة.";
    };
    'errorState.updatedAt': {
        readonly kind: "help";
        readonly text: "آخر تحديث {time}";
    };
    'empty.movements': {
        readonly kind: "empty";
        readonly text: "ستظهر حركات اليوم هنا.";
    };
    'empty.oneButtonMax': {
        readonly kind: "help";
        readonly text: "زر واحد كحد أقصى، حين يغيب زر الإنشاء";
    };
    'confirm.deleteResult': {
        readonly kind: "help";
        readonly text: "لن تُحتسب في رصيد {fund}.";
    };
    'metric.deltaHigher': {
        readonly kind: "help";
        readonly text: "{percent} أعلى من أمس";
    };
    'metric.deltaLower': {
        readonly kind: "help";
        readonly text: "{percent} أقل من أمس";
    };
    'metric.deltaHigherHidden': {
        readonly kind: "help";
        readonly text: "أعلى من أمس";
    };
    'metric.deltaLowerHidden': {
        readonly kind: "help";
        readonly text: "أقل من أمس";
    };
    'money.unit': {
        readonly kind: "badge";
        readonly text: "د";
    };
    'money.forYou': {
        readonly kind: "badge";
        readonly text: "لك";
    };
    'money.againstYou': {
        readonly kind: "badge";
        readonly text: "عليك";
    };
    'money.missing': {
        readonly kind: "badge";
        readonly text: "—";
    };
    'money.hiddenGlyph': {
        readonly kind: "badge";
        readonly text: "••••";
    };
    'lab.stamp': {
        readonly kind: "title";
        readonly text: "مختبر الدفعة الأولى";
    };
    'lab.h.amountToggle': {
        readonly kind: "title";
        readonly text: "زر إخفاء الأرقام";
    };
    'title.textOverride': {
        readonly kind: "title";
        readonly text: "تجاوز النصوص";
    };
    'lab.h.textOverride': {
        readonly kind: "title";
        readonly text: "نصوص من التطبيق";
    };
    'lab.overrideHint': {
        readonly kind: "help";
        readonly text: "اضغط ليستبدل نص الزر، واضغط ثانية ليعود.";
    };
    'lab.overrideOn': {
        readonly kind: "button";
        readonly text: "فعّل التجاوز";
    };
    'lab.overrideOff': {
        readonly kind: "button";
        readonly text: "أعد نص المكتبة";
    };
    'lab.overrideTarget': {
        readonly kind: "help";
        readonly text: "الهدف الحي";
    };
    'lab.overrideReplacement': {
        readonly kind: "button";
        readonly text: "دبّر الحركة";
    };
    'keypad.srGroup': {
        readonly kind: "screen-reader";
        readonly text: "لوحة المبالغ";
    };
    'keypad.sr0': {
        readonly kind: "screen-reader";
        readonly text: "صفر";
    };
    'keypad.sr1': {
        readonly kind: "screen-reader";
        readonly text: "واحد";
    };
    'keypad.sr2': {
        readonly kind: "screen-reader";
        readonly text: "اثنان";
    };
    'keypad.sr3': {
        readonly kind: "screen-reader";
        readonly text: "ثلاثة";
    };
    'keypad.sr4': {
        readonly kind: "screen-reader";
        readonly text: "أربعة";
    };
    'keypad.sr5': {
        readonly kind: "screen-reader";
        readonly text: "خمسة";
    };
    'keypad.sr6': {
        readonly kind: "screen-reader";
        readonly text: "ستة";
    };
    'keypad.sr7': {
        readonly kind: "screen-reader";
        readonly text: "سبعة";
    };
    'keypad.sr8': {
        readonly kind: "screen-reader";
        readonly text: "ثمانية";
    };
    'keypad.sr9': {
        readonly kind: "screen-reader";
        readonly text: "تسعة";
    };
    'keypad.sr000': {
        readonly kind: "screen-reader";
        readonly text: "ثلاثة أصفار";
    };
    'keypad.srDecimal': {
        readonly kind: "screen-reader";
        readonly text: "فاصلة";
    };
    'keypad.srBackspace': {
        readonly kind: "screen-reader";
        readonly text: "احذف";
    };
    'title.keypad': {
        readonly kind: "title";
        readonly text: "لوحة المبالغ";
    };
    'lab.h.keypad': {
        readonly kind: "title";
        readonly text: "لوحة أرقام المبالغ";
    };
    'lab.keypadHint': {
        readonly kind: "help";
        readonly text: "اضغط المفاتيح يدخل المبلغ في الحقل أعلاه.";
    };
    'movementType.srGroup': {
        readonly kind: "screen-reader";
        readonly text: "نوع الحركة";
    };
    'movementType.choose': {
        readonly kind: "help";
        readonly text: "اختر نوع الحركة";
    };
    'title.movementTypeControl': {
        readonly kind: "title";
        readonly text: "نوع الحركة";
    };
    'lab.h.movementTypeControl': {
        readonly kind: "title";
        readonly text: "مبدّل نوع الحركة";
    };
    'lab.movementTypeHint': {
        readonly kind: "help";
        readonly text: "حاول الحفظ بلا اختيار يظهر خطأ الصياغة تحته.";
    };
    'quantity.increase': {
        readonly kind: "screen-reader";
        readonly text: "زيادة";
    };
    'quantity.decrease': {
        readonly kind: "screen-reader";
        readonly text: "إنقاص";
    };
    'field.quantity': {
        readonly kind: "badge";
        readonly text: "الكمية";
    };
    'title.quantityStepper': {
        readonly kind: "title";
        readonly text: "عداد الكمية";
    };
    'lab.h.quantityStepper': {
        readonly kind: "title";
        readonly text: "عداد كمية صحيحة";
    };
    'lab.quantityHint': {
        readonly kind: "help";
        readonly text: "اضغط مطولًا يتسارع العد، واكتب ما تشاء.";
    };
    'dateQuick.other': {
        readonly kind: "button";
        readonly text: "تاريخ آخر";
    };
    'dateQuick.choose': {
        readonly kind: "help";
        readonly text: "اختر التاريخ";
    };
    'dateQuick.chipName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {value}";
    };
    'field.saleDate': {
        readonly kind: "badge";
        readonly text: "تاريخ البيع";
    };
    'field.dueDate': {
        readonly kind: "badge";
        readonly text: "تاريخ الاستحقاق";
    };
    'field.party': {
        readonly kind: "badge";
        readonly text: "اختر الزبون";
    };
    'field.supplierParty': {
        readonly kind: "badge";
        readonly text: "المورد";
    };
    'title.dateQuickChips': {
        readonly kind: "title";
        readonly text: "التواريخ السريعة";
    };
    'lab.h.dateQuickChips': {
        readonly kind: "title";
        readonly text: "رقائق تاريخ سريعة";
    };
    'lab.dateQuickHint': {
        readonly kind: "help";
        readonly text: "«تاريخ آخر» يفتح منتقي التطبيق حتى ورقة الشهر.";
    };
    'dateWord.today': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    'dateWord.yesterday': {
        readonly kind: "badge";
        readonly text: "أمس";
    };
    'dateWord.tomorrow': {
        readonly kind: "badge";
        readonly text: "غداً";
    };
    'state.customRow': {
        readonly kind: "badge";
        readonly text: "تاريخ مخصص";
    };
    'time.am': {
        readonly kind: "badge";
        readonly text: "ص";
    };
    'time.pm': {
        readonly kind: "badge";
        readonly text: "م";
    };
    'time.amSpoken': {
        readonly kind: "screen-reader";
        readonly text: "صباحاً";
    };
    'time.pmSpoken': {
        readonly kind: "screen-reader";
        readonly text: "مساءً";
    };
    'time.periodGroup': {
        readonly kind: "screen-reader";
        readonly text: "الفترة";
    };
    'time.hour': {
        readonly kind: "title";
        readonly text: "الساعة";
    };
    'time.minutes': {
        readonly kind: "title";
        readonly text: "الدقائق";
    };
    'timePicker.apply': {
        readonly kind: "button";
        readonly text: "اعتمد الوقت";
    };
    'timePicker.add': {
        readonly kind: "button";
        readonly text: "أضف وقتاً";
    };
    'timePicker.morning': {
        readonly kind: "title";
        readonly text: "صباحاً";
    };
    'timePicker.noon': {
        readonly kind: "title";
        readonly text: "بعد الظهر";
    };
    'timePicker.evening': {
        readonly kind: "title";
        readonly text: "مساءً";
    };
    'timePicker.other': {
        readonly kind: "button";
        readonly text: "وقت آخر";
    };
    'timePicker.use': {
        readonly kind: "button";
        readonly text: "اختر {time}";
    };
    'durationPicker.add': {
        readonly kind: "button";
        readonly text: "أضف مدة";
    };
    'timePicker.choose': {
        readonly kind: "help";
        readonly text: "اختر الوقت";
    };
    'timePicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {time}";
    };
    'field.deliveryTime': {
        readonly kind: "badge";
        readonly text: "وقت التسليم";
    };
    'title.timePicker': {
        readonly kind: "title";
        readonly text: "منتقي الوقت";
    };
    'lab.h.timePicker': {
        readonly kind: "title";
        readonly text: "حقل موعد بلحظة";
    };
    'lab.timePickerHint': {
        readonly kind: "help";
        readonly text: "اضغط الحقل تفتح الورقة، واعتمد منها.";
    };
    'duration.hourOne': {
        readonly kind: "badge";
        readonly text: "ساعة";
    };
    'duration.hourTwo': {
        readonly kind: "badge";
        readonly text: "ساعتان";
    };
    'duration.hourFew': {
        readonly kind: "badge";
        readonly text: "ساعات";
    };
    'duration.hourMany': {
        readonly kind: "badge";
        readonly text: "ساعة";
    };
    'duration.minuteOne': {
        readonly kind: "badge";
        readonly text: "دقيقة";
    };
    'duration.minuteTwo': {
        readonly kind: "badge";
        readonly text: "دقيقتان";
    };
    'duration.minuteFew': {
        readonly kind: "badge";
        readonly text: "دقائق";
    };
    'duration.minuteMany': {
        readonly kind: "badge";
        readonly text: "دقيقة";
    };
    'duration.half': {
        readonly kind: "badge";
        readonly text: "ونصف";
    };
    'duration.and': {
        readonly kind: "badge";
        readonly text: "و";
    };
    'duration.common': {
        readonly kind: "title";
        readonly text: "مدد شائعة";
    };
    'duration.other': {
        readonly kind: "badge";
        readonly text: "مدة أخرى";
    };
    'durationPicker.apply': {
        readonly kind: "button";
        readonly text: "اعتمد المدة";
    };
    'durationPicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {duration}";
    };
    'field.duration': {
        readonly kind: "badge";
        readonly text: "المدة";
    };
    'title.durationPicker': {
        readonly kind: "title";
        readonly text: "منتقي المدة";
    };
    'lab.h.durationPicker': {
        readonly kind: "title";
        readonly text: "حقل مدة الموعد";
    };
    'lab.durationPickerHint': {
        readonly kind: "help";
        readonly text: "المدة تظهر بعد اختيار الوقت، وتُعتمد من الورقة.";
    };
    'period.day': {
        readonly kind: "badge";
        readonly text: "يوم";
    };
    'period.week': {
        readonly kind: "badge";
        readonly text: "أسبوع";
    };
    'period.month': {
        readonly kind: "badge";
        readonly text: "شهر";
    };
    'period.custom': {
        readonly kind: "button";
        readonly text: "فترة مخصصة";
    };
    'period.apply': {
        readonly kind: "button";
        readonly text: "اعرض الفترة";
    };
    'period.today': {
        readonly kind: "button";
        readonly text: "اليوم";
    };
    'period.thisWeek': {
        readonly kind: "button";
        readonly text: "هذا الأسبوع";
    };
    'period.thisMonth': {
        readonly kind: "button";
        readonly text: "هذا الشهر";
    };
    'period.sheetTitle': {
        readonly kind: "title";
        readonly text: "مدة الفترة";
    };
    'period.sizeGroup': {
        readonly kind: "screen-reader";
        readonly text: "مدة الفترة";
    };
    'period.srName': {
        readonly kind: "screen-reader";
        readonly text: "الفترة: {spoken}، غيّر الفترة";
    };
    'period.spokenTo': {
        readonly kind: "screen-reader";
        readonly text: "إلى";
    };
    'period.srDayPrev': {
        readonly kind: "screen-reader";
        readonly text: "اليوم السابق";
    };
    'period.srDayNext': {
        readonly kind: "screen-reader";
        readonly text: "اليوم التالي";
    };
    'period.srWeekPrev': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع السابق";
    };
    'period.srWeekNext': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع التالي";
    };
    'period.srMonthPrev': {
        readonly kind: "screen-reader";
        readonly text: "الشهر السابق";
    };
    'period.srMonthNext': {
        readonly kind: "screen-reader";
        readonly text: "الشهر التالي";
    };
    'period.srCustomPrev': {
        readonly kind: "screen-reader";
        readonly text: "الفترة السابقة";
    };
    'period.srCustomNext': {
        readonly kind: "screen-reader";
        readonly text: "الفترة التالية";
    };
    'period.nextSuffixM': {
        readonly kind: "screen-reader";
        readonly text: " التالي";
    };
    'period.nextSuffixF': {
        readonly kind: "screen-reader";
        readonly text: " التالية";
    };
    'chart.srTitleReturn': {
        readonly kind: "screen-reader";
        readonly text: "{title}، {back}";
    };
    'ordersCalendar.srAdd': {
        readonly kind: "screen-reader";
        readonly text: "أضف طلباً ليوم {day}";
    };
    'ordersCalendar.srProducts': {
        readonly kind: "screen-reader";
        readonly text: "المنتجات";
    };
    'ordersCalendar.srList': {
        readonly kind: "screen-reader";
        readonly text: "اعرض كقائمة";
    };
    'ordersCalendar.srCalendar': {
        readonly kind: "screen-reader";
        readonly text: "اعرض كتقويم";
    };
    'ordersCalendar.late': {
        readonly kind: "button";
        readonly text: "{count} متأخرة";
    };
    'ordersCalendar.emptyDay': {
        readonly kind: "caption";
        readonly text: "لا توجد طلبات في هذا اليوم";
    };
    'period.backToToday': {
        readonly kind: "button";
        readonly text: "العودة إلى اليوم";
    };
    'period.todayHint': {
        readonly kind: "button";
        readonly text: "اليوم {day}";
    };
    'period.srNow': {
        readonly kind: "screen-reader";
        readonly text: "{label}، العودة إلى اليوم";
    };
    'title.periodSwitcher': {
        readonly kind: "title";
        readonly text: "مبدّل الفترة";
    };
    'lab.h.periodSwitcher': {
        readonly kind: "title";
        readonly text: "تنقّل الفترات";
    };
    'lab.periodSwitcherHint': {
        readonly kind: "help";
        readonly text: "السابق والتالي يتنقّلان، والتسمية تفتح ورقة الحجم.";
    };
    'month.srGrid': {
        readonly kind: "screen-reader";
        readonly text: "{month} {year}";
    };
    'month.srCell': {
        readonly kind: "screen-reader";
        readonly text: "{day} {month}، {weekday}";
    };
    'month.srCellToday': {
        readonly kind: "screen-reader";
        readonly text: "{name}، {today}";
    };
    'month.srCellCount': {
        readonly kind: "screen-reader";
        readonly text: "{name}، {counted}";
    };
    'month.srCellAttention': {
        readonly kind: "screen-reader";
        readonly text: "{name}، يتضمن طلبات متأخرة";
    };
    'month.srCellSelected': {
        readonly kind: "screen-reader";
        readonly text: "{name}، محدّد";
    };
    'month.collapseToWeek': {
        readonly kind: "button";
        readonly text: "عرض الأسبوع";
    };
    'month.expandToMonth': {
        readonly kind: "button";
        readonly text: "عرض الشهر كاملاً";
    };
    'recordTable.sort': {
        readonly kind: "button";
        readonly text: "رتّب";
    };
    'recordTable.textAsc': {
        readonly kind: "caption";
        readonly text: "من أ إلى ي";
    };
    'recordTable.textDesc': {
        readonly kind: "caption";
        readonly text: "من ي إلى أ";
    };
    'recordTable.numberAsc': {
        readonly kind: "caption";
        readonly text: "الأقل أولاً";
    };
    'recordTable.numberDesc': {
        readonly kind: "caption";
        readonly text: "الأكثر أولاً";
    };
    'recordTable.dateAsc': {
        readonly kind: "caption";
        readonly text: "الأقدم أولاً";
    };
    'recordTable.dateDesc': {
        readonly kind: "caption";
        readonly text: "الأحدث أولاً";
    };
    'recordTable.unknown': {
        readonly kind: "screen-reader";
        readonly text: "غير معروف";
    };
    'recordTable.of': {
        readonly kind: "caption";
        readonly text: "من";
    };
    'recordTable.all': {
        readonly kind: "caption";
        readonly text: "العدد:";
    };
    'recordTable.more': {
        readonly kind: "button";
        readonly text: "حمّل المزيد";
    };
    'recordTable.moreFailed': {
        readonly kind: "error";
        readonly text: "لم يُحمَّل الباقي.";
    };
    'metricSmall.more': {
        readonly kind: "caption";
        readonly text: "أكثر بـ";
    };
    'metricSmall.less': {
        readonly kind: "caption";
        readonly text: "أقل بـ";
    };
    'metricSmall.same': {
        readonly kind: "caption";
        readonly text: "لا تغيّر";
    };
    'metricSmall.unknown': {
        readonly kind: "caption";
        readonly text: "لا مقارنة بعد";
    };
    'metricSmall.failed': {
        readonly kind: "error";
        readonly text: "لم يُحمَّل الرقم.";
    };
    'datePicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {date}";
    };
    'title.recordTable': {
        readonly kind: "title";
        readonly text: "جدول السجلات";
    };
    'lab.h.recordTable': {
        readonly kind: "title";
        readonly text: "قائمة طويلة تُقارن بأعمدتها ويُفتح منها سجل";
    };
    'lab.recordTableHint': {
        readonly kind: "sentence";
        readonly text: "على الهاتف سطران لكل سجل بأربعة أماكن يختارها التطبيق، والترتيب من زر واحد يفتح ورقة. على الحاسوب أعمدة.";
    };
    'party.roleClient': {
        readonly kind: "badge";
        readonly text: "زبوناً";
    };
    'party.roleSupplier': {
        readonly kind: "badge";
        readonly text: "مورداً";
    };
    'party.roleParty': {
        readonly kind: "badge";
        readonly text: "طرفاً";
    };
    'party.add': {
        readonly kind: "badge";
        readonly text: "أضف «{name}» {role} جديداً";
    };
    'party.srAdd': {
        readonly kind: "screen-reader";
        readonly text: "أضف {name} {role} جديداً";
    };
    'party.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {name}";
    };
    'party.srNone': {
        readonly kind: "screen-reader";
        readonly text: "{label}، لم يُختر";
    };
    'party.empty': {
        readonly kind: "empty";
        readonly text: "ستظهر قائمة الزبائن هنا. اكتب اسماً لإضافته.";
    };
    'party.choose': {
        readonly kind: "help";
        readonly text: "اختر الزبون أو المورد.";
    };
    'fund.from': {
        readonly kind: "badge";
        readonly text: "من:";
    };
    'fund.to': {
        readonly kind: "badge";
        readonly text: "إلى:";
    };
    'fund.srChip': {
        readonly kind: "screen-reader";
        readonly text: "{name}، الرصيد {balance}";
    };
    'fund.srChipDisabled': {
        readonly kind: "screen-reader";
        readonly text: "{name}، هذا صندوق المصدر";
    };
    'fund.choose': {
        readonly kind: "help";
        readonly text: "اختر الصندوق.";
    };
    'title.fundPicker': {
        readonly kind: "title";
        readonly text: "منتقي الصندوق";
    };
    'lab.h.fundPicker': {
        readonly kind: "title";
        readonly text: "اختيار الصندوق";
    };
    'lab.fundPickerHint': {
        readonly kind: "help";
        readonly text: "الشكل يتبع عدد الصناديق.";
    };
    'fundLab.oneFund': {
        readonly kind: "badge";
        readonly text: "صندوق واحد";
    };
    'fundLab.chipsFund': {
        readonly kind: "badge";
        readonly text: "صندوقان";
    };
    'fundLab.manyFunds': {
        readonly kind: "badge";
        readonly text: "خمسة صناديق";
    };
    'fundLab.transferPair': {
        readonly kind: "badge";
        readonly text: "زوج تحويل";
    };
    'photo.add': {
        readonly kind: "button";
        readonly text: "أضف صورة";
    };
    'photo.cover': {
        readonly kind: "badge";
        readonly text: "الغلاف";
    };
    'photo.shootNow': {
        readonly kind: "button";
        readonly text: "التقط صورة";
    };
    'photo.pickFromPhone': {
        readonly kind: "button";
        readonly text: "اختر من الصور";
    };
    'photo.changePhoto': {
        readonly kind: "button";
        readonly text: "غيّر الصورة";
    };
    'photo.srSingle': {
        readonly kind: "screen-reader";
        readonly text: "صورة السائق";
    };
    'photo.makeCover': {
        readonly kind: "button";
        readonly text: "تعيين كغلاف";
    };
    'photo.moveEarlier': {
        readonly kind: "button";
        readonly text: "نقل إلى الأمام";
    };
    'photo.moveLater': {
        readonly kind: "button";
        readonly text: "نقل إلى الخلف";
    };
    'photo.delete': {
        readonly kind: "button";
        readonly text: "احذف الصورة";
    };
    'photo.more': {
        readonly kind: "button";
        readonly text: "خيارات الصورة";
    };
    'photo.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    'photo.needOne': {
        readonly kind: "error";
        readonly text: "أضف صورة واحدة على الأقل.";
    };
    'photo.tooBig': {
        readonly kind: "error";
        readonly text: "لم تُضف الصورة، لأن حجمها أكبر من 5 ميغابايت.";
    };
    'photo.badType': {
        readonly kind: "error";
        readonly text: "صيغة غير مدعومة. اختر JPEG أو PNG أو WebP.";
    };
    'photo.tooMany': {
        readonly kind: "error";
        readonly text: "الحد الأقصى 6 صور.";
    };
    'photo.srTile': {
        readonly kind: "screen-reader";
        readonly text: "صورة {index} من {total}";
    };
    'photo.srTileCover': {
        readonly kind: "screen-reader";
        readonly text: "صورة {index} من {total}، {cover}";
    };
    'photo.srUploading': {
        readonly kind: "screen-reader";
        readonly text: "جارٍ رفع الصورة";
    };
    'photo.srFailed': {
        readonly kind: "screen-reader";
        readonly text: "تعذّر رفع الصورة";
    };
    'photo.srTileFailed': {
        readonly kind: "screen-reader";
        readonly text: "{name}، تعذّر رفع الصورة";
    };
    'photo.confirmTitle': {
        readonly kind: "title";
        readonly text: "حذف الصورة";
    };
    'photo.confirmCaption': {
        readonly kind: "help";
        readonly text: "لا يمكن التراجع عن الحذف.";
    };
    'title.photoUploader': {
        readonly kind: "title";
        readonly text: "رفع الصور";
    };
    'lab.h.photoUploader': {
        readonly kind: "title";
        readonly text: "صور العرض";
    };
    'lab.photoUploaderHint': {
        readonly kind: "help";
        readonly text: "أضف بلاطة، والقائمة من زر الخيارات.";
    };
    'voice.start': {
        readonly kind: "button";
        readonly text: "ابدأ التسجيل";
    };
    'voice.stop': {
        readonly kind: "button";
        readonly text: "أنهِ التسجيل";
    };
    'voice.send': {
        readonly kind: "button";
        readonly text: "أرسل";
    };
    'voice.review': {
        readonly kind: "badge";
        readonly text: "راجع النص";
    };
    'voice.recording': {
        readonly kind: "badge";
        readonly text: "جارٍ التسجيل";
    };
    'voice.recordingWord': {
        readonly kind: "badge";
        readonly text: "جارٍ التسجيل";
    };
    'voice.reviewAnnouncement': {
        readonly kind: "screen-reader";
        readonly text: "{text}، راجع النص قبل الإرسال.";
    };
    'voice.tenLeft': {
        readonly kind: "help";
        readonly text: "تبقّت 10 ثوانٍ";
    };
    'voice.endedAtMinute': {
        readonly kind: "help";
        readonly text: "انتهى التسجيل بعد دقيقة.";
    };
    'voice.heardNothing': {
        readonly kind: "error";
        readonly text: "لم يُلتقط صوت واضح. حاول مرة أخرى.";
    };
    'voice.permission': {
        readonly kind: "error";
        readonly text: "لا يملك مايكرو إذن استخدام الميكروفون. فعّله من إعدادات المتصفح.";
    };
    'voice.unsupported': {
        readonly kind: "error";
        readonly text: "التسجيل غير متاح في هذا المتصفح. اكتب طلبك.";
    };
    'voice.pressToRecord': {
        readonly kind: "help";
        readonly text: "اضغط الميكروفون للتسجيل.";
    };
    'ask.voiceHint': {
        readonly kind: "sentence";
        readonly text: "للتسجيل مباشرةً، اضغط مطولاً على شعار مايكرو.";
    };
    'voice.started': {
        readonly kind: "screen-reader";
        readonly text: "بدأ التسجيل";
    };
    'voice.ended': {
        readonly kind: "screen-reader";
        readonly text: "انتهى التسجيل. راجع النص قبل الإرسال.";
    };
    'voice.moment': {
        readonly kind: "badge";
        readonly text: "جارٍ المعالجة…";
    };
    'voice.cancel': {
        readonly kind: "button";
        readonly text: "ألغِ التسجيل";
    };
    'voice.converting': {
        readonly kind: "help";
        readonly text: "جارٍ تحويل الصوت إلى نص…";
    };
    'voice.convertingLate': {
        readonly kind: "help";
        readonly text: "ما زال التحويل جارياً…";
    };
    'voice.convertFailed': {
        readonly kind: "error";
        readonly text: "تعذّر تحويل تسجيلك إلى نص. التسجيل محفوظ على هاتفك.";
    };
    'voice.savedOffline': {
        readonly kind: "sentence";
        readonly text: "تسجيلك محفوظ على هاتفك، ومدته {time}. حوّله إلى نص حين يعود الإنترنت.";
    };
    'voice.savedLine': {
        readonly kind: "sentence";
        readonly text: "لديك تسجيل لم يصبح نصاً، مدته {time}.";
    };
    'voice.convert': {
        readonly kind: "button";
        readonly text: "حوّله إلى نص";
    };
    'voice.remove': {
        readonly kind: "button";
        readonly text: "احذف التسجيل";
    };
    'title.voiceInput': {
        readonly kind: "title";
        readonly text: "الإدخال الصوتي";
    };
    'title.microLogo': {
        readonly kind: "title";
        readonly text: "حركة الشعار";
    };
    'lab.h.microLogo': {
        readonly kind: "title";
        readonly text: "شعار مايكرو المتحرك";
    };
    'title.logoFirst': {
        readonly kind: "title";
        readonly text: "حركة أول دخول";
    };
    'lab.h.logoFirst': {
        readonly kind: "title";
        readonly text: "شعار أول دخول";
    };
    'microLogo.askButton': {
        readonly kind: "button";
        readonly text: "اسأل مايكرو";
    };
    'microLogo.atLabel': {
        readonly kind: "help";
        readonly text: "اللحظة بالميلي ثانية";
    };
    'microLogo.pinned': {
        readonly kind: "button";
        readonly text: "مثبّت";
    };
    'microLogo.playLive': {
        readonly kind: "button";
        readonly text: "حرّر التثبيت";
    };
    'microLogo.reduced': {
        readonly kind: "button";
        readonly text: "تقليل الحركة";
    };
    'microLogo.unread': {
        readonly kind: "button";
        readonly text: "نقطة غير مقروء";
    };
    'microLogo.splash': {
        readonly kind: "button";
        readonly text: "صورة البدء";
    };
    'microLogo.replay': {
        readonly kind: "button";
        readonly text: "أعد الحركة";
    };
    'microLogo.restLockup': {
        readonly kind: "caption";
        readonly text: "ساكن: الرمز والاسم";
    };
    'microLogo.restSymbol': {
        readonly kind: "caption";
        readonly text: "ساكن: الرمز وحده";
    };
    'microLogo.restUnread': {
        readonly kind: "caption";
        readonly text: "ساكن: مع غير مقروء";
    };
    'microLogo.pressHint': {
        readonly kind: "sentence";
        readonly text: "زر الشريط في المسرح يُضغط فعلاً: اضغطه واستمر لترى press.";
    };
    'microLogo.pressAndHold': {
        readonly kind: "button";
        readonly text: "اضغط زر الشريط";
    };
    'lab.h.voiceInput': {
        readonly kind: "title";
        readonly text: "تسجيل صوتي";
    };
    'lab.voiceInputHint': {
        readonly kind: "help";
        readonly text: "اضغط الميكروفون للتسجيل، ثم راجع النص.";
    };
    'slide.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، اسحب أو اضغط مطولاً للتأكيد";
    };
    'slide.confirmCaption': {
        readonly kind: "help";
        readonly text: "يؤدي هذا الزر وظيفة السحب نفسها.";
    };
    'slide.confirmValue': {
        readonly kind: "button";
        readonly text: "تأكيد الخطوة";
    };
    'slide.delivered': {
        readonly kind: "button";
        readonly text: "اسحب: تمّ التسليم";
    };
    'title.slideToConfirm': {
        readonly kind: "title";
        readonly text: "شريط السحب للتأكيد";
    };
    'lab.h.slideToConfirm': {
        readonly kind: "title";
        readonly text: "تأكيد بالسحب للسائق";
    };
    'lab.slideToConfirmHint': {
        readonly kind: "help";
        readonly text: "خطوة السائق التي تغيّر حالة المهمة.";
    };
    'tier.addRow': {
        readonly kind: "button";
        readonly text: "أضف شريحة";
    };
    'tier.addFirst': {
        readonly kind: "button";
        readonly text: "أضف أول شريحة";
    };
    'tier.saveRow': {
        readonly kind: "button";
        readonly text: "احفظ الشريحة";
    };
    'tier.deleteRow': {
        readonly kind: "button";
        readonly text: "احذف الشريحة";
    };
    'tier.editRow': {
        readonly kind: "title";
        readonly text: "عدّل الشريحة";
    };
    'tier.price': {
        readonly kind: "title";
        readonly text: "سعر الوحدة";
    };
    'tier.upTo': {
        readonly kind: "badge";
        readonly text: "فما فوق";
    };
    'tier.range': {
        readonly kind: "title";
        readonly text: "{from} إلى {to}";
    };
    'tier.rangeUp': {
        readonly kind: "title";
        readonly text: "{from} فما فوق";
    };
    'tier.srRange': {
        readonly kind: "screen-reader";
        readonly text: "من {from} إلى {to}";
    };
    'tier.srRangeUp': {
        readonly kind: "screen-reader";
        readonly text: "من {from} فما فوق";
    };
    'tier.srRow': {
        readonly kind: "screen-reader";
        readonly text: "{range}، {price}";
    };
    'tier.errorBelow': {
        readonly kind: "error";
        readonly text: "أدخل كمية أكبر من {min}";
    };
    'tier.errorNeedEnd': {
        readonly kind: "error";
        readonly text: "أدخل نهاية هذه الشريحة";
    };
    'tier.fromRow': {
        readonly kind: "title";
        readonly text: "من {from} {unit}";
    };
    'tier.priceOfUnit': {
        readonly kind: "badge";
        readonly text: "سعر {unit}";
    };
    'tier.priceOfArticle': {
        readonly kind: "badge";
        readonly text: "سعر ال{unit}";
    };
    'tier.firstFromCaption': {
        readonly kind: "help";
        readonly text: "تبدأ من الحد الأدنى للطلب.";
    };
    'tier.errorNeedStart': {
        readonly kind: "error";
        readonly text: "أدخل كمية البداية";
    };
    'tier.errorAbovePrev': {
        readonly kind: "error";
        readonly text: "أدخل كمية أكبر من {n}.";
    };
    'tier.errorBelowNext': {
        readonly kind: "error";
        readonly text: "أدخل كمية أقل من {n}.";
    };
    'tier.errorPriceAbove': {
        readonly kind: "error";
        readonly text: "سعر الوحدة هنا يجب ألا يزيد عن {price}.";
    };
    'tier.minItemsHint': {
        readonly kind: "help";
        readonly text: "أضف {count} على الأقل.";
    };
    'tier.confirmTitle': {
        readonly kind: "title";
        readonly text: "حذف الشريحة";
    };
    'tier.confirmCaption': {
        readonly kind: "help";
        readonly text: "لا يمكن التراجع عن الحذف.";
    };
    'title.priceTierBuilder': {
        readonly kind: "title";
        readonly text: "شرائح السعر";
    };
    'lab.h.priceTierBuilder': {
        readonly kind: "title";
        readonly text: "شرائح سعر المنتج";
    };
    'lab.priceTierBuilderHint': {
        readonly kind: "help";
        readonly text: "أسعار تتغير مع الكمية المطلوبة.";
    };
    'title.keyValueList': {
        readonly kind: "title";
        readonly text: "قائمة المفتاح والقيمة";
    };
    'lab.h.keyValueList': {
        readonly kind: "title";
        readonly text: "تفاصيل داخل بئر";
    };
    'lab.keyValueListHint': {
        readonly kind: "help";
        readonly text: "تفاصيل ثابتة: هاتف وعنوان ومبلغ.";
    };
    'title.dataTable': {
        readonly kind: "title";
        readonly text: "جدول البيانات";
    };
    'lab.h.dataTable': {
        readonly kind: "title";
        readonly text: "شرائح بجدول";
    };
    'lab.dataTableHint': {
        readonly kind: "help";
        readonly text: "جدول ثابت: شرائح السعر، والعمود الأول يثبت.";
    };
    'title.disclosure': {
        readonly kind: "title";
        readonly text: "الموسّع";
    };
    'lab.h.disclosure': {
        readonly kind: "title";
        readonly text: "تفاصيل مخفية بزر";
    };
    'lab.disclosureHint': {
        readonly kind: "help";
        readonly text: "عنوان يوسّع محتوى ثانويًا ويطويه.";
    };
    'activity.fullLog': {
        readonly kind: "title";
        readonly text: "السجل كاملاً";
    };
    'title.activityLog': {
        readonly kind: "title";
        readonly text: "سجل الأحداث";
    };
    'lab.h.activityLog': {
        readonly kind: "title";
        readonly text: "سجل الكائن";
    };
    'lab.activityLogHint': {
        readonly kind: "help";
        readonly text: "أحدث خمسة أحداث، والباقي بالموسّع.";
    };
    'linked.section': {
        readonly kind: "title";
        readonly text: "مرتبط بـ";
    };
    'linked.add': {
        readonly kind: "button";
        readonly text: "إضافة ارتباط";
    };
    'linked.unlink': {
        readonly kind: "button";
        readonly text: "إلغاء الارتباط";
    };
    'linked.types': {
        readonly kind: "title";
        readonly text: "النوع";
    };
    'linked.nothing': {
        readonly kind: "empty";
        readonly text: "لا توجد عناصر مطابقة.";
    };
    'linked.linked': {
        readonly kind: "badge";
        readonly text: "مرتبط";
    };
    'title.linkedObjects': {
        readonly kind: "title";
        readonly text: "الكائنات المرتبطة";
    };
    'lab.h.linkedObjects': {
        readonly kind: "title";
        readonly text: "ربط الكائنات";
    };
    'lab.linkedObjectsHint': {
        readonly kind: "help";
        readonly text: "رقائق داخل البطاقة، وصفوف وزر ربط بالورقة.";
    };
    'lab.linkedDetail': {
        readonly kind: "title";
        readonly text: "تفاصيل الكائن";
    };
    'errorState.offline': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل الصفحة. انقطع الاتصال بالإنترنت.";
    };
    'errorState.later': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل الصفحة. حاول بعد قليل.";
    };
    'errorState.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    'errorState.updateFailed': {
        readonly kind: "error";
        readonly text: "تعذّر التحديث";
    };
    'title.errorState': {
        readonly kind: "title";
        readonly text: "حالة الفشل";
    };
    'lab.h.errorState': {
        readonly kind: "title";
        readonly text: "فشل تحميل المحتوى";
    };
    'lab.errorStateHint': {
        readonly kind: "help";
        readonly text: "جملة وزر إعادة، أو شريط فوق بيانات سابقة.";
    };
    'permissionNotice.sentence': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع.";
    };
    'title.permissionNotice': {
        readonly kind: "title";
        readonly text: "إشعار الصلاحيات";
    };
    'lab.h.permissionNotice': {
        readonly kind: "title";
        readonly text: "محتوى خارج الصلاحية";
    };
    'lab.permissionNoticeHint': {
        readonly kind: "help";
        readonly text: "بئر بأيقونة مقفلة وجملة، بلا زر.";
    };
    'lab.permissionDriver': {
        readonly kind: "help";
        readonly text: "المالية خارج صلاحيات دورك.";
    };
    'title.objectSheet': {
        readonly kind: "title";
        readonly text: "تفاصيل الكائن";
    };
    'lab.h.objectSheet': {
        readonly kind: "title";
        readonly text: "ورقة الكائن";
    };
    'lab.objectSheetHint': {
        readonly kind: "help";
        readonly text: "الرأس والأجزاء والخطوة التالية بحالاتها.";
    };
    'lab.objectSheetMore': {
        readonly kind: "button";
        readonly text: "خيارات الكائن";
    };
    'lab.objectSheetNext': {
        readonly kind: "button";
        readonly text: "أكمل الطلب";
    };
    'lab.objectSheetEdit': {
        readonly kind: "button";
        readonly text: "تعديل الطلب";
    };
    'lab.objectSheetDelete': {
        readonly kind: "button";
        readonly text: "حذف الطلب";
    };
    'confirm.deleteOrderTitle': {
        readonly kind: "title";
        readonly text: "حذف الطلب؟";
    };
    'toast.orderCompleted': {
        readonly kind: "success";
        readonly text: "اكتمل الطلب";
    };
    'toast.orderDeleted': {
        readonly kind: "success";
        readonly text: "حُذف الطلب";
    };
    'state.error': {
        readonly kind: "badge";
        readonly text: "خطأ";
    };
    'state.locked': {
        readonly kind: "badge";
        readonly text: "مقفل";
    };
    'googleSlot.error': {
        readonly kind: "error";
        readonly text: "تعذّر تسجيل الدخول. حاول مرة أخرى.";
    };
    'title.googleSlot': {
        readonly kind: "title";
        readonly text: "خانة دخول Google";
    };
    'lab.h.googleSlot': {
        readonly kind: "title";
        readonly text: "دخول Google";
    };
    'lab.googleSlotHint': {
        readonly kind: "help";
        readonly text: "حاوية زر Google وحدها، وهيكل ثم سطر خطأ.";
    };
    'lab.googleSlotBar': {
        readonly kind: "badge";
        readonly text: "وضع الشريط";
    };
    'a.today': {
        readonly kind: "title";
        readonly text: "اليوم";
    };
    'l.age_day1': {
        readonly kind: "help";
        readonly text: "منذ يوم";
    };
    'l.age_day2': {
        readonly kind: "help";
        readonly text: "منذ يومين";
    };
    'l.age_days': {
        readonly kind: "help";
        readonly text: "منذ {n} أيام";
    };
    'l.age_days_many': {
        readonly kind: "help";
        readonly text: "منذ {n} يوماً";
    };
    'l.age_week2': {
        readonly kind: "help";
        readonly text: "منذ أسبوعين";
    };
    'l.age_weeks': {
        readonly kind: "help";
        readonly text: "منذ {n} أسابيع";
    };
    'l.age_month1': {
        readonly kind: "help";
        readonly text: "منذ شهر";
    };
    'l.age_month2': {
        readonly kind: "help";
        readonly text: "منذ شهرين";
    };
    'l.age_months': {
        readonly kind: "help";
        readonly text: "منذ {n} أشهر";
    };
    'l.age_months_many': {
        readonly kind: "help";
        readonly text: "منذ {n} شهراً";
    };
    'lab.money79zTitle': {
        readonly kind: "title";
        readonly text: "79ز: الشكل الواحد";
    };
    'lab.money85Title': {
        readonly kind: "title";
        readonly text: "ألوان المال";
    };
    'lab.money85Loss': {
        readonly kind: "badge";
        readonly text: "خسارة";
    };
    'lab.money85Below': {
        readonly kind: "badge";
        readonly text: "تحت الصفر";
    };
    'beforeAfter.idle': {
        readonly kind: "sentence";
        readonly text: "لا توجد تغييرات بعد.";
    };
    'beforeAfter.belowZero': {
        readonly kind: "badge";
        readonly text: "سالب";
    };
    'beforeAfter.was': {
        readonly kind: "caption";
        readonly text: "كان";
    };
    'beforeAfter.now': {
        readonly kind: "caption";
        readonly text: "صار";
    };
    'gallery.new': {
        readonly kind: "badge";
        readonly text: "جديدة";
    };
    'gallery.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوضة";
    };
    'gallery.photo': {
        readonly kind: "caption";
        readonly text: "صورة {n}";
    };
    'gallery.reject': {
        readonly kind: "button";
        readonly text: "ارفضها";
    };
    'gallery.restore': {
        readonly kind: "button";
        readonly text: "أعدها";
    };
    'gallery.srReject': {
        readonly kind: "screen-reader";
        readonly text: "ارفض الصورة {n}";
    };
    'gallery.srRestore': {
        readonly kind: "screen-reader";
        readonly text: "أعد الصورة {n}";
    };
    'gallery.srOpen': {
        readonly kind: "screen-reader";
        readonly text: "كبّر الصورة {n}";
    };
    'datePicker.format': {
        readonly kind: "error";
        readonly text: "اكتب التاريخ هكذا: 31/12/2029";
    };
    'datePicker.beforeMin': {
        readonly kind: "error";
        readonly text: "اختر تاريخاً بعد {min}";
    };
    'datePicker.afterMax': {
        readonly kind: "error";
        readonly text: "اختر تاريخاً قبل {max}";
    };
    'datePicker.openCalendar': {
        readonly kind: "screen-reader";
        readonly text: "{label}، افتح التقويم";
    };
    'frame.menu': {
        readonly kind: "screen-reader";
        readonly text: "القائمة";
    };
    'frame.menuCount': {
        readonly kind: "screen-reader";
        readonly text: "القائمة، {count} بانتظارك";
    };
    'frame.new': {
        readonly kind: "screen-reader";
        readonly text: "فيه جديد";
    };
    'frame.skip': {
        readonly kind: "button";
        readonly text: "انتقل إلى المحتوى";
    };
    'lab.money85Zero': {
        readonly kind: "badge";
        readonly text: "صفر باتجاه";
    };
    'lab.money85Hero': {
        readonly kind: "badge";
        readonly text: "مقاس 40";
    };
    'lab.money85Long': {
        readonly kind: "badge";
        readonly text: "رقم طويل";
    };
    'lab.moneyTitle': {
        readonly kind: "badge";
        readonly text: "مقاس العنوان";
    };
    'lab.money85Circles': {
        readonly kind: "badge";
        readonly text: "الدوائر الثلاث";
    };
    'lab.moneyUnitNone': {
        readonly kind: "help";
        readonly text: "بلا «د» — رأس اليوم";
    };
    'lab.moneyUnitSmall': {
        readonly kind: "help";
        readonly text: "«د» أصغر — سعر السوق الكبير";
    };
    'lab.periodCardRow': {
        readonly kind: "help";
        readonly text: "رأس البطاقة — الأسبوع الحالي";
    };
    'lab.periodCardFarRow': {
        readonly kind: "help";
        readonly text: "رأس البطاقة — قبل أسبوعين";
    };
    'lab.periodCardFarRowSub': {
        readonly kind: "help";
        readonly text: "قبل أسبوعين";
    };
    'lab.h.beforeAfter': {
        readonly kind: "title";
        readonly text: "جدول «بعد الحفظ»";
    };
    'lab.beforeAfterHint': {
        readonly kind: "help";
        readonly text: "ما الآن، ثم ما يصير بعد الحفظ.";
    };
    'lab.beforeAfterChanges': {
        readonly kind: "help";
        readonly text: "تغيّر الصندوقان";
    };
    'lab.beforeAfterBelow': {
        readonly kind: "help";
        readonly text: "عبور تحت الصفر";
    };
    'lab.beforeAfterIdle': {
        readonly kind: "help";
        readonly text: "لم يتغير شيء";
    };
    'lab.beforeAfterHidden': {
        readonly kind: "help";
        readonly text: "أرصدة مخفية";
    };
    'lab.metricMoneyNode': {
        readonly kind: "title";
        readonly text: "قيمة عقدة Money";
    };
    'lab.metricMoneyNodeLabel': {
        readonly kind: "caption";
        readonly text: "المجموع لديه";
    };
    'lab.reviewDirection': {
        readonly kind: "badge";
        readonly text: "مبلغ بمعنى";
    };
    'lab.money79zSep': {
        readonly kind: "badge";
        readonly text: "—";
    };
    'lab.tileContentHeight': {
        readonly kind: "title";
        readonly text: "ارتفاع المحتوى 79أ";
    };
    'lab.chipsKinds': {
        readonly kind: "title";
        readonly text: "الأنواع الثلاثة ف12";
    };
    'lab.filtersCounter': {
        readonly kind: "button";
        readonly text: "الفلاتر";
    };
    'lab.chipsOneLine': {
        readonly kind: "title";
        readonly text: "سطر واحد ف20";
    };
    'lab.chipsApplied': {
        readonly kind: "title";
        readonly text: "المطبقة، تُزال بضغطها";
    };
    'lab.tileAtCustomers': {
        readonly kind: "caption";
        readonly text: "عند 3 زبائن";
    };
    'lab.tileAtSuppliers': {
        readonly kind: "caption";
        readonly text: "عند 4 موردين";
    };
    'tile.actionBook': {
        readonly kind: "button";
        readonly text: "احجز توصيلاً";
    };
    'tile.actionBalances': {
        readonly kind: "button";
        readonly text: "مبالغ لدى السائقين";
    };
    'lab.tileActionAt3': {
        readonly kind: "caption";
        readonly text: "عند 3 سائقين";
    };
    'lab.tileActionAt14': {
        readonly kind: "caption";
        readonly text: "عند 14 سائقاً";
    };
    'lab.tileActionNothing': {
        readonly kind: "caption";
        readonly text: "لا شيء الآن";
    };
    'lab.tileActionLate': {
        readonly kind: "caption";
        readonly text: "متأخر";
    };
    'lab.tileActionLateHidden': {
        readonly kind: "caption";
        readonly text: "فيها متأخر";
    };
    'lab.h.tileAction': {
        readonly kind: "help";
        readonly text: "مربّعا التوصيل — layout=\"action\" وtone=\"anchor\"";
    };
    'lab.moneyTilesGrid': {
        readonly kind: "help";
        readonly text: "بطاقات المال 88 — «فلوسك» الأربع";
    };
    'lab.moneyTilesBalance': {
        readonly kind: "help";
        readonly text: "«رصيدك» — بلاطتان";
    };
    'lab.moneyTilesBelowZero': {
        readonly kind: "help";
        readonly text: "تحت الصفر — الشارة مكان الكلمة";
    };
    'lab.moneyTilesHidden': {
        readonly kind: "help";
        readonly text: "المبالغ مخفية — الدائرتان رماديتان بشكلهما";
    };
    'lab.moneyTilesUnknown': {
        readonly kind: "help";
        readonly text: "رصيد غير معروف — لا صفر";
    };
    'lab.moneyTilesZero': {
        readonly kind: "help";
        readonly text: "صفر معروف ولا أحد عليه لك";
    };
    'lab.moneyTilesLoading': {
        readonly kind: "help";
        readonly text: "تحميل — هيكل للمبلغ والاسم والأيقونة ظاهران";
    };
    'lab.moneyTilesBig': {
        readonly kind: "help";
        readonly text: "أرقام كبيرة — الشريط c";
    };
    'lab.moneyTilesEmpty': {
        readonly kind: "help";
        readonly text: "صندوق واحد (89) — مكان الثاني إطار متقطع";
    };
    'lab.fundsGhostWord': {
        readonly kind: "button";
        readonly text: "أضف الحساب";
    };
    'lab.fundsGhostSub': {
        readonly kind: "help";
        readonly text: "بنك أو محفظة";
    };
    'lab.moneyTilesNoOne': {
        readonly kind: "caption";
        readonly text: "لا أحد";
    };
    'lab.moneyTilesWriteBalance': {
        readonly kind: "caption";
        readonly text: "اكتب رصيدك";
    };
    'lab.moneyTilesUnsaved': {
        readonly kind: "caption";
        readonly text: "حركة لم تُحفظ";
    };
    'lab.muted': {
        readonly kind: "badge";
        readonly text: "مكتوم";
    };
    'lab.balance': {
        readonly kind: "badge";
        readonly text: "الرصيد";
    };
    'lab.fractionalQty': {
        readonly kind: "badge";
        readonly text: "كمية كسرية";
    };
    'lab.saveCycle': {
        readonly kind: "badge";
        readonly text: "دورة الحفظ";
    };
    'lab.kgUnit': {
        readonly kind: "badge";
        readonly text: "كغ";
    };
    'a.add_box': {
        readonly kind: "badge";
        readonly text: "إضافة صندوق";
    };
    'a.add_component': {
        readonly kind: "badge";
        readonly text: "إضافة مكوّن";
    };
    'a.add_prior': {
        readonly kind: "title";
        readonly text: "إضافة مستحق سابق";
    };
    'a.add_prior_payable': {
        readonly kind: "title";
        readonly text: "إضافة التزام سابق";
    };
    'a.add_product': {
        readonly kind: "badge";
        readonly text: "إضافة منتج";
    };
    'a.add_to_tracker': {
        readonly kind: "help";
        readonly text: "إضافة إلى متتبّع الطلبات";
    };
    'a.archive': {
        readonly kind: "badge";
        readonly text: "أرشفة";
    };
    'a.back': {
        readonly kind: "badge";
        readonly text: "رجوع";
    };
    'a.cancel': {
        readonly kind: "badge";
        readonly text: "إلغاء";
    };
    'a.collect_now': {
        readonly kind: "badge";
        readonly text: "تحصيل";
    };
    'a.confirm': {
        readonly kind: "badge";
        readonly text: "تأكيد";
    };
    'a.delete_line': {
        readonly kind: "badge";
        readonly text: "حذف البند";
    };
    'a.deliver': {
        readonly kind: "badge";
        readonly text: "تم التسليم";
    };
    'a.deliver_now': {
        readonly kind: "title";
        readonly text: "حفظ وتم التسليم";
    };
    'a.edit': {
        readonly kind: "badge";
        readonly text: "تعديل";
    };
    'a.hide_tracker': {
        readonly kind: "title";
        readonly text: "حذف من المتتبّع";
    };
    'a.later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    'a.merge': {
        readonly kind: "badge";
        readonly text: "دمج الصندوقين";
    };
    'a.new_operation': {
        readonly kind: "button";
        readonly text: "عملية جديدة";
    };
    'a.next': {
        readonly kind: "badge";
        readonly text: "التالي";
    };
    'a.ok': {
        readonly kind: "badge";
        readonly text: "حسناً";
    };
    'a.open_sale': {
        readonly kind: "badge";
        readonly text: "فتح الطلب";
    };
    'a.prepayment': {
        readonly kind: "badge";
        readonly text: "دفعة مقدمة";
    };
    'a.price_correction': {
        readonly kind: "badge";
        readonly text: "تصحيح السعر";
    };
    'a.return': {
        readonly kind: "badge";
        readonly text: "مرتجع";
    };
    'a.save': {
        readonly kind: "badge";
        readonly text: "حفظ";
    };
    'a.save_only': {
        readonly kind: "badge";
        readonly text: "حفظ فقط";
    };
    'a.show_more': {
        readonly kind: "badge";
        readonly text: "إظهار المزيد";
    };
    'a.split': {
        readonly kind: "badge";
        readonly text: "فصل الصندوقين";
    };
    'a.start': {
        readonly kind: "badge";
        readonly text: "ابدأ";
    };
    'a.start_recon': {
        readonly kind: "badge";
        readonly text: "ابدأ المطابقة";
    };
    'a.tomorrow': {
        readonly kind: "badge";
        readonly text: "غداً";
    };
    'a.unarchive': {
        readonly kind: "badge";
        readonly text: "إلغاء الأرشفة";
    };
    'a.undo_delivery': {
        readonly kind: "badge";
        readonly text: "إلغاء التسليم";
    };
    'a.view_all': {
        readonly kind: "badge";
        readonly text: "عرض الكل";
    };
    ads: {
        readonly kind: "badge";
        readonly text: "إعلانات";
    };
    'c.biggest_expense': {
        readonly kind: "help";
        readonly text: "{category}: {amount} من أصل {total}";
    };
    'c.empty': {
        readonly kind: "help";
        readonly text: "سجّل أول عملية بيع، وستظهر مؤشراتك هنا";
    };
    'c.equipment': {
        readonly kind: "help";
        readonly text: "منها معدات بقيمة {amount}";
    };
    'c.materials_alert': {
        readonly kind: "error";
        readonly text: "مشتريات المواد في هذه الفترة {amount}، وقد تكفي لفترات قادمة";
    };
    'c.networth': {
        readonly kind: "help";
        readonly text: "إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك {amount}";
    };
    'c.networth_unknown': {
        readonly kind: "help";
        readonly text: "صافي قيمة المشروع: غير معروف حتى المطابقة";
    };
    'c.profit': {
        readonly kind: "title";
        readonly text: "صافي ربحك {amount}";
    };
    'c.ratio': {
        readonly kind: "error";
        readonly text: "من كل 10 دنانير مبيعات يتبقى لك {x} ربحاً. سحوباتك الشخصية {w}";
    };
    'c.title_biggest_expense': {
        readonly kind: "title";
        readonly text: "أكبر بند مصروف";
    };
    'c.title_ratio': {
        readonly kind: "badge";
        readonly text: "الربح والسحوبات";
    };
    'c.title_top_profit': {
        readonly kind: "badge";
        readonly text: "الأكثر ربحاً";
    };
    'c.title_top_sales': {
        readonly kind: "badge";
        readonly text: "الأكثر مبيعاً";
    };
    'c.top_profit': {
        readonly kind: "error";
        readonly text: "{product}: {amount} ربح متوقع ({per_unit} للوحدة) — حسب تكلفة منتجاتك";
    };
    'c.top_sales': {
        readonly kind: "help";
        readonly text: "{product}: {amount} ({qty} {unit})";
    };
    'c.withdrawals_only': {
        readonly kind: "title";
        readonly text: "سحوباتك الشخصية {w}";
    };
    'cal.weekday.0': {
        readonly kind: "badge";
        readonly text: "أحد";
    };
    'cal.weekday.1': {
        readonly kind: "badge";
        readonly text: "اثنين";
    };
    'cal.weekday.2': {
        readonly kind: "badge";
        readonly text: "ثلاثاء";
    };
    'cal.weekday.3': {
        readonly kind: "badge";
        readonly text: "أربعاء";
    };
    'cal.weekday.4': {
        readonly kind: "badge";
        readonly text: "خميس";
    };
    'cal.weekday.5': {
        readonly kind: "badge";
        readonly text: "جمعة";
    };
    'cal.weekday.6': {
        readonly kind: "badge";
        readonly text: "سبت";
    };
    'd.archive_product': {
        readonly kind: "help";
        readonly text: "سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر.";
    };
    'd.cancel_op': {
        readonly kind: "sentence";
        readonly text: "سيتم إلغاء هذه الحركة بحركة عكسية، وتبقى ظاهرة في السجل.";
    };
    'd.cancel_sale': {
        readonly kind: "badge";
        readonly text: "سيُلغى الطلب.";
    };
    'd.hide_tracker': {
        readonly kind: "sentence";
        readonly text: "سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي.";
    };
    'd.merge': {
        readonly kind: "help";
        readonly text: "سيصبح رصيد النقد {amount}.";
    };
    'd.price_hint': {
        readonly kind: "help";
        readonly text: "لتسجيل خصم، استخدم «لن يُحصَّل» أو «مرتجع»";
    };
    'd.recon_done': {
        readonly kind: "badge";
        readonly text: "الرصيد مطابق";
    };
    'd.recon_later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    'd.short_remaining': {
        readonly kind: "badge";
        readonly text: "المتبقي {amount}";
    };
    'd.undo_delivery': {
        readonly kind: "sentence";
        readonly text: "سيُلغى الإيراد ويعود الطلب «قادماً»، وتتحول المبالغ المحصَّلة إلى دفعات مقدمة. لن يتغير رصيد الصندوق.";
    };
    'd.writeoff_loan': {
        readonly kind: "help";
        readonly text: "سيُحتسب {amount} سحباً شخصياً.";
    };
    'd.writeoff_prior': {
        readonly kind: "help";
        readonly text: "سيُخصم {amount} من الرصيد الافتتاحي.";
    };
    'd.writeoff_sale': {
        readonly kind: "help";
        readonly text: "سيُخصم {amount} من إيراد الطلب.";
    };
    'e.empty_activity': {
        readonly kind: "error";
        readonly text: "لا توجد حركات في هذه الفترة";
    };
    'e.empty_orders_day': {
        readonly kind: "error";
        readonly text: "لا توجد طلبات في هذا اليوم";
    };
    'e.empty_payables': {
        readonly kind: "error";
        readonly text: "لا توجد التزامات عليك";
    };
    'e.empty_period': {
        readonly kind: "error";
        readonly text: "لا توجد بيانات لهذه الفترة";
    };
    'e.empty_products': {
        readonly kind: "error";
        readonly text: "لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع";
    };
    'e.empty_receivables': {
        readonly kind: "error";
        readonly text: "لا توجد مستحقات لك";
    };
    'e.empty_search': {
        readonly kind: "error";
        readonly text: "لا توجد نتائج";
    };
    'e.empty_tracker': {
        readonly kind: "error";
        readonly text: "لا توجد طلبات في المتتبّع";
    };
    equipment: {
        readonly kind: "badge";
        readonly text: "معدات";
    };
    'f.account': {
        readonly kind: "badge";
        readonly text: "حساب";
    };
    'f.actual_date': {
        readonly kind: "title";
        readonly text: "تاريخ التسليم الفعلي";
    };
    'f.add_line': {
        readonly kind: "badge";
        readonly text: "إضافة منتج";
    };
    'f.amount': {
        readonly kind: "badge";
        readonly text: "المبلغ";
    };
    'f.box': {
        readonly kind: "badge";
        readonly text: "الصندوق";
    };
    'f.cash': {
        readonly kind: "badge";
        readonly text: "نقد";
    };
    'f.category': {
        readonly kind: "badge";
        readonly text: "التصنيف";
    };
    'f.component_cost': {
        readonly kind: "badge";
        readonly text: "التكلفة";
    };
    'f.component_name': {
        readonly kind: "badge";
        readonly text: "المكوّن";
    };
    'f.customer': {
        readonly kind: "badge";
        readonly text: "اسم الزبون";
    };
    'f.delivery_cost': {
        readonly kind: "badge";
        readonly text: "تكلفة التوصيل";
    };
    'f.final_price': {
        readonly kind: "badge";
        readonly text: "السعر النهائي";
    };
    'f.keep_amount': {
        readonly kind: "help";
        readonly text: "كم المبلغ الذي ستحتفظ به؟";
    };
    'f.lines': {
        readonly kind: "badge";
        readonly text: "البنود";
    };
    'f.name': {
        readonly kind: "badge";
        readonly text: "الاسم";
    };
    'f.no': {
        readonly kind: "badge";
        readonly text: "لا";
    };
    'f.note': {
        readonly kind: "badge";
        readonly text: "ملاحظة";
    };
    'f.paid_amount': {
        readonly kind: "badge";
        readonly text: "المبلغ المدفوع";
    };
    'f.pay_credit': {
        readonly kind: "badge";
        readonly text: "آجل";
    };
    'f.pay_full': {
        readonly kind: "badge";
        readonly text: "مدفوع بالكامل";
    };
    'f.pay_partial': {
        readonly kind: "badge";
        readonly text: "مدفوع جزئياً";
    };
    'f.personal_money': {
        readonly kind: "title";
        readonly text: "من مالي الشخصي";
    };
    'f.planned_date': {
        readonly kind: "title";
        readonly text: "تاريخ التسليم المخطط";
    };
    'f.prepayment_full': {
        readonly kind: "badge";
        readonly text: "المبلغ كاملاً";
    };
    'f.prepayment_part': {
        readonly kind: "badge";
        readonly text: "جزء";
    };
    'f.prepayment_q': {
        readonly kind: "title";
        readonly text: "هل استلمت دفعة؟";
    };
    'f.prior_payable': {
        readonly kind: "badge";
        readonly text: "التزام سابق";
    };
    'f.prior_receivable': {
        readonly kind: "badge";
        readonly text: "مستحق سابق";
    };
    'f.quantity': {
        readonly kind: "badge";
        readonly text: "الكمية";
    };
    'f.refund_later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    'f.refund_now': {
        readonly kind: "badge";
        readonly text: "تم الرد الآن";
    };
    'f.registered': {
        readonly kind: "badge";
        readonly text: "تاريخ التسجيل";
    };
    'f.sale_delivery': {
        readonly kind: "help";
        readonly text: "تكلفة التوصيل التي دفعتها";
    };
    'f.short_remain': {
        readonly kind: "badge";
        readonly text: "يبقى مستحقاً";
    };
    'f.short_writeoff': {
        readonly kind: "badge";
        readonly text: "لن يُحصَّل";
    };
    'f.source_borrowed': {
        readonly kind: "help";
        readonly text: "مبلغ مستدان من شخص";
    };
    'f.source_personal': {
        readonly kind: "title";
        readonly text: "من مالي الشخصي";
    };
    'f.supplier': {
        readonly kind: "badge";
        readonly text: "اسم المورد";
    };
    'f.track': {
        readonly kind: "help";
        readonly text: "إضافة إلى متتبّع الطلبات";
    };
    'f.unit_cost': {
        readonly kind: "badge";
        readonly text: "تكلفة الوحدة";
    };
    'f.unit_label': {
        readonly kind: "badge";
        readonly text: "الوحدة";
    };
    'f.unit_price': {
        readonly kind: "title";
        readonly text: "سعر البيع للوحدة";
    };
    'f.withdraw_loan': {
        readonly kind: "badge";
        readonly text: "سلفة لشخص";
    };
    'f.withdraw_personal': {
        readonly kind: "badge";
        readonly text: "سحب شخصي";
    };
    gas: {
        readonly kind: "badge";
        readonly text: "غاز";
    };
    'l.archived': {
        readonly kind: "badge";
        readonly text: "مؤرشفة";
    };
    'l.cancelled_on': {
        readonly kind: "badge";
        readonly text: "أُلغيت {date}";
    };
    'l.cancelled_op': {
        readonly kind: "badge";
        readonly text: "ملغاة";
    };
    'l.currency': {
        readonly kind: "badge";
        readonly text: "د";
    };
    'l.delivery_part': {
        readonly kind: "title";
        readonly text: "منها توصيل {amount}";
    };
    'l.edited': {
        readonly kind: "badge";
        readonly text: "معدَّلة";
    };
    'l.expected_profit': {
        readonly kind: "badge";
        readonly text: "ربح متوقع";
    };
    'l.incomplete': {
        readonly kind: "title";
        readonly text: "بيانات غير مكتملة";
    };
    'l.kind_customer_refund': {
        readonly kind: "badge";
        readonly text: "مبلغ يُرد لزبون";
    };
    'l.kind_sale_remainder': {
        readonly kind: "title";
        readonly text: "متبقٍ على طلب";
    };
    'l.kind_supplier': {
        readonly kind: "badge";
        readonly text: "مورد";
    };
    'l.last_edit': {
        readonly kind: "title";
        readonly text: "آخر تعديل {date}";
    };
    'l.line_only_this': {
        readonly kind: "help";
        readonly text: "التعديل لهذا الطلب فقط";
    };
    'l.no_name': {
        readonly kind: "badge";
        readonly text: "بدون اسم";
    };
    'l.paid_of': {
        readonly kind: "help";
        readonly text: "المدفوع {X} من {Y}";
    };
    'l.paid_only': {
        readonly kind: "badge";
        readonly text: "المدفوع {X}";
    };
    'l.previous_versions': {
        readonly kind: "badge";
        readonly text: "النسخ السابقة";
    };
    'l.prior_no_profit': {
        readonly kind: "help";
        readonly text: "لا يؤثر على ربح الفترة";
    };
    'l.reversal_of': {
        readonly kind: "title";
        readonly text: "تلغي حركة {date}";
    };
    'l.unit_cost_unknown': {
        readonly kind: "badge";
        readonly text: "غير معروفة";
    };
    'l.unknown_balance': {
        readonly kind: "help";
        readonly text: "غير معروف حتى المطابقة";
    };
    'l.unknown_balance_short': {
        readonly kind: "help";
        readonly text: "غير معروف";
    };
    materials_packaging: {
        readonly kind: "badge";
        readonly text: "مواد وتغليف";
    };
    'op.cancel_sale': {
        readonly kind: "badge";
        readonly text: "إلغاء طلب";
    };
    'op.collect': {
        readonly kind: "badge";
        readonly text: "تحصيل";
    };
    'op.collect_pay': {
        readonly kind: "title";
        readonly text: "تحصيل أو سداد";
    };
    'op.deliver': {
        readonly kind: "badge";
        readonly text: "تسليم";
    };
    'op.deposit': {
        readonly kind: "badge";
        readonly text: "إيداع";
    };
    'op.expense': {
        readonly kind: "title";
        readonly text: "مصروف أو شراء";
    };
    'op.owner': {
        readonly kind: "help";
        readonly text: "إيداع أو سحب شخصي";
    };
    'op.pay': {
        readonly kind: "badge";
        readonly text: "سداد";
    };
    'op.reconcile': {
        readonly kind: "badge";
        readonly text: "مطابقة الرصيد";
    };
    'op.sale': {
        readonly kind: "title";
        readonly text: "بيع أو طلب";
    };
    'op.transfer': {
        readonly kind: "badge";
        readonly text: "تحويل";
    };
    'op.withdraw': {
        readonly kind: "badge";
        readonly text: "سحب";
    };
    other: {
        readonly kind: "badge";
        readonly text: "أخرى";
    };
    'qa.collect_pay': {
        readonly kind: "button";
        readonly text: "تحصيل أو سداد";
    };
    'qa.expense': {
        readonly kind: "button";
        readonly text: "مصروف";
    };
    'qa.owner': {
        readonly kind: "button";
        readonly text: "إيداع وسحب";
    };
    'qa.sale': {
        readonly kind: "button";
        readonly text: "بيع";
    };
    'qa.more': {
        readonly kind: "button";
        readonly text: "المزيد";
    };
    'qa.all_operations': {
        readonly kind: "title";
        readonly text: "كل العمليات";
    };
    'qa.all_operations_count': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {count}";
    };
    'qa.all_categories': {
        readonly kind: "title";
        readonly text: "كل الأقسام";
    };
    'qa.all_categories_count': {
        readonly kind: "screen-reader";
        readonly text: "كل الأقسام، {count}";
    };
    'r.absence_intro': {
        readonly kind: "error";
        readonly text: "مرّ {days} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.";
    };
    'r.all_places': {
        readonly kind: "help";
        readonly text: "هل راجعت كل الصناديق والحسابات؟";
    };
    'r.cancelled': {
        readonly kind: "badge";
        readonly text: "أُلغي";
    };
    'r.diff_less': {
        readonly kind: "title";
        readonly text: "يوجد نقص {amount}";
    };
    'r.diff_more': {
        readonly kind: "title";
        readonly text: "توجد زيادة {amount}";
    };
    'r.finish': {
        readonly kind: "badge";
        readonly text: "إنهاء";
    };
    'r.found': {
        readonly kind: "badge";
        readonly text: "الموجود";
    };
    'r.less.expense': {
        readonly kind: "help";
        readonly text: "هل دفعت مصروفاً لم تسجّله؟";
    };
    'r.less.lend': {
        readonly kind: "help";
        readonly text: "هل أعطيت سلفة لأحد؟";
    };
    'r.less.pay': {
        readonly kind: "title";
        readonly text: "هل سددت التزاماً؟";
    };
    'r.less.withdraw': {
        readonly kind: "help";
        readonly text: "هل سحبت مبلغاً لنفسك؟";
    };
    'r.match': {
        readonly kind: "badge";
        readonly text: "مطابق";
    };
    'r.mismatch': {
        readonly kind: "help";
        readonly text: "غير مطابق: كم الموجود؟";
    };
    'r.mismatch_short': {
        readonly kind: "badge";
        readonly text: "غير مطابق";
    };
    'r.more.borrow': {
        readonly kind: "help";
        readonly text: "هل استدنت مبلغاً من أحد؟";
    };
    'r.more.collect': {
        readonly kind: "help";
        readonly text: "هل حصّلت مبلغاً من أحد؟";
    };
    'r.more.deposit': {
        readonly kind: "help";
        readonly text: "هل أودعت من مالك الشخصي؟";
    };
    'r.more.sale': {
        readonly kind: "help";
        readonly text: "هل بعت شيئاً لم تسجّله؟";
    };
    'r.prompt': {
        readonly kind: "help";
        readonly text: "رصيدك المسجَّل {total} ({breakdown}). هل يطابق الموجود فعلاً؟";
    };
    'r.prompt_single': {
        readonly kind: "help";
        readonly text: "رصيدك المسجَّل {total}. هل يطابق الموجود فعلاً؟";
    };
    'r.recorded': {
        readonly kind: "badge";
        readonly text: "المسجَّل";
    };
    'r.settled': {
        readonly kind: "title";
        readonly text: "حُصِّل أو سُدِّد";
    };
    'r.still_open': {
        readonly kind: "title";
        readonly text: "ما زال قائماً";
    };
    'r.unexplained_less': {
        readonly kind: "help";
        readonly text: "يوجد نقص {amount} غير مفسَّر";
    };
    'r.unexplained_more': {
        readonly kind: "help";
        readonly text: "توجد زيادة {amount} غير مفسَّرة";
    };
    rent: {
        readonly kind: "badge";
        readonly text: "إيجار";
    };
    'rep.deposits': {
        readonly kind: "badge";
        readonly text: "الإيداعات الشخصية";
    };
    'rep.expenses': {
        readonly kind: "badge";
        readonly text: "المصاريف";
    };
    'rep.expenses_by_category': {
        readonly kind: "title";
        readonly text: "المصاريف حسب التصنيف";
    };
    'rep.have': {
        readonly kind: "badge";
        readonly text: "ما لديك";
    };
    'rep.income': {
        readonly kind: "badge";
        readonly text: "قائمة الدخل";
    };
    'rep.income_open': {
        readonly kind: "badge";
        readonly text: "قائمة الدخل";
    };
    'rep.net_profit': {
        readonly kind: "badge";
        readonly text: "صافي الربح";
    };
    'rep.net_sales': {
        readonly kind: "badge";
        readonly text: "صافي المبيعات";
    };
    'rep.networth': {
        readonly kind: "title";
        readonly text: "صافي قيمة المشروع";
    };
    'rep.opening': {
        readonly kind: "badge";
        readonly text: "الرصيد الافتتاحي";
    };
    'rep.owe': {
        readonly kind: "badge";
        readonly text: "ما عليك";
    };
    'rep.position': {
        readonly kind: "badge";
        readonly text: "المركز المالي";
    };
    'rep.profit_since': {
        readonly kind: "help";
        readonly text: "صافي الربح منذ البداية";
    };
    'rep.returns': {
        readonly kind: "badge";
        readonly text: "المرتجعات والخصومات";
    };
    'rep.sales': {
        readonly kind: "badge";
        readonly text: "المبيعات";
    };
    'rep.sources': {
        readonly kind: "title";
        readonly text: "مصادر صافي القيمة";
    };
    'rep.unexplained': {
        readonly kind: "title";
        readonly text: "الفرق غير المفسَّر";
    };
    'rep.withdrawals': {
        readonly kind: "badge";
        readonly text: "السحوبات الشخصية";
    };
    's.activity': {
        readonly kind: "badge";
        readonly text: "الحركات";
    };
    's.balance': {
        readonly kind: "badge";
        readonly text: "رصيدك {amount}";
    };
    's.balance_unknown': {
        readonly kind: "help";
        readonly text: "رصيدك غير معروف حتى المطابقة";
    };
    's.balances': {
        readonly kind: "badge";
        readonly text: "المستحقات والالتزامات";
    };
    's.boxes': {
        readonly kind: "badge";
        readonly text: "الصناديق";
    };
    's.dashboard': {
        readonly kind: "badge";
        readonly text: "لوحة المؤشرات";
    };
    's.now': {
        readonly kind: "badge";
        readonly text: "مشروعي الآن";
    };
    's.overdue_orders': {
        readonly kind: "badge";
        readonly text: "الطلبات المتأخرة";
    };
    's.overdue_receivable': {
        readonly kind: "help";
        readonly text: "{name}: {amount} منذ {age}";
    };
    's.overdue_receivables': {
        readonly kind: "badge";
        readonly text: "مستحقات متأخرة";
    };
    's.payables': {
        readonly kind: "error";
        readonly text: "الالتزامات عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)";
    };
    's.payables_no_pre': {
        readonly kind: "title";
        readonly text: "الالتزامات عليك {amount}";
    };
    's.products': {
        readonly kind: "badge";
        readonly text: "منتجاتي";
    };
    's.receivables': {
        readonly kind: "title";
        readonly text: "المستحقات لك {amount}";
    };
    's.sale_history': {
        readonly kind: "badge";
        readonly text: "السجل المالي";
    };
    's.today_orders': {
        readonly kind: "title";
        readonly text: "طلبات اليوم والغد";
    };
    's.tracker': {
        readonly kind: "badge";
        readonly text: "متتبّع الطلبات";
    };
    sale_delivery: {
        readonly kind: "badge";
        readonly text: "توصيل طلب";
    };
    'sr.and': {
        readonly kind: "screen-reader";
        readonly text: "و";
    };
    'sr.dinar': {
        readonly kind: "screen-reader";
        readonly text: "دينار";
    };
    'sr.dinars': {
        readonly kind: "screen-reader";
        readonly text: "دنانير (للأعداد 3–10)";
    };
    'sr.unknownAmount': {
        readonly kind: "screen-reader";
        readonly text: "غير معروف";
    };
    'sr.fils': {
        readonly kind: "screen-reader";
        readonly text: "فلس";
    };
    'sr.has_orders': {
        readonly kind: "screen-reader";
        readonly text: "يتضمن طلبات";
    };
    'sr.hidden_amount': {
        readonly kind: "screen-reader";
        readonly text: "المبلغ مخفي";
    };
    'sr.transfer': {
        readonly kind: "screen-reader";
        readonly text: "تحويل";
    };
    'sr.in': {
        readonly kind: "screen-reader";
        readonly text: "وارد";
    };
    'sr.next_week': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع التالي";
    };
    'sr.out': {
        readonly kind: "screen-reader";
        readonly text: "صادر";
    };
    'sr.prev_week': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع السابق";
    };
    'sr.saved': {
        readonly kind: "screen-reader";
        readonly text: "حُفظ";
    };
    'sr.total': {
        readonly kind: "screen-reader";
        readonly text: "المجموع";
    };
    'sr.weekday.0': {
        readonly kind: "screen-reader";
        readonly text: "الأحد";
    };
    'sr.weekday.1': {
        readonly kind: "screen-reader";
        readonly text: "الاثنين";
    };
    'sr.weekday.2': {
        readonly kind: "screen-reader";
        readonly text: "الثلاثاء";
    };
    'sr.weekday.3': {
        readonly kind: "screen-reader";
        readonly text: "الأربعاء";
    };
    'sr.weekday.4': {
        readonly kind: "screen-reader";
        readonly text: "الخميس";
    };
    'sr.weekday.5': {
        readonly kind: "screen-reader";
        readonly text: "الجمعة";
    };
    'sr.weekday.6': {
        readonly kind: "screen-reader";
        readonly text: "السبت";
    };
    'st.cancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    'st.completed': {
        readonly kind: "badge";
        readonly text: "مكتمل";
    };
    'st.delivered_unpaid': {
        readonly kind: "help";
        readonly text: "بانتظار الدفع";
    };
    'st.overdue': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    'st.scheduled': {
        readonly kind: "badge";
        readonly text: "قادم";
    };
    't.all': {
        readonly kind: "badge";
        readonly text: "الكل";
    };
    't.archived_section': {
        readonly kind: "badge";
        readonly text: "المنتجات المؤرشفة";
    };
    't.boxes_q': {
        readonly kind: "title";
        readonly text: "كم صندوقاً تستخدم؟";
    };
    't.calendar': {
        readonly kind: "badge";
        readonly text: "تقويم";
    };
    't.cash_account': {
        readonly kind: "title";
        readonly text: "نقد + حساب";
    };
    't.cash_only': {
        readonly kind: "badge";
        readonly text: "نقد فقط";
    };
    't.collected_now': {
        readonly kind: "help";
        readonly text: "هل حصّلت مبلغاً الآن؟";
    };
    't.description': {
        readonly kind: "badge";
        readonly text: "وصف نصي";
    };
    't.filter_period': {
        readonly kind: "badge";
        readonly text: "الفترة";
    };
    't.filter_type': {
        readonly kind: "badge";
        readonly text: "النوع";
    };
    't.from_to': {
        readonly kind: "help";
        readonly text: "من {from} إلى {to}";
    };
    't.line_search': {
        readonly kind: "help";
        readonly text: "اسم المنتج أو الوصف";
    };
    't.list': {
        readonly kind: "badge";
        readonly text: "قائمة";
    };
    't.new_order': {
        readonly kind: "badge";
        readonly text: "طلب جديد";
    };
    't.prepayments_group': {
        readonly kind: "help";
        readonly text: "الدفعات المقدمة لطلبات قادمة";
    };
    't.project_name': {
        readonly kind: "badge";
        readonly text: "اسم المشروع";
    };
    't.search': {
        readonly kind: "badge";
        readonly text: "بحث";
    };
    't.settings': {
        readonly kind: "badge";
        readonly text: "الإعدادات";
    };
    't.since_unit': {
        readonly kind: "badge";
        readonly text: "للوحدة";
    };
    't.split_amount': {
        readonly kind: "badge";
        readonly text: "مبلغ الحساب";
    };
    't.unknown_hint': {
        readonly kind: "help";
        readonly text: "يمكنك تحديده لاحقاً من المطابقة";
    };
    't.unknown_now': {
        readonly kind: "title";
        readonly text: "غير معروف حالياً";
    };
    'tab.finance': {
        readonly kind: "badge";
        readonly text: "المالية";
    };
    'tab.orders': {
        readonly kind: "badge";
        readonly text: "الطلبات";
    };
    tools: {
        readonly kind: "badge";
        readonly text: "أدوات";
    };
    transport: {
        readonly kind: "badge";
        readonly text: "تنقّل";
    };
    utilities: {
        readonly kind: "badge";
        readonly text: "كهرباء ومياه";
    };
    'w.negative_box': {
        readonly kind: "error";
        readonly text: "الرصيد سالب، وقد توجد عملية غير مسجّلة.";
    };
    'title.notificationCenter': {
        readonly kind: "title";
        readonly text: "مركز الإشعارات";
    };
    'lab.h.notificationCenter': {
        readonly kind: "title";
        readonly text: "ورقة الإشعارات";
    };
    'lab.notificationCenterHint': {
        readonly kind: "help";
        readonly text: "الجرس يفتحها: مجموعتان مثبتتان، والنقطة تنطفئ بعد القراءة.";
    };
    'lab.orderRows': {
        readonly kind: "badge";
        readonly text: "صفوف الطلبات";
    };
    'lab.alertCards': {
        readonly kind: "badge";
        readonly text: "بطاقات مانج";
    };
    'r.prompt_prefix': {
        readonly kind: "sentence";
        readonly text: "رصيدك المسجَّل";
    };
    'r.prompt_suffix': {
        readonly kind: "sentence";
        readonly text: "هل يطابق الموجود فعلاً؟";
    };
    'lab.fullSheetOverlay': {
        readonly kind: "badge";
        readonly text: "بملء الشاشة";
    };
    'lab.fullSheetAnatomy': {
        readonly kind: "badge";
        readonly text: "تشريح الرأس";
    };
    'lab.fullSheetHint': {
        readonly kind: "help";
        readonly text: "«رجوع» أول زر في الرأس، والشاشة كلها للورقة.";
    };
    'lab.sheetNarrow': {
        readonly kind: "badge";
        readonly text: "ورقة ضيقة";
    };
    'title.guestShell': {
        readonly kind: "title";
        readonly text: "هيكل الزائر";
    };
    'lab.h.guestShell': {
        readonly kind: "title";
        readonly text: "شاشة الزائر";
    };
    'lab.guestShellHint': {
        readonly kind: "help";
        readonly text: "شريط الزائر: الرمز وحده، وحد مع التمرير.";
    };
    'lab.marketSearch': {
        readonly kind: "placeholder";
        readonly text: "ابحث في السوق";
    };
    'lab.marketCategories': {
        readonly kind: "badge";
        readonly text: "فئات السوق";
    };
    'toast.signInToSee': {
        readonly kind: "help";
        readonly text: "سجّل الدخول لرؤية السعر وطرق التواصل.";
    };
    'state.compact': {
        readonly kind: "badge";
        readonly text: "مختصر";
    };
    'fundLab.fromFund': {
        readonly kind: "badge";
        readonly text: "من الصندوق";
    };
    'fundLab.toFund': {
        readonly kind: "badge";
        readonly text: "إلى الصندوق";
    };
    'title.partyPicker': {
        readonly kind: "title";
        readonly text: "منتقي الطرف";
    };
    'lab.h.partyPicker': {
        readonly kind: "title";
        readonly text: "حقل اختيار الطرف";
    };
    'lab.partyPickerHint': {
        readonly kind: "help";
        readonly text: "الحقل يفتح ورقة البحث، والاختيار يغلقها.";
    };
    'title.datePicker': {
        readonly kind: "title";
        readonly text: "منتقي التاريخ";
    };
    'lab.h.datePicker': {
        readonly kind: "title";
        readonly text: "حقل تاريخ النموذج";
    };
    'lab.datePickerHint': {
        readonly kind: "help";
        readonly text: "التسمية تفتح ورقة الشهر، واختيار اليوم يغلقها.";
    };
    'title.monthGrid': {
        readonly kind: "title";
        readonly text: "شبكة الشهر";
    };
    'lab.h.monthGrid': {
        readonly kind: "title";
        readonly text: "تقويم الشهر";
    };
    'lab.monthGridHint': {
        readonly kind: "help";
        readonly text: "اختر يومًا، أو مدى في وضع المدى.";
    };
    'monthGrid.modeSingle': {
        readonly kind: "badge";
        readonly text: "اختيار يوم";
    };
    'monthGrid.modeRange': {
        readonly kind: "badge";
        readonly text: "اختيار مدى";
    };
    'monthGrid.modeView': {
        readonly kind: "badge";
        readonly text: "عرض فقط";
    };
    'monthGrid.squareOrders': {
        readonly kind: "badge";
        readonly text: "الطلبات بالمربعات";
    };
    'monthGrid.squareOrdersAway': {
        readonly kind: "badge";
        readonly text: "خارج الشهر";
    };
    'monthGrid.plainOrders': {
        readonly kind: "badge";
        readonly text: "طلبات سادة";
    };
    'monthGrid.plainView': {
        readonly kind: "badge";
        readonly text: "عرض سادة";
    };
    'monthGrid.collapsible': {
        readonly kind: "badge";
        readonly text: "قابل للطيّ";
    };
    'monthGrid.collapseP0': {
        readonly kind: "badge";
        readonly text: "تقدّم 0";
    };
    'monthGrid.collapsePHalf': {
        readonly kind: "badge";
        readonly text: "تقدّم ½";
    };
    'monthGrid.collapseP1': {
        readonly kind: "badge";
        readonly text: "تقدّم 1";
    };
    'monthGrid.collapseSweep': {
        readonly kind: "badge";
        readonly text: "اكتساح حي";
    };
    'monthGrid.tileStates': {
        readonly kind: "badge";
        readonly text: "مربعات الطلبات";
    };
    'monthGrid.tileTodaySelected': {
        readonly kind: "badge";
        readonly text: "اليوم والمختار";
    };
    'monthGrid.tileFold': {
        readonly kind: "badge";
        readonly text: "الشهر ينطوي";
    };
    'monthGrid.tileFoldHint': {
        readonly kind: "help";
        readonly text: "مرّر داخل الصندوق فينطوي الشهر لأسبوع اليوم المختار";
    };
    'state.monthTitle': {
        readonly kind: "badge";
        readonly text: "عنوان الشهر";
    };
    'lab.periodDayRow': {
        readonly kind: "badge";
        readonly text: "تنقّل يومي";
    };
    'lab.periodMonthOnlyRow': {
        readonly kind: "badge";
        readonly text: "شهر فقط";
    };
    'lab.h.money': {
        readonly kind: "title";
        readonly text: "شكل المبلغ ووحدته";
    };
    'lab.h.statusBadge': {
        readonly kind: "title";
        readonly text: "شارة الحالة";
    };
    'lab.h.entityMark': {
        readonly kind: "title";
        readonly text: "حرف الطرف";
    };
    'lab.h.button': {
        readonly kind: "title";
        readonly text: "الأزرار";
    };
    'lab.h.iconButton': {
        readonly kind: "title";
        readonly text: "زر أيقونة دائري";
    };
    'lab.h.textField': {
        readonly kind: "title";
        readonly text: "حقل سطر واحد";
    };
    'lab.h.segmentedControl': {
        readonly kind: "title";
        readonly text: "مبدّل خيارات قليلة";
    };
    'lab.h.filterChips': {
        readonly kind: "title";
        readonly text: "رقائق تصفية القائمة";
    };
    'lab.h.surface': {
        readonly kind: "title";
        readonly text: "بطاقة محتوى بيضاء";
    };
    'lab.h.well': {
        readonly kind: "title";
        readonly text: "معلومات داخل بطاقة";
    };
    'lab.h.section': {
        readonly kind: "title";
        readonly text: "عنوان قسم وقائمته";
    };
    'lab.h.hero': {
        readonly kind: "title";
        readonly text: "البطاقة الرئيسية";
    };
    'lab.h.sheet': {
        readonly kind: "title";
        readonly text: "الورقة المنبثقة";
    };
    'lab.h.actionBar': {
        readonly kind: "title";
        readonly text: "شريط الحفظ السفلي";
    };
    'lab.h.skeleton': {
        readonly kind: "title";
        readonly text: "هيكل التحميل";
    };
    'lab.h.emptyState': {
        readonly kind: "title";
        readonly text: "شكل القائمة الفارغة";
    };
    'lab.h.inlineBanner': {
        readonly kind: "title";
        readonly text: "شريط معلومة علوي";
    };
    'lab.h.toast': {
        readonly kind: "title";
        readonly text: "رسالة نجاح سريعة";
    };
    'lab.h.saveState': {
        readonly kind: "title";
        readonly text: "حالة الحفظ";
    };
    'lab.h.pageHeader': {
        readonly kind: "title";
        readonly text: "العنوان وزر الإنشاء";
    };
    'lab.h.tabBar': {
        readonly kind: "title";
        readonly text: "تبويبات أسفل الشاشة";
    };
    'lab.h.contextBar': {
        readonly kind: "title";
        readonly text: "الشريط العلوي الثابت";
    };
    'lab.h.projectSwitcher': {
        readonly kind: "title";
        readonly text: "مبدّل المشروع والدور";
    };
    'lab.h.notificationsButton': {
        readonly kind: "title";
        readonly text: "جرس الإشعارات";
    };
    'lab.h.askButton': {
        readonly kind: "title";
        readonly text: "زر المساعد مايكرو";
    };
    'lab.h.confirmSheet': {
        readonly kind: "title";
        readonly text: "ورقة تأكيد الحذف";
    };
    'title.sidePanel': {
        readonly kind: "title";
        readonly text: "اللوحة الجانبية";
    };
    'title.adminFrame': {
        readonly kind: "title";
        readonly text: "الإطار";
    };
    'title.splitView': {
        readonly kind: "title";
        readonly text: "القائمة والعنصر";
    };
    'lab.h.sidePanel': {
        readonly kind: "title";
        readonly text: "لوحة الحساب الجانبية";
    };
    'lab.h.adminFrame': {
        readonly kind: "title";
        readonly text: "إطار لوحة الإدارة";
    };
    'lab.h.splitView': {
        readonly kind: "title";
        readonly text: "العرض المقسوم";
    };
    'lab.adminFrameHint': {
        readonly kind: "sentence";
        readonly text: "على الهاتف: زر القائمة واسم الصفحة وزر البحث. ومن 1024: القائمة الثابتة والشريط العلوي.";
    };
    'account.myProjects': {
        readonly kind: "title";
        readonly text: "مشاريعي وأعمالي";
    };
    'account.settingsProject': {
        readonly kind: "badge";
        readonly text: "إعدادات المشروع";
    };
    'account.settingsApp': {
        readonly kind: "badge";
        readonly text: "إعدادات التطبيق";
    };
    'account.settingsAccount': {
        readonly kind: "badge";
        readonly text: "إعدادات الحساب";
    };
    'account.help': {
        readonly kind: "badge";
        readonly text: "المساعدة";
    };
    'account.signOut': {
        readonly kind: "button";
        readonly text: "سجّل الخروج";
    };
    'account.notifications': {
        readonly kind: "badge";
        readonly text: "الإشعارات";
    };
    'account.notificationsOn': {
        readonly kind: "badge";
        readonly text: "مفعّلة";
    };
    'account.notificationsClosed': {
        readonly kind: "badge";
        readonly text: "متوقفة";
    };
    'account.hideAmountsHint': {
        readonly kind: "help";
        readonly text: "لا تظهر الأرقام المالية في التطبيق.";
    };
    'account.versionLine': {
        readonly kind: "help";
        readonly text: "مايكرو، الإصدار {version}";
    };
    'account.driverLine': {
        readonly kind: "help";
        readonly text: "السائق {number}";
    };
    'account.changePhoto': {
        readonly kind: "badge";
        readonly text: "غيّر الصورة";
    };
    'account.addPhoto': {
        readonly kind: "badge";
        readonly text: "أضف صورة";
    };
    'account.entryHint': {
        readonly kind: "screen-reader";
        readonly text: "افتح الحساب والإعدادات";
    };
    'account.otherInterface': {
        readonly kind: "badge";
        readonly text: "واجهة أخرى";
    };
    'account.subjectProject': {
        readonly kind: "badge";
        readonly text: "بصفتك مشروعًا";
    };
    'account.state.open': {
        readonly kind: "badge";
        readonly text: "مفتوح";
    };
    'account.state.noPhoto': {
        readonly kind: "badge";
        readonly text: "بلا صورة";
    };
    'account.state.driverRole': {
        readonly kind: "help";
        readonly text: "دور شخصي (سائق)";
    };
    'panel.tools': {
        readonly kind: "badge";
        readonly text: "أدواتي";
    };
    'panel.myInfo': {
        readonly kind: "badge";
        readonly text: "معلوماتي";
    };
    'panel.myInfoLine': {
        readonly kind: "help";
        readonly text: "الاسم، ورقم الهاتف، وصورتك";
    };
    'panel.myProjectsRoles': {
        readonly kind: "badge";
        readonly text: "مشاريعي وأعمالي";
    };
    'panel.myProjectsRolesLine': {
        readonly kind: "help";
        readonly text: "مشروع جديد، ومورّد، وسائق";
    };
    'panel.signInSecurity': {
        readonly kind: "badge";
        readonly text: "الدخول والأمان";
    };
    'panel.signInSecurityLine': {
        readonly kind: "help";
        readonly text: "حساب Google، وحذف الحساب";
    };
    'panel.amountsShownNow': {
        readonly kind: "help";
        readonly text: "المبالغ ظاهرة الآن";
    };
    'panel.amountsHiddenNow': {
        readonly kind: "help";
        readonly text: "المبالغ مخفية الآن";
    };
    'panel.notificationsLine': {
        readonly kind: "help";
        readonly text: "الطلبات، والمالية، والتوصيل";
    };
    'panel.notificationsWorks': {
        readonly kind: "badge";
        readonly text: "تعمل";
    };
    'panel.install': {
        readonly kind: "badge";
        readonly text: "نزّل مايكرو على هاتفك";
    };
    'panel.installLine': {
        readonly kind: "help";
        readonly text: "ليفتح مثل أي تطبيق";
    };
    'panel.helpLine': {
        readonly kind: "help";
        readonly text: "أسئلة شائعة، وتواصل معنا";
    };
    'panel.about': {
        readonly kind: "badge";
        readonly text: "عن مايكرو";
    };
    'panel.aboutLine': {
        readonly kind: "help";
        readonly text: "الإصدار، والشروط، والخصوصية";
    };
    'panel.switchAccount': {
        readonly kind: "badge";
        readonly text: "بدّل الحساب";
    };
    'hero.stateLabel': {
        readonly kind: "badge";
        readonly text: "الحالة";
    };
    'hero.midValue': {
        readonly kind: "badge";
        readonly text: "قيمة متوسطة";
    };
    'hero.stateReceiving': {
        readonly kind: "badge";
        readonly text: "تستقبل الطلبات";
    };
    'hero.stateStopped': {
        readonly kind: "badge";
        readonly text: "استقبال الطلبات متوقف";
    };
    'hero.shownInGuide': {
        readonly kind: "help";
        readonly text: "تظهر في الدليل";
    };
    'hero.stopReceiving': {
        readonly kind: "button";
        readonly text: "أوقف الاستقبال";
    };
    'hero.resumeReceiving': {
        readonly kind: "button";
        readonly text: "استأنف الاستقبال";
    };
    'hero.updateFailed': {
        readonly kind: "error";
        readonly text: "تعذّر التحديث.";
    };
    'hero.retry': {
        readonly kind: "button";
        readonly text: "حاول مرة أخرى";
    };
    'hero.shortcutsSr': {
        readonly kind: "screen-reader";
        readonly text: "اختصارات";
    };
    'orders.showAsList': {
        readonly kind: "button";
        readonly text: "اعرض كقائمة";
    };
    'orders.showAsCalendar': {
        readonly kind: "button";
        readonly text: "اعرض كتقويم";
    };
    'orders.ordersOfDay': {
        readonly kind: "title";
        readonly text: "طلبات {day}";
    };
    'toolRow.group': {
        readonly kind: "title";
        readonly text: "أدوات الطلبات";
    };
    'toolRow.marketGroup': {
        readonly kind: "title";
        readonly text: "أدوات السوق";
    };
    'toolRow.calendarMode': {
        readonly kind: "badge";
        readonly text: "وضع التقويم";
    };
    'toolRow.listMode': {
        readonly kind: "badge";
        readonly text: "وضع القائمة";
    };
    'toolRow.viewMode': {
        readonly kind: "screen-reader";
        readonly text: "طريقة عرض الطلبات";
    };
    'toolRow.marketRow': {
        readonly kind: "badge";
        readonly text: "صف السوق";
    };
    'toolRow.location': {
        readonly kind: "button";
        readonly text: "كل الأردن";
    };
    'toolRow.saved': {
        readonly kind: "button";
        readonly text: "المحفوظة";
    };
    'toolRow.myAds': {
        readonly kind: "button";
        readonly text: "إعلاناتي";
    };
    'toolRow.products': {
        readonly kind: "button";
        readonly text: "المنتجات";
    };
    'toolRow.addOrder': {
        readonly kind: "button";
        readonly text: "أضف طلباً";
    };
    'toolRow.addListing': {
        readonly kind: "button";
        readonly text: "أضف إعلاناً";
    };
    'filter.carTypes': {
        readonly kind: "sentence";
        readonly text: "أنواع السيارات السبع — القائمة 288 والاسم القصير في الخلية";
    };
    'filter.marketCells': {
        readonly kind: "sentence";
        readonly text: "فلاتر السوق — القائمة 216";
    };
    'filter.branch': {
        readonly kind: "caption";
        readonly text: "الفرع";
    };
    'filter.clearBranch': {
        readonly kind: "option";
        readonly text: "أي فرع";
    };
    'lab.h.objectRow': {
        readonly kind: "title";
        readonly text: "صف في قائمة";
    };
    'lab.h.objectCard': {
        readonly kind: "title";
        readonly text: "بطاقة كائن موسّعة";
    };
    'lab.h.slideName': {
        readonly kind: "title";
        readonly text: "الاسم الذي يمشي";
    };
    'lab.slideNameHint': {
        readonly kind: "help";
        readonly text: "اسم واحد يتحرك في الشاشة ثم يرجع";
    };
    'lab.h.metric': {
        readonly kind: "title";
        readonly text: "الرقم البطل";
    };
    'lab.h.metricSmall': {
        readonly kind: "title";
        readonly text: "رقم مصغّر بعنوانه";
    };
    'lab.h.tile': {
        readonly kind: "title";
        readonly text: "بلاطات اليوم الأربع";
    };
    'lab.fontScale': {
        readonly kind: "badge";
        readonly text: "حجم الخط";
    };
    'lab.scale100': {
        readonly kind: "button";
        readonly text: "100%";
    };
    'lab.scale200': {
        readonly kind: "button";
        readonly text: "200%";
    };
    'title.money': {
        readonly kind: "title";
        readonly text: "المبلغ";
    };
    'title.beforeAfter': {
        readonly kind: "title";
        readonly text: "BeforeAfter";
    };
    'title.amountToggle': {
        readonly kind: "title";
        readonly text: "إخفاء المبالغ وإظهارها";
    };
    'title.statusBadge': {
        readonly kind: "title";
        readonly text: "شارة الحالة";
    };
    'state.tones': {
        readonly kind: "badge";
        readonly text: "النغمات";
    };
    'title.entityMark': {
        readonly kind: "title";
        readonly text: "علامة الكيان";
    };
    'title.iconButton': {
        readonly kind: "title";
        readonly text: "زر الأيقونة";
    };
    'title.textField': {
        readonly kind: "title";
        readonly text: "حقل النص";
    };
    'field.supplier': {
        readonly kind: "badge";
        readonly text: "اسم المورد";
    };
    'field.amount': {
        readonly kind: "badge";
        readonly text: "المبلغ";
    };
    'amount.biggerThanZero': {
        readonly kind: "error";
        readonly text: "أدخل مبلغاً أكبر من صفر";
    };
    'field.optional': {
        readonly kind: "badge";
        readonly text: "اختياري";
    };
    'placeholder.amount': {
        readonly kind: "placeholder";
        readonly text: "0.000";
    };
    'help.supplierName': {
        readonly kind: "help";
        readonly text: "أدخل الاسم كما في السجل الرسمي";
    };
    'error.phoneFormat': {
        readonly kind: "error";
        readonly text: "أدخل رقم الهاتف كاملاً بالأرقام 0-9";
    };
    'state.initial': {
        readonly kind: "badge";
        readonly text: "الحرف الأول";
    };
    'state.fundTypes': {
        readonly kind: "badge";
        readonly text: "أنواع الصناديق";
    };
    'state.badged': {
        readonly kind: "badge";
        readonly text: "بشارة تحقق";
    };
    'state.withImage': {
        readonly kind: "badge";
        readonly text: "صورة الكيان";
    };
    'state.accountSizes': {
        readonly kind: "badge";
        readonly text: "مقاسات صفحات الحساب";
    };
    'state.cameraBadge': {
        readonly kind: "badge";
        readonly text: "شارة الكاميرا";
    };
    'state.imageFallback': {
        readonly kind: "badge";
        readonly text: "حرف بديل";
    };
    'state.single': {
        readonly kind: "badge";
        readonly text: "صورة واحدة";
    };
    'title.button': {
        readonly kind: "title";
        readonly text: "الزر";
    };
    'variant.primary': {
        readonly kind: "badge";
        readonly text: "أساسي";
    };
    'variant.secondary': {
        readonly kind: "badge";
        readonly text: "ثانوي";
    };
    'variant.text': {
        readonly kind: "badge";
        readonly text: "نصي";
    };
    'variant.danger': {
        readonly kind: "badge";
        readonly text: "خطر";
    };
    'variant.dangerFilled': {
        readonly kind: "badge";
        readonly text: "خطر ممتلئ";
    };
    'variant.onDark': {
        readonly kind: "badge";
        readonly text: "فوق داكن";
    };
    'state.withIcon': {
        readonly kind: "badge";
        readonly text: "بأيقونة";
    };
    'title.segmentedControl': {
        readonly kind: "title";
        readonly text: "المبدّل المقسّم";
    };
    'state.twoSegments': {
        readonly kind: "badge";
        readonly text: "جزآن";
    };
    'state.threeSegments': {
        readonly kind: "badge";
        readonly text: "ثلاثة أجزاء";
    };
    'state.fourSegments': {
        readonly kind: "badge";
        readonly text: "أربعة أجزاء";
    };
    'title.filterChips': {
        readonly kind: "title";
        readonly text: "رقائق التصفية";
    };
    'filter.allFilters': {
        readonly kind: "title";
        readonly text: "كل الفلاتر";
    };
    'filter.remove': {
        readonly kind: "button";
        readonly text: "أزل";
    };
    'filterChips.more': {
        readonly kind: "button";
        readonly text: "أظهر المزيد";
    };
    'ask.suggestions': {
        readonly kind: "title";
        readonly text: "اقتراحات";
    };
    'ask.allQuestions': {
        readonly kind: "title";
        readonly text: "كل الأسئلة";
    };
    'ask.advice': {
        readonly kind: "title";
        readonly text: "نصيحة عامة";
    };
    'ask.adviceSource': {
        readonly kind: "help";
        readonly text: "نصيحة عامة من المساعد الذكي. لم يطّلع على أرقامك، وقد يخطئ.";
    };
    'ask.consent.sent': {
        readonly kind: "title";
        readonly text: "يُرسل";
    };
    'ask.consent.kept': {
        readonly kind: "title";
        readonly text: "لا يُرسل";
    };
    'ask.consent.keptWhat': {
        readonly kind: "help";
        readonly text: "بياناتك المالية، وطلباتك، وأسماء زبائنك";
    };
    'ask.consent.note': {
        readonly kind: "help";
        readonly text: "ما تكتبه في السؤال نفسه يُرسل، ومنه الأسماء والمبالغ.";
    };
    'ask.consent.once': {
        readonly kind: "help";
        readonly text: "بعد موافقتك، تُرسل الأسئلة التي لا يفهمها مايكرو دون طلب الموافقة كل مرة. يمكنك إيقاف ذلك من «الخصوصية».";
    };
    'ask.consent.edit': {
        readonly kind: "button";
        readonly text: "عدّل";
    };
    'ask.consent.send': {
        readonly kind: "button";
        readonly text: "أرسل السؤال";
    };
    'ask.consent.refuse': {
        readonly kind: "button";
        readonly text: "لا ترسل";
    };
    'filter.clearFrom': {
        readonly kind: "option";
        readonly text: "أي محافظة";
    };
    'filter.clearTo': {
        readonly kind: "option";
        readonly text: "أي محافظة";
    };
    'filter.clearDay': {
        readonly kind: "option";
        readonly text: "أي يوم";
    };
    'filter.clearCar': {
        readonly kind: "option";
        readonly text: "أي نوع";
    };
    'filter.from': {
        readonly kind: "caption";
        readonly text: "من";
    };
    'filter.to': {
        readonly kind: "caption";
        readonly text: "إلى";
    };
    'filter.day': {
        readonly kind: "caption";
        readonly text: "اليوم";
    };
    'filter.car': {
        readonly kind: "caption";
        readonly text: "السيارة";
    };
    'filter.projectGovernorate': {
        readonly kind: "caption";
        readonly text: "محافظة مشروعك";
    };
    'filter.tomorrow': {
        readonly kind: "caption";
        readonly text: "غداً";
    };
    'filter.todayWord': {
        readonly kind: "caption";
        readonly text: "اليوم";
    };
    'filter.whatItCarries': {
        readonly kind: "caption";
        readonly text: "نوع الحمولة";
    };
    'title.surface': {
        readonly kind: "title";
        readonly text: "السطح";
    };
    'state.withHeader': {
        readonly kind: "badge";
        readonly text: "برأس";
    };
    'state.list': {
        readonly kind: "badge";
        readonly text: "قائمة";
    };
    'title.well': {
        readonly kind: "title";
        readonly text: "الحاوي الغائر";
    };
    'title.section': {
        readonly kind: "title";
        readonly text: "القسم";
    };
    'state.withCount': {
        readonly kind: "badge";
        readonly text: "مع عدد";
    };
    'state.waitingCount': {
        readonly kind: "badge";
        readonly text: "عدد بانتظارك";
    };
    'state.markLeadNode': {
        readonly kind: "badge";
        readonly text: "علامة قائمة";
    };
    'state.deliveryIcons': {
        readonly kind: "badge";
        readonly text: "أيقونات التوصيل";
    };
    'state.mainScreensIcons': {
        readonly kind: "badge";
        readonly text: "أيقونات 1.1";
    };
    'state.barTile': {
        readonly kind: "badge";
        readonly text: "بلاطة الشريط";
    };
    'state.focusSurface': {
        readonly kind: "badge";
        readonly text: "سطح التركيز";
    };
    'state.radiusXl': {
        readonly kind: "badge";
        readonly text: "استدارة أكبر";
    };
    'state.withText': {
        readonly kind: "badge";
        readonly text: "بنص";
    };
    'state.center': {
        readonly kind: "badge";
        readonly text: "نافذة";
    };
    'variant.dangerOutlined': {
        readonly kind: "badge";
        readonly text: "خطر محدَّد";
    };
    'variant.onAnchor': {
        readonly kind: "badge";
        readonly text: "فوق الإرساء";
    };
    'state.stretch': {
        readonly kind: "badge";
        readonly text: "بعرض الحاوية";
    };
    'state.results': {
        readonly kind: "badge";
        readonly text: "نتائج";
    };
    'state.message': {
        readonly kind: "badge";
        readonly text: "رسالة";
    };
    'state.drop': {
        readonly kind: "badge";
        readonly text: "لوحة منسدلة";
    };
    'state.driverDensity': {
        readonly kind: "badge";
        readonly text: "كثافة السائق";
    };
    'state.emptySection': {
        readonly kind: "badge";
        readonly text: "فارغ";
    };
    'title.tile': {
        readonly kind: "title";
        readonly text: "البلاطات";
    };
    'title.manageCompose': {
        readonly kind: "title";
        readonly text: "تركيب مانج";
    };
    'state.grid4': {
        readonly kind: "badge";
        readonly text: "شبكة 2×2";
    };
    'title.hero': {
        readonly kind: "title";
        readonly text: "السطح البطل";
    };
    'title.actionBar': {
        readonly kind: "title";
        readonly text: "شريط الإجراءات";
    };
    'state.withSecondary': {
        readonly kind: "badge";
        readonly text: "مع ثانوي";
    };
    'state.primaryOnly': {
        readonly kind: "badge";
        readonly text: "أساسي وحده";
    };
    'state.priceLine': {
        readonly kind: "badge";
        readonly text: "سطر السعر";
    };
    'state.inColumn': {
        readonly kind: "badge";
        readonly text: "في عمود";
    };
    'state.captionInfo': {
        readonly kind: "badge";
        readonly text: "ثانوي معلوماتي";
    };
    'state.contentMore': {
        readonly kind: "badge";
        readonly text: "بقي محتوى";
    };
    'state.scrolledToEnd': {
        readonly kind: "badge";
        readonly text: "انتهى التمرير";
    };
    'title.askButton': {
        readonly kind: "title";
        readonly text: "زر Ask";
    };
    'state.unread': {
        readonly kind: "badge";
        readonly text: "غير مقروء";
    };
    'title.notificationsButton': {
        readonly kind: "title";
        readonly text: "زر الإشعارات";
    };
    'state.noUnread': {
        readonly kind: "badge";
        readonly text: "بلا نقطة";
    };
    'title.projectSwitcher': {
        readonly kind: "title";
        readonly text: "مبدّل المشروع";
    };
    'state.singleRole': {
        readonly kind: "badge";
        readonly text: "دور واحد";
    };
    'title.contextBar': {
        readonly kind: "title";
        readonly text: "شريط السياق";
    };
    'state.mainScreens': {
        readonly kind: "badge";
        readonly text: "الشاشات الرئيسية";
    };
    'state.subScreens': {
        readonly kind: "badge";
        readonly text: "الشاشات الفرعية";
    };
    'sr.switchProject': {
        readonly kind: "screen-reader";
        readonly text: "تبديل المشروع";
    };
    'title.tabBar': {
        readonly kind: "title";
        readonly text: "شريط التبويبات";
    };
    'title.pageHeader': {
        readonly kind: "title";
        readonly text: "رأس الصفحة";
    };
    'title.movements': {
        readonly kind: "title";
        readonly text: "الحركات";
    };
    'button.new': {
        readonly kind: "button";
        readonly text: "جديد";
    };
    'state.scrolled': {
        readonly kind: "badge";
        readonly text: "عند التمرير";
    };
    'title.saveState': {
        readonly kind: "title";
        readonly text: "حالة الحفظ";
    };
    'title.toast': {
        readonly kind: "title";
        readonly text: "الإشعار العابر";
    };
    'title.inlineBanner': {
        readonly kind: "title";
        readonly text: "الشريط المثبت";
    };
    'title.emptyState': {
        readonly kind: "title";
        readonly text: "حالة الفراغ";
    };
    'title.skeleton': {
        readonly kind: "title";
        readonly text: "هيكل التحميل";
    };
    'lab.index': {
        readonly kind: "help";
        readonly text: "فهرس المكوّنات";
    };
    'state.defaultToast': {
        readonly kind: "badge";
        readonly text: "ثلاث ثوانٍ";
    };
    'state.draft': {
        readonly kind: "badge";
        readonly text: "مسودة";
    };
    'state.sending': {
        readonly kind: "badge";
        readonly text: "يُرسل";
    };
    'state.fiveTabs': {
        readonly kind: "badge";
        readonly text: "خمسة تبويبات";
    };
    'state.fiveTabsWide': {
        readonly kind: "badge";
        readonly text: "تبويبات عريضة";
    };
    'state.withCents': {
        readonly kind: "badge";
        readonly text: "مع فلوس";
    };
    'state.withSparkline': {
        readonly kind: "badge";
        readonly text: "بخط صغير";
    };
    'state.longNumber': {
        readonly kind: "badge";
        readonly text: "رقم طويل";
    };
    'state.multiSelect': {
        readonly kind: "badge";
        readonly text: "تحديد متعدد";
    };
    'state.scrollRow': {
        readonly kind: "badge";
        readonly text: "قابل للتمرير";
    };
    'lab.h.filterCells': {
        readonly kind: "title";
        readonly text: "نمط الفلتر — خلايا";
    };
    'filter.groupName': {
        readonly kind: "title";
        readonly text: "فلاتر الدليل";
    };
    'filter.provinces': {
        readonly kind: "sentence";
        readonly text: "المحافظات الثلاث عشرة";
    };
    'filter.days': {
        readonly kind: "sentence";
        readonly text: "أيام الأسبوع";
    };
    'filter.cars': {
        readonly kind: "sentence";
        readonly text: "أنواع السيارات";
    };
    'filter.applied': {
        readonly kind: "badge";
        readonly text: "مطبّق";
    };
    'state.default': {
        readonly kind: "badge";
        readonly text: "افتراضي";
    };
    'state.landed': {
        readonly kind: "badge";
        readonly text: "وصل محفوظ";
    };
    'state.todayProject': {
        readonly kind: "badge";
        readonly text: "مشروع اليوم";
    };
    'today.date': {
        readonly kind: "badge";
        readonly text: "الجمعة 27/11/2026";
    };
    'section.now': {
        readonly kind: "title";
        readonly text: "الآن";
    };
    'now.in40': {
        readonly kind: "help";
        readonly text: "بعد 40 دقيقة";
    };
    'tile.fundsNow': {
        readonly kind: "help";
        readonly text: "في الصناديق الآن";
    };
    'tile.todayNext': {
        readonly kind: "help";
        readonly text: "اليوم · التالي 4:00 م";
    };
    'tile.running': {
        readonly kind: "badge";
        readonly text: "جارية";
    };
    'tile.offers': {
        readonly kind: "badge";
        readonly text: "عروض";
    };
    'state.debt': {
        readonly kind: "badge";
        readonly text: "دين";
    };
    'state.hidden': {
        readonly kind: "badge";
        readonly text: "مخفي";
    };
    'state.missing': {
        readonly kind: "badge";
        readonly text: "مفقود";
    };
    'state.loading': {
        readonly kind: "badge";
        readonly text: "تحميل";
    };
    'state.empty': {
        readonly kind: "badge";
        readonly text: "فراغ";
    };
    'state.normal': {
        readonly kind: "badge";
        readonly text: "عادي";
    };
    'lab.variant.row': {
        readonly kind: "badge";
        readonly text: "صف";
    };
    'lab.variant.sentence': {
        readonly kind: "badge";
        readonly text: "جملة";
    };
    'lab.variant.navigate': {
        readonly kind: "badge";
        readonly text: "تنقل";
    };
    'lab.variant.code': {
        readonly kind: "badge";
        readonly text: "رمز";
    };
    'lab.variant.owner': {
        readonly kind: "badge";
        readonly text: "مالك";
    };
    'state.short': {
        readonly kind: "badge";
        readonly text: "قصيرة";
    };
    'state.disabled': {
        readonly kind: "badge";
        readonly text: "معطّل";
    };
    'state.longest': {
        readonly kind: "badge";
        readonly text: "أطول قيمة";
    };
    'state.sizes': {
        readonly kind: "badge";
        readonly text: "المقاسات";
    };
    'state.tabular': {
        readonly kind: "badge";
        readonly text: "أرقام جدولية";
    };
    'money.ariaDinar': {
        readonly kind: "screen-reader";
        readonly text: "دينار";
    };
    'money.ariaFils': {
        readonly kind: "screen-reader";
        readonly text: "فلس";
    };
    'money.ariaAnd': {
        readonly kind: "screen-reader";
        readonly text: "و";
    };
    'money.ariaHidden': {
        readonly kind: "screen-reader";
        readonly text: "المبلغ مخفي";
    };
    'money.ariaBelowZero': {
        readonly kind: "screen-reader";
        readonly text: "سالب";
    };
    'money.ariaMissing': {
        readonly kind: "screen-reader";
        readonly text: "القيمة غير متوفرة";
    };
    'money.badgeBelowZero': {
        readonly kind: "badge";
        readonly text: "سالب";
    };
    'sr.notifications': {
        readonly kind: "screen-reader";
        readonly text: "الإشعارات";
    };
    'sr.notificationsCount': {
        readonly kind: "screen-reader";
        readonly text: "الإشعارات، {counted}";
    };
    'sr.askUnread': {
        readonly kind: "screen-reader";
        readonly text: "اسأل مايكرو، يوجد جواب جديد";
    };
    'sr.financeNeedsYou': {
        readonly kind: "screen-reader";
        readonly text: "المالية، يوجد ما يتطلب إجراءً";
    };
    'sr.askThinking': {
        readonly kind: "screen-reader";
        readonly text: "يعمل مايكرو على الجواب";
    };
    'sr.askAnswered': {
        readonly kind: "screen-reader";
        readonly text: "وصل الجواب";
    };
    'sr.quoteArrived': {
        readonly kind: "screen-reader";
        readonly text: "وصل عرض سعر من {name}";
    };
    'sr.searchResults': {
        readonly kind: "screen-reader";
        readonly text: "{counted}";
    };
    'sr.ask': {
        readonly kind: "screen-reader";
        readonly text: "اسأل مايكرو";
    };
    'ask.label': {
        readonly kind: "button";
        readonly text: "اسأل";
    };
    'ask.stateLabeled': {
        readonly kind: "badge";
        readonly text: "بلاطة بتسمية";
    };
    'ask.foldAfterOpen': {
        readonly kind: "button";
        readonly text: "أوقف التسمية";
    };
    'ask.showLabelAgain': {
        readonly kind: "button";
        readonly text: "أعد التسمية";
    };
    'ask.actions': {
        readonly kind: "title";
        readonly text: "أفعال الجواب";
    };
    'ask.copyAnswer': {
        readonly kind: "button";
        readonly text: "انسخ";
    };
    'ask.stateInvite': {
        readonly kind: "badge";
        readonly text: "الدعوة (ح41)";
    };
    'ask.armInvite': {
        readonly kind: "button";
        readonly text: "سلّح الدعوة";
    };
    'ask.inviteTip': {
        readonly kind: "sentence";
        readonly text: "اسأل مايكرو";
    };
    'ask.disarmInvite': {
        readonly kind: "button";
        readonly text: "أنزل السلاح";
    };
    'sr.close': {
        readonly kind: "screen-reader";
        readonly text: "إغلاق";
    };
    'sr.back': {
        readonly kind: "screen-reader";
        readonly text: "رجوع";
    };
    'sr.more': {
        readonly kind: "screen-reader";
        readonly text: "المزيد";
    };
    'sr.search': {
        readonly kind: "screen-reader";
        readonly text: "بحث";
    };
    'sr.clear': {
        readonly kind: "screen-reader";
        readonly text: "مسح";
    };
    'sr.saveSaved': {
        readonly kind: "screen-reader";
        readonly text: "حُفظت الحركة";
    };
    'sr.saveFailed': {
        readonly kind: "error";
        readonly text: "تعذّر حفظ الحركة. انقطع الاتصال بالإنترنت.";
    };
    'placeholder.phone': {
        readonly kind: "placeholder";
        readonly text: "07X XXX XXXX";
    };
    'day.0': {
        readonly kind: "badge";
        readonly text: "أحد";
    };
    'day.1': {
        readonly kind: "badge";
        readonly text: "اثنين";
    };
    'day.2': {
        readonly kind: "badge";
        readonly text: "ثلاثاء";
    };
    'day.3': {
        readonly kind: "badge";
        readonly text: "أربعاء";
    };
    'day.4': {
        readonly kind: "badge";
        readonly text: "خميس";
    };
    'day.5': {
        readonly kind: "badge";
        readonly text: "جمعة";
    };
    'day.6': {
        readonly kind: "badge";
        readonly text: "سبت";
    };
    'month.1': {
        readonly kind: "screen-reader";
        readonly text: "كانون الثاني";
    };
    'month.2': {
        readonly kind: "screen-reader";
        readonly text: "شباط";
    };
    'month.3': {
        readonly kind: "screen-reader";
        readonly text: "آذار";
    };
    'month.4': {
        readonly kind: "screen-reader";
        readonly text: "نيسان";
    };
    'month.5': {
        readonly kind: "screen-reader";
        readonly text: "أيار";
    };
    'month.6': {
        readonly kind: "screen-reader";
        readonly text: "حزيران";
    };
    'month.7': {
        readonly kind: "screen-reader";
        readonly text: "تموز";
    };
    'month.8': {
        readonly kind: "screen-reader";
        readonly text: "آب";
    };
    'month.9': {
        readonly kind: "screen-reader";
        readonly text: "أيلول";
    };
    'month.10': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الأول";
    };
    'month.11': {
        readonly kind: "screen-reader";
        readonly text: "تشرين الثاني";
    };
    'month.12': {
        readonly kind: "screen-reader";
        readonly text: "كانون الأول";
    };
    'order.captionSep': {
        readonly kind: "badge";
        readonly text: "، ";
    };
    'order.captionComma': {
        readonly kind: "badge";
        readonly text: "،";
    };
    'movement.captionSep': {
        readonly kind: "badge";
        readonly text: "، ";
    };
    'order.draft': {
        readonly kind: "badge";
        readonly text: "مسودة";
    };
    'order.tentative': {
        readonly kind: "badge";
        readonly text: "اتفاق مبدئي";
    };
    'order.confirmed': {
        readonly kind: "badge";
        readonly text: "مؤكد";
    };
    'order.inProgress': {
        readonly kind: "badge";
        readonly text: "قيد التنفيذ";
    };
    'order.ready': {
        readonly kind: "badge";
        readonly text: "جاهز";
    };
    'order.delivered': {
        readonly kind: "badge";
        readonly text: "تم التسليم";
    };
    'order.settled': {
        readonly kind: "badge";
        readonly text: "تمت التسوية";
    };
    'order.deferred': {
        readonly kind: "badge";
        readonly text: "مؤجل";
    };
    'order.cancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    'order.needsReview': {
        readonly kind: "badge";
        readonly text: "يتطلب مراجعة";
    };
    'next.draft': {
        readonly kind: "button";
        readonly text: "أضف السعر والموعد";
    };
    'next.tentative': {
        readonly kind: "button";
        readonly text: "ابدأ التنفيذ";
    };
    'next.confirmed': {
        readonly kind: "button";
        readonly text: "ابدأ التنفيذ";
    };
    'next.inProgress': {
        readonly kind: "button";
        readonly text: "أكمل التنفيذ";
    };
    'next.ready': {
        readonly kind: "button";
        readonly text: "سجّل التسليم";
    };
    'next.delivered': {
        readonly kind: "button";
        readonly text: "راجع التحصيل والنتيجة";
    };
    'next.settled': {
        readonly kind: "button";
        readonly text: "راجع نتيجة الطلب";
    };
    'next.deferred': {
        readonly kind: "button";
        readonly text: "راجع سبب التأجيل";
    };
    'next.cancelled': {
        readonly kind: "button";
        readonly text: "راجع تسوية الطلب";
    };
    'next.needsReview': {
        readonly kind: "button";
        readonly text: "راجع الطلب";
    };
    'avail.available': {
        readonly kind: "badge";
        readonly text: "متوفر";
    };
    'avail.onRequest': {
        readonly kind: "badge";
        readonly text: "بالطلب";
    };
    'avail.unavailable': {
        readonly kind: "badge";
        readonly text: "غير متوفر مؤقتاً";
    };
    'report.misleading': {
        readonly kind: "badge";
        readonly text: "معلومات مضللة";
    };
    'report.offTopic': {
        readonly kind: "badge";
        readonly text: "خارج النطاق المسموح";
    };
    'report.spam': {
        readonly kind: "badge";
        readonly text: "إعلان مزعج";
    };
    'report.contact': {
        readonly kind: "badge";
        readonly text: "مشكلة في التواصل";
    };
    'report.other': {
        readonly kind: "badge";
        readonly text: "سبب آخر";
    };
    'report.writeReason': {
        readonly kind: "badge";
        readonly text: "اكتب السبب";
    };
    'checkbox.tickThis': {
        readonly kind: "help";
        readonly text: "حدّد هذا البند.";
    };
    'radio.choose': {
        readonly kind: "help";
        readonly text: "اختر {label}.";
    };
    'lab.h.radio': {
        readonly kind: "title";
        readonly text: "اختيار من قائمة";
    };
    'lab.tools': {
        readonly kind: "screen-reader";
        readonly text: "أدوات المختبر";
    };
    'lab.toolsTitle': {
        readonly kind: "title";
        readonly text: "أدوات المختبر";
    };
    'lab.h.toggle': {
        readonly kind: "title";
        readonly text: "إعداد يعمل فوراً";
    };
    'lab.h.marketKitTiers': {
        readonly kind: "title";
        readonly text: "بطاقات الشرائح S12";
    };
    'lab.h.marketKitStepper': {
        readonly kind: "title";
        readonly text: "الكمية والمجموع";
    };
    'lab.h.marketKitContact': {
        readonly kind: "title";
        readonly text: "حالات الاتصال S14";
    };
    'title.toggle': {
        readonly kind: "title";
        readonly text: "المفتاح";
    };
    'lab.h.switch': {
        readonly kind: "title";
        readonly text: "زر التشغيل والإطفاء";
    };
    'title.switch': {
        readonly kind: "title";
        readonly text: "الزر";
    };
    'title.radio': {
        readonly kind: "title";
        readonly text: "مجموعة الراديو";
    };
    'sr.clearSearch': {
        readonly kind: "screen-reader";
        readonly text: "امسح البحث";
    };
    'search.placeholder': {
        readonly kind: "placeholder";
        readonly text: "ابحث في {screen}";
    };
    'search.openHint': {
        readonly kind: "screen-reader";
        readonly text: "اضغط للبحث في {screen}";
    };
    'search.searching': {
        readonly kind: "help";
        readonly text: "جارٍ البحث…";
    };
    'search.empty': {
        readonly kind: "empty";
        readonly text: "لا توجد نتائج لـ«{query}» في {screen}.";
    };
    'search.emptyHint': {
        readonly kind: "help";
        readonly text: "جرّب كلمة أقصر أو تحقق من الإملاء.";
    };
    'search.error': {
        readonly kind: "error";
        readonly text: "تعذّر البحث.";
    };
    'search.applied': {
        readonly kind: "badge";
        readonly text: "بحث: {query}";
    };
    'search.resultsCount': {
        readonly kind: "screen-reader";
        readonly text: "{count} نتائج في {screen}";
    };
    'search.recentTitle': {
        readonly kind: "title";
        readonly text: "عمليات البحث الأخيرة";
    };
    'sr.removeRecent': {
        readonly kind: "screen-reader";
        readonly text: "إزالة «{text}» من عمليات البحث الأخيرة";
    };
    'search.in': {
        readonly kind: "placeholder";
        readonly text: "ابحث في {area}";
    };
    'lab.h.searchField': {
        readonly kind: "title";
        readonly text: "بحث داخل قسم";
    };
    'lab.h.textArea': {
        readonly kind: "title";
        readonly text: "نص متعدد الأسطر";
    };
    'lab.h.amountField': {
        readonly kind: "title";
        readonly text: "حقل المبالغ";
    };
    'title.amountField': {
        readonly kind: "title";
        readonly text: "حقل المبلغ";
    };
    'title.textArea': {
        readonly kind: "title";
        readonly text: "حقل الملاحظة";
    };
    'title.searchField': {
        readonly kind: "title";
        readonly text: "حقل البحث";
    };
    'lab.h.checkbox': {
        readonly kind: "title";
        readonly text: "بنود تُشَرّ مستقلة";
    };
    'state.errorRow': {
        readonly kind: "badge";
        readonly text: "حالة الخطأ";
    };
    'state.fieldReveal': {
        readonly kind: "badge";
        readonly text: "كشف الحقل";
    };
    'state.manageForm': {
        readonly kind: "badge";
        readonly text: "نموذج مانج";
    };
    'state.fractionFull': {
        readonly kind: "badge";
        readonly text: "خانات كاملة";
    };
    'title.checkbox': {
        readonly kind: "title";
        readonly text: "مربع الاختيار";
    };
    'steps-count': {
        readonly kind: "screen-reader";
        readonly text: "{n} خطوات";
    };
    'start.stepBrowser': {
        readonly kind: "sentence";
        readonly text: "افتح متصفحك واكتب العنوان";
    };
    'start.stepGoogle': {
        readonly kind: "sentence";
        readonly text: "اضغط زر Google";
    };
    'start.stepEmail': {
        readonly kind: "sentence";
        readonly text: "اكتب بريدك";
    };
    'startCard.selectedSr': {
        readonly kind: "screen-reader";
        readonly text: "{label}. محدّد";
    };
    'photo.crop.hint': {
        readonly kind: "screen-reader";
        readonly text: "حرّك الصورة بإصبعك أو بالأسهم، واستخدم زرّي التكبير والتصغير.";
    };
    'photo.crop.zoom': {
        readonly kind: "screen-reader";
        readonly text: "التكبير";
    };
    'photo.crop.zoomIn': {
        readonly kind: "screen-reader";
        readonly text: "كبّر";
    };
    'photo.crop.zoomOut': {
        readonly kind: "screen-reader";
        readonly text: "صغّر";
    };
    'start.art.projectSeed': {
        readonly kind: "sentence";
        readonly text: "ورشة الياسمين";
    };
};
export type ArKey = keyof typeof ar;
/** What the host app may override: key -> replacement text. */
export type TextOverrides = Partial<Record<ArKey, string>>;
/**
 * Replace fixed library texts from the host app. Call ONCE at startup
 * (before the first render — the values are read at render time, so a call
 * after mount still applies to the next render, but startup is the contract).
 * A later call REPLACES the whole override set (it is not additive).
 */
export declare function overrideTexts(next: TextOverrides): void;
/** Drop every override (tests and the lab's live sample only). */
export declare function resetTextOverrides(): void;
/** The override for `key`, or undefined when the app passed none. */
export declare function overriddenText(key: ArKey): string | undefined;
/**
 * Resolve a dictionary entry with `{param}` interpolation.
 * The host app's override (3ج.1) wins over the library text; unknown params
 * are left as-is; missing params throw nothing (defensive — the copy gate
 * checks completeness separately).
 */
export declare function t(key: ArKey, params?: Record<string, string | number>): string;
export declare const pluralNouns: {
    readonly movements: {
        readonly zero: "لا حركات";
        readonly one: "حركة واحدة";
        readonly two: "حركتين";
        readonly few: "حركات";
        readonly many: "حركة";
    };
    readonly orders: {
        readonly zero: "لا طلبات";
        readonly one: "طلب واحد";
        readonly two: "طلتان";
        readonly few: "طلبات";
        readonly many: "طلب";
    };
    readonly quotes: {
        readonly zero: "لا عروض";
        readonly one: "عرض واحد";
        readonly two: "عرضان";
        readonly few: "عروض";
        readonly many: "عرض";
    };
    readonly results: {
        readonly zero: "لا نتائج";
        readonly one: "نتيجة واحدة";
        readonly two: "نتيجتان";
        readonly few: "نتائج";
        readonly many: "نتيجة";
    };
    readonly unread: {
        readonly zero: "لا شيء غير مقروء";
        readonly one: "غير مقروء واحد";
        readonly two: "غير مقروءان";
        readonly few: "غير مقروءة";
        readonly many: "غير مقروءة";
    };
    readonly newNotifications: {
        readonly zero: "لا جديدة";
        readonly one: "واحد جديد";
        readonly two: "اثنان جديدان";
        readonly few: "جديدة";
        readonly many: "جديدة";
    };
    readonly dayItems: {
        readonly zero: "لا عناصر";
        readonly one: "عنصر واحد";
        readonly two: "عنصران";
        readonly few: "عناصر";
        readonly many: "عنصر";
    };
    readonly dayOrders: {
        readonly zero: "لا طلبات";
        readonly one: "طلب واحد";
        readonly two: "طلبان";
        readonly few: "طلبات";
        readonly many: "طلبًا";
    };
    readonly suggestions: {
        readonly zero: "لا اقتراحات";
        readonly one: "اقتراح واحد";
        readonly two: "اقتراحان";
        readonly few: "اقتراحات";
        readonly many: "اقتراحًا";
    };
    readonly tiers: {
        readonly zero: "شريحة";
        readonly one: "شريحة";
        readonly two: "شريحتين";
        readonly few: "شرائح";
        readonly many: "شريحة";
    };
    readonly listings: {
        readonly zero: "لا إعلانات";
        readonly one: "إعلان واحد";
        readonly two: "إعلانان";
        readonly few: "إعلانات";
        readonly many: "إعلانًا";
    };
    readonly otherListings: {
        readonly zero: "لا إعلانات أخرى";
        readonly one: "إعلان آخر";
        readonly two: "إعلانان آخران";
        readonly few: "إعلانات أخرى";
        readonly many: "إعلانًا آخر";
    };
};
export type PluralNoun = keyof typeof pluralNouns;
export declare function getMoneyTexts(): MoneyAriaTexts;
