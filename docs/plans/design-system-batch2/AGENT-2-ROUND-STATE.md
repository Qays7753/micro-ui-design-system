# حالة الوكيل الثاني — جولة البند 213 (26/12/2026)

# حالة الوكيل الثاني — جولة 26/12/2026 (conf98 رحلة الدخول)

## المرفوع على main (آخر ls-remote: b476a4798c5b)

1. **إصلاحات المنسق السبعة للجزء 1** (ae7d0c488e1):
   - fs.allow في ds/sim/vitest.config.ts (ملفات StartArt خارج المحاكاة) — اختبارات المحاكاة كانت كلها تفشل بـDenied، الآن 118/118.
   - tokens.test «المدد الست» استكملت بمدد StartArt الإحدى عشرة من tokens.json بلا تقريب (نمط chart-kit).
   - إعفاء ds-raw-values موثق في config.json محصور بملفي StartArt.css وPhotoCrop.css (القيم من README §5).
   - ds-props: أسماء scene/space/hint/zoom/naturalWidth/frame/dx/dy/… وlabelEnd مسجلة.
   - StartFlow: بطاقات الأدوار الأربع عادت (option-ask/driver/project/supplier)، J11 أخذت welcome (browser لـJ16 وحدها).
   - البند 208: إعفاء بوابة الإشارة في موضع واحد (حلقة الجمع) + fixture «start-art-outside» تثبت أن m18/m24 تعملان خارج StartArt — prove 8/8 والبوابة خضراء.
   - ds tests: 2003/2004 — الفاشل الوحيد DIAGNOSIS-217 (notify.approveAt أربع كلمات، ملف الرابع).
2. **رحلة الدخول 16 شاشة من 16** (b476a4798c5b): J03/J04/J07/J08/J09/J12/J13 جديدة في StartFlowScreens.tsx بكلمات 1-words حرفياً (START_SCREENS_TEXTS)، والرحلة متصلة بكل طريق: مشروع ← J06 ← J07 (TabBar وبطاقتا البداية وشريط المبلغ)، سائق ← J08 ← J09، اسأل وحده ← J16، العائد، الإلغاء، بلا إنترنت، المتصفح، «ليس عندي حساب» ← J03 ← J04. الرجوع يعمل و«ما كُتب يبقى». المدخل عند فتح المفتاح: زر «جرّب الدخول من أول مرة» في شاشة الأدوار (onExit يعيد). 2-start-short: أداة start_short_check 13/13 على 360×640 (الرسم يقصر 316، كل زر داخل الحافة).

## الفحوص
- الاختبارات: الشاشات السبع والطرق الثماني 17/17، ملفات start كلها 27/27، المحاكاة كاملة 118 ملفًا/1055 اختبارًا، tc وlint وbuild وmanifest خضراء.
- المفتاح START_FLOW_READY = false على main (لا مدخل يفتحه المنسق بعد فحصه بالصورة).
- SIM-PENDING-WHATSNEW: «الدخول: جاهز — b476a4798c5b».

## ما لم يبدأ (الجزء 3، خلف PANEL_NEXT_READY=false)
- تنزيل مايكرو (iOS 26 والأقدم وأندرويد) ثم المساعدة وصورة المشروع بPhotoCrop («تواصل معنا» من data/contact.ts) ثم القائمة والإعدادات وK09.

## ملاحظات للمنسق
- فشل ds واحد ليس لي: DIAGNOSIS-217 (ar.ts ملف الرابع).
- ds-raw-values: فشلان باقيان في NotificationCenter.css وNotificationsButton.css (ليست ملفاتي، ملك الرابع/الخامس) — غير مسجلا DIAGNOSIS لأن gate يظهرهما في كل تشغيل.
- فرع الحفظ: rescue/agent-2-save-20261226-1330 (آخر edaf940).
