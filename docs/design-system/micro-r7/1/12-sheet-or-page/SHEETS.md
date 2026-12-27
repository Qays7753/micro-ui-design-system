# كل لوح في المحاكاة، وإلى أين يذهب

مستخرج من `ds/sim/src` عند `3708ad0f8`. أرقام الأسطر من هذه النسخة. القاعدة طُبّقت آلياً بحسب الحقول داخل كل لوح، ثم صنّفتُ الحالات الخاصة من عناوينها. لم أفتح كل لوح وحده. **إن فتحتم لوحاً ووجدتم ما فيه لا يوافق القاعدة، فالقاعدة هي الحكم، لا الجدول.**

## شاشة كتابة: 44

| الملف | السطر | العنوان في الكود |
|---|---|---|
| `screens/Sheets.tsx` | 792 | ``تحصيل · ${debt.party}`` |
| `screens/Sheets.tsx` | 1032 | سجّل حركة |
| `screens/Sheets.tsx` | 1205 | اطلب توصيلاً |
| `screens/Sheets.tsx` | 1338 | لم أستطع التسليم |
| `screens/Sheets.tsx` | 1763 | `existing ? 'عدّل الخط' : 'خط جديد'` |
| `screens/driver/DriverManageScreens.tsx` | 196 | أضف سعراً |
| `screens/driver/DriverSheets.tsx` | 104 | وافق على الطلب |
| `screens/driver/DriverSheets.tsx` | 206 | ``وافق على طلبات ${projectName}`` |
| `screens/driver/DriverSheets.tsx` | 290 | `fullDay ? 'هل أنهيت اليوم؟' : `هل سلّمت الغرض؟`` |
| `screens/driver/DriverSheets.tsx` | 406 | `b.kind === 'fullDay' ? 'هل أنهيت اليوم دون إكماله؟' : 'هل أرجعت الغرض؟'` |
| `screens/market/MarketSheets.tsx` | 972 | `MK.quick.title` |
| `screens/market/MarketSheets.tsx` | 1043 | `MK.vendor.title` |
| `screens/market/MarketSheets.tsx` | 1079 | `MK.verifySheet.title` |
| `screens/owner/BookingFormScreen.tsx` | 665 | نحتاج بعض المعلومات |
| `screens/owner/EditMovementSheets.tsx` | 174 | ``عدّل ${EDIT_WORD[movement.op] ?? 'الحركة'}`` |
| `screens/owner/FundsScreen.tsx` | 281 | كم في الحساب الآن؟ |
| `screens/owner/FundsScreen.tsx` | 333 | `writeOnly ? 'اكتب رصيد الحساب' : 'أضف الحساب'` |
| `screens/owner/OwnerDecisionSheets.tsx` | 199 | هل وصل الغرض؟ |
| `screens/owner/PaymentSchedulesScreen.tsx` | 392 | `edit ? 'عدّل الموعد' : 'أضف موعداً'` |
| `screens/owner/ReconSheet.tsx` | 180 | راجع فلوسك |
| `screens/owner/ReconSheet.tsx` | 229 | راجع فلوسك |
| `screens/owner/ReconSheet.tsx` | 299 | راجع فلوسك |
| `screens/owner/SuggestSheet.tsx` | 48 | اقترح تغييرًا |
| `screens/owner/SuggestSheet.tsx` | 136 | اقترح أجرة الإرجاع |
| `screens/owner/forms/CancelSaleSheet.tsx` | 48 | إلغاء الطلب |
| `screens/owner/forms/CollectPayForm.tsx` | 159 | تحصيل أو سداد |
| `screens/owner/forms/ExpenseForm.tsx` | 159 | مصروف أو شراء |
| `screens/owner/forms/OrderPage.tsx` | 429 | دفعة مقدمة |
| `screens/owner/forms/OrderPage.tsx` | 463 | تحصيل |
| `screens/owner/forms/OrderPage.tsx` | 518 | تصحيح السعر |
| `screens/owner/forms/OwnerMoneyForm.tsx` | 113 | إيداع أو سحب شخصي |
| `screens/owner/forms/ReturnSheet.tsx` | 54 | مرتجع |
| `screens/owner/forms/SaleOrderForm.tsx` | 180 | إضافة منتج |
| `screens/owner/forms/SaleOrderForm.tsx` | 252 | تعديل البند |
| `screens/owner/forms/SaleOrderForm.tsx` | 384 | بيع أو طلب |
| `screens/owner/forms/TransferForm.tsx` | 52 | تحويل |
| `screens/owner/products/ProductsScreen.tsx` | 258 | `product ? 'تعديل منتج' : 'إضافة منتج'` |
| `screens/reviewer/AdminTasks.tsx` | 272 | ``تنبيه إلى ${name}`` |
| `screens/settings/SettingsScreens.tsx` | 381 | اسمك |
| `screens/settings/SettingsScreens.tsx` | 398 | غيّر الرقم |
| `screens/tools/PricingSheets.tsx` | 144 | `initial ? 'عدّل المكوّن' : 'أضف مكوّناً'` |
| `screens/tools/PricingSheets.tsx` | 239 | `base // mode === 'copy' ? 'عدّل المنتج' : p.kind === 'service' ? 'أضف خدمة' : 'أضف منتجاً'` |
| `screens/tools/PricingSheets.tsx` | 338 | `titles[kind]` |
| `screens/tools/PricingSheets.tsx` | 483 | تحديد السعر |

