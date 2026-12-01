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
export type TextKind = 'button' | 'title' | 'badge' | 'success' | 'error' | 'empty' | 'help' | 'placeholder' | 'screen-reader' | 'sentence';
export interface TextEntry {
    readonly kind: TextKind;
    readonly text: string;
}
export declare const ar: {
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
        readonly text: "كيف حُسبت؟";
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
        readonly text: "يحتاجك";
    };
    readonly 'title.now': {
        readonly kind: "title";
        readonly text: "الآن";
    };
    readonly 'confirm.deleteTitle': {
        readonly kind: "title";
        readonly text: "تحذف حركة {amount}؟";
    };
    readonly 'badge.done': {
        readonly kind: "badge";
        readonly text: "تمّ";
    };
    readonly 'badge.waiting': {
        readonly kind: "badge";
        readonly text: "ينتظر";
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
        readonly text: "مشروع اليوم";
    };
    readonly 'nav.agenda': {
        readonly kind: "badge";
        readonly text: "الأجندة";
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
        readonly text: "داخل";
    };
    readonly 'movement.counted': {
        readonly kind: "badge";
        readonly text: "32 حركة";
    };
    readonly 'row.sampleTitle': {
        readonly kind: "title";
        readonly text: "سلمى الحوراني";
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
        readonly text: "Ask Micro";
    };
    readonly 'sheet.sourceTitle': {
        readonly kind: "title";
        readonly text: "مصدر الرقم";
    };
    readonly 'sheet.allTitle': {
        readonly kind: "title";
        readonly text: "كل ما يحتاجك";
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
    readonly 'notify.empty': {
        readonly kind: "empty";
        readonly text: "الإشعارات تظهر هنا.";
    };
    readonly 'ask.placeholder': {
        readonly kind: "placeholder";
        readonly text: "اسأل Micro";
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
        readonly text: "العميل";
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
        readonly text: "فستان سهرة · درج الكاش";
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
    readonly 'state.withBadge': {
        readonly kind: "badge";
        readonly text: "مع شارة";
    };
    readonly 'title.objectCard': {
        readonly kind: "title";
        readonly text: "بطاقة الكائن";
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
        readonly text: "خارج";
    };
    readonly 'movement.transfer': {
        readonly kind: "badge";
        readonly text: "تحويل";
    };
    readonly 'saveState.draft': {
        readonly kind: "badge";
        readonly text: "مسودة · لم تُحفظ";
    };
    readonly 'saveState.sending': {
        readonly kind: "badge";
        readonly text: "يُرسل…";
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
        readonly text: "الاتصال انقطع";
    };
    readonly 'banner.backOnline': {
        readonly kind: "help";
        readonly text: "عاد الاتصال، لديك مسودة";
    };
    readonly 'banner.permission': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع";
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
        readonly text: "حركات اليوم تظهر هنا.";
    };
    readonly 'empty.oneButtonMax': {
        readonly kind: "help";
        readonly text: "زر واحد كحد أقصى، حين يغيب زر الإنشاء";
    };
    readonly 'confirm.deleteResult': {
        readonly kind: "help";
        readonly text: "لن تظهر في رصيد {fund}.";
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
        readonly text: "اختر العميل";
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
        readonly text: "حجم الفترة";
    };
    readonly 'period.sizeGroup': {
        readonly kind: "screen-reader";
        readonly text: "حجم الفترة";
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
    readonly 'datePicker.srName': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {date}";
    };
    readonly 'party.roleClient': {
        readonly kind: "badge";
        readonly text: "عميلاً";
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
        readonly text: "العملاء يظهرون هنا. اكتب اسماً لإضافته.";
    };
    readonly 'party.choose': {
        readonly kind: "help";
        readonly text: "اختر الطرف.";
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
        readonly text: "ثلاثة صناديق";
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
    readonly 'photo.makeCover': {
        readonly kind: "button";
        readonly text: "اجعلها الغلاف";
    };
    readonly 'photo.moveEarlier': {
        readonly kind: "button";
        readonly text: "قدّمها";
    };
    readonly 'photo.moveLater': {
        readonly kind: "button";
        readonly text: "أخّرها";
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
        readonly text: "صورة أكبر من 5 ميغابايت لم تُضف.";
    };
    readonly 'photo.badType': {
        readonly kind: "error";
        readonly text: "صيغة غير مدعومة. اختر JPEG أو PNG أو WebP.";
    };
    readonly 'photo.tooMany': {
        readonly kind: "error";
        readonly text: "الحد 6 صور.";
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
        readonly text: "تُرفع الصورة";
    };
    readonly 'photo.srFailed': {
        readonly kind: "screen-reader";
        readonly text: "لم تُرفع الصورة";
    };
    readonly 'photo.srTileFailed': {
        readonly kind: "screen-reader";
        readonly text: "{name}، لم تُرفع الصورة";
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
        readonly text: "يسجّل";
    };
    readonly 'voice.recordingWord': {
        readonly kind: "badge";
        readonly text: "يسجّل";
    };
    readonly 'voice.tenLeft': {
        readonly kind: "help";
        readonly text: "بقي 10 ثوانٍ";
    };
    readonly 'voice.endedAtMinute': {
        readonly kind: "help";
        readonly text: "انتهى التسجيل بعد دقيقة.";
    };
    readonly 'voice.heardNothing': {
        readonly kind: "error";
        readonly text: "لم يُسمع كلام. حاول مرة أخرى.";
    };
    readonly 'voice.permission': {
        readonly kind: "error";
        readonly text: "الميكروفون غير مسموح لـMicro. فعّله من إعدادات المتصفح.";
    };
    readonly 'voice.started': {
        readonly kind: "screen-reader";
        readonly text: "بدأ التسجيل";
    };
    readonly 'voice.ended': {
        readonly kind: "screen-reader";
        readonly text: "انتهى التسجيل. راجع النص قبل الإرسال.";
    };
    readonly 'title.voiceInput': {
        readonly kind: "title";
        readonly text: "الإدخال الصوتي";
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
        readonly text: "الخطوة نفسها التي يكملها السحب.";
    };
    readonly 'slide.confirmValue': {
        readonly kind: "button";
        readonly text: "أنجز الخطوة";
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
        readonly text: "السعر للعبوة";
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
        readonly text: "اكتب كمية أكبر من {min}";
    };
    readonly 'tier.errorNeedEnd': {
        readonly kind: "error";
        readonly text: "اكتب نهاية هذه الشريحة";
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
        readonly text: "اربط كائناً";
    };
    readonly 'linked.unlink': {
        readonly kind: "button";
        readonly text: "افصل الربط";
    };
    readonly 'linked.types': {
        readonly kind: "title";
        readonly text: "النوع";
    };
    readonly 'linked.nothing': {
        readonly kind: "empty";
        readonly text: "لا كائنات مطابقة.";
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
        readonly text: "لم تُحمَّل الصفحة. الاتصال انقطع.";
    };
    readonly 'errorState.later': {
        readonly kind: "error";
        readonly text: "لم تُحمَّل الصفحة. حاول بعد قليل.";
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
        readonly text: "تحذف الطلب؟";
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
        readonly text: "لم يتم الدخول. حاول مرة أخرى.";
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
    readonly 'lockedDetails.sentence': {
        readonly kind: "help";
        readonly text: "سجّل الدخول لرؤية السعر وطرق التواصل.";
    };
    readonly 'lockedDetails.srFull': {
        readonly kind: "screen-reader";
        readonly text: "السعر وطرق التواصل تظهر بعد تسجيل الدخول";
    };
    readonly 'lockedDetails.srCompact': {
        readonly kind: "screen-reader";
        readonly text: "السعر يظهر بعد تسجيل الدخول";
    };
    readonly 'title.lockedDetails': {
        readonly kind: "title";
        readonly text: "التفاصيل المقفلة";
    };
    readonly 'lab.h.lockedDetails': {
        readonly kind: "title";
        readonly text: "محتوى الزائر المقفل";
    };
    readonly 'lab.lockedDetailsHint': {
        readonly kind: "help";
        readonly text: "أشكال ثابتة وجملة وزر دخول، أو سطر وأيقونة.";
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
    readonly 'lab.modeDetailed': {
        readonly kind: "badge";
        readonly text: "تفصيلي";
    };
    readonly 'lab.modeCompact': {
        readonly kind: "badge";
        readonly text: "مختصر";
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
        readonly text: "الأعلى ربحاً";
    };
    readonly 'c.title_top_sales': {
        readonly kind: "badge";
        readonly text: "الأعلى مبيعاً";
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
        readonly text: "اكتملت المطابقة";
    };
    readonly 'd.recon_later': {
        readonly kind: "badge";
        readonly text: "لاحقاً";
    };
    readonly 'd.short_remaining': {
        readonly kind: "badge";
        readonly text: "بقي {amount}";
    };
    readonly 'd.undo_delivery': {
        readonly kind: "sentence";
        readonly text: "سيُلغى الإيراد ويعود الطلب «مجدولاً»، وتتحول المبالغ المحصَّلة إلى دفعات مقدمة. لن يتغير رصيد الصندوق.";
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
        readonly text: "اسم العميل";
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
        readonly text: "رددته الآن";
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
        readonly text: "رد لعميل";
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
        readonly text: "المطابقة";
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
        readonly text: "تحصيل وسداد";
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
    readonly 'r.absence_intro': {
        readonly kind: "error";
        readonly text: "مرّ {days} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي.";
    };
    readonly 'r.all_places': {
        readonly kind: "help";
        readonly text: "هل راجعت كل أماكن المال؟";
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
        readonly text: "غير مطابق: الموجود ___";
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
        readonly text: "المستحقات المتأخرة";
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
        readonly text: "فيه طلبات";
    };
    readonly 'sr.hidden_amount': {
        readonly kind: "screen-reader";
        readonly text: "المبلغ مخفي";
    };
    readonly 'sr.in': {
        readonly kind: "screen-reader";
        readonly text: "داخل";
    };
    readonly 'sr.minus': {
        readonly kind: "screen-reader";
        readonly text: "سالب";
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
        readonly text: "خارج";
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
        readonly text: "مُسلَّم – بانتظار الدفع";
    };
    readonly 'st.overdue': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    readonly 'st.scheduled': {
        readonly kind: "badge";
        readonly text: "مجدول";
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
        readonly text: "بحث بالاسم";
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
        readonly text: "لا أعرف الآن";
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
        readonly text: "أصبح رصيدك بالسالب، قد تكون هناك عملية غير مسجّلة";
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
    readonly 'lockedDetails.sheetTitle': {
        readonly kind: "title";
        readonly text: "تفاصيل العرض";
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
        readonly text: "زر المساعد Micro";
    };
    readonly 'lab.h.confirmSheet': {
        readonly kind: "title";
        readonly text: "ورقة تأكيد الحذف";
    };
    readonly 'lab.h.objectRow': {
        readonly kind: "title";
        readonly text: "صف في قائمة";
    };
    readonly 'lab.h.objectCard': {
        readonly kind: "title";
        readonly text: "بطاقة كائن موسّعة";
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
        readonly text: "اكتب مبلغاً أكبر من صفر";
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
        readonly text: "اكتب الاسم كما في السجل الرسمي";
    };
    readonly 'error.phoneFormat': {
        readonly kind: "error";
        readonly text: "اكتب الرقم كاملاً بالأرقام الغربية";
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
        readonly text: "اليوم · التالي 4:00 م";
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
    readonly 'money.ariaMinus': {
        readonly kind: "screen-reader";
        readonly text: "سالب";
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
    readonly 'money.ariaMissing': {
        readonly kind: "screen-reader";
        readonly text: "القيمة غير متوفرة";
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
        readonly text: "Ask Micro، جواب غير مقروء";
    };
    readonly 'sr.financeNeedsYou': {
        readonly kind: "screen-reader";
        readonly text: "المالية، يحتاجك";
    };
    readonly 'sr.askThinking': {
        readonly kind: "screen-reader";
        readonly text: "يعمل Micro على الجواب";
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
        readonly text: "Ask Micro";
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
        readonly text: "لم تُحفظ الحركة. الاتصال انقطع.";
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
        readonly text: "يحتاج مراجعة";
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
        readonly text: "أشّر على هذا البند.";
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
    readonly 'title.toggle': {
        readonly kind: "title";
        readonly text: "المفتاح";
    };
    readonly 'title.radio': {
        readonly kind: "title";
        readonly text: "مجموعة الراديو";
    };
    readonly 'sr.clearSearch': {
        readonly kind: "screen-reader";
        readonly text: "امسح البحث";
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
    readonly dayItems: {
        readonly zero: "لا عناصر";
        readonly one: "عنصر واحد";
        readonly two: "عنصران";
        readonly few: "عناصر";
        readonly many: "عنصر";
    };
};
export type PluralNoun = keyof typeof pluralNouns;
export declare function getMoneyTexts(): MoneyAriaTexts;
