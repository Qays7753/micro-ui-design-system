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
  | 'screen-reader';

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
  'button.retry': { kind: 'button', text: 'أعد المحاولة' },
  'button.recordMovement': { kind: 'button', text: 'سجّل حركة' },
  'button.reviewAndSave': { kind: 'button', text: 'راجع واحفظ' },
  'button.all': { kind: 'button', text: 'الكل' },
  'button.undo': { kind: 'button', text: 'تراجع' },
  'button.howCalculated': { kind: 'button', text: 'كيف حُسبت؟' },
  'button.hideAmounts': { kind: 'button', text: 'إخفاء المبالغ' },
  'button.showAmounts': { kind: 'button', text: 'إظهار المبالغ' },
  'metric.sourceFrom': { kind: 'button', text: 'من {counted}' },

  // --- Titles (BRIEF 24: ≤ 3 words) ---
  'title.today': { kind: 'title', text: 'اليوم' },
  'title.needsYou': { kind: 'title', text: 'يحتاجك' },
  'title.now': { kind: 'title', text: 'الآن' },
  'confirm.deleteTitle': { kind: 'title', text: 'تحذف حركة {amount}؟' },

  // --- Badges: status words, nav labels, roles, movement types (≤ 2 words) ---
  'badge.done': { kind: 'badge', text: 'تمّ' },
  'badge.waiting': { kind: 'badge', text: 'ينتظر' },
  'badge.problem': { kind: 'badge', text: 'مشكلة' },
  'badge.info': { kind: 'badge', text: 'معلومة' },
  'badge.neutral': { kind: 'badge', text: 'محايد' },
  'badge.cancelled': { kind: 'badge', text: 'ملغى' },
  'nav.today': { kind: 'badge', text: 'اليوم' },
  'nav.todayLong': { kind: 'badge', text: 'مشروع اليوم' },
  'nav.agenda': { kind: 'badge', text: 'الأجندة' },
  'nav.finance': { kind: 'badge', text: 'المالية' },
  'nav.orders': { kind: 'badge', text: 'الطلبات' },
  'nav.delivery': { kind: 'badge', text: 'التوصيل' },
  'nav.market': { kind: 'badge', text: 'السوق' },
  'role.owner': { kind: 'badge', text: 'مالك' },
  'role.supplier': { kind: 'badge', text: 'مورد' },
  'role.driver': { kind: 'badge', text: 'سائق' },
  'role.reviewer': { kind: 'badge', text: 'مراجع' },
  'role.admin': { kind: 'badge', text: 'مسؤول' },
  'movement.in': { kind: 'badge', text: 'داخل' },
  'movement.counted': { kind: 'badge', text: '32 حركة' },
  'row.sampleTitle': { kind: 'title', text: 'سلمى الحوراني' },
  'sheet.sampleTitle': { kind: 'title', text: 'تفاصيل الحركة' },
  // Lab demo sheets (2.1): every pressable opens its real sample sheet
  'sheet.projectTitle': { kind: 'title', text: 'تبديل المشروع' },
  'sheet.notificationsTitle': { kind: 'title', text: 'الإشعارات' },
  'sheet.askTitle': { kind: 'title', text: 'Ask Micro' },
  'sheet.sourceTitle': { kind: 'title', text: 'مصدر الرقم' },
  'sheet.allTitle': { kind: 'title', text: 'كل ما يحتاجك' },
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
  'notify.empty': { kind: 'empty', text: 'الإشعارات تظهر هنا.' },
  'ask.placeholder': { kind: 'placeholder', text: 'اسأل Micro' },
  'ask.amountLabel': { kind: 'badge', text: 'السؤال' },
  'button.askSend': { kind: 'button', text: 'أرسل' },
  'kv.orderTitle': { kind: 'badge', text: 'الطلب' },
  'kv.customer': { kind: 'badge', text: 'العميل' },
  'kv.delivery': { kind: 'badge', text: 'التسليم' },
  'kv.phone': { kind: 'badge', text: 'الهاتف' },
  'title.sheet': { kind: 'title', text: 'الورقة' },
  'confirm.sampleTitle': { kind: 'title', text: 'حذف الحركة؟' },
  'confirm.sampleSentence': { kind: 'help', text: 'ستُحذف الحركة نهائياً ولا يمكن التراجع عنها.' },
  'title.confirmSheet': { kind: 'title', text: 'ورقة التأكيد' },
  'row.sampleCaption': { kind: 'help', text: 'فستان سهرة · درج الكاش' },
  'row.sampleTime': { kind: 'help', text: '10:24 ص' },
  'title.objectRow': { kind: 'title', text: 'الصف' },
  'state.oneLine': { kind: 'badge', text: 'سطر واحد' },
  'state.withBadge': { kind: 'badge', text: 'مع شارة' },
  'title.objectCard': { kind: 'title', text: 'بطاقة الكائن' },
  'state.withButton': { kind: 'badge', text: 'مع زر' },
  'title.metric': { kind: 'title', text: 'المقياس' },
  'title.metricSmall': { kind: 'title', text: 'المقياس الصغير' },
  'movement.out': { kind: 'badge', text: 'خارج' },
  'movement.transfer': { kind: 'badge', text: 'تحويل' },

  // --- SaveState (BRIEF 9.5, 11.1 — the four states, verbatim) ---
  'saveState.draft': { kind: 'badge', text: 'مسودة · لم تُحفظ' },
  'saveState.sending': { kind: 'badge', text: 'يُرسل…' },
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
  'banner.offline': { kind: 'error', text: 'الاتصال انقطع' },
  'banner.backOnline': { kind: 'help', text: 'عاد الاتصال، لديك مسودة' },
  'banner.permission': { kind: 'help', text: 'هذا خارج صلاحياتك في هذا المشروع' },
  'errorState.loadFailed': { kind: 'error', text: 'تعذّر تحميل البيانات. أعد المحاولة.' },
  'errorState.updatedAt': { kind: 'help', text: 'آخر تحديث {time}' },

  // --- EmptyState (BRIEF 23.7, 24.6; و-1 item 14: one button max, and
  // none when the header carries the creation button) ---
  'empty.movements': { kind: 'empty', text: 'حركات اليوم تظهر هنا.' },
  'empty.oneButtonMax': { kind: 'help', text: 'زر واحد كحد أقصى، حين يغيب زر الإنشاء' },

  // --- ConfirmSheet result sentence (BRIEF 24.3) ---
  'confirm.deleteResult': { kind: 'help', text: 'لن تظهر في رصيد {fund}.' },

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
  'field.party': { kind: 'badge', text: 'اختر العميل' },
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
  'period.sheetTitle': { kind: 'title', text: 'حجم الفترة' },
  'period.sizeGroup': { kind: 'screen-reader', text: 'حجم الفترة' },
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
  'title.periodSwitcher': { kind: 'title', text: 'مبدّل الفترة' },
  'lab.h.periodSwitcher': { kind: 'title', text: 'تنقّل الفترات' },
  'lab.periodSwitcherHint': { kind: 'help', text: 'السابق والتالي يتنقّلان، والتسمية تفتح ورقة الحجم.' },
  // MonthGrid (§3.5): the grid's spoken month, the cell names, the lab.
  'month.srGrid': { kind: 'screen-reader', text: '{month} {year}' },
  'month.srCell': { kind: 'screen-reader', text: '{day} {month}، {weekday}' },
  'month.srCellToday': { kind: 'screen-reader', text: '{name}، {today}' },
  'month.srCellCount': { kind: 'screen-reader', text: '{name}، {counted}' },
  'datePicker.srName': { kind: 'screen-reader', text: '{label}، {date}' },
  // PartyPicker (§1.10): the role words, the add row, the empty line.
  'party.roleClient': { kind: 'badge', text: 'عميلاً' },
  'party.roleSupplier': { kind: 'badge', text: 'مورداً' },
  'party.roleParty': { kind: 'badge', text: 'طرفاً' },
  'party.add': { kind: 'badge', text: 'أضف «{name}» {role} جديداً' },
  'party.srAdd': { kind: 'screen-reader', text: 'أضف {name} {role} جديداً' },
  'party.srName': { kind: 'screen-reader', text: '{label}، {name}' },
  'party.srNone': { kind: 'screen-reader', text: '{label}، لم يُختر' },
  'party.empty': { kind: 'empty', text: 'العملاء يظهرون هنا. اكتب اسماً لإضافته.' },
  'party.choose': { kind: 'help', text: 'اختر الطرف.' },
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
  'fundLab.chipsFund': { kind: 'badge', text: 'ثلاثة صناديق' },
  'fundLab.manyFunds': { kind: 'badge', text: 'خمسة صناديق' },
  'fundLab.transferPair': { kind: 'badge', text: 'زوج تحويل' },
  // PhotoUploader (§1.11 + addendum §2.3).
  'photo.add': { kind: 'button', text: 'أضف صورة' },
  'photo.cover': { kind: 'badge', text: 'الغلاف' },
  'photo.makeCover': { kind: 'button', text: 'اجعلها الغلاف' },
  'photo.moveEarlier': { kind: 'button', text: 'قدّمها' },
  'photo.moveLater': { kind: 'button', text: 'أخّرها' },
  'photo.delete': { kind: 'button', text: 'احذف الصورة' },
  'photo.more': { kind: 'button', text: 'خيارات الصورة' },
  'photo.retry': { kind: 'button', text: 'أعد المحاولة' },
  'photo.needOne': { kind: 'error', text: 'أضف صورة واحدة على الأقل.' },
  'photo.tooBig': { kind: 'error', text: 'صورة أكبر من 5 ميغابايت لم تُضف.' },
  'photo.badType': { kind: 'error', text: 'صيغة غير مدعومة. اختر JPEG أو PNG أو WebP.' },
  'photo.tooMany': { kind: 'error', text: 'الحد 6 صور.' },
  'photo.srTile': { kind: 'screen-reader', text: 'صورة {index} من {total}' },
  'photo.srTileCover': { kind: 'screen-reader', text: 'صورة {index} من {total}، {cover}' },
  'photo.srUploading': { kind: 'screen-reader', text: 'تُرفع الصورة' },
  'photo.srFailed': { kind: 'screen-reader', text: 'لم تُرفع الصورة' },
  'photo.srTileFailed': { kind: 'screen-reader', text: '{name}، لم تُرفع الصورة' },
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
  'voice.recording': { kind: 'badge', text: 'يسجّل' },
  'voice.recordingWord': { kind: 'badge', text: 'يسجّل' },
  'voice.tenLeft': { kind: 'help', text: 'بقي 10 ثوانٍ' },
  'voice.endedAtMinute': { kind: 'help', text: 'انتهى التسجيل بعد دقيقة.' },
  'voice.heardNothing': { kind: 'error', text: 'لم يُسمع كلام. حاول مرة أخرى.' },
  'voice.permission': { kind: 'error', text: 'الميكروفون غير مسموح لـMicro. فعّله من إعدادات المتصفح.' },
  'voice.started': { kind: 'screen-reader', text: 'بدأ التسجيل' },
  'voice.ended': { kind: 'screen-reader', text: 'انتهى التسجيل. راجع النص قبل الإرسال.' },
  'title.voiceInput': { kind: 'title', text: 'الإدخال الصوتي' },
  'lab.h.voiceInput': { kind: 'title', text: 'تسجيل صوتي' },
  'lab.voiceInputHint': { kind: 'help', text: 'اضغط الميكروفون للتسجيل، ثم راجع النص.' },
  // SlideToConfirm (§1.13).
  'slide.srName': { kind: 'screen-reader', text: '{label}، اسحب أو اضغط مطولاً للتأكيد' },
  'slide.confirmCaption': { kind: 'help', text: 'الخطوة نفسها التي يكملها السحب.' },
  'slide.confirmValue': { kind: 'button', text: 'أنجز الخطوة' },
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
  'tier.price': { kind: 'title', text: 'السعر للعبوة' },
  'tier.upTo': { kind: 'badge', text: 'فما فوق' },
  'tier.range': { kind: 'title', text: '{from} إلى {to}' },
  'tier.rangeUp': { kind: 'title', text: '{from} فما فوق' },
  'tier.srRange': { kind: 'screen-reader', text: 'من {from} إلى {to}' },
  'tier.srRangeUp': { kind: 'screen-reader', text: 'من {from} فما فوق' },
  'tier.srRow': { kind: 'screen-reader', text: '{range}، {price}' },
  'tier.errorBelow': { kind: 'error', text: 'اكتب كمية أكبر من {min}' },
  'tier.errorNeedEnd': { kind: 'error', text: 'اكتب نهاية هذه الشريحة' },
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
  'linked.add': { kind: 'button', text: 'اربط كائناً' },
  'linked.unlink': { kind: 'button', text: 'افصل الربط' },
  'linked.types': { kind: 'title', text: 'النوع' },
  'linked.nothing': { kind: 'empty', text: 'لا كائنات مطابقة.' },
  'linked.linked': { kind: 'badge', text: 'مرتبط' },
  'title.linkedObjects': { kind: 'title', text: 'الكائنات المرتبطة' },
  'lab.h.linkedObjects': { kind: 'title', text: 'ربط الكائنات' },
  'lab.linkedObjectsHint': { kind: 'help', text: 'رقائق داخل البطاقة، وصفوف وزر ربط بالورقة.' },
  'lab.linkedDetail': { kind: 'title', text: 'تفاصيل الكائن' },
  // ErrorState (§1.21).
  'errorState.offline': { kind: 'error', text: 'لم تُحمَّل الصفحة. الاتصال انقطع.' },
  'errorState.later': { kind: 'error', text: 'لم تُحمَّل الصفحة. حاول بعد قليل.' },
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
  'confirm.deleteOrderTitle': { kind: 'title', text: 'تحذف الطلب؟' },
  'toast.orderCompleted': { kind: 'success', text: 'اكتمل الطلب' },
  'toast.orderDeleted': { kind: 'success', text: 'حُذف الطلب' },
  'state.error': { kind: 'badge', text: 'خطأ' },
  'state.locked': { kind: 'badge', text: 'مقفل' },
  // GoogleSignInSlot (§1.25).
  'googleSlot.error': { kind: 'error', text: 'لم يتم الدخول. حاول مرة أخرى.' },
  'title.googleSlot': { kind: 'title', text: 'خانة دخول Google' },
  'lab.h.googleSlot': { kind: 'title', text: 'دخول Google' },
  'lab.googleSlotHint': { kind: 'help', text: 'حاوية زر Google وحدها، وهيكل ثم سطر خطأ.' },
  'lab.googleSlotBar': { kind: 'badge', text: 'وضع الشريط' },
  // LockedDetails (§1.20).
  'lockedDetails.sentence': { kind: 'help', text: 'سجّل الدخول لرؤية السعر وطرق التواصل.' },
  'lockedDetails.srFull': { kind: 'screen-reader', text: 'السعر وطرق التواصل تظهر بعد تسجيل الدخول' },
  'lockedDetails.srCompact': { kind: 'screen-reader', text: 'السعر يظهر بعد تسجيل الدخول' },
  'title.lockedDetails': { kind: 'title', text: 'التفاصيل المقفلة' },
  'lab.h.lockedDetails': { kind: 'title', text: 'محتوى الزائر المقفل' },
  'lab.lockedDetailsHint': { kind: 'help', text: 'أشكال ثابتة وجملة وزر دخول، أو سطر وأيقونة.' },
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
  // NotificationCenter (§1.23) — the lab garden.
  'title.notificationCenter': { kind: 'title', text: 'مركز الإشعارات' },
  'lab.h.notificationCenter': { kind: 'title', text: 'ورقة الإشعارات' },
  'lab.notificationCenterHint': { kind: 'help', text: 'الجرس يفتحها: مجموعتان مثبتتان، والنقطة تنطفئ بعد القراءة.' },
  // GuestShell (§1.24) — the lab garden.
  'lab.sheetNarrow': { kind: 'badge', text: 'ورقة ضيقة' },
  'title.guestShell': { kind: 'title', text: 'هيكل الزائر' },
  'lab.h.guestShell': { kind: 'title', text: 'شاشة الزائر' },
  'lab.guestShellHint': { kind: 'help', text: 'شريط الزائر: الرمز وحده، وحد مع التمرير.' },
  'lab.marketSearch': { kind: 'placeholder', text: 'ابحث في السوق' },
  'lab.marketCategories': { kind: 'badge', text: 'فئات السوق' },
  'toast.signInToSee': { kind: 'help', text: 'سجّل الدخول لرؤية السعر وطرق التواصل.' },
  'state.compact': { kind: 'badge', text: 'مختصر' },
  'lockedDetails.sheetTitle': { kind: 'title', text: 'تفاصيل العرض' },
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
  'lab.h.askButton': { kind: 'title', text: 'زر المساعد Micro' },
  'lab.h.confirmSheet': { kind: 'title', text: 'ورقة تأكيد الحذف' },
  'lab.h.objectRow': { kind: 'title', text: 'صف في قائمة' },
  'lab.h.objectCard': { kind: 'title', text: 'بطاقة كائن موسّعة' },
  'lab.h.metric': { kind: 'title', text: 'الرقم البطل' },
  'lab.h.metricSmall': { kind: 'title', text: 'رقم مصغّر بعنوانه' },
  'lab.h.tile': { kind: 'title', text: 'بلاطات اليوم الأربع' },
  'lab.fontScale': { kind: 'badge', text: 'حجم الخط' },
  'lab.scale100': { kind: 'button', text: '100%' },
  'lab.scale200': { kind: 'button', text: '200%' },
  'title.money': { kind: 'title', text: 'المبلغ' },
  'title.amountToggle': { kind: 'title', text: 'إخفاء المبالغ وإظهارها' },
  'title.statusBadge': { kind: 'title', text: 'شارة الحالة' },
  'state.tones': { kind: 'badge', text: 'النغمات' },
  'title.entityMark': { kind: 'title', text: 'علامة الكيان' },
  'title.iconButton': { kind: 'title', text: 'زر الأيقونة' },
  'title.textField': { kind: 'title', text: 'حقل النص' },
  'field.supplier': { kind: 'badge', text: 'اسم المورد' },
  'field.amount': { kind: 'badge', text: 'المبلغ' },
  'field.optional': { kind: 'badge', text: 'اختياري' },
  'placeholder.amount': { kind: 'placeholder', text: '0.000' },
  'help.supplierName': { kind: 'help', text: 'اكتب الاسم كما في السجل الرسمي' },
  'error.phoneFormat': { kind: 'error', text: 'اكتب الرقم كاملاً بالأرقام الغربية' },
  'state.initial': { kind: 'badge', text: 'الحرف الأول' },
  'state.fundTypes': { kind: 'badge', text: 'أنواع الصناديق' },
  'state.badged': { kind: 'badge', text: 'بشارة تحقق' },
  'title.button': { kind: 'title', text: 'الزر' },
  'variant.primary': { kind: 'badge', text: 'أساسي' },
  'variant.secondary': { kind: 'badge', text: 'ثانوي' },
  'variant.text': { kind: 'badge', text: 'نصي' },
  'variant.danger': { kind: 'badge', text: 'خطر' },
  'state.withIcon': { kind: 'badge', text: 'بأيقونة' },
  'title.segmentedControl': { kind: 'title', text: 'المبدّل المقسّم' },
  'state.twoSegments': { kind: 'badge', text: 'جزآن' },
  'state.threeSegments': { kind: 'badge', text: 'ثلاثة أجزاء' },
  'state.fourSegments': { kind: 'badge', text: 'أربعة أجزاء' },
  'title.filterChips': { kind: 'title', text: 'رقائق التصفية' },
  'title.surface': { kind: 'title', text: 'السطح' },
  'state.withHeader': { kind: 'badge', text: 'برأس' },
  'state.list': { kind: 'badge', text: 'قائمة' },
  'title.well': { kind: 'title', text: 'الحاوي الغائر' },
  'title.section': { kind: 'title', text: 'القسم' },
  'state.withCount': { kind: 'badge', text: 'مع عدد' },
  'state.emptySection': { kind: 'badge', text: 'فارغ' },
  'title.tile': { kind: 'title', text: 'البلاطات' },
  'state.grid4': { kind: 'badge', text: 'شبكة 2×2' },
  'title.hero': { kind: 'title', text: 'السطح البطل' },
  'title.actionBar': { kind: 'title', text: 'شريط الإجراءات' },
  'state.withSecondary': { kind: 'badge', text: 'مع ثانوي' },
  'state.primaryOnly': { kind: 'badge', text: 'أساسي وحده' },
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
  'state.withCents': { kind: 'badge', text: 'مع فلوس' },
  'state.withSparkline': { kind: 'badge', text: 'بخط صغير' },
  'state.longNumber': { kind: 'badge', text: 'رقم طويل' },
  'state.multiSelect': { kind: 'badge', text: 'تحديد متعدد' },
  'state.scrollRow': { kind: 'badge', text: 'قابل للتمرير' },
  'state.driver': { kind: 'badge', text: 'وضع السائق' },
  'state.default': { kind: 'badge', text: 'افتراضي' },
  'state.landed': { kind: 'badge', text: 'وصل محفوظ' },
  'state.todayProject': { kind: 'badge', text: 'مشروع اليوم' },
  'today.date': { kind: 'badge', text: 'الجمعة 27/11/2026' },
  'section.now': { kind: 'title', text: 'الآن' },
  'now.in40': { kind: 'help', text: 'بعد 40 دقيقة' },
  'tile.fundsNow': { kind: 'help', text: 'في الصناديق الآن' },
  'tile.todayNext': { kind: 'help', text: 'اليوم · التالي 4:00 م' },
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
  'money.ariaMinus': { kind: 'screen-reader', text: 'سالب' },
  'money.ariaDinar': { kind: 'screen-reader', text: 'دينار' },
  'money.ariaFils': { kind: 'screen-reader', text: 'فلس' },
  'money.ariaAnd': { kind: 'screen-reader', text: 'و' },
  'money.ariaHidden': { kind: 'screen-reader', text: 'المبلغ مخفي' },
  'money.ariaMissing': { kind: 'screen-reader', text: 'القيمة غير متوفرة' },

  // --- Screen-reader announcements (BRIEF 23.17, verbatim where quoted) ---
  'sr.notifications': { kind: 'screen-reader', text: 'الإشعارات' },
  'sr.notificationsCount': { kind: 'screen-reader', text: 'الإشعارات، {counted}' },
  'sr.askUnread': { kind: 'screen-reader', text: 'Ask Micro، جواب غير مقروء' },
  'sr.financeNeedsYou': { kind: 'screen-reader', text: 'المالية، يحتاجك' },
  'sr.askThinking': { kind: 'screen-reader', text: 'يعمل Micro على الجواب' },
  'sr.askAnswered': { kind: 'screen-reader', text: 'وصل الجواب' },
  'sr.quoteArrived': { kind: 'screen-reader', text: 'وصل عرض سعر من {name}' },
  'sr.searchResults': { kind: 'screen-reader', text: '{counted}' },
  'sr.ask': { kind: 'screen-reader', text: 'Ask Micro' },
  'sr.unread': { kind: 'screen-reader', text: 'غير مقروء' },
  'sr.close': { kind: 'screen-reader', text: 'إغلاق' },
  'sr.back': { kind: 'screen-reader', text: 'رجوع' },
  'sr.more': { kind: 'screen-reader', text: 'المزيد' },
  'sr.search': { kind: 'screen-reader', text: 'بحث' },
  'sr.clear': { kind: 'screen-reader', text: 'مسح' },
  'sr.saveSaved': { kind: 'screen-reader', text: 'حُفظت الحركة' },
  'sr.saveFailed': { kind: 'error', text: 'لم تُحفظ الحركة. الاتصال انقطع.' },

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
  'order.draft': { kind: 'badge', text: 'مسودة' },
  'order.tentative': { kind: 'badge', text: 'اتفاق مبدئي' },
  'order.confirmed': { kind: 'badge', text: 'مؤكد' },
  'order.inProgress': { kind: 'badge', text: 'قيد التنفيذ' },
  'order.ready': { kind: 'badge', text: 'جاهز' },
  'order.delivered': { kind: 'badge', text: 'تم التسليم' },
  'order.settled': { kind: 'badge', text: 'تمت التسوية' },
  'order.deferred': { kind: 'badge', text: 'مؤجل' },
  'order.cancelled': { kind: 'badge', text: 'ملغى' },
  'order.needsReview': { kind: 'badge', text: 'يحتاج مراجعة' },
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
  'checkbox.tickThis': { kind: 'help', text: 'أشّر على هذا البند.' },
  'radio.choose': { kind: 'help', text: 'اختر {label}.' },
  'lab.h.radio': { kind: 'title', text: 'اختيار من قائمة' },
  'lab.tools': { kind: 'screen-reader', text: 'أدوات المختبر' },
  'lab.toolsTitle': { kind: 'title', text: 'أدوات المختبر' },
  'lab.h.toggle': { kind: 'title', text: 'إعداد يعمل فوراً' },
  'title.toggle': { kind: 'title', text: 'المفتاح' },
  'title.radio': { kind: 'title', text: 'مجموعة الراديو' },
  'sr.clearSearch': { kind: 'screen-reader', text: 'امسح البحث' },
  'search.in': { kind: 'placeholder', text: 'ابحث في {area}' },
  'lab.h.searchField': { kind: 'title', text: 'بحث داخل قسم' },
  'lab.h.textArea': { kind: 'title', text: 'نص متعدد الأسطر' },
  'lab.h.amountField': { kind: 'title', text: 'حقل المبالغ' },
  'title.amountField': { kind: 'title', text: 'حقل المبلغ' },
  'title.textArea': { kind: 'title', text: 'حقل الملاحظة' },
  'title.searchField': { kind: 'title', text: 'حقل البحث' },
  'lab.h.checkbox': { kind: 'title', text: 'بنود تُشَرّ مستقلة' },
  'state.errorRow': { kind: 'badge', text: 'حالة الخطأ' },
  'state.fractionFull': { kind: 'badge', text: 'خانات كاملة' },
  'title.checkbox': { kind: 'title', text: 'مربع الاختيار' },

// --- Domains (plan B, stage 5): ar-domains.ts, one linking line (PLAN-B) ---

// ---------------------------------------------------------------------------

} as const;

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
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: 'لا عناصر', one: 'عنصر واحد', two: 'عنصران', few: 'عناصر', many: 'عنصر' },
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
    minus: t('money.ariaMinus'),
    dinar: t('money.ariaDinar'),
    fils: t('money.ariaFils'),
    and: t('money.ariaAnd'),
    forYou: t('money.forYou'),
    againstYou: t('money.againstYou'),
    hidden: t('money.ariaHidden'),
    missing: t('money.ariaMissing'),
    hiddenGlyph: t('money.hiddenGlyph'),
    missingGlyph: t('money.missing'),
  };
}