## صفحة: 12

| الملف | السطر | العنوان في الكود |
|---|---|---|
| `screens/Sheets.tsx` | 196 | كل ما يحتاجك |
| `screens/Sheets.tsx` | 562 | `title` |
| `screens/Sheets.tsx` | 623 | `title` |
| `screens/Sheets.tsx` | 702 | `title` |
| `screens/Sheets.tsx` | 774 | `title` |
| `screens/Sheets.tsx` | 859 | `listing.title` |
| `screens/market/MarketSheets.tsx` | 570 | `mode === 'cities' ? MK.filter.delivers : MK.filter.location` |
| `screens/market/MarketSheets.tsx` | 1290 | `MK.editor.preview` |
| `screens/owner/BookingFormScreen.tsx` | 741 | راجع الطلب |
| `screens/owner/forms/OrderPage.tsx` | 152 | `order.content // `طلب ${order.id}`` |
| `screens/reviewer/ReviewerSheets.tsx` | 78 | ``بلاغات ${listing.title}`` |
| `screens/reviewer/ReviewerSheets.tsx` | 107 | `listing.title` |

## صفحة (الدفعة 3، النقطة 10): 1

| الملف | السطر | العنوان في الكود |
|---|---|---|
| `screens/market/MarketSheets.tsx` | 286 | `MK.filtersAll` |

## لوح قصير: 82

