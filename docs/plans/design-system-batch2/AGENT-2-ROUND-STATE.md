# حالة الوكيل الثاني — الجولة السابقة (موثقة)

# الوكيل الثاني — جولة «ما يمنع نشر 0.20.0» (فرع الإنقاذ rescue/agent-2-20261226-0900)

## الجزء 1: مكتمل ومرفوع على main
- **ج1 كاملة على f49da8fc5** وسطر «جاهز للفحص — الثاني — f49da8fc5» في SIM-PENDING-WHATSNEW.md (على 6ada35830).
- العمل: ObjectRow.css (العنوان ذو الزر الجانبي يلتف كاملًا بلا قص عند المسافات، text-wrap:pretty حسم انفصال «د» على webkit المقيس 271→295، nowrap لصف السهم مع أساس 0 فسبق الانكماشُ الالتفافَ، صفوف قيّم: الصورة بجانب أول سطر دائمًا والشارة وحدها تحت عند الضيق) + DeliveryScreen.tsx (density=list على سطح «بانتظار قرارك» — بإذن المالك) + أداة فحص دائمة ds/sim/tools/objectrow_decision_rows_check.py (26 فحصًا: فشل 14 قبل الإصلاح مثبتة بالتشغيل، و26/26 بعده على chromium وwebkit) + اختبارات وحدة محدثة 42/42 + مسح الأدوار الخمسة: 42 شاشة/136 صفًا/صفر تقاطع وصفر قص بلا «…»؛ أصغر نسبة ظاهرة 0.49 على 320 («صيانة مكينة التطريز» — صف قيمة ب«…»، سلوك مقصود 23.4-3).
- touch_audit: 264/264 سليم. ds-states شريحة ObjectRow: 5/5. بوابة م26: صفر.

## فشل قائم على main سُجل لأصحابه (مثبت بالتشغيل على main النظيف)
- ds: ar.test (للثالث). sim: motion/tokens.test فاشلان (0018ada81).
- lint: AskLimit (الخامس)، DashboardScreen وask tests وorders-calendar.test (الأول والرابع).
- ds-layout m24: عناصر g/path في رسوم SVG (الأول).

## الجزء 2: لم يكتمل (الميزانية نفدت أثناء قراءة المصدر)
- المراجع في docs/design-system/micro-r5/1-components. README قُرئ كاملًا: النسخ (ق1: StartArt وPhotoCrop يستبدلان الموجودَين + رموز ق5 + إضافة إلى index.ts)، الخصائص (StartArt: scene/space/label/paused؛ PhotoCrop كامل)، الرموز الجديدة ومنها لـStartArt وPhotoCrop: 30 لون art + photo-crop-scrim + number-17-size + start-art-project-h + photo-crop-icon-small + 13 رمز حركة + ease الثلاثة.
- المصدر الجاهز للنسخ: docs/design-system/micro-r5/1-components/src/components/{StartArt,PhotoCrop}/ — StartArt فيها مجلد art/ بملفات SVG خام تُستورد ?raw (المعرّف مدعوم). الموجودان في ds/src/components/{StartArt,PhotoCrop}: يُحذف ما لا مقابل له (states.ts وREADME القديمان) وتُعدّل خصائص المستعملين: ds/lab/src/domains/start.tsx وds/sim/src/screens/**/StartFlow*.
- البند 208 لم يبدأ: إعفاء m18/m24 داخل رسم StartArt وحده (في ds-layout: استثناء ما داخل StartArt) + اختبار يثبت عمل القاعدتين خارجه.

## الجزء 3: لم يبدأ
- J03/J04/J07/J08/J09 خلف START_FLOW_READY=false (design-kit/2-start/screens/ فيه J01-J16.html كاملة).
- القائمة/الإعدادات (design-kit/3-panel) والمساعدة/الصورة/التنزيل (design-kit/10-help-photo-install) خلف PANEL_NEXT_READY=false؛ Switch من الأول (فإن لم يصل فToggle)؛ «تواصل معنا» من data/contact.ts؛ الكلمات من micro-r3-1/1-words؛ ملفات جديدة خارج Sheets.tsx + اختبار يثبت لا مدخل والمفتاح false.
