/**
 * ar-domains.ts — the Arabic dictionary entries for the seven domain
 * components (plan B, stage 5; PLAN-B.md "your own files"). Every
 * user-visible string of the domain components lives here, in the same
 * `{ kind, text }` shape as ar.ts; ar.ts spreads `arDomains` inside its `ar`
 * object (one linking line) so the keys join `ArKey` and the batch-1 copy
 * override mechanism (3ج) keeps working over them.
 *
 * Domains: finance (B1), orders & appointments (B2), delivery (B3),
 * market (B4), review & admin (B5), Ask Micro (B6), charts (B7).
 * Kinds and word ceilings follow BRIEF 24 (see ar.ts header); the ds-copy
 * gate reads this file too (B0 gate extension).
 */
export declare const arDomains: {
    readonly 'fund.lastMovement': {
        readonly kind: "badge";
        readonly text: "آخر حركة:";
    };
    readonly 'fund.cashDrawer': {
        readonly kind: "badge";
        readonly text: "درج النقد";
    };
    readonly 'fund.bankAccount': {
        readonly kind: "badge";
        readonly text: "الحساب البنكي";
    };
    readonly 'fund.walletName': {
        readonly kind: "badge";
        readonly text: "المحفظة";
    };
    readonly 'fund.balanceWord': {
        readonly kind: "screen-reader";
        readonly text: "الرصيد";
    };
    readonly 'fund.negativeBalance': {
        readonly kind: "badge";
        readonly text: "رصيد سالب";
    };
    readonly 'debt.forYou': {
        readonly kind: "badge";
        readonly text: "لك";
    };
    readonly 'debt.againstYou': {
        readonly kind: "badge";
        readonly text: "عليك";
    };
    readonly 'debt.dueOn': {
        readonly kind: "help";
        readonly text: "يستحق {date}";
    };
    readonly 'debt.overdue': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    readonly 'debt.settled': {
        readonly kind: "badge";
        readonly text: "سُدّد";
    };
    readonly 'balance.withYouNow': {
        readonly kind: "badge";
        readonly text: "الرصيد المتاح";
    };
    readonly 'balance.inFundsCounted': {
        readonly kind: "caption";
        readonly text: "في {counted} صناديق";
    };
    readonly 'debt.oneOverdue': {
        readonly kind: "badge";
        readonly text: "مبلغ متأخر واحد";
    };
    readonly 'metric.weekIn': {
        readonly kind: "title";
        readonly text: "الوارد هذا الأسبوع";
    };
    readonly 'payment.paid': {
        readonly kind: "badge";
        readonly text: "المدفوع";
    };
    readonly 'payment.remaining': {
        readonly kind: "badge";
        readonly text: "المتبقي";
    };
    readonly 'sr.listSeparator': {
        readonly kind: "screen-reader";
        readonly text: "، ";
    };
    readonly 'transfer.arrow': {
        readonly kind: "badge";
        readonly text: "←";
    };
    readonly 'sr.transferRoute': {
        readonly kind: "screen-reader";
        readonly text: "من {from} إلى {to}";
    };
    readonly 'transfer.routeTitle': {
        readonly kind: "caption";
        readonly text: "من {from} إلى {to}";
    };
    readonly 'sr.fundHasDraft': {
        readonly kind: "screen-reader";
        readonly text: "يتضمن مسودة";
    };
    readonly 'sr.debtProgress': {
        readonly kind: "screen-reader";
        readonly text: "دُفع {paid} من {total}";
    };
    readonly 'title.funds': {
        readonly kind: "title";
        readonly text: "الصناديق";
    };
    readonly 'title.debts': {
        readonly kind: "title";
        readonly text: "الديون";
    };
    readonly 'state.negativeBalance': {
        readonly kind: "badge";
        readonly text: "رصيد سالب";
    };
    readonly 'state.opened': {
        readonly kind: "badge";
        readonly text: "فُتح:";
    };
    readonly 'state.pressed': {
        readonly kind: "badge";
        readonly text: "مرات الضغط:";
    };
    readonly 'lab.h.movementRow': {
        readonly kind: "title";
        readonly text: "صف حركة مالية";
    };
    readonly 'movement.badgeUnsaved': {
        readonly kind: "badge";
        readonly text: "لم يُحفظ";
    };
    readonly 'movement.badgeCancelled': {
        readonly kind: "badge";
        readonly text: "ملغاة";
    };
    readonly 'movement.badgeBelowZero': {
        readonly kind: "badge";
        readonly text: "رصيد سالب";
    };
    readonly 'movement.wasAmount': {
        readonly kind: "screen-reader";
        readonly text: "كان المبلغ";
    };
    readonly 'lab.h.transferRow': {
        readonly kind: "title";
        readonly text: "صف تحويل صندوقين";
    };
    readonly 'lab.h.fundCard': {
        readonly kind: "title";
        readonly text: "بطاقة صندوق ورصيده";
    };
    readonly 'lab.h.debtCard': {
        readonly kind: "title";
        readonly text: "بطاقة دين ودفعاته";
    };
    readonly 'lab.h.debtSummary': {
        readonly kind: "title";
        readonly text: "ملخص الديون";
    };
    readonly 'lab.h.paymentProgress': {
        readonly kind: "title";
        readonly text: "شريط تقدم السداد";
    };
    readonly 'lab.h.financeCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة المالية";
    };
    readonly 'lab.h.actionRow': {
        readonly kind: "title";
        readonly text: "صف الأفعال (P6.1)";
    };
    readonly 'actionRow.ordersPrimary': {
        readonly kind: "button";
        readonly text: "أضف طلباً لليوم";
    };
    readonly 'actionRow.ordersPrimaryThursday': {
        readonly kind: "help";
        readonly text: "أضف طلباً ليوم الخميس";
    };
    readonly 'actionRow.ordersSecondary': {
        readonly kind: "button";
        readonly text: "المنتجات";
    };
    readonly 'actionRow.bookDelivery': {
        readonly kind: "button";
        readonly text: "احجز توصيلاً";
    };
    readonly 'actionRow.driverBalances': {
        readonly kind: "button";
        readonly text: "مبالغ لدى السائقين";
    };
    readonly 'actionRow.ordersGroup': {
        readonly kind: "screen-reader";
        readonly text: "إجراءات الطلبات";
    };
    readonly 'actionRow.deliveryGroup': {
        readonly kind: "screen-reader";
        readonly text: "إجراءات التوصيل";
    };
    readonly 'actionRow.addFull': {
        readonly kind: "screen-reader";
        readonly text: "أضف طلباً ليوم الخميس 24/12/2026";
    };
    readonly 'actionRow.heroPendingYou': {
        readonly kind: "badge";
        readonly text: "بانتظار قرارك";
    };
    readonly 'state.oneButton': {
        readonly kind: "badge";
        readonly text: "زر واحد";
    };
    readonly 'state.twoButtons': {
        readonly kind: "badge";
        readonly text: "زران";
    };
    readonly 'state.withHero': {
        readonly kind: "help";
        readonly text: "مع بطل — الأول tone=anchor";
    };
    readonly 'state.noHero': {
        readonly kind: "help";
        readonly text: "بلا بطل — الأول primary";
    };
    readonly 'state.rowDisabled': {
        readonly kind: "badge";
        readonly text: "الأول معطّل";
    };
    readonly 'order.delivery': {
        readonly kind: "badge";
        readonly text: "التسليم";
    };
    readonly 'order.deliver': {
        readonly kind: "button";
        readonly text: "سلّم الطلب";
    };
    readonly 'order.duration': {
        readonly kind: "badge";
        readonly text: "موعد بمدة";
    };
    readonly 'order.today': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    readonly 'order.tomorrow': {
        readonly kind: "badge";
        readonly text: "غداً";
    };
    readonly 'order.yesterday': {
        readonly kind: "badge";
        readonly text: "أمس";
    };
    readonly 'agenda.noTime': {
        readonly kind: "title";
        readonly text: "بلا وقت";
    };
    readonly 'agenda.emptyDay': {
        readonly kind: "empty";
        readonly text: "لا توجد مواعيد في هذا اليوم.";
    };
    readonly 'agenda.emptyAll': {
        readonly kind: "empty";
        readonly text: "لا توجد مواعيد في هذه الفترة.";
    };
    readonly 'slot.morning': {
        readonly kind: "title";
        readonly text: "صباحاً";
    };
    readonly 'slot.evening': {
        readonly kind: "title";
        readonly text: "مساءً";
    };
    readonly 'slot.empty': {
        readonly kind: "empty";
        readonly text: "لا توجد أوقات متاحة في هذا اليوم.";
    };
    readonly 'minute.one': {
        readonly kind: "badge";
        readonly text: "دقيقة";
    };
    readonly 'minute.few': {
        readonly kind: "badge";
        readonly text: "دقائق";
    };
    readonly 'hour.one': {
        readonly kind: "badge";
        readonly text: "ساعة";
    };
    readonly 'hour.two': {
        readonly kind: "badge";
        readonly text: "ساعتان";
    };
    readonly 'hour.few': {
        readonly kind: "badge";
        readonly text: "ساعات";
    };
    readonly 'sr.weekStripToday': {
        readonly kind: "screen-reader";
        readonly text: "اليوم";
    };
    readonly 'sr.weekStripItems': {
        readonly kind: "screen-reader";
        readonly text: "{counted}";
    };
    readonly 'sr.slotUnavailable': {
        readonly kind: "screen-reader";
        readonly text: "غير متاح";
    };
    readonly 'sr.statusTrackStages': {
        readonly kind: "screen-reader";
        readonly text: "المراحل";
    };
    readonly 'sr.statusTrackStep': {
        readonly kind: "screen-reader";
        readonly text: "المرحلة {n} من {m}";
    };
    readonly 'sr.statusTrackOf': {
        readonly kind: "screen-reader";
        readonly text: "من {m}";
    };
    readonly 'sr.timelineItems': {
        readonly kind: "screen-reader";
        readonly text: "عناصر اليوم بالترتيب";
    };
    readonly 'sr.timelineNow': {
        readonly kind: "screen-reader";
        readonly text: "الآن";
    };
    readonly 'orders.listView': {
        readonly kind: "badge";
        readonly text: "القائمة";
    };
    readonly 'orders.calendarView': {
        readonly kind: "badge";
        readonly text: "التقويم";
    };
    readonly 'orders.all': {
        readonly kind: "badge";
        readonly text: "الكل";
    };
    readonly 'orders.active': {
        readonly kind: "badge";
        readonly text: "الجارية";
    };
    readonly 'orders.log': {
        readonly kind: "badge";
        readonly text: "السجل";
    };
    readonly 'state.selected': {
        readonly kind: "badge";
        readonly text: "المحدد:";
    };
    readonly 'lab.h.orderCard': {
        readonly kind: "title";
        readonly text: "بطاقة طلب";
    };
    readonly 'lab.h.weekStrip': {
        readonly kind: "title";
        readonly text: "شريط أيام الأسبوع";
    };
    readonly 'lab.h.dayTimeline': {
        readonly kind: "title";
        readonly text: "جدول اليوم بالساعات";
    };
    readonly 'lab.h.agendaList': {
        readonly kind: "title";
        readonly text: "قائمة عناصر بالأيام";
    };
    readonly 'lab.h.slotPicker': {
        readonly kind: "title";
        readonly text: "أوقات متاحة للاختيار";
    };
    readonly 'lab.h.ordersCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة الطلبات";
    };
    readonly 'delivery.to': {
        readonly kind: "badge";
        readonly text: "إلى";
    };
    readonly 'delivery.fromWord': {
        readonly kind: "badge";
        readonly text: "من";
    };
    readonly 'delivery.from': {
        readonly kind: "help";
        readonly text: "من {area} · {desc}";
    };
    readonly 'delivery.reviewQuotes': {
        readonly kind: "button";
        readonly text: "راجع العروض";
    };
    readonly 'quote.offerFrom': {
        readonly kind: "screen-reader";
        readonly text: "عرض من {label}";
    };
    readonly 'quote.approved': {
        readonly kind: "screen-reader";
        readonly text: "معتمد";
    };
    readonly 'quote.resultSentence': {
        readonly kind: "help";
        readonly text: "بالقبول يبدأ السائق المهمة.";
    };
    readonly 'quote.accept': {
        readonly kind: "button";
        readonly text: "اقبل العرض";
    };
    readonly 'quote.reject': {
        readonly kind: "button";
        readonly text: "ارفض";
    };
    readonly 'quote.expiry': {
        readonly kind: "help";
        readonly text: "ينتهي {time}";
    };
    readonly 'quote.expiringSoon': {
        readonly kind: "badge";
        readonly text: "ينتهي قريباً";
    };
    readonly 'quote.acceptOutcome': {
        readonly kind: "help";
        readonly text: "بالقبول يبدأ السائق المهمة.";
    };
    readonly 'quote.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوض";
    };
    readonly 'quote.superseded': {
        readonly kind: "badge";
        readonly text: "مستبدل";
    };
    readonly 'quote.expired': {
        readonly kind: "badge";
        readonly text: "انتهى";
    };
    readonly 'issue.title': {
        readonly kind: "title";
        readonly text: "تعذّر التسليم";
    };
    readonly 'issue.reason': {
        readonly kind: "badge";
        readonly text: "السبب";
    };
    readonly 'issue.proposed': {
        readonly kind: "badge";
        readonly text: "الإجراء المقترح";
    };
    readonly 'issue.awaitingOwner': {
        readonly kind: "help";
        readonly text: "بانتظار موافقة المالك";
    };
    readonly 'issue.agreedAt': {
        readonly kind: "help";
        readonly text: "وافقت · {time}";
    };
    readonly 'issue.rejectedAt': {
        readonly kind: "help";
        readonly text: "رفضت · {time}";
    };
    readonly 'contact.call': {
        readonly kind: "button";
        readonly text: "اتصل";
    };
    readonly 'contact.whatsapp': {
        readonly kind: "button";
        readonly text: "واتساب";
    };
    readonly 'contact.marketNote': {
        readonly kind: "help";
        readonly text: "الشراء والتواصل خارج مايكرو.";
    };
    readonly 'contact.copyNumber': {
        readonly kind: "button";
        readonly text: "انسخ رقم {name}";
    };
    readonly 'contact.copied': {
        readonly kind: "help";
        readonly text: "تم النسخ";
    };
    readonly 'contact.callSheetTitle': {
        readonly kind: "title";
        readonly text: "اتصل بـ{name}";
    };
    readonly 'contact.cannotCallHere': {
        readonly kind: "help";
        readonly text: "لا يمكن الاتصال من هذا الجهاز.";
    };
    readonly 'contact.copyNumberAction': {
        readonly kind: "button";
        readonly text: "انسخ الرقم";
    };
    readonly 'contact.callFromDevice': {
        readonly kind: "help";
        readonly text: "اتصل من هاتفك بعد النسخ";
    };
    readonly 'contact.closeSheet': {
        readonly kind: "button";
        readonly text: "أغلق";
    };
    readonly 'contact.a5Number': {
        readonly kind: "help";
        readonly text: "أ5: سطر الرقم مع النسخ";
    };
    readonly 'contact.a5NumberDriver': {
        readonly kind: "help";
        readonly text: "أ5: الرقم عند السائق (56)";
    };
    readonly 'contact.a5Message': {
        readonly kind: "help";
        readonly text: "أ5: رسالة واتساب جاهزة";
    };
    readonly 'contact.a5WaLabel': {
        readonly kind: "help";
        readonly text: "أ5: تسمية واتساب مخصصة";
    };
    readonly 'contact.a5WaLabelValue': {
        readonly kind: "button";
        readonly text: "ذكّره عبر واتساب";
    };
    readonly 'contact.a5CallOnly': {
        readonly kind: "help";
        readonly text: "أ5: الاتصال وحده (قنوات)";
    };
    readonly 'contact.a5NoCall': {
        readonly kind: "help";
        readonly text: "أ5: جهاز لا يتصل — ورقة";
    };
    readonly 'contact.outOfHours': {
        readonly kind: "help";
        readonly text: "خارج ساعات التواصل ({hours})، قد يتأخر الرد.";
    };
    readonly 'contact.dailyLimit': {
        readonly kind: "help";
        readonly text: "تجاوزت حد التواصل اليومي. حاول غداً.";
    };
    readonly 'contact.numberError': {
        readonly kind: "error";
        readonly text: "تعذّر عرض الرقم. حاول مرة أخرى.";
    };
    readonly 'contact.copiedSr': {
        readonly kind: "screen-reader";
        readonly text: "نُسخ الرقم";
    };
    readonly 'contact.m09Sticky': {
        readonly kind: "help";
        readonly text: "M-09: ثابت أسفل الشاشة الفرعية";
    };
    readonly 'contact.a9Primary': {
        readonly kind: "help";
        readonly text: "A9: القناة الممتلئة أولاً";
    };
    readonly 'contact.prefersWhatsapp': {
        readonly kind: "help";
        readonly text: "يفضّل المورد واتساب";
    };
    readonly 'contact.prefersCall': {
        readonly kind: "help";
        readonly text: "يفضّل المورد الاتصال";
    };
    readonly 'contact.a9Status': {
        readonly kind: "help";
        readonly text: "A9: سطر حالة فوق الزرين";
    };
    readonly 'contact.a9NumberBottom': {
        readonly kind: "help";
        readonly text: "A9: سطر الرقم تحت الزرين";
    };
    readonly 'contact.a9Disabled': {
        readonly kind: "help";
        readonly text: "A9: الحد اليومي معطّل";
    };
    readonly 'order.attentionSr': {
        readonly kind: "screen-reader";
        readonly text: "يتطلب إجراءً منك";
    };
    readonly 'order.routeArrow': {
        readonly kind: "screen-reader";
        readonly text: "إلى";
    };
    readonly 'order.a6Route': {
        readonly kind: "help";
        readonly text: "أ6: صف بمسار";
    };
    readonly 'order.a6Attention': {
        readonly kind: "help";
        readonly text: "أ6: مسار + مطلوب منك";
    };
    readonly 'order.a6Full': {
        readonly kind: "help";
        readonly text: "أ6: الصف الكامل (2.2.12)";
    };
    readonly 'rating.groupName': {
        readonly kind: "screen-reader";
        readonly text: "التقييم";
    };
    readonly 'rating.starOf': {
        readonly kind: "screen-reader";
        readonly text: "{value} من 5، {label}";
    };
    readonly 'rating.displayOf': {
        readonly kind: "screen-reader";
        readonly text: "{value} من 5";
    };
    readonly 'rating.w1': {
        readonly kind: "help";
        readonly text: "سيئ جداً";
    };
    readonly 'rating.w2': {
        readonly kind: "help";
        readonly text: "سيئ";
    };
    readonly 'rating.w3': {
        readonly kind: "help";
        readonly text: "مقبول";
    };
    readonly 'rating.w4': {
        readonly kind: "help";
        readonly text: "جيد";
    };
    readonly 'rating.w5': {
        readonly kind: "help";
        readonly text: "ممتاز";
    };
    readonly 'common.comma': {
        readonly kind: "screen-reader";
        readonly text: "،";
    };
    readonly 'rating.a7Title': {
        readonly kind: "title";
        readonly text: "النجوم — التقييم (أ7)";
    };
    readonly 'rating.a7Input': {
        readonly kind: "help";
        readonly text: "أ7: إدخال بلا قيمة";
    };
    readonly 'rating.a7Input2': {
        readonly kind: "help";
        readonly text: "أ7: إدخال قيمة 4";
    };
    readonly 'rating.a7Display': {
        readonly kind: "help";
        readonly text: "أ7: عرض 4";
    };
    readonly 'rating.a7DisplayZero': {
        readonly kind: "help";
        readonly text: "أ7: عرض بلا قيمة";
    };
    readonly 'route.fullDay': {
        readonly kind: "help";
        readonly text: "يوم كامل";
    };
    readonly 'route.srFrom': {
        readonly kind: "screen-reader";
        readonly text: "من:";
    };
    readonly 'route.srTo': {
        readonly kind: "screen-reader";
        readonly text: "إلى:";
    };
    readonly 'route.srBefore': {
        readonly kind: "screen-reader";
        readonly text: "لم يُستلم بعد";
    };
    readonly 'route.srCarrying': {
        readonly kind: "screen-reader";
        readonly text: "مع السائق";
    };
    readonly 'route.srDelivered': {
        readonly kind: "screen-reader";
        readonly text: "سُلِّم";
    };
    readonly 'route.openMaps': {
        readonly kind: "help";
        readonly text: "افتح عنوان {area} في الخرائط";
    };
    readonly 'route.a8Title': {
        readonly kind: "title";
        readonly text: "مسار التوصيل (أ8)";
    };
    readonly 'route.a8Before': {
        readonly kind: "help";
        readonly text: "أ8: قبل الجلب";
    };
    readonly 'route.a8Carrying': {
        readonly kind: "help";
        readonly text: "أ8: مع السائق";
    };
    readonly 'route.a8Problem': {
        readonly kind: "help";
        readonly text: "أ8: تعذّر";
    };
    readonly 'route.a8Delivered': {
        readonly kind: "help";
        readonly text: "أ8: سُلِّم";
    };
    readonly 'route.a8Compact': {
        readonly kind: "help";
        readonly text: "أ8: السطر المضغوط";
    };
    readonly 'route.a8Provinces': {
        readonly kind: "help";
        readonly text: "أ8: المحافظات";
    };
    readonly 'route.a8FullDay': {
        readonly kind: "help";
        readonly text: "أ8: يوم كامل";
    };
    readonly 'route.a8MapsQuery': {
        readonly kind: "help";
        readonly text: "أ8: روابط الخرائط (د1)";
    };
    readonly 'driver.self': {
        readonly kind: "badge";
        readonly text: "أنت";
    };
    readonly 'driver.newDriver': {
        readonly kind: "badge";
        readonly text: "سائق جديد";
    };
    readonly 'driver.fixedRoute': {
        readonly kind: "badge";
        readonly text: "خط ثابت";
    };
    readonly 'driver.favoriteOf': {
        readonly kind: "screen-reader";
        readonly text: "أضف {name} إلى المفضلين";
    };
    readonly 'driver.a9Title': {
        readonly kind: "title";
        readonly text: "بطاقة السائق (أ9)";
    };
    readonly 'driver.a9Normal': {
        readonly kind: "help";
        readonly text: "أ9: سكون (مع مفضل)";
    };
    readonly 'driver.a9New': {
        readonly kind: "help";
        readonly text: "أ9: سائق جديد";
    };
    readonly 'driver.a9Self': {
        readonly kind: "help";
        readonly text: "أ9: أنت";
    };
    readonly 'driver.a9Route': {
        readonly kind: "help";
        readonly text: "أ9: مع إشارة الخط";
    };
    readonly 'driver.a9Preview': {
        readonly kind: "help";
        readonly text: "أ9: معاينة";
    };
    readonly 'driver.a9Fallback': {
        readonly kind: "help";
        readonly text: "أ9: بلا صورة (الحرف)";
    };
    readonly 'driver.a9PhotoFailed': {
        readonly kind: "help";
        readonly text: "أ9: فشل الصورة (الحرف)";
    };
    readonly 'driver.a9Fav': {
        readonly kind: "help";
        readonly text: "أ9: مفضّل محبوب";
    };
    readonly 'driver.a9Guest': {
        readonly kind: "help";
        readonly text: "أ9: زائر (بلا قلب)";
    };
    readonly 'nextAction.region': {
        readonly kind: "screen-reader";
        readonly text: "الخطوة التالية";
    };
    readonly 'nextAction.a10Label': {
        readonly kind: "help";
        readonly text: "أ10: تسمية ت8 — بانتظار قرارك";
    };
    readonly 'nextAction.a10Title': {
        readonly kind: "title";
        readonly text: "الخطوة التالية (أ10)";
    };
    readonly 'nextAction.a10Confirm': {
        readonly kind: "help";
        readonly text: "أ10: قرار (مؤكد)";
    };
    readonly 'nextAction.a10Suggest': {
        readonly kind: "help";
        readonly text: "أ10: مع اقتراح مفتوح";
    };
    readonly 'nextAction.a10Own': {
        readonly kind: "help";
        readonly text: "أ10: الطرف المقترِح";
    };
    readonly 'nextAction.a10Saving': {
        readonly kind: "help";
        readonly text: "أ10: إرسال وحفظ";
    };
    readonly 'nextAction.a10Skeleton': {
        readonly kind: "help";
        readonly text: "أ10: تحميل";
    };
    readonly 'nextAction.a10NoAsk': {
        readonly kind: "help";
        readonly text: "أ10: بلا مطلوب من هذا الطرف";
    };
    readonly 'nextAction.suggestionRows': {
        readonly kind: "help";
        readonly text: "الحالي · المقترح";
    };
    readonly 'booking.expectedPrice': {
        readonly kind: "badge";
        readonly text: "السعر المتوقع";
    };
    readonly 'booking.driverSetsPrice': {
        readonly kind: "help";
        readonly text: "يحدد السائق السعر";
    };
    readonly 'evidence.title': {
        readonly kind: "title";
        readonly text: "إثبات التسليم";
    };
    readonly 'evidence.takePhoto': {
        readonly kind: "button";
        readonly text: "التقط صورة";
    };
    readonly 'evidence.codeLabel': {
        readonly kind: "help";
        readonly text: "الرمز من المستلم";
    };
    readonly 'evidence.ownerSentence': {
        readonly kind: "help";
        readonly text: "المالك يؤكد التسليم.";
    };
    readonly 'evidence.confirm': {
        readonly kind: "button";
        readonly text: "أكّد التسليم";
    };
    readonly 'evidence.codeError': {
        readonly kind: "error";
        readonly text: "الرمز غير صحيح. تحقق منه مع المستلم.";
    };
    readonly 'evidence.entered': {
        readonly kind: "help";
        readonly text: "أُدخل الرمز ✓";
    };
    readonly 'evidence.retake': {
        readonly kind: "help";
        readonly text: "أعد الالتقاط";
    };
    readonly 'evidence.photoMissing': {
        readonly kind: "help";
        readonly text: "لم تُلتقط بعد";
    };
    readonly 'evidence.photoTaken': {
        readonly kind: "help";
        readonly text: "صورة مُلتقطة";
    };
    readonly 'location.openMaps': {
        readonly kind: "button";
        readonly text: "افتح في الخرائط";
    };
    readonly 'job.priceLabel': {
        readonly kind: "badge";
        readonly text: "سعرك";
    };
    readonly 'job.sendQuote': {
        readonly kind: "button";
        readonly text: "أرسل العرض";
    };
    readonly 'job.cannotDeliver': {
        readonly kind: "button";
        readonly text: "تعذّر التسليم";
    };
    readonly 'job.sendToOwner': {
        readonly kind: "button";
        readonly text: "أرسل إلى المالك";
    };
    readonly 'job.slideDelivered': {
        readonly kind: "button";
        readonly text: "اسحب: تمّ التسليم";
    };
    readonly 'driver.pending': {
        readonly kind: "badge";
        readonly text: "بانتظار الاعتماد";
    };
    readonly 'driver.approved': {
        readonly kind: "badge";
        readonly text: "معتمد";
    };
    readonly 'driver.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوض";
    };
    readonly 'driver.pendingSentence': {
        readonly kind: "help";
        readonly text: "طلبك قيد المراجعة. ستصلك الطلبات بعد الاعتماد.";
    };
    readonly 'sr.contactCall': {
        readonly kind: "screen-reader";
        readonly text: "اتصل بـ{name}";
    };
    readonly 'sr.contactWhatsapp': {
        readonly kind: "screen-reader";
        readonly text: "واتساب {name}، يفتح تطبيقاً آخر";
    };
    readonly 'sr.openMaps': {
        readonly kind: "screen-reader";
        readonly text: "افتح العنوان في الخرائط، يفتح تطبيقاً آخر";
    };
    readonly 'sr.jobTrack': {
        readonly kind: "screen-reader";
        readonly text: "مراحل التوصيل: المرحلة {current} من {total}";
    };
    readonly 'sr.evidenceNotTaken': {
        readonly kind: "screen-reader";
        readonly text: "لم تُلتقط بعد";
    };
    readonly 'sr.evidencePhoto': {
        readonly kind: "screen-reader";
        readonly text: "صورة";
    };
    readonly 'state.assigned': {
        readonly kind: "badge";
        readonly text: "سائق معيّن";
    };
    readonly 'state.decided': {
        readonly kind: "badge";
        readonly text: "تم القرار";
    };
    readonly 'state.awaitingOwner': {
        readonly kind: "badge";
        readonly text: "بانتظار المالك";
    };
    readonly 'state.driverBlocked': {
        readonly kind: "badge";
        readonly text: "تعذّر";
    };
    readonly 'state.driverActive': {
        readonly kind: "badge";
        readonly text: "قيد التنفيذ";
    };
    readonly 'state.driver': {
        readonly kind: "badge";
        readonly text: "السائق";
    };
    readonly 'state.stage': {
        readonly kind: "badge";
        readonly text: "المرحلة";
    };
    readonly 'visitor.locked': {
        readonly kind: "badge";
        readonly text: "زائر";
    };
    readonly 'delivery.requests': {
        readonly kind: "badge";
        readonly text: "الطلبات";
    };
    readonly 'delivery.drivers': {
        readonly kind: "badge";
        readonly text: "السائقون";
    };
    readonly 'delivery.myBookings': {
        readonly kind: "badge";
        readonly text: "حجوزاتي";
    };
    readonly 'delivery.bookingDetail': {
        readonly kind: "badge";
        readonly text: "تفاصيل الحجز";
    };
    readonly 'delivery.fFrom': {
        readonly kind: "button";
        readonly text: "من: أي محافظة";
    };
    readonly 'delivery.fTo': {
        readonly kind: "button";
        readonly text: "إلى: أي محافظة";
    };
    readonly 'delivery.fToday': {
        readonly kind: "button";
        readonly text: "اليوم: أي يوم";
    };
    readonly 'delivery.fCar': {
        readonly kind: "button";
        readonly text: "السيارة: أي نوع";
    };
    readonly 'delivery.fFavorites': {
        readonly kind: "badge";
        readonly text: "المفضلون";
    };
    readonly 'delivery.resultCount': {
        readonly kind: "help";
        readonly text: "12 سائقاً";
    };
    readonly 'delivery.priceChange': {
        readonly kind: "badge";
        readonly text: "سعر جديد";
    };
    readonly 'delivery.arrived': {
        readonly kind: "badge";
        readonly text: "وصل";
    };
    readonly 'delivery.approve': {
        readonly kind: "button";
        readonly text: "وافق";
    };
    readonly 'delivery.allFine': {
        readonly kind: "button";
        readonly text: "لا توجد مشكلة";
    };
    readonly 'delivery.upcoming': {
        readonly kind: "title";
        readonly text: "القادمة";
    };
    readonly 'delivery.stConfirmed': {
        readonly kind: "badge";
        readonly text: "مؤكد";
    };
    readonly 'delivery.stAwaiting': {
        readonly kind: "badge";
        readonly text: "بانتظار السائق";
    };
    readonly 'delivery.deadlineLine': {
        readonly kind: "help";
        readonly text: "ينتهي الرد بعد ساعتين";
    };
    readonly 'delivery.waMessage': {
        readonly kind: "help";
        readonly text: "مرحباً عمر، سؤال عن الطلب 20931";
    };
    readonly 'delivery.plateLabel': {
        readonly kind: "badge";
        readonly text: "اللوحة 23-4567";
    };
    readonly 'delivery.plateHint': {
        readonly kind: "help";
        readonly text: "تأكد منها قبل تسليم الغرض.";
    };
    readonly 'delivery.orderType': {
        readonly kind: "badge";
        readonly text: "توصيل";
    };
    readonly 'delivery.pickupAt': {
        readonly kind: "help";
        readonly text: "الجلب";
    };
    readonly 'delivery.arriveBy': {
        readonly kind: "help";
        readonly text: "الوصول";
    };
    readonly 'delivery.loadLabel': {
        readonly kind: "help";
        readonly text: "الحمولة";
    };
    readonly 'delivery.driverView': {
        readonly kind: "badge";
        readonly text: "وضع السائق";
    };
    readonly 'lab.h.statusTrack': {
        readonly kind: "title";
        readonly text: "مسار الحالة";
    };
    readonly 'lab.h.contactBar': {
        readonly kind: "title";
        readonly text: "اتصال وواتساب";
    };
    readonly 'lab.h.driverApprovalStatus': {
        readonly kind: "title";
        readonly text: "حالة اعتماد السائق";
    };
    readonly 'lab.h.deliveryCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة التوصيل";
    };
    readonly 'listing.perUnit': {
        readonly kind: "badge";
        readonly text: "/ {unit}";
    };
    readonly 'listing.from': {
        readonly kind: "badge";
        readonly text: "من";
    };
    readonly 'listing.unavailable': {
        readonly kind: "badge";
        readonly text: "غير متوفر";
    };
    readonly 'listing.byRequest': {
        readonly kind: "badge";
        readonly text: "بالطلب";
    };
    readonly 'tier.from': {
        readonly kind: "badge";
        readonly text: "من";
    };
    readonly 'tier.to': {
        readonly kind: "badge";
        readonly text: "إلى";
    };
    readonly 'tier.andAbove': {
        readonly kind: "badge";
        readonly text: "فما فوق";
    };
    readonly 'tier.tableName': {
        readonly kind: "title";
        readonly text: "شرائح السعر";
    };
    readonly 'tier.quantity': {
        readonly kind: "badge";
        readonly text: "الكمية";
    };
    readonly 'tier.unitPrice': {
        readonly kind: "badge";
        readonly text: "سعر الوحدة";
    };
    readonly 'tier.fromQty': {
        readonly kind: "title";
        readonly text: "من {n} {unit}";
    };
    readonly 'tier.yours': {
        readonly kind: "badge";
        readonly text: "كميتك";
    };
    readonly 'tier.highlightSr': {
        readonly kind: "screen-reader";
        readonly text: "الشريحة المطابقة لكميتك";
    };
    readonly 'supplier.oneOffer': {
        readonly kind: "badge";
        readonly text: "عرض واحد";
    };
    readonly 'supplier.twoOffers': {
        readonly kind: "badge";
        readonly text: "عرضان";
    };
    readonly 'supplier.offers': {
        readonly kind: "badge";
        readonly text: "{n} عروض";
    };
    readonly 'supplier.offersMany': {
        readonly kind: "badge";
        readonly text: "{n} عرضاً";
    };
    readonly 'supplier.verified': {
        readonly kind: "badge";
        readonly text: "موثّق";
    };
    readonly 'searchFilters.showListings': {
        readonly kind: "button";
        readonly text: "اعرض {count}";
    };
    readonly 'searchFilters.sortLatest': {
        readonly kind: "button";
        readonly text: "الأحدث";
    };
    readonly 'searchFilters.groupType': {
        readonly kind: "title";
        readonly text: "النوع";
    };
    readonly 'searchFilters.groupPlace': {
        readonly kind: "title";
        readonly text: "المكان";
    };
    readonly 'searchFilters.groupPrice': {
        readonly kind: "title";
        readonly text: "السعر بالدينار";
    };
    readonly 'searchFilters.groupPayment': {
        readonly kind: "title";
        readonly text: "طرق الدفع";
    };
    readonly 'searchFilters.groupPosted': {
        readonly kind: "title";
        readonly text: "وقت النشر";
    };
    readonly 'searchFilters.groupPricing': {
        readonly kind: "title";
        readonly text: "التسعير";
    };
    readonly 'searchFilters.groupCondition': {
        readonly kind: "title";
        readonly text: "الحالة والتوفر";
    };
    readonly 'searchFilters.city': {
        readonly kind: "caption";
        readonly text: "المدينة";
    };
    readonly 'searchFilters.deliversTo': {
        readonly kind: "caption";
        readonly text: "يوصّل إلى";
    };
    readonly 'searchFilters.verifiedOnly': {
        readonly kind: "title";
        readonly text: "موثّق فقط";
    };
    readonly 'searchFilters.madeInJordan': {
        readonly kind: "title";
        readonly text: "صنع في الأردن";
    };
    readonly 'searchFilters.quickCity': {
        readonly kind: "option";
        readonly text: "في عمان";
    };
    readonly 'searchFilters.quickUnder10': {
        readonly kind: "badge";
        readonly text: "أقل من 10 د";
    };
    readonly 'searchFilters.quickWeek': {
        readonly kind: "option";
        readonly text: "آخر أسبوع";
    };
    readonly 'searchFilters.quickVerified': {
        readonly kind: "option";
        readonly text: "موثّق";
    };
    readonly 'searchFilters.quickJordan': {
        readonly kind: "option";
        readonly text: "صنع في الأردن";
    };
    readonly 'searchFilters.noResultMarket': {
        readonly kind: "help";
        readonly text: "لا إعلان بهذا التحديد. السبب: «أقل من 10 د»";
    };
    readonly 'searchFilters.removeCauseMarket': {
        readonly kind: "button";
        readonly text: "أزل «أقل من 10 د»";
    };
    readonly 'searchFilters.typeCartons': {
        readonly kind: "option";
        readonly text: "كراتين";
    };
    readonly 'searchFilters.typeBags': {
        readonly kind: "option";
        readonly text: "أكياس وعلب";
    };
    readonly 'searchFilters.typeRolls': {
        readonly kind: "option";
        readonly text: "لُفّ وملفّات";
    };
    readonly 'searchFilters.payCash': {
        readonly kind: "option";
        readonly text: "كاش";
    };
    readonly 'searchFilters.payCliq': {
        readonly kind: "option";
        readonly text: "CliQ أو تحويل";
    };
    readonly 'searchFilters.payLater': {
        readonly kind: "option";
        readonly text: "آجل";
    };
    readonly 'searchFilters.payCheque': {
        readonly kind: "option";
        readonly text: "شيكات";
    };
    readonly 'searchFilters.postedDay': {
        readonly kind: "option";
        readonly text: "آخر 24 ساعة";
    };
    readonly 'searchFilters.postedWeek': {
        readonly kind: "option";
        readonly text: "آخر أسبوع";
    };
    readonly 'searchFilters.postedMonth': {
        readonly kind: "option";
        readonly text: "آخر شهر";
    };
    readonly 'searchFilters.pricingFixed': {
        readonly kind: "option";
        readonly text: "سعر ثابت";
    };
    readonly 'searchFilters.pricingTiers': {
        readonly kind: "option";
        readonly text: "حسب الكمية";
    };
    readonly 'searchFilters.pricingFrom': {
        readonly kind: "option";
        readonly text: "يبدأ من";
    };
    readonly 'searchFilters.pricingRequest': {
        readonly kind: "option";
        readonly text: "السعر عند التواصل";
    };
    readonly 'searchFilters.condNew': {
        readonly kind: "option";
        readonly text: "جديد";
    };
    readonly 'searchFilters.condUsed': {
        readonly kind: "option";
        readonly text: "مستعمل";
    };
    readonly 'searchFilters.condAvailable': {
        readonly kind: "option";
        readonly text: "متوفر";
    };
    readonly 'searchFilters.condOnDemand': {
        readonly kind: "option";
        readonly text: "حسب الطلب";
    };
    readonly 'gallery.imageOf': {
        readonly kind: "screen-reader";
        readonly text: "صورة {current} من {total}";
    };
    readonly 'gallery.prev': {
        readonly kind: "screen-reader";
        readonly text: "السابق";
    };
    readonly 'gallery.next': {
        readonly kind: "screen-reader";
        readonly text: "التالي";
    };
    readonly 'gallery.close': {
        readonly kind: "screen-reader";
        readonly text: "أغلق الصور";
    };
    readonly 'gallery.zoomIn': {
        readonly kind: "screen-reader";
        readonly text: "كبّر";
    };
    readonly 'gallery.zoomOut': {
        readonly kind: "screen-reader";
        readonly text: "صغّر";
    };
    readonly 'gallery.loadFailed': {
        readonly kind: "error";
        readonly text: "تعذّر تحميل الصورة.";
    };
    readonly 'report.title': {
        readonly kind: "title";
        readonly text: "أبلغ عن العرض";
    };
    readonly 'report.details': {
        readonly kind: "badge";
        readonly text: "تفاصيل";
    };
    readonly 'report.detailsOptional': {
        readonly kind: "help";
        readonly text: "اختياري";
    };
    readonly 'report.detailsRequired': {
        readonly kind: "error";
        readonly text: "اكتب تفاصيل السبب.";
    };
    readonly 'report.send': {
        readonly kind: "button";
        readonly text: "أرسل البلاغ";
    };
    readonly 'report.chooseReason': {
        readonly kind: "error";
        readonly text: "اختر سبب البلاغ";
    };
    readonly 'report.sent': {
        readonly kind: "success";
        readonly text: "أُرسل البلاغ";
    };
    readonly 'editor.photos': {
        readonly kind: "badge";
        readonly text: "الصور";
    };
    readonly 'editor.listingName': {
        readonly kind: "badge";
        readonly text: "اسم العرض";
    };
    readonly 'editor.unit': {
        readonly kind: "badge";
        readonly text: "العبوة";
    };
    readonly 'editor.singlePrice': {
        readonly kind: "badge";
        readonly text: "سعر واحد";
    };
    readonly 'editor.tiers': {
        readonly kind: "badge";
        readonly text: "شرائح";
    };
    readonly 'editor.pricePerUnit': {
        readonly kind: "badge";
        readonly text: "السعر للعبوة";
    };
    readonly 'editor.sendReview': {
        readonly kind: "button";
        readonly text: "أرسل للمراجعة";
    };
    readonly 'editor.sendEdit': {
        readonly kind: "button";
        readonly text: "أرسل التعديل";
    };
    readonly 'editor.editTitle': {
        readonly kind: "title";
        readonly text: "عدّل العرض";
    };
    readonly 'editor.newTitle': {
        readonly kind: "title";
        readonly text: "عرض جديد";
    };
    readonly 'editor.unitHint': {
        readonly kind: "placeholder";
        readonly text: "كرتونة 12 قطعة";
    };
    readonly 'editor.priceMode': {
        readonly kind: "badge";
        readonly text: "السعر";
    };
    readonly 'editor.available': {
        readonly kind: "badge";
        readonly text: "متوفر";
    };
    readonly 'editor.description': {
        readonly kind: "badge";
        readonly text: "الوصف";
    };
    readonly 'editor.nameRequired': {
        readonly kind: "error";
        readonly text: "أدخل اسم العرض.";
    };
    readonly 'editor.unitRequired': {
        readonly kind: "error";
        readonly text: "أدخل العبوة.";
    };
    readonly 'editor.priceRequired': {
        readonly kind: "error";
        readonly text: "أدخل السعر.";
    };
    readonly 'editor.photoRequired': {
        readonly kind: "error";
        readonly text: "أضف صورة واحدة على الأقل.";
    };
    readonly 'listing.reviewPending': {
        readonly kind: "badge";
        readonly text: "قيد المراجعة";
    };
    readonly 'listing.approved': {
        readonly kind: "badge";
        readonly text: "معتمد";
    };
    readonly 'listing.rejected': {
        readonly kind: "badge";
        readonly text: "مرفوض";
    };
    readonly 'listing.editPending': {
        readonly kind: "help";
        readonly text: "تعديل قيد المراجعة";
    };
    readonly 'listing.editRejected': {
        readonly kind: "badge";
        readonly text: "رُفض التعديل";
    };
    readonly 'listing.priceOnRequest': {
        readonly kind: "help";
        readonly text: "السعر عند التواصل";
    };
    readonly 'listing.staleHint': {
        readonly kind: "help";
        readonly text: "قد لا يكون محدّثاً";
    };
    readonly 'listing.noLonger': {
        readonly kind: "help";
        readonly text: "لم يعد متاحاً";
    };
    readonly 'listing.unavailablePrice': {
        readonly kind: "help";
        readonly text: "غير متاح";
    };
    readonly 'lab.h.placeLine': {
        readonly kind: "title";
        readonly text: "سطر المكان";
    };
    readonly 'sellerLine.title': {
        readonly kind: "title";
        readonly text: "تبيع بالجملة؟";
    };
    readonly 'sellerLine.body': {
        readonly kind: "help";
        readonly text: "أضف إعلانك، ويصلك أصحاب المشاريع";
    };
    readonly 'lab.h.sellerLine': {
        readonly kind: "title";
        readonly text: "سطر البائع";
    };
    readonly 'lab.h.listingHeader': {
        readonly kind: "title";
        readonly text: "رأس تفاصيل الإعلان";
    };
    readonly 'lab.h.resultLine': {
        readonly kind: "title";
        readonly text: "سطر النتائج";
    };
    readonly 'listing.remove': {
        readonly kind: "button";
        readonly text: "أزل";
    };
    readonly 'listing.saveOf': {
        readonly kind: "screen-reader";
        readonly text: "احفظ الإعلان، {name}";
    };
    readonly 'listing.verifiedWord': {
        readonly kind: "screen-reader";
        readonly text: "موثّق";
    };
    readonly 'listing.deliversWord': {
        readonly kind: "screen-reader";
        readonly text: "توصيل متاح";
    };
    readonly 'sr.galleryRegion': {
        readonly kind: "screen-reader";
        readonly text: "معرض";
    };
    readonly 'sr.tierTable': {
        readonly kind: "screen-reader";
        readonly text: "شرائح السعر";
    };
    readonly 'lab.h.listingCard': {
        readonly kind: "title";
        readonly text: "بطاقة عرض";
    };
    readonly 'lab.h.gallery': {
        readonly kind: "title";
        readonly text: "صور العرض والعارض";
    };
    readonly 'lab.gallery.review': {
        readonly kind: "help";
        readonly text: "أدمون: مراجعة الصور — كلها معاً، برقمها وبزر الرفض";
    };
    readonly 'lab.stepList.keys': {
        readonly kind: "help";
        readonly text: "R3/8: خطوات التنزيل — أيقونة الطرف والفاصل بين السطور";
    };
    readonly 'lab.actionBar.choices': {
        readonly kind: "help";
        readonly text: "MICRO-ADMIN: شريط القرار — choices وplacement=\"pane\" وguardKey";
    };
    readonly 'lab.reviewQueueItem.admin': {
        readonly kind: "help";
        readonly text: "MICRO-ADMIN: العمر المتجاوز (ageTone=\"problem\") والعنصر المفتوح (selected)";
    };
    readonly 'lab.startCard.tiles': {
        readonly kind: "help";
        readonly text: "tile (J07) — بطاقات أول يوم برسوم النموذج";
    };
    readonly 'lab.stepList.lg': {
        readonly kind: "help";
        readonly text: "size=\"lg\" — خطوات رحلة الدخول (J04/J16)";
    };
    readonly 'lab.inlineBanner.sm': {
        readonly kind: "help";
        readonly text: "size=\"sm\" — الشريط المدمج في تدفق الصفحة (J13/J14/J15)";
    };
    readonly 'lab.quantityStepper.lg': {
        readonly kind: "help";
        readonly text: "size=\"lg\" — عدّاد تفاصيل الإعلان (S12)";
    };
    readonly 'lab.h.priceTierTable': {
        readonly kind: "title";
        readonly text: "جدول شرائح السعر";
    };
    readonly 'lab.h.supplierHeader': {
        readonly kind: "title";
        readonly text: "رأس صفحة المورد";
    };
    readonly 'lab.h.reportSheet': {
        readonly kind: "title";
        readonly text: "ورقة الإبلاغ";
    };
    readonly 'lab.h.listingStatusBadge': {
        readonly kind: "title";
        readonly text: "شارة حالة العرض";
    };
    readonly 'lab.h.marketCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة السوق";
    };
    readonly 'lab.h.categoriesGrid': {
        readonly kind: "title";
        readonly text: "شبكة الأقسام (M-01)";
    };
    readonly 'market.categoriesGrid': {
        readonly kind: "help";
        readonly text: "صفّان من 4، و«المزيد» رابط";
    };
    readonly 'market.categoriesGridRow1': {
        readonly kind: "help";
        readonly text: "الافتراضي صف واحد (العمليات)";
    };
    readonly 'market.categoriesGroup': {
        readonly kind: "screen-reader";
        readonly text: "الأقسام";
    };
    readonly 'lab.h.marketCard': {
        readonly kind: "title";
        readonly text: "بطاقة السوق (2.1.1)";
    };
    readonly 'market.marketCard': {
        readonly kind: "help";
        readonly text: "المربعة بخياراتها وزر الحفظ الحي";
    };
    readonly 'market.miniRail': {
        readonly kind: "help";
        readonly text: "البطاقة المصغرة (شاهدتها مؤخراً)";
    };
    readonly 'lab.h.marketTierBuilder': {
        readonly kind: "title";
        readonly text: "باني الشرائح (2.1.11)";
    };
    readonly 'market.tierFromModel': {
        readonly kind: "help";
        readonly text: "نموذج «من كمية» بحدود السوق (2 و6)";
    };
    readonly 'market.tierMinOrder': {
        readonly kind: "badge";
        readonly text: "الحد الأدنى للطلب";
    };
    readonly 'market.tierCount': {
        readonly kind: "badge";
        readonly text: "الشرائح:";
    };
    readonly 'lab.h.m09': {
        readonly kind: "title";
        readonly text: "تفاصيل الإعلان (M-09)";
    };
    readonly 'market.m09Hint': {
        readonly kind: "sentence";
        readonly text: "الشريط الفرعي بـmore†، والمعرض تحت الشريط، والحفظ وحده فوق الصورة، واللاصق بلا TabBar";
    };
    readonly 'market.detailTitle': {
        readonly kind: "title";
        readonly text: "تفاصيل الإعلان";
    };
    readonly 'market.moreOptions': {
        readonly kind: "title";
        readonly text: "خيارات الإعلان";
    };
    readonly 'market.share': {
        readonly kind: "button";
        readonly text: "شارك";
    };
    readonly 'market.reportListing': {
        readonly kind: "button";
        readonly text: "أبلغ عن الإعلان";
    };
    readonly 'market.shared': {
        readonly kind: "success";
        readonly text: "نُسخ الرابط";
    };
    readonly 'market.reported': {
        readonly kind: "success";
        readonly text: "أبلغت عن هذا الإعلان.";
    };
    readonly 'market.dealInfo': {
        readonly kind: "title";
        readonly text: "معلومات التعامل";
    };
    readonly 'market.quantityLabel': {
        readonly kind: "title";
        readonly text: "الكمية ({unit})";
    };
    readonly 'market.estimate': {
        readonly kind: "help";
        readonly text: "القيمة التقديرية:";
    };
    readonly 'market.nonBinding': {
        readonly kind: "sentence";
        readonly text: "تقدير غير ملزم، السعر النهائي يُتفق عليه مع المورد.";
    };
    readonly 'market.similar': {
        readonly kind: "title";
        readonly text: "إعلانات مشابهة";
    };
    readonly 'market.bridgeNote': {
        readonly kind: "sentence";
        readonly text: "مايكرو يربطك بالمورد فقط، ولا يتدخل في الاتفاق أو الدفع.";
    };
    readonly 'market.showMore': {
        readonly kind: "button";
        readonly text: "عرض المزيد";
    };
    readonly 'market.showLess': {
        readonly kind: "button";
        readonly text: "عرض أقل";
    };
    readonly 'market.saveToggled': {
        readonly kind: "screen-reader";
        readonly text: "محفوظ";
    };
    readonly 'review.newListing': {
        readonly kind: "badge";
        readonly text: "عرض جديد";
    };
    readonly 'review.editListing': {
        readonly kind: "badge";
        readonly text: "تعديل عرض";
    };
    readonly 'review.newDriver': {
        readonly kind: "badge";
        readonly text: "سائق جديد";
    };
    readonly 'review.report': {
        readonly kind: "badge";
        readonly text: "بلاغ";
    };
    readonly 'review.sinceAgo': {
        readonly kind: "help";
        readonly text: "منذ {duration}";
    };
    readonly 'review.emptyQueue': {
        readonly kind: "empty";
        readonly text: "لا توجد عناصر بانتظار المراجعة.";
    };
    readonly 'review.emptyReports': {
        readonly kind: "empty";
        readonly text: "لا توجد بلاغات.";
    };
    readonly 'review.beforeApprove': {
        readonly kind: "title";
        readonly text: "بنود التحقق";
    };
    readonly 'review.firstListing': {
        readonly kind: "badge";
        readonly text: "أول عرض";
    };
    readonly 'review.verificationCall': {
        readonly kind: "help";
        readonly text: "أجريت اتصال التحقق مع المورد";
    };
    readonly 'review.tickAllFirst': {
        readonly kind: "help";
        readonly text: "حدّد جميع البنود أولاً.";
    };
    readonly 'review.decisionReason': {
        readonly kind: "badge";
        readonly text: "سبب القرار";
    };
    readonly 'review.approve': {
        readonly kind: "button";
        readonly text: "اعتمد العرض";
    };
    readonly 'review.reject': {
        readonly kind: "button";
        readonly text: "ارفض العرض";
    };
    readonly 'review.sendRejection': {
        readonly kind: "button";
        readonly text: "أرسل الرفض";
    };
    readonly 'review.approvedToast': {
        readonly kind: "success";
        readonly text: "اعتُمد العرض";
    };
    readonly 'review.rejectedToast': {
        readonly kind: "success";
        readonly text: "رُفض العرض";
    };
    readonly 'review.writeReason': {
        readonly kind: "error";
        readonly text: "اكتب سبب القرار.";
    };
    readonly 'reportItem.one': {
        readonly kind: "badge";
        readonly text: "بلاغ";
    };
    readonly 'reportItem.two': {
        readonly kind: "badge";
        readonly text: "بلاغان";
    };
    readonly 'reportItem.few': {
        readonly kind: "badge";
        readonly text: "{count} بلاغات";
    };
    readonly 'driverReview.approve': {
        readonly kind: "button";
        readonly text: "اعتمد السائق";
    };
    readonly 'driverReview.reject': {
        readonly kind: "button";
        readonly text: "ارفض";
    };
    readonly 'driverReview.approvedToast': {
        readonly kind: "success";
        readonly text: "اعتُمد السائق";
    };
    readonly 'driverReview.attachments': {
        readonly kind: "title";
        readonly text: "المرفقات";
    };
    readonly 'sr.unread': {
        readonly kind: "screen-reader";
        readonly text: "غير مقروء";
    };
    readonly 'sr.reviewItems': {
        readonly kind: "screen-reader";
        readonly text: "{count} بنود، حُدّد منها {ticked}";
    };
    readonly 'lab.h.reviewQueueItem': {
        readonly kind: "title";
        readonly text: "صف طابور المراجعة";
    };
    readonly 'lab.h.decisionCard': {
        readonly kind: "title";
        readonly text: "ورقة قرار الاعتماد";
    };
    readonly 'lab.h.driverApprovalCard': {
        readonly kind: "title";
        readonly text: "ورقة اعتماد سائق";
    };
    readonly 'lab.h.reportItem': {
        readonly kind: "title";
        readonly text: "صف عرض مبلَّغاً";
    };
    readonly 'lab.h.reviewCompose': {
        readonly kind: "title";
        readonly text: "تركيب شاشة المراجعة";
    };
    readonly 'ask.title': {
        readonly kind: "title";
        readonly text: "اسأل مايكرو";
    };
    readonly 'ask.askMicro': {
        readonly kind: "screen-reader";
        readonly text: "اكتب سؤالك لمايكرو";
    };
    readonly 'ask.contextPrefix': {
        readonly kind: "help";
        readonly text: "تسأل عن: {context}";
    };
    readonly 'ask.you': {
        readonly kind: "screen-reader";
        readonly text: "أنت:";
    };
    readonly 'ask.notSent': {
        readonly kind: "error";
        readonly text: "لم يُرسل";
    };
    readonly 'ask.resend': {
        readonly kind: "button";
        readonly text: "أعد الإرسال";
    };
    readonly 'ask.microPrefix': {
        readonly kind: "screen-reader";
        readonly text: "مايكرو:";
    };
    readonly 'ask.incomplete': {
        readonly kind: "error";
        readonly text: "لم يكتمل الجواب.";
    };
    readonly 'ask.retry': {
        readonly kind: "button";
        readonly text: "أعد المحاولة";
    };
    readonly 'ask.howCalculated': {
        readonly kind: "button";
        readonly text: "كيف حُسب؟";
    };
    readonly 'ask.numberSource': {
        readonly kind: "title";
        readonly text: "كيف حُسب الرقم";
    };
    readonly 'ask.opinion': {
        readonly kind: "title";
        readonly text: "رأي المساعد الذكي";
    };
    readonly 'ask.explainWorking': {
        readonly kind: "help";
        readonly text: "جارٍ إعداد الشرح…";
    };
    readonly 'ask.explainLate': {
        readonly kind: "help";
        readonly text: "ما زال الشرح قيد الإعداد…";
    };
    readonly 'ask.explainFailed': {
        readonly kind: "error";
        readonly text: "تعذّر إعداد الشرح، والرقم أعلاه لا يتأثر.";
    };
    readonly 'ask.operations': {
        readonly kind: "title";
        readonly text: "العمليات";
    };
    readonly 'ask.operationsCount': {
        readonly kind: "title";
        readonly text: "العمليات ({count})";
    };
    readonly 'ask.showAll': {
        readonly kind: "button";
        readonly text: "عرض الكل";
    };
    readonly 'ask.mayMiss': {
        readonly kind: "title";
        readonly text: "ما قد ينقص";
    };
    readonly 'ask.navStatus': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {status}";
    };
    readonly 'ask.assistant.title': {
        readonly kind: "title";
        readonly text: "إذن المساعد الذكي";
    };
    readonly 'ask.assistant.returned': {
        readonly kind: "sentence";
        readonly text: "وافقت سابقاً على إرسال السؤال وحده. صارت أرقام مشروعك تُرسل معه، فنطلب إذنك من جديد.";
    };
    readonly 'ask.assistant.sentQuestion': {
        readonly kind: "help";
        readonly text: "سؤالك";
    };
    readonly 'ask.assistant.sentNumbers': {
        readonly kind: "help";
        readonly text: "ما يحتاجه السؤال من أرقام مشروعك وطلباتك";
    };
    readonly 'ask.assistant.sentNotes': {
        readonly kind: "help";
        readonly text: "ملاحظاتك، حين يحتاجها السؤال";
    };
    readonly 'ask.assistant.sentNotesLine': {
        readonly kind: "sentence";
        readonly text: "قد يبقى فيها ما كتبته بنفسك، مثل اسم غير مسجّل.";
    };
    readonly 'ask.assistant.sentMemory': {
        readonly kind: "help";
        readonly text: "ما طلبت من المساعد أن يتذكّره";
    };
    readonly 'ask.assistant.sentVoice': {
        readonly kind: "help";
        readonly text: "تسجيلك الصوتي، ليصير نصاً";
    };
    readonly 'ask.assistant.keptNames': {
        readonly kind: "help";
        readonly text: "أسماء الزبائن والموردين المسجّلة";
    };
    readonly 'ask.assistant.keptNamesLine': {
        readonly kind: "help";
        readonly text: "يُرسل رمز بدل كل اسم، مثل «زبون 1».";
    };
    readonly 'ask.assistant.keptPhones': {
        readonly kind: "help";
        readonly text: "أرقام الهواتف";
    };
    readonly 'ask.assistant.keptPhonesLine': {
        readonly kind: "help";
        readonly text: "تُحذف قبل الإرسال.";
    };
    readonly 'ask.assistant.note': {
        readonly kind: "sentence";
        readonly text: "المساعد الذكي خدمة خارج مايكرو. توقفه متى شئت من «الخصوصية».";
    };
    readonly 'ask.assistant.agree': {
        readonly kind: "button";
        readonly text: "أوافق";
    };
    readonly 'ask.assistant.refuse': {
        readonly kind: "button";
        readonly text: "لا أوافق";
    };
    readonly 'ask.remember.title': {
        readonly kind: "title";
        readonly text: "هل أتذكّر هذا؟";
    };
    readonly 'ask.remember.note': {
        readonly kind: "sentence";
        readonly text: "قد يُرسل مع أسئلتك إلى المساعد الذكي. تحذفه متى شئت من الإعدادات.";
    };
    readonly 'ask.remember.project': {
        readonly kind: "sentence";
        readonly text: "يُحفظ لمشروع {name} وحده.";
    };
    readonly 'ask.remember.fullTitle': {
        readonly kind: "title";
        readonly text: "القائمة ممتلئة";
    };
    readonly 'ask.remember.full': {
        readonly kind: "sentence";
        readonly text: "يتذكّر المساعد {count} معلومة لكل مشروع. احذف واحدة لتحفظ هذه.";
    };
    readonly 'ask.remember.open': {
        readonly kind: "button";
        readonly text: "افتح القائمة";
    };
    readonly 'ask.remember.field': {
        readonly kind: "title";
        readonly text: "ما سأتذكّره";
    };
    readonly 'ask.remember.yes': {
        readonly kind: "button";
        readonly text: "نعم";
    };
    readonly 'ask.remember.no': {
        readonly kind: "button";
        readonly text: "لا";
    };
    readonly 'ask.remember.done': {
        readonly kind: "success";
        readonly text: "سأتذكّر هذا";
    };
    readonly 'ask.remember.failed': {
        readonly kind: "error";
        readonly text: "تعذّر الحفظ. حاول مرة أخرى.";
    };
    readonly 'ask.improve.title': {
        readonly kind: "sentence";
        readonly text: "أرسل السؤال لتحسين مايكرو";
    };
    readonly 'ask.improve.note': {
        readonly kind: "sentence";
        readonly text: "يُرسل هذا النص وحده. احذف منه أي اسم أو رقم لا تريد إرساله.";
    };
    readonly 'ask.improve.field': {
        readonly kind: "title";
        readonly text: "النص الذي سيُرسل";
    };
    readonly 'ask.improve.send': {
        readonly kind: "button";
        readonly text: "أرسل النص";
    };
    readonly 'ask.improve.cancel': {
        readonly kind: "button";
        readonly text: "لا ترسل";
    };
    readonly 'ask.improve.done': {
        readonly kind: "success";
        readonly text: "أُرسل السؤال، شكراً لك";
    };
    readonly 'ask.improve.failed': {
        readonly kind: "error";
        readonly text: "تعذّر الإرسال. لم يُرسل شيء.";
    };
    readonly 'ask.limit.one': {
        readonly kind: "help";
        readonly text: "بقي لك اليوم جواب واحد من المساعد الذكي.";
    };
    readonly 'ask.limit.two': {
        readonly kind: "help";
        readonly text: "بقي لك اليوم جوابان من المساعد الذكي.";
    };
    readonly 'ask.limit.few': {
        readonly kind: "help";
        readonly text: "بقي لك اليوم {count} أجوبة من المساعد الذكي.";
    };
    readonly 'ask.limit.over': {
        readonly kind: "help";
        readonly text: "انتهت أجوبة المساعد الذكي لليوم.";
    };
    readonly 'ask.limit.back': {
        readonly kind: "help";
        readonly text: "تعود {time}.";
    };
    readonly 'ask.limit.works': {
        readonly kind: "help";
        readonly text: "الأرقام والبحث والتسجيل تعمل الآن كالمعتاد.";
    };
    readonly 'ask.staleNumber': {
        readonly kind: "help";
        readonly text: "حُسب في {time}";
    };
    readonly 'ask.staleOpinion': {
        readonly kind: "help";
        readonly text: "كُتب في {time}";
    };
    readonly 'ask.reckonNow': {
        readonly kind: "button";
        readonly text: "احسبه الآن";
    };
    readonly 'ask.askAgain': {
        readonly kind: "button";
        readonly text: "اسأل من جديد";
    };
    readonly 'askDraft.previous': {
        readonly kind: "help";
        readonly text: "سجّلت عملية مثلها {time}";
    };
    readonly 'askDraft.recordSecond': {
        readonly kind: "button";
        readonly text: "سجّل عملية ثانية";
    };
    readonly 'ask.fullTable': {
        readonly kind: "button";
        readonly text: "الجدول كاملاً";
    };
    readonly 'ask.gone': {
        readonly kind: "help";
        readonly text: "لم يعد متاحاً";
    };
    readonly 'ask.limitPermission': {
        readonly kind: "help";
        readonly text: "هذا خارج صلاحياتك في هذا المشروع.";
    };
    readonly 'ask.limitData': {
        readonly kind: "help";
        readonly text: "لا تتوفر بيانات كافية للإجابة عن هذا السؤال.";
    };
    readonly 'ask.recordVoice': {
        readonly kind: "screen-reader";
        readonly text: "سجّل صوتاً";
    };
    readonly 'ask.send': {
        readonly kind: "screen-reader";
        readonly text: "أرسل";
    };
    readonly 'ask.close': {
        readonly kind: "button";
        readonly text: "أغلق اسأل مايكرو";
    };
    readonly 'ask.historyTitle': {
        readonly kind: "button";
        readonly text: "المحادثات السابقة";
    };
    readonly 'ask.button_name': {
        readonly kind: "button";
        readonly text: "اسأل مايكرو";
    };
    readonly 'ask.fieldPlaceholder': {
        readonly kind: "placeholder";
        readonly text: "اكتب سؤالك…";
    };
    readonly 'ask.thinkingStill': {
        readonly kind: "help";
        readonly text: "ما زال البحث جارياً…";
    };
    readonly 'ask.jumpLatest': {
        readonly kind: "screen-reader";
        readonly text: "الانتقال إلى آخر المحادثة";
    };
    readonly 'ask.hintNormal': {
        readonly kind: "placeholder";
        readonly text: "اسأل أو اطلب…";
    };
    readonly 'ask.hintQuestion': {
        readonly kind: "placeholder";
        readonly text: "أو اكتب جوابك…";
    };
    readonly 'ask.hintCard': {
        readonly kind: "placeholder";
        readonly text: "أو اكتب ما تريد تغييره…";
    };
    readonly 'ask.amountEntry': {
        readonly kind: "screen-reader";
        readonly text: "أدخل المبلغ";
    };
    readonly 'ask.amountPlaceholder': {
        readonly kind: "placeholder";
        readonly text: "0.000";
    };
    readonly 'ask.backToWriting': {
        readonly kind: "button";
        readonly text: "رجوع إلى الكتابة";
    };
    readonly 'askReplies.group': {
        readonly kind: "screen-reader";
        readonly text: "اختر جوابك";
    };
    readonly 'lab.h.askReplies': {
        readonly kind: "title";
        readonly text: "أزرار جواب مايكرو";
    };
    readonly 'lab.h.askTrial': {
        readonly kind: "title";
        readonly text: "تجربة داخل المحادثة";
    };
    readonly 'lab.h.askConsent': {
        readonly kind: "title";
        readonly text: "إذن المساعد الذكي";
    };
    readonly 'askDraft.badgeUnsaved': {
        readonly kind: "badge";
        readonly text: "لم يُحفظ";
    };
    readonly 'askDraft.badgeSaved': {
        readonly kind: "badge";
        readonly text: "حُفظ";
    };
    readonly 'askDraft.badgeMissing': {
        readonly kind: "badge";
        readonly text: "غير مكتمل";
    };
    readonly 'askDraft.badgeEditing': {
        readonly kind: "badge";
        readonly text: "تعديل";
    };
    readonly 'askDraft.badgeUnknown': {
        readonly kind: "badge";
        readonly text: "غير مؤكد";
    };
    readonly 'askDraft.badgeNotDone': {
        readonly kind: "badge";
        readonly text: "لم يُنفَّذ";
    };
    readonly 'askDraft.confirm': {
        readonly kind: "button";
        readonly text: "تأكيد";
    };
    readonly 'askDraft.confirmAll': {
        readonly kind: "button";
        readonly text: "تأكيد الكل ({count})";
    };
    readonly 'askDraft.completeMissing': {
        readonly kind: "button";
        readonly text: "أكمل البيانات";
    };
    readonly 'askDraft.done': {
        readonly kind: "button";
        readonly text: "تم";
    };
    readonly 'askDraft.saving': {
        readonly kind: "button";
        readonly text: "جارٍ الحفظ…";
    };
    readonly 'askDraft.retryRest': {
        readonly kind: "button";
        readonly text: "أعد محاولة الباقي";
    };
    readonly 'askDraft.verify': {
        readonly kind: "button";
        readonly text: "تحقّق";
    };
    readonly 'askDraft.prepare': {
        readonly kind: "button";
        readonly text: "تجهيز";
    };
    readonly 'askDraft.open': {
        readonly kind: "button";
        readonly text: "فتح";
    };
    readonly 'askDraft.undo': {
        readonly kind: "button";
        readonly text: "تراجع";
    };
    readonly 'askDraft.edit': {
        readonly kind: "button";
        readonly text: "تعديل";
    };
    readonly 'askDraft.cancel': {
        readonly kind: "button";
        readonly text: "إلغاء";
    };
    readonly 'askDraft.back': {
        readonly kind: "button";
        readonly text: "رجوع";
    };
    readonly 'askDraft.undoEdit': {
        readonly kind: "button";
        readonly text: "تراجع عن التعديل";
    };
    readonly 'askDraft.choose': {
        readonly kind: "button";
        readonly text: "اختر";
    };
    readonly 'askDraft.allDetails': {
        readonly kind: "button";
        readonly text: "كل التفاصيل ({count})";
    };
    readonly 'askDraft.allThings': {
        readonly kind: "button";
        readonly text: "كل العناصر ({count})";
    };
    readonly 'askDraft.confirmIt': {
        readonly kind: "help";
        readonly text: "يتطلب التحقق";
    };
    readonly 'askDraft.warningIrreversible': {
        readonly kind: "help";
        readonly text: "لا يمكن التراجع بعد التنفيذ.";
    };
    readonly 'askDraft.unknownLine': {
        readonly kind: "help";
        readonly text: "انقطع الاتصال. جارٍ التحقق من حفظ العملية.";
    };
    readonly 'askDraft.offlineLine': {
        readonly kind: "help";
        readonly text: "لا يوجد اتصال بالإنترنت. ستبقى البطاقة هنا لتؤكدها بعد عودته.";
    };
    readonly 'askDraft.failedLine': {
        readonly kind: "error";
        readonly text: "لم يكتمل الحفظ، ولم تتغير أرقامك.";
    };
    readonly 'askDraft.receiptSaved': {
        readonly kind: "help";
        readonly text: "حُفظ";
    };
    readonly 'askDraft.receiptCancelled': {
        readonly kind: "help";
        readonly text: "أُلغيت العملية، ولم يُحفظ شيء";
    };
    readonly 'askDraft.receiptUndone': {
        readonly kind: "help";
        readonly text: "تم التراجع";
    };
    readonly 'askDraft.receiptHeld': {
        readonly kind: "help";
        readonly text: "لم يُحفظ، بانتظار تأكيدك";
    };
    readonly 'askDraft.receiptExpired': {
        readonly kind: "help";
        readonly text: "انتهت مهلة التأكيد";
    };
    readonly 'ask.stopAnswer': {
        readonly kind: "button";
        readonly text: "أوقف الإجابة";
    };
    readonly 'ask.stateBusy': {
        readonly kind: "badge";
        readonly text: "مايكرو يعمل";
    };
    readonly 'ask.stateScreen': {
        readonly kind: "badge";
        readonly text: "الشاشة الكاملة";
    };
    readonly 'state.offline': {
        readonly kind: "badge";
        readonly text: "بلا اتصال";
    };
    readonly 'ask.offline': {
        readonly kind: "error";
        readonly text: "انقطع الاتصال بالإنترنت.";
    };
    readonly 'ask.thinkingSr': {
        readonly kind: "screen-reader";
        readonly text: "يعمل مايكرو على الجواب";
    };
    readonly 'sr.howCalculated': {
        readonly kind: "screen-reader";
        readonly text: "كيف حُسب {label}";
    };
    readonly 'sr.askAbout': {
        readonly kind: "screen-reader";
        readonly text: "اسأل مايكرو عن {label}";
    };
    readonly 'lab.h.askPanel': {
        readonly kind: "title";
        readonly text: "لوحة المساعد Ask";
    };
    readonly 'lab.h.askContextChip': {
        readonly kind: "title";
        readonly text: "رقاقة سياق السؤال";
    };
    readonly 'lab.h.askContextChipCaption': {
        readonly kind: "title";
        readonly text: "سطران: المشروع والتعليق";
    };
    readonly 'lab.h.askUserMessage': {
        readonly kind: "title";
        readonly text: "رسالة المستخدم";
    };
    readonly 'lab.h.askAnswer': {
        readonly kind: "title";
        readonly text: "جواب مايكرو النصي";
    };
    readonly 'lab.h.askComputedResult': {
        readonly kind: "title";
        readonly text: "رقم محسوب ومصدره";
    };
    readonly 'lab.h.askInlineTable': {
        readonly kind: "title";
        readonly text: "جدول داخل الجواب";
    };
    readonly 'lab.h.askNavResult': {
        readonly kind: "title";
        readonly text: "كائن من الجواب";
    };
    readonly 'lab.h.askDraftCard': {
        readonly kind: "title";
        readonly text: "مسودة من الجواب";
    };
    readonly 'lab.h.askLimit': {
        readonly kind: "title";
        readonly text: "جواب خارج الصلاحيات";
    };
    readonly 'lab.h.askThinking': {
        readonly kind: "title";
        readonly text: "انتظار الجواب";
    };
    readonly 'lab.h.askAboutThis': {
        readonly kind: "title";
        readonly text: "زر اسأل عنه";
    };
    readonly 'lab.h.askCompose': {
        readonly kind: "title";
        readonly text: "تركيب محادثة Ask";
    };
    readonly 'chart.table': {
        readonly kind: "screen-reader";
        readonly text: "جدول";
    };
    readonly 'chart.chart': {
        readonly kind: "screen-reader";
        readonly text: "رسم بياني";
    };
    readonly 'chart.empty': {
        readonly kind: "empty";
        readonly text: "لا توجد بيانات لهذه الفترة.";
    };
    readonly 'chart.thisWeek': {
        readonly kind: "badge";
        readonly text: "هذا الأسبوع";
    };
    readonly 'chart.lastWeek': {
        readonly kind: "badge";
        readonly text: "الأسبوع الماضي";
    };
    readonly 'chart.other': {
        readonly kind: "badge";
        readonly text: "أخرى";
    };
    readonly 'chart.all': {
        readonly kind: "button";
        readonly text: "الكل";
    };
    readonly 'chart.incomplete': {
        readonly kind: "help";
        readonly text: "بيانات غير مكتملة";
    };
    readonly 'chart.previousPeriod': {
        readonly kind: "help";
        readonly text: "الفترة الماضية";
    };
    readonly 'chart.thisPeriod': {
        readonly kind: "help";
        readonly text: "هذه الفترة";
    };
    readonly 'chart.previousShort': {
        readonly kind: "help";
        readonly text: "الماضي";
    };
    readonly 'chart.srPrevious': {
        readonly kind: "screen-reader";
        readonly text: "والفترة الماضية {value}";
    };
    readonly 'chart.incompleteSr': {
        readonly kind: "screen-reader";
        readonly text: "بيانات غير مكتملة";
    };
    readonly 'lab.h.chartCard': {
        readonly kind: "title";
        readonly text: "غلاف الرسم المشترك";
    };
    readonly 'lab.h.chartBars': {
        readonly kind: "title";
        readonly text: "أعمدة مبيعات الأيام";
    };
    readonly 'lab.h.chartNegative': {
        readonly kind: "title";
        readonly text: "أعمدة فيها خسارة";
    };
    readonly 'lab.h.chartRanked': {
        readonly kind: "title";
        readonly text: "أعلى الزبائن بالقيمة";
    };
    readonly 'lab.h.chartLine': {
        readonly kind: "title";
        readonly text: "خط تغير سنة";
    };
    readonly 'lab.h.chartStacked': {
        readonly kind: "title";
        readonly text: "توزيع الخارج بالنسب";
    };
    readonly 'lab.h.chartCompare': {
        readonly kind: "title";
        readonly text: "مقارنة أسبوعين";
    };
    readonly 'lab.h.chartBalance': {
        readonly kind: "title";
        readonly text: "ميزان الدخل والخرج";
    };
    readonly 'lab.h.chartQuad': {
        readonly kind: "title";
        readonly text: "أرقام حول رقم";
    };
    readonly 'lab.h.chartRing': {
        readonly kind: "title";
        readonly text: "حلقة المصاريف";
    };
    readonly 'lab.h.chartTanks': {
        readonly kind: "title";
        readonly text: "نسب الإنجاز";
    };
    readonly 'lab.h.chartsCompose': {
        readonly kind: "title";
        readonly text: "تركيب الرسوم";
    };
    readonly 'manage.unknownBalance': {
        readonly kind: "badge";
        readonly text: "غير معروف";
    };
    readonly 'manage.emptyPeriod': {
        readonly kind: "empty";
        readonly text: "لا توجد بيانات لهذه الفترة.";
    };
    readonly 'manage.srTotal': {
        readonly kind: "screen-reader";
        readonly text: "المجموع";
    };
    readonly 'manage.srExpand': {
        readonly kind: "screen-reader";
        readonly text: "توسيع";
    };
    readonly 'manage.srCollapse': {
        readonly kind: "screen-reader";
        readonly text: "طي";
    };
    readonly 'manage.srHasOrders': {
        readonly kind: "screen-reader";
        readonly text: "يتضمن طلبات";
    };
    readonly 'manage.srPrevWeek': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع السابق";
    };
    readonly 'manage.srNextWeek': {
        readonly kind: "screen-reader";
        readonly text: "الأسبوع التالي";
    };
    readonly 'manage.srMonth': {
        readonly kind: "screen-reader";
        readonly text: "الشهر";
    };
    readonly 'manage.today': {
        readonly kind: "button";
        readonly text: "اليوم";
    };
    readonly 'manage.reversalOf': {
        readonly kind: "help";
        readonly text: "تلغي حركة {date}";
    };
    readonly 'manage.cancelledOn': {
        readonly kind: "badge";
        readonly text: "أُلغيت {date}";
    };
    readonly 'manage.aDeliver': {
        readonly kind: "button";
        readonly text: "تم التسليم";
    };
    readonly 'manage.aCollectNow': {
        readonly kind: "button";
        readonly text: "تحصيل";
    };
    readonly 'manage.aHideTracker': {
        readonly kind: "button";
        readonly text: "حذف من المتتبّع";
    };
    readonly 'manage.stCancelled': {
        readonly kind: "badge";
        readonly text: "ملغى";
    };
    readonly 'manage.stScheduled': {
        readonly kind: "badge";
        readonly text: "قادمة";
    };
    readonly 'manage.stLate': {
        readonly kind: "badge";
        readonly text: "متأخر";
    };
    readonly 'manage.ageToday': {
        readonly kind: "badge";
        readonly text: "اليوم";
    };
    readonly 'manage.ageYesterday': {
        readonly kind: "badge";
        readonly text: "أمس";
    };
    readonly 'manage.ageTwoDays': {
        readonly kind: "badge";
        readonly text: "منذ يومين";
    };
    readonly 'manage.ageDays': {
        readonly kind: "help";
        readonly text: "منذ {days} أيام";
    };
    readonly 'manage.ageDaysAcc': {
        readonly kind: "help";
        readonly text: "منذ {days} يوماً";
    };
    readonly 'manage.ageBeforeTwoDays': {
        readonly kind: "badge";
        readonly text: "قبل يومين";
    };
    readonly 'manage.ageBeforeDays': {
        readonly kind: "help";
        readonly text: "قبل {days} أيام";
    };
    readonly 'manage.ageBeforeDaysAcc': {
        readonly kind: "help";
        readonly text: "قبل {days} يوماً";
    };
    readonly 'manage.gonePair': {
        readonly kind: "screen-reader";
        readonly text: "{label}، {gone}";
    };
    readonly 'manage.actionPair': {
        readonly kind: "screen-reader";
        readonly text: "{action}، {name}";
    };
    readonly 'manage.morePair': {
        readonly kind: "screen-reader";
        readonly text: "خيارات أخرى، {name}";
    };
    readonly 'order.srAdLabel': {
        readonly kind: "screen-reader";
        readonly text: "الإعلان {number}";
    };
    readonly 'manage.compareSlot': {
        readonly kind: "screen-reader";
        readonly text: "{label}: {current} {value}، {previous} {prev}";
    };
    readonly 'manage.arrowSr': {
        readonly kind: "screen-reader";
        readonly text: "،";
    };
    readonly 'decision.title': {
        readonly kind: "title";
        readonly text: "مراجعة العرض";
    };
    readonly 'decision.before': {
        readonly kind: "title";
        readonly text: "قبل الاعتماد";
    };
    readonly 'decision.reason': {
        readonly kind: "badge";
        readonly text: "سبب الرفض";
    };
    readonly 'decision.reasonOptional': {
        readonly kind: "help";
        readonly text: "اختياري مع سبب جاهز";
    };
    readonly 'driver.title': {
        readonly kind: "title";
        readonly text: "مراجعة السائق";
    };
    readonly 'report.reasonPrefix': {
        readonly kind: "screen-reader";
        readonly text: "السبب: ";
    };
    readonly 's.quick_actions': {
        readonly kind: "screen-reader";
        readonly text: "عمليات سريعة";
    };
    readonly 'sr.suggestions': {
        readonly kind: "screen-reader";
        readonly text: "{n} اقتراحات";
    };
    readonly 'sr.expand': {
        readonly kind: "screen-reader";
        readonly text: "توسيع";
    };
    readonly 'sr.collapse': {
        readonly kind: "screen-reader";
        readonly text: "طي";
    };
    readonly 'sr.read_only': {
        readonly kind: "screen-reader";
        readonly text: "للقراءة فقط";
    };
    readonly 'sr.prev_month': {
        readonly kind: "screen-reader";
        readonly text: "الشهر السابق";
    };
    readonly 'sr.next_month': {
        readonly kind: "screen-reader";
        readonly text: "الشهر التالي";
    };
    readonly 't.date_today': {
        readonly kind: "help";
        readonly text: "التاريخ: اليوم";
    };
    readonly 't.date_value': {
        readonly kind: "help";
        readonly text: "التاريخ: {date}";
    };
    readonly 'sr.month.1': {
        readonly kind: "screen-reader";
        readonly text: "كانون الثاني";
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
    readonly 'manage.qaSale': {
        readonly kind: "button";
        readonly text: "بيع";
    };
    readonly 'manage.qaCollectPay': {
        readonly kind: "button";
        readonly text: "تحصيل أو سداد";
    };
    readonly 'manage.qaExpense': {
        readonly kind: "button";
        readonly text: "مصروف";
    };
    readonly 'manage.qaOwner': {
        readonly kind: "button";
        readonly text: "إيداع وسحب";
    };
    readonly 'manage.opSale': {
        readonly kind: "help";
        readonly text: "بيع أو طلب";
    };
    readonly 'manage.opCollectPay': {
        readonly kind: "help";
        readonly text: "تحصيل أو سداد";
    };
    readonly 'manage.opExpense': {
        readonly kind: "help";
        readonly text: "مصروف أو شراء";
    };
    readonly 'manage.opOwner': {
        readonly kind: "help";
        readonly text: "إيداع وسحب";
    };
    readonly 'manage.aNewOperation': {
        readonly kind: "button";
        readonly text: "عملية جديدة";
    };
    readonly 'lab.h.quickActions': {
        readonly kind: "title";
        readonly text: "الأزرار السريعة";
    };
    readonly 'lab.h.qaList': {
        readonly kind: "title";
        readonly text: "قائمة الورقة";
    };
    readonly 'lab.h.choiceGrid': {
        readonly kind: "title";
        readonly text: "شبكة التصنيف";
    };
    readonly 'lab.h.nameField': {
        readonly kind: "title";
        readonly text: "اسم بحفر اقتراحات";
    };
    readonly 'lab.h.dateLine': {
        readonly kind: "title";
        readonly text: "سطر التاريخ";
    };
    readonly 'lab.h.lineItemRow': {
        readonly kind: "title";
        readonly text: "بند في النموذج";
    };
    readonly 'lab.h.reviewCard': {
        readonly kind: "title";
        readonly text: "بطاقة مراجعة";
    };
    readonly 'manage.fCategory': {
        readonly kind: "help";
        readonly text: "التصنيف";
    };
    readonly 'manage.catMaterials': {
        readonly kind: "help";
        readonly text: "مواد وتغليف";
    };
    readonly 'manage.catUtilities': {
        readonly kind: "help";
        readonly text: "كهرباء ومياه";
    };
    readonly 'manage.catGas': {
        readonly kind: "help";
        readonly text: "غاز";
    };
    readonly 'manage.catRent': {
        readonly kind: "help";
        readonly text: "إيجار";
    };
    readonly 'manage.catTransport': {
        readonly kind: "help";
        readonly text: "تنقّل";
    };
    readonly 'manage.catAds': {
        readonly kind: "help";
        readonly text: "إعلانات";
    };
    readonly 'manage.catTools': {
        readonly kind: "help";
        readonly text: "أدوات";
    };
    readonly 'manage.catEquipment': {
        readonly kind: "help";
        readonly text: "معدات";
    };
    readonly 'manage.catOther': {
        readonly kind: "help";
        readonly text: "أخرى";
    };
    readonly 'manage.fCustomer': {
        readonly kind: "help";
        readonly text: "الزبون";
    };
    readonly 'manage.fSupplier': {
        readonly kind: "help";
        readonly text: "المورد";
    };
    readonly 'manage.fName': {
        readonly kind: "help";
        readonly text: "الاسم";
    };
    readonly 'manage.errNameRequired': {
        readonly kind: "error";
        readonly text: "الاسم مطلوب.";
    };
    readonly 'manage.shortRemaining': {
        readonly kind: "help";
        readonly text: "المتبقي {amount}";
    };
    readonly 'manage.fDate': {
        readonly kind: "help";
        readonly text: "التاريخ";
    };
    readonly 'manage.errFutureDate': {
        readonly kind: "error";
        readonly text: "لا يمكن اختيار تاريخ في المستقبل.";
    };
    readonly 'manage.linesTitle': {
        readonly kind: "title";
        readonly text: "البنود";
    };
    readonly 'manage.qtyUnitPiece': {
        readonly kind: "help";
        readonly text: "قطعة";
    };
    readonly 'manage.qtyUnitMeter': {
        readonly kind: "help";
        readonly text: "م";
    };
    readonly 'manage.qtyUnitKg': {
        readonly kind: "help";
        readonly text: "كغ";
    };
    readonly 'manage.aEdit': {
        readonly kind: "button";
        readonly text: "تعديل";
    };
    readonly 'lineItem.quantity': {
        readonly kind: "screen-reader";
        readonly text: "الكمية";
    };
    readonly 'manage.errQty': {
        readonly kind: "error";
        readonly text: "الكمية غير صالحة.";
    };
    readonly 'manage.rCancelled': {
        readonly kind: "button";
        readonly text: "أُلغي";
    };
    readonly 'manage.rStillOpen': {
        readonly kind: "button";
        readonly text: "ما زال قائماً";
    };
    readonly 'manage.rSettled': {
        readonly kind: "button";
        readonly text: "سُدّد";
    };
    readonly 'manage.sending': {
        readonly kind: "help";
        readonly text: "جارٍ الحفظ…";
    };
    readonly 'manage.failedSave': {
        readonly kind: "error";
        readonly text: "تعذّر الحفظ. حاول مرة أخرى.";
    };
};
/** The reports count's plural forms (BATCH2-SPECS §6.4 item 8) — the
 *  counted noun rides pluralAr like the shared pluralNouns. */
export declare const reportNouns: {
    readonly reports: {
        readonly zero: "لا بلاغات";
        readonly one: "بلاغ";
        readonly two: "بلاغان";
        readonly few: "بلاغات";
        readonly many: "بلاغ";
    };
};
export type ArDomainsKey = keyof typeof arDomains;