| الملف | السطر | العنوان في الكود |
|---|---|---|
| `ask/AskScreen.tsx` | 1243 | `JOURNEY_TEXTS.rowFund` |
| `ask/AskScreen.tsx` | 1264 | المحادثات السابقة |
| `screens/AccountPanel.tsx` | 378 | صورة الحساب |
| `screens/AccountPanel.tsx` | 417 | `name` |
| `screens/Sheets.tsx` | 169 | مصدر الرقم |
| `screens/Sheets.tsx` | 394 | `title` |
| `screens/Sheets.tsx` | 432 | `title` |
| `screens/Sheets.tsx` | 501 | `title` |
| `screens/Sheets.tsx` | 943 | عملية جديدة |
| `screens/Sheets.tsx` | 1681 | جرّب الإشعار |
| `screens/Sheets.tsx` | 1823 | هل تعترض على هذا التقييم؟ |
| `screens/common/CommonScreens.tsx` | 97 | قبل أول حجز |
| `screens/driver/DriverApplyScreens.tsx` | 221 | ما أرسلت |
| `screens/driver/DriverApplyScreens.tsx` | 450 | تقديمك محفوظ، وتكمله متى شئت. |
| `screens/driver/DriverBookingScreen.tsx` | 238 | خيارات الحجز |
| `screens/driver/DriverSheets.tsx` | 164 | لماذا تعتذر؟ |
| `screens/driver/DriverSheets.tsx` | 257 | `fullDay ? 'هل بدأت اليوم؟' : 'هل استلمت الغرض؟'` |
| `screens/driver/DriverSheets.tsx` | 363 | `fullDay ? 'لماذا تعذّر إكمال اليوم؟' : 'ماذا حدث؟'` |
| `screens/driver/DriverSheets.tsx` | 440 | ``هل سلّمت ${moneyD(b.cod.amount)` |
| `screens/driver/DriverSheets.tsx` | 468 | هل تعترض على أنك لم تحضر؟ |
| `screens/driver/DriverSheets.tsx` | 507 | ألغِ الحجز؟ |
| `screens/help/InstallSheet.tsx` | 125 | نزّل مايكرو على هاتفك |
| `screens/indicators/DashboardNext.tsx` | 1001 | الأكثر مبيعاً |
| `screens/indicators/DashboardNext.tsx` | 1027 | الأكثر ربحاً |
| `screens/indicators/DashboardScreen.tsx` | 574 | `title` |
| `screens/market/GuestDelivery.tsx` | 126 | `intent === 'book' ? 'سجّل الدخول لتحجز' : 'سجّل الدخول لترى الرقم'` |
| `screens/market/MarketSheets.tsx` | 165 | `labels[key] ?? ''` |
| `screens/market/MarketSheets.tsx` | 358 | `MK.sort.sheetTitle` |
| `screens/market/MarketSheets.tsx` | 741 | `titles[action] ?? MK.login.save` |
| `screens/market/MarketSheets.tsx` | 771 | `MK.safety.title` |
| `screens/market/MarketSheets.tsx` | 794 | `MK.reached.title` |
| `screens/market/MarketSheets.tsx` | 858 | `MK.more.options` |
| `screens/market/MarketSheets.tsx` | 1131 | `MK.limit.title` |
| `screens/market/MarketSheets.tsx` | 1170 | `MK.install.title` |
| `screens/market/MarketSheets.tsx` | 1206 | `MK.filter.category` |
| `screens/market/MarketSheets.tsx` | 1256 | `MK.editor.unitField` |
| `screens/owner/BalancesScreen.tsx` | 266 | ``هل استلمت ${moneyD(total)` |
| `screens/owner/BookingDetailScreen.tsx` | 308 | خيارات الحجز |
| `screens/owner/BookingFormScreen.tsx` | 629 | المحافظة |
| `screens/owner/BookingFormScreen.tsx` | 802 | احجز الطلب نفسه |
| `screens/owner/DriverFileScreen.tsx` | 113 | أفعال الملف |
| `screens/owner/DriverPickSheet.tsx` | 138 | من يوصّل الطلب؟ |
| `screens/owner/EditMovementSheets.tsx` | 259 | تلغي هذه الحركة؟ |
| `screens/owner/EditMovementSheets.tsx` | 296 | كيف كانت |
| `screens/owner/EditMovementSheets.tsx` | 353 | عدّل هذه أولاً |
| `screens/owner/FundsScreen.tsx` | 231 | تدمج الصندوقين؟ |
| `screens/owner/MoneyReviewScreen.tsx` | 122 | حُصِّل أو سُدِّد |
| `screens/owner/OwnerDecisionSheets.tsx` | 99 | ``هل توافق على ${moneyD(price)` |
| `screens/owner/OwnerDecisionSheets.tsx` | 131 | هل ترفض السعر؟ |
| `screens/owner/OwnerDecisionSheets.tsx` | 162 | ألم يحضر السائق؟ |
| `screens/owner/OwnerDecisionSheets.tsx` | 255 | `title` |
| `screens/owner/OwnerDecisionSheets.tsx` | 320 | ``هل استلمت ${moneyD(b.cod.amount)` |
| `screens/owner/OwnerDecisionSheets.tsx` | 352 | ``كيف كان ${driverName}؟`` |
| `screens/owner/OwnerDecisionSheets.tsx` | 399 | هل تلغي الطلب؟ |
| `screens/owner/OwnerDecisionSheets.tsx` | 423 | `step === 'reasons' ? 'لماذا تريد الإلغاء؟' : 'هل تريد الإلغاء فعلًا؟'` |
| `screens/owner/OwnerDecisionSheets.tsx` | 500 | بلّغ الإدارة |
| `screens/owner/OwnerDecisionSheets.tsx` | 540 | هل تحتاج سائقاً لهذا الطريق؟ |
| `screens/owner/OwnerDecisionSheets.tsx` | 556 | `picking === 'from' ? 'من أين؟' : picking === 'to' ? 'إلى أين؟' : 'أي يوم؟'` |
| `screens/owner/OwnerDecisionSheets.tsx` | 582 | هل تحتاج سائقاً لهذا الطريق؟ |
| `screens/owner/PaymentSchedulesScreen.tsx` | 479 | `schedule?.name ?? 'دفعة'` |
| `screens/owner/PaymentSchedulesScreen.tsx` | 590 | اختر ما دفعت |
| `screens/owner/PaymentSchedulesScreen.tsx` | 623 | `schedule.name` |
| `screens/owner/SuggestSheet.tsx` | 210 | ؟ |
| `screens/owner/forms/CollectPayForm.tsx` | 128 | تحصيل أو سداد |
| `screens/owner/forms/CollectPayForm.tsx` | 147 | تحصيل أو سداد |
| `screens/owner/forms/OrderPage.tsx` | 367 | إجراءات |
| `screens/owner/forms/OrderPage.tsx` | 500 | لن يُحصَّل |
| `screens/owner/forms/OrderPage.tsx` | 534 | إلغاء التسليم |
| `screens/panel/PanelScreens.tsx` | 481 | `confirm === 'delete' ? 'احذف الحساب؟' : confirm === 'switch' ? 'بدّل الحساب؟' : 'سجّل الخروج؟'` |
| `screens/panel/PanelScreens.tsx` | 547 | صورة المشروع |
| `screens/reviewer/AdminScreens.tsx` | 990 | البلاغ |
| `screens/reviewer/AdminScreens.tsx` | 1105 | أغلق الحجز |
| `screens/reviewer/AdminScreens.tsx` | 1163 | ``اعتراض ${driverName` |
| `screens/reviewer/AdminScreens.tsx` | 1198 | اعتراض على «لم يحضر» |
| `screens/reviewer/AdminTasks.tsx` | 184 | ``ورقة ${show[openDoc]!.kind}`` |
| `screens/reviewer/AdminTasks.tsx` | 316 | دعوات السائقين |
| `screens/settings/SettingsScreens.tsx` | 110 | `label` |
| `screens/settings/SettingsScreens.tsx` | 270 | نزّل مايكرو على هاتفك |
| `screens/settings/SettingsScreens.tsx` | 281 | `aboutSheet` |
| `screens/tools/PricingScreen.tsx` | 442 | خيارات الحساب |
| `screens/tools/PricingSheets.tsx` | 56 | طريقة التكلفة |
| `screens/tools/QuantityScreen.tsx` | 170 | الفترة |

لوحات المختبر و`shell/` (لوحة المحاكاة، والمهام، وما الجديد) ليست من التطبيق، فلا تتغير. و`ConfirmSheet` كله لوح قصير.
