#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""design-standard-check — DESIGN-STANDARD-4.0 الجزء 13 (13.1) في أداة واحدة.

ROLLOUT-1 المرحلة A12: أداة الفحص الخاصة بالمعيار. مكانها هنا لأن المعيار
(13.1) يسميها «أداة `ds/tools/design-standard-check`† على نمط أدوات القائمة»،
وهي مبنية على نمط بوابات `tools/ds-gates/` نفسه (عقد common.py: سطر
PASS/FAIL لكل فحص، ومحركان Chromium وWebKit، و`--target`، و`--prove` على
شواهد bad/clean — بوابة لا تفشل أبداً مرفوضة).

الأداة فوق البوابات القائمة لا بدلها:

  1. **خريطة تغطية لكل فحوص الجزء 13 (1 إلى 43):** كل فحص إما
     «مرتبط» ببوابة قائمة تغطيه (تتحقق الأداة من وجودها ولا تكررها)،
     أو «ملك مرحلة أخرى» في الخطة (A4/A10/A13/A14 — موثق لا مسكوت
     عنه)، أو «منفَّذ هنا» (الجديد: 33 إلى 40، وكل فحص لا بوابة له)،
     أو «غير منطبق» بسبب موثق.
  2. **المنفَّذ هنا يعمل على المحركين** على الهدف: المختبر
     (الافتراضي: `previews/ds-lab/standalone.html` بعرضيه catalog وcompose)
     أو **المحاكاة بالدور** (`--mode sim`: تدخل الأداة كل دور من شاشة
     الأدوار وتمشي شاشاته — دوران 13.1 — ليشغّلها الوكيل الثالث على
     `ds/sim`).
  3. **كل فحص منفَّذ مُثبت بشواهده** (`--prove`): الصفحة المخالفة تفشله
     والنظيفة تجتازه (عقد البوابات المشترك).

الاستعمال (من جذر المستودع):
  uv run python ds/tools/design-standard-check.py                 # المختبر، المحركان
  uv run python ds/tools/design-standard-check.py --list         # خريطة الجزء 13
  uv run python ds/tools/design-standard-check.py --mode sim --roles owner,driver
  uv run python ds/tools/design-standard-check.py --prove        # شواهد bad/clean
  uv run python ds/tools/design-standard-check.py --engine chromium --widths 360

الفحوص المنفذة هنا (بمعرف 13.<رقم الفحص في المعيار>):
  1  لا عنصر يتجاوز عرض الصفحة (على مستوى العنصر؛ ds-small-screen يفحص
     مستوى المستند فتربط الأداة به ولا تكرره)
  2  h1 واحد بالضبط في كل شاشة
  3  زر رجوع واحد كحد أقصى
  4  لا سطحين متجاورين بمسافة أقل من layout.surface-to-surface
  5  لا Surface داخل Surface ولا بطاقة داخل بطاقة
  6  لا صف خارج Surface
  7  لا مسافة رأسية بين متتاليين أكبر من layout.section-to-section
  8  عنوان الصف في بيانات العينة غير مقصوص
  9  « · » لا يبدأ سطراً مرسوماً ولا ينهيه (C2.4)، و«،» لا يبدأ سطراً (C4 «، 2») — القراءة بالقياس
     (Range.getClientRects للفاصل وجيرانه في جذر السطر، لا innerText
     الذي يكسره كروميوم عند حدود الصناديق داخل سطر nowrap واحد —
     البند 95)
  10 لا EntityMark في صفوف المال والطلبات والحركات والحجوزات (استثناءا
     القرار 33: صورة الشخص في صفوف القرار وصورة غلاف الإعلان — علامة
     تحمل صورة `mds-entity-mark-image`)
  11 كل StatusBadge بنصه وأيقونة نغمته
  12 رأس المجموعة الملتصق خلفيته غير شفافة
  13 لا SearchField في محتوى شاشة لها شريط (الزائر استثناؤه بقرار 40)
  17 سطح تركيز واحد وزر أساسي واحد كحد أقصى في الشاشة (البطل مرتبط
     بـ ds-compose م17)
  18 في شاشة فيها TabBar: لا عنصر ثابت آخر أسفلها ولا ActionBar
  19 صف الأفعال: زرّان كحد أقصى أولهما primary، سطر واحد على 320 بخط
     100%، ولا تمرير أفقي بخط 200%
  20 لا left ولا right ولا margin-left وأخواتها في CSS (خصائص فيزيائية
     اتجاهية؛ استثناء موثق وحيد: قوس الدوّار border-top/right/bottom-color
     المتناظر — رسم قوس لا تخطيطاً)
  21 كل تاريخ ووقت وهاتف داخل عزل LTR (المبالغ لـ ds-a11y — مرتبطة)
  23 على التابلت: عمود المحتوى لا يتجاوز breakpoint.content-max وهو في
     الوسط
  24 كل README.md مكوّن يبدأ بسطر الحالة
  28 لا box-shadow ظل إلا رموز elevation.* (float وsurface
     وnotification-banner؛ الحلقات 0 0 0 W — هالة
     التركيز وحلقة النقطة وحد الصورة — ليست ظلال ارتفاع فلا تُحظر)،
     ولا z-index خارج layer.*
  33 TabBar بثوابته في كل دور: عدد التبويبات وترتيبها وأسماؤها (21.1)
  34 مواضع التراكوتا الثلاث درجات (brand-signal و-text و-tint) لا
     تتجاوز quality.max-signal-per-screen في الشاشة، والرمز في الشريط
     وشعار البدء و«وصل هنا» لا تُحسب (ds-single يحرس قواعد أ-هـ على
     اللون الأساسي وحده — الأداة توسع الحصر لا تستبدله)؛ والقرار 71:
     سطر L6 «طلبات اليوم» يُحسب وحدة إشارة واحدة بمواضعه الثلاثة
     بعلامة ثابتة على ObjectRow السطر، وأي صف آخر بمواضع متعددة يفشل
  35 الزائر: لا رقم هاتف في DOM ولا NotificationsButton ولا AskButton
     ولا زر قائمة
  36 لا تلميح «اسأل مايكرو» ولا لفة دعوة عند السائق والمراجع والمورد
  37 في كل سطح: بداية رأس القسم وبداية السطح على خط واحد (±1)، وبداية
     نص صفوفه على خط واحد (±1)، ولا صفوف بأيقونة وبلا أيقونة معاً
  38 كل قائمة أفقية فيها scroll-snap-align: start وscroll-padding-inline
     = هامش الشاشة (إلا FilterChips وFundChips)، والعنصر التالي ظاهر عند
     الحافة — إلا بقرارَي المالك 2026-12-14 (الرقمان 69 و70): ممر
     gallery-strip وحده (صورة كاملة دائماً مع عدّاد أو نقاط، ومعه
     scroll-padding)، وعلى 320 فقط ممر يملؤه عنصره بأرضية لمس 48
     (بالقياس: عرض العنصر × عدده يملأ 288، لا إعفاء بالاسم)
  39 كل EmptyState له علامة K6: أيقونة 24 بلون brand-signal-text داخل
     دائرة size.empty-mark بلون brand-signal-tint، أول عنصر، محاذاة
     البداية — إلا خيار art المعتمد (MICRO-R8 §4، 30/12/2026): الرسم مكانه
     وأوله، والجملة على بدايته (البند 260)
  40 لا TabBar في شاشة فرعية، في أي دور (قرار 30)
"""
import argparse
import json
import os
import re
import sys
from pathlib import Path

TOOL_DIR = Path(__file__).resolve().parent            # ds/tools
DS_ROOT = TOOL_DIR.parent                              # ds/
REPO_ROOT = DS_ROOT.parent                             # micro-ui-design-system
GATES_DIR = REPO_ROOT / "tools" / "ds-gates"
sys.path.insert(0, str(GATES_DIR))

from common import Gate, read_tokens, rel_of, resolve_page_target, wait_lab_ready, ROOT  # noqa: E402

# ---------------------------------------------------------------------------
# ثوابت الفحوص (من tokens.json عند التشغيل؛ هنا الأدوار والشاشات فقط)
# ---------------------------------------------------------------------------

SIM_ROLES = ["owner", "driver", "supplier", "reviewer", "guest"]

# صفوف «المال والطلبات والحركات والحجوزات» (C5) — علامة الكيان فيها مخالفة
# إلا أن تكون صورة (استثناءا القرار 33: شخص القرار وغلاف الإعلان).
OPERATIONAL_ROWS = [
    "mds-movement-row", "mds-transfer-row", "mds-balance-row", "mds-ledger-row",
    "mds-order-row", "mds-line-item-row", "mds-object-row", "mds-review-card-row",
]
OPERATIONAL_CARDS = ["mds-debt-card", "mds-fund-card", "mds-order-card"]

# بطاقات P2 — «لا بطاقة داخل بطاقة» (L4.1) مع .mds-surface
CARD_ROOTS = [
    "mds-listing-card", "mds-driver-card", "mds-debt-card", "mds-fund-card",
    "mds-object-card", "mds-order-card", "mds-insight-card", "mds-quote-card",
    "mds-decision-card", "mds-driver-approval-card",
]

ROW_TITLE_CLASSES = [
    "mds-object-row-label", "mds-movement-row-label", "mds-transfer-row-label",
    "mds-balance-row-label", "mds-ledger-row-label", "mds-order-row-label",
    "mds-line-item-row-label",
]

# صفوف التبويبات لكل دور — 21.1 وK7 (الأسماء بالترتيب من البداية).
# المورد بثلاثة تبويبات منذ 0.16.0 (القرار 50: السوق أولًا، وإعلاناتي
# بشارة العدد، والمحفوظة) — والشارة تُقرأ بدون عددها في الفحص 33.
ROLE_TABS = {
    "owner": ["المالية", "الطلبات", "مشروعي الآن", "التوصيل", "السوق"],
    "driver": ["الطلبات", "عملي", "سجلّي", "ملفي"],
    "supplier": ["السوق", "إعلاناتي", "المحفوظة"],
    "reviewer": ["المراجعة", "البلاغات", "السائقون", "التوصيل"],
    "guest": [],
}

# شاشات المحاكاة (نوع Screen في ds/sim/src/state/types.ts) التي تُقرأ من
# الشجرة عند تشغيل وضع المحاكاة — دوران 13.1 يمشي القائمة كاملة لا
# استثناء فيها. الرحلات أدناه (SIM_JOURNEYS) هي «كيف يصل المستخدم» إلى
# كل شاشة بلمسات حقيقية؛ شاشة بلا رحلة تُسجَّل «غير مغطاة بالجولة»
# فتفشل الأداة حتى تُحدَّث الرحلة أو تُحذف الشاشة.
# استثناءان موثقان (الوكيل الثالث، S-مراجع): driverApplyStatus و
# driverWelcome يُجَسّان داخل مفتاح driverApply نفسه بعد الإرسال/القرار
# (أسلاك D-03/D-04 — المقدمة تعرض حالته والقبول ترحيبه)، ومفتاحاهما
# المستقلان لا يصلهما مستخدم إلا بإكمال نموذج الثماني خطوات — ورحلات
# الأداة لمسٌ فقط لا تعبّئ حقولاً؛ فمفتاحاهما خارج قائمة الجولة
# ومحتواهما مغطى باختبارات الوحدة ورحلة touch_audit للجلسة الكاملة.
SIM_SCREENS = [
    "today", "finance", "orders", "movements", "delivery",
    "settingsProject", "settingsApp", "settingsAccount",
    "driverOrders", "myJobs", "driverLog", "driverMine", "driverBooking",
    "driverFile", "bookingDetail", "bookingForm", "balances",
    "deliveryAdmin", "market", "myListings", "review", "reports", "drivers",
    # ── S-سوق (مواصفة السوق — الوكيل الرابع): الشاشات الجديدة برحلاتها ──
    "marketAllCats", "marketCategory", "marketResults", "marketListing",
    "listingEditor", "savedListings",
    # ── S-سائق (خطة 1.3 — أضافها الوكيل الثالث مع رحلاتها) ──
    "driverApply", "driverApplyForm", "driverPrices", "driverEdit",
    # ── S-مراجع (خطة 1.4 و1.5 — أضافها الوكيل الثالث مع رحلاتها) ──
    "usageChoice", "quickProject", "notificationsSetup",
    "adminDriverRequests", "adminDriverReview", "adminDriverRecord",
    "adminSuspend", "adminHoldings", "adminBooking", "adminSignals",
    "adminDocs", "adminRoad", "adminProject",
    # ── S4 (خطة 1.8 — أضافها الوكيل الأول مع رحلتها): «اسأل مايكرو»
    #    شاشة كاملة (عمق K2.1) لكل دور فيه «اسأل» (21.1) — لا الزائر. ──
    "ask",
    # ── أدواتي (MICRO-TOOLS-1.0 — الوكيل الرابع): الشاشة والأدوات الخمس
    #    بمدخليها الحقيقيين (زر البطاقة وصفوف الشاشة) — المالك وحده.
    #    «حساباتي المحفوظة» (pricingSaved) خارج الجولة: لا يصلها لمس
    #    بلا حفظ أول (كتابة حقول ثم حفظ — الرحلات لمس فقط كسابقة
    #    driverApplyStatus) ومحتواها مغطى باختبارات الوحدة ورحلة touch
    #    أدناه تسأل خروجها الصادق من الأداة 1. ──
    "tools", "pricingTool", "hourTool", "quantityTool", "shareTool", "ideaTool",
]

# شاشات التبويب لكل دور (خارجها: فرعية/عمق — الفحص 40: بلا TabBar) مع
# تسمية كل تبويب (خريطة قاموسية لا قائمة موضعية)، مأخوذة من SimTabBar.tsx
# وparts.tsx. المورد بثلاثة تبويبات منذ 0.16.0 (القرار 50) — «المحفوظة»
# (savedListings) كانت علامة SA7 خارج الجولة، ثم بُنيت (S-سوق M-11)
# فصارت تبويباً ثالثاً تمشي الجولة إليه.
ROLE_TAB_SCREENS = {
    "owner": {"today": "مشروعي الآن", "finance": "المالية", "orders": "الطلبات",
              "delivery": "التوصيل", "market": "السوق"},
    "driver": {"driverOrders": "الطلبات", "myJobs": "عملي",
               "driverLog": "سجلّي", "driverMine": "ملفي"},
    "supplier": {"market": "السوق", "myListings": "إعلاناتي",
                 "savedListings": "المحفوظة"},
    "reviewer": {"review": "المراجعة", "reports": "البلاغات",
                 "drivers": "السائقون", "deliveryAdmin": "التوصيل"},
    "guest": {},
}

# قرار 21 (سوق v1 — الجزء 5): شاشات تصفح السوق الفرعية يبقى فيها شريط
# التبويبات (تفوق قرار 30 في السوق) — الفحص 33 يطالب به فيها، والفحص 40
# لا يحرمها منه. والشريط يخفى في S-01 (إعلاناتي) للمورد رغم أنه وجهة
# تبويبه (TAB_BAR_HIDDEN_ON) — دخوله forward بسهم رجوع في رأسها، فالفحص
# 40 يطالب بغيابه هناك تشديداً.
MARKET_BROWSE_TABS = {
    "owner": ("marketAllCats", "marketCategory", "marketResults", "savedListings",
              # البند 221: شاشات تصفح جولة السوق القادمة — الشريط باقٍ
              # فيها كذلك (قرار 21: الجولة كلها ui.screen=market).
              "marketNext-allSections", "marketNext-section", "marketNext-results",
              "marketNext-filters"),
    "supplier": ("marketAllCats", "marketCategory", "marketResults", "savedListings",
                 "marketNext-allSections", "marketNext-section", "marketNext-results",
                 "marketNext-filters"),
}
TAB_BAR_HIDDEN_ON = {
    "supplier": ("myListings",),
}

# البند 221 (DIAGNOSIS-PHONE): خريطة شاشات السوق بين العقدين. بناءٌ
# بمفتاح MARKET_NEXT_READY مفتوح يعرض جولة السوق القادمة، وجميع
# شاشاتها data-sim-screen=market (لا مفاتيح شاشة مستقلة)، فتمشي الأداة
# نظيراتها من جسم الشاشة (data-sim-screen-body=marketNext-*) — لا يُحذف
# شاشة ولا يُضعف فحص: عقد v1 المطفي يسير القائمة القديمة كما هي.
MARKET_NEXT_VIEW_MAP = {
    "marketAllCats": "marketNext-allSections",
    "marketCategory": "marketNext-section",
    "marketResults": "marketNext-results",
}

# رحلات الوصول إلى الشاشات غير التبويبية بلمسات نصية (محددات Playwright).
# كل خطوة: محدد زر/صف قابل للضغط داخل الشاشة الحالية. التبويبات تُفتح
# بالضغط على نص التبويب في TabBar مباشرة (اكتشاف تلقائي).
SIM_JOURNEYS = {
    "owner": {
        # «الحركات»: زر «الكل» في قسمها (data-section-kind=history في المالية)
        "movements": ('.mds-tab-bar button:has-text("المالية")',
                      '[data-section-kind="history"] .mds-section-see-all'),
        # «مبالغ لدى السائقين»: ب2 — بلاطة دائمة في حجوزاتي (الشاشة الأولى
        # لتبويب التوصيل بعد حذف المبدّل).
        "balances": ('.mds-tab-bar button:has-text("التوصيل")',
                     '[data-sim-screen] button:has-text("مبالغ لدى السائقين")'),
        # ملف السائق: ب2 — الدليل شاشة فرعية تفتح من بلاطتها ثم بطاقة السائق
        "driverFile": ('.mds-tab-bar button:has-text("التوصيل")',
                       '[data-sim-screen] button:has-text("دليل السائقين")',
                       '[data-sim-screen] .mds-driver-card'),
        # تفاصيل الحجز: ب2 — حجوزاتي هي الشاشة الأولى، وأول صف حجز فيها
        # (قسم «مضى يومها») يفتح التفاصيل.
        "bookingDetail": ('.mds-tab-bar button:has-text("التوصيل")',
                         '[data-sim-screen] .mds-order-row'),
        # نموذج الحجز: ب2 — الدليل من بلاطته فبطاقة سائق (تختاره) فزر
        # «احجز {الاسم}» في شريط فعله (SimActionBar على مستوى الهيكل)
        "bookingForm": ('.mds-tab-bar button:has-text("التوصيل")',
                        '[data-sim-screen] button:has-text("دليل السائقين")',
                        '[data-sim-screen] .mds-driver-card',
                        '.sim-actionbar-host .mds-action-bar button'),
        # S-سائق (خطة 1.3): التقديم من لوحة المالك — والإشعارات من صفّها
        # في اللوحة (G-05 — خطة 1.4).
        "driverApply": ('button[aria-label="القائمة"]',
                        '.mds-side-panel .mds-object-row:has-text("قدّم كسائق")'),
        "driverApplyForm": ('button[aria-label="القائمة"]',
                            '.mds-side-panel .mds-object-row:has-text("قدّم كسائق")',
                            'button:has-text("ابدأ التقديم")'),
        "notificationsSetup": ('button[aria-label="القائمة"]',
                                '.mds-side-panel .mds-object-row:has-text("الإشعارات")'),
        # أدواتي (MICRO-TOOLS-1.0 §2.1 — الوكيل الرابع): المدخلان
        # الحقيقيان — زر البطاقة في «مبيعات اليوم» (الظاهر بعد وصول
        # الشاشتين معاً) وصف اللوحة (كلاهما يفتح الشاشة نفسها)، ثم صف
        # الأداة في الشاشة. الرحلات لمس خالص.
        "tools": ('[data-section-kind="now"] button:has-text("أدواتي")',),
        "pricingTool": ('[data-section-kind="now"] button:has-text("أدواتي")',
                        '[data-sim-tools-list] .mds-object-row:has-text("التكلفة والسعر")'),
        "quantityTool": ('[data-section-kind="now"] button:has-text("أدواتي")',
                         '[data-sim-tools-list] .mds-object-row:has-text("كم أحتاج أن أبيع؟")'),
        "hourTool": ('[data-section-kind="now"] button:has-text("أدواتي")',
                     '[data-sim-tools-list] .mds-object-row:has-text("قيمة ساعة عملك")'),
        "shareTool": ('[data-section-kind="now"] button:has-text("أدواتي")',
                      '[data-sim-tools-list] .mds-object-row:has-text("نصيب المشروع من فاتورة")'),
        "ideaTool": ('[data-section-kind="now"] button:has-text("أدواتي")',
                     '[data-sim-tools-list] .mds-object-row:has-text("راجع فكرتك")'),
    },
    "driver": {
        "driverBooking": ('.mds-tab-bar button:has-text("عملي")',
                          '[data-sim-screen] .mds-order-row'),
        # S-سائق (خطة 1.3، والقرار 75 و): أسعاري صارت صفًّا في مجموعة
        # «عملي» (الأزرار داخل المحتوى صارت صفوفًا تفتح) وعدّل معلوماتي
        # زر تحت «معلوماتي»، والإشعارات من صفّها في اللوحة (G-05 —
        # خطة 1.4).
        "driverPrices": ('.mds-tab-bar button:has-text("ملفي")',
                         '[data-sim-screen] .mds-object-row:has-text("أسعاري")'),
        "driverEdit": ('.mds-tab-bar button:has-text("ملفي")',
                       'button:has-text("عدّل معلوماتي")'),
        "notificationsSetup": ('button[aria-label="القائمة"]',
                                '.mds-side-panel .mds-object-row:has-text("الإشعارات")'),
    },
    "supplier": {
        # قرار 50 (0.16.0): السوق وإعلاناتي تبويبان (فوق في
        # ROLE_TAB_SCREENS) — بلا رحلات: المبدّل القديم حُذف والمحفوظة
        # علامة SA7 خارج الجولة.
    },
    "reviewer": {
        # S-مراجع (خطة 1.5): شاشات الإدارة من مهام A-01 (تبويب «التوصيل»)
        # — كل خطوة لمسة حقيقية كما في touch_audit.
        "adminSignals": ('.mds-tab-bar button:has-text("التوصيل")',
                         '.mds-surface .sim-rows .mds-object-row:has-text("الإشارات المتكررة")'),
        "adminDocs": ('.mds-tab-bar button:has-text("التوصيل")',
                      '.mds-surface .sim-rows .mds-object-row:has-text("الوثائق")'),
        "adminRoad": ('.mds-tab-bar button:has-text("التوصيل")',
                      '.mds-surface .sim-rows .mds-object-row:has-text("طلبات سائق لطريق")'),
        "adminDriverRequests": ('.mds-tab-bar button:has-text("التوصيل")',
                                '.mds-surface .sim-rows .mds-object-row:has-text("طلبات السائقين")'),
        "adminDriverReview": ('.mds-tab-bar button:has-text("التوصيل")',
                              '.mds-surface .sim-rows .mds-object-row:has-text("طلبات السائقين")',
                              '.sim-rows .mds-object-row:has-text("يزن القضاة")'),
        "adminHoldings": ('.mds-tab-bar button:has-text("التوصيل")',
                          '.mds-surface .sim-rows .mds-object-row:has-text("حجوزات لدى الإدارة")'),
        "adminBooking": ('.mds-tab-bar button:has-text("التوصيل")',
                         '.mds-surface .sim-rows .mds-object-row:has-text("حجوزات لدى الإدارة")',
                         '.sim-rows .mds-object-row:has-text("20815")'),
        # المشروع من الإشارات المتكررة (صف الريف المعلَّم) — مسار لمس خالص
        # (البحث يحتاج تعبئة ورحلات الأداة لمس فقط).
        "adminProject": ('.mds-tab-bar button:has-text("التوصيل")',
                         '.mds-surface .sim-rows .mds-object-row:has-text("الإشارات المتكررة")',
                         '.sim-rows .mds-object-row:has-text("حلويات بيت الريف")'),
        "adminDriverRecord": ('.mds-tab-bar button:has-text("السائقون")',
                              '.sim-rows .mds-object-row:has-text("عمر الزعبي")'),
        "adminSuspend": ('.mds-tab-bar button:has-text("السائقون")',
                         '.sim-rows .mds-object-row:has-text("عمر الزعبي")',
                         'button:has-text("أوقف السائق")'),
        "notificationsSetup": ('button[aria-label="القائمة"]',
                                '.mds-side-panel .mds-object-row:has-text("الإشعارات")'),
    },
    "guest": {
        # S-مراجع (خطة 1.4): من دليل الزائر إلى بوابة الدخول فاختيار
        # الاستعمال (G-01) فالمشروع السريع (V-04).
        "usageChoice": ('.mds-segmented button:has-text("دليل السائقين")',
                        '.mds-driver-card:has-text("عمر الزعبي")',
                        'button:has-text("احجز توصيلاً")',
                        'button:has-text("أنشئ حسابًا")'),
        "quickProject": ('.mds-segmented button:has-text("دليل السائقين")',
                         '.mds-driver-card:has-text("عمر الزعبي")',
                         'button:has-text("احجز توصيلاً")',
                         'button:has-text("أنشئ حسابًا")',
                         'label.mds-radio-row:has-text("لدي مشروع")',
                         'button:has-text("متابعة")'),
    },
}

# ---------------------------------------------------------------------------
# خريطة تغطية الجزء 13 — كل فحص: أين يُنفَّذ
# ---------------------------------------------------------------------------
# (رقم الفحص، عنوانه، التغطية، المرجع)
#   coverage = ("here",)                       ينفذهذه الأداة
#            | ("linked", "gate-name")         بوابة قائمة (تُتحقق منها)
#            | ("stage", "A14")                مرحلة أخرى في الخطة (موثقة)
#            | ("na", "السبب")                 لا شيء يُفحص بعد (موثق)

PART13_COVERAGE = [
    (1, "لا عنصر يتجاوز عرض الصفحة", "here", "K3.1، وL4"),
    (2, "h1 واحد بالضبط في كل شاشة", "here", "L7، وY3"),
    (3, "زر رجوع واحد كحد أقصى", "here", "L7"),
    (4, "لا سطحين متجاورين بمسافة أقل من الحد", "here", "L4"),
    (5, "لا Surface داخل Surface", "here", "L4"),
    (6, "لا صف خارج Surface", "here", "L4، وP1"),
    (7, "لا مسافة بين متتاليين أكبر من الحد", "here", "L5"),
    (8, "عنوان الصف في بيانات العينة غير مقصوص", "here", "C2"),
    (9, "« · » لا يبدأ سطراً ولا ينهيه (C2.4)، و«،» لا يبدأ سطراً (C4)", "here", "C2.4، وC4"),
    (10, "لا EntityMark في الصفوف التشغيلية", "here", "C5، والقرار 33"),
    (11, "كل StatusBadge بنصه وأيقونة نغمته", "here", "C6"),
    (12, "رأس المجموعة الملتصق بخلفية غير شفافة", "here", "P1"),
    (13, "لا SearchField في محتوى شاشة لها بحث في الشريط", "here", "L8، والقراران 27 و40"),
    (14, "السحب الرأسي من قابل للضغط يحرك الصفحة", "linked", "الفحص 14: B2/probe-k5-touch"),
    (15, "لا hex ولا px ولا ms خام في CSS جديد", "linked", "ds-raw-values"),
    (16, "لا transform متحرك مع prefers-reduced-motion", "linked", "ds-motion"),
    (17, "بطل واحد وتركيز واحد وزر أساسي واحد كحد أقصى", "here", "T5 (البطل: ds-compose م17)"),
    (18, "شاشة TabBar: لا عنصر ثابت آخر في أسفلها ولا ActionBar", "here", "L1، وL3"),
    (19, "صف الأفعال: زرّان كحد أقصى أولهما primary وسطر واحد على 320", "here", "P6.1"),
    (20, "لا left ولا right في CSS", "here", "R1"),
    (21, "كل مبلغ وتاريخ ووقت وهاتف داخل عزل LTR", "here", "R3 (المبالغ: ds-a11y)"),
    (22, "كل قابل للضغط يصله التركيز وحلقته ظاهرة وله اسم", "linked", "ds-a11y"),
    (23, "التابلت: عمود المحتوى بعرض content-max في الوسط", "here", "V2"),
    (24, "كل README.md مكوّن يبدأ بسطر الحالة", "here", "N2"),
    (25, "الارتفاع المضغوط من size.control-* أو touch-min", "linked", "ds-raw-values (قيم بالرمز وحدها؛ اختيار الدرجة مراجعة)"),
    (26, "المدد والمنحنيات من رموز الحركة", "linked", "ds-motion"),
    (27, "ألوان الضغط والتحديد والخطأ من role.*", "linked", "ds-raw-values (قيم بالرمز وحدها؛ اختيار الدور مراجعة)"),
    (28, "لا box-shadow إلا رموز elevation.* ولا z-index خارج layer.*", "here", "F12"),
    (29, "كل مكوّن جديد له SPEC.md من القالب", "na", "لا مكوّن جديد بعد القائمة المغلقة (الموجز §9): يُفحص أول مكوّن جديد"),
    (30, "لا اسم مهجور يستعمله شيء", "stage", "A13 (بعد حذف المرادفات — القرار 46)"),
    (31, "60 إطاراً ولا تحريك width/height/inset", "stage", "A10 (صفحات مختبر الحركة)"),
    (32, "تلميح «اسأل مايكرو»: قبول K1.5.7", "stage", "A4 (probe-ask-tile)"),
    (33, "TabBar بثوابته في كل دور", "here", "القرار 49، وK7، و21.1"),
    (34, "مواضع التراكوتا الثلاث ≤ 4 في الشاشة، وسطر L6 وحدة واحدة (القرار 71)", "here", "T5 (امتداد ds-signal لا استبداله)، والقرار 71"),
    (35, "الزائر: لا هاتف في DOM ولا أزرار الحساب", "here", "P15، و21.3"),
    (36, "لا تلميح ولا لفة دعوة لغير صاحب المشروع", "here", "K1.5، و21.1"),
    (37, "محاذاة السطح: الرأس والنص على خط واحد", "here", "L10"),
    (38, "القوائم الأفقية: توقف وpadding وحافة ظاهرة", "here", "L9"),
    (39, "كل EmptyState بعلامة K6 أو برسم art المعتمد", "here", "K6، والقرار 48، ومicro-r8/1 §4 (30/12/2026)"),
    (40, "لا TabBar في شاشة فرعية", "here", "L1، والقرار 30"),
    (41, "كل مكوّن له حالة يُرسم بحالتين بتباين 3:1", "here", "Y7، والقرار 49"),
    (42, "هامش الأمان لا يدخل ارتفاع الشريط", "here", "L11، والقرار 49"),
    (43, "كل تبويب فيه أيقونة والنشط Fill", "here", "K7، والقرار 49"),
    (44, "خلايا الفلاتر (.mds-filter-cells) لا تتمرر أبداً وكل خلية ظاهرة كاملة، وشريط الفلاتر (.mds-filter-chips) سطر واحد يتمرر بعقد الحافة المقيسة: طرف الرقاقة التالية ≥ scroll-peek-min (75و للروابط وR2 §3/ف20 لصف الفلاتر)", "here", "P4.1 (الملحق ب)، و75و، وR2 §3"),
    (45, "صف أدوات واحد فوق المحتوى، والمبدّل للعروض وحدها، والزائر في GuestShell استثناء بالاسم (ب4)", "here", "P4، وب4 (الملحق ب)"),
    (46, "كل خلية قائمة: haspopup، وفتح فلترها وحده، وإغلاق صادق، وخياراتها ≤ 15", "here", "P4.1 (الملحق ب)"),
    # 47 «أعمدة الشبكات» محجوز لفحص جولة الهاتف (البند 136/137) — الفحصان
    # الجديدان من القرار 75 يَليانه: 48 (أسطح متتالية بصف واحد — ط.1) و
    # 49 (قراءة معروضة مرتين — C1). إعادة الترقيم تكسر سجل أدلة 47 فلم
    # تُمسّ.
    (48, "سطحان متتاليان أو أكثر كل منهما فيه صف واحد من المكوّن نفسه (OrderRow/BalanceRow/MovementRow/ObjectRow): فشل", "here", "ط.1، وP1، والقرار 75"),
    (50, "زوايا شبكة البلاط (.mds-tile-grid): كل زاوية بلاطة عند زاوية مستطيل الشبكة = radius.signature-outer، وكل زاوية داخلية بين البلاطات = radius.sm (قياس هندسي محسوس، RTL وLTR سواء)؛ وبلاطات المال وحدها (‎.mds-tile--center، القرار 88 §6) زواياها الأربع كلها radius.money-tile (20) — زوايا الشعار 28 و8 تُلغى فيها", "here", "R2 §1، وف9، والقرارات 78ب و79أ و88، والبند 316 — بلاطات الأقسام ‎.mds-tile--action زواياها الأربع 20 كما في الصورة المعتمدة S01"),
    (49, "قراءة معروضة مرتين في الشاشة نفسها: وحدة القراءة (الملصق الدلالي + القيمة المنقطة) — تطابقهما معاً في قراءتين = فشل (C1)، ورقم البطل يكرر رقم مقياس بلا تسمية كيانه = فشل (ف3 «أكمل 12» فوق «التوصيلات 12»)؛ مبلغان متشابهان لحاجتين مختلفتين ليسا تكراراً", "here", "R2 §8أ/§8ب، وف3، والقرار 75 C1"),
]


# البوابات التي تُربط بها الفحوص (يتحقق الربط من وجود ملفها)
LINKED_GATES = {
    "ds-raw-values", "ds-motion", "ds-a11y", "ds-compose", "ds-banned",
    "ds-small-screen", "ds-props", "ds-structure", "ds-imports", "ds-dup",
    "ds-copy", "ds-browsers", "ds-consumer", "ds-lowend", "ds-standalone-mode",
    "ds-lab-fresh", "ds-measure", "ds-states", "ds-hidden-amounts",
    "ds-lab-live", "ds-lab-open", "ds-font-shift", "ds-tabular", "ds-bidi",
    "ds-money", "ds-registry", "ds-signal", "ds-layout",
}


def print_coverage(gate):
    """تطبع خريطة الجزء 13 وتتحقق من وجود البوابات المرتبطة."""
    for num, title, coverage, ref in PART13_COVERAGE:
        if coverage == "here":
            gate.ok(f"13.map/{num}", f"منفَّذ هنا — {title} ({ref})")
        elif coverage == "linked":
            names = {g for g in LINKED_GATES if g in ref} | {
                g for g in ref.replace("(", " ").replace(")", " ").split() if g in LINKED_GATES}
            missing = [g for g in names if not (GATES_DIR / f"{g}.py").is_file()]
            if missing:
                joined = ", ".join(missing)
                gate.fail(f"13.map/{num}", "رابط مكسور: " + joined + " غير موجودة — " + ref)
            else:
                gate.ok(f"13.map/{num}", f"مرتبط — {ref}")
        elif coverage == "stage":
            gate.ok(f"13.map/{num}", f"مرحلة {ref} تملكه (موثق، لا مسكوت عنه) — {title}")
        else:  # na
            gate.ok(f"13.map/{num}", f"غير منطبق بعد — {ref} — {title}")


# ---------------------------------------------------------------------------
# فحوص ثابتة (20، 24، 28) على شجرة الهدف
# ---------------------------------------------------------------------------

# الفحص 20: الخصائص الفيزيائية الاتجاهية (R1). استثناء وحيد موثق: قوس
# الدوّار — border-top-color + border-right-color + border-bottom-color
# بقيمة واحدة متناظرة في القاعدة نفسها (رسم قوس رباعي لا تخطيط اتجاهي؛
# القوس متماثل في RTL وLTR).
PHYSICAL_PROPS_RE = re.compile(
    r"^\s*("
    r"(margin|padding|border)-(left|right)(-(width|style|color))?\s*:"
    r"|left\s*:|right\s*:"
    r"|inset-inline[^:]*left|text-align\s*:\s*(left|right)"
    # 13.20 (R2 §8ب/ف9 — جولة متابعة 79): الزوايا المكتوبة فيزيائياً هي
    # عائلة العيب نفسها التي شخّصها المرجع §7 («الزوايا مكتوبة بخصائص
    # فيزيائية (border-top-left-radius…)») — كل زوايا الأركان الفيزيائية
    # (radius/color/width/style) وحشوات وهوامش التمرير الفيزيائية
    # تُكتب منطقية: border-start-start-radius… وscroll-padding-inline.
    r"|border-(top|bottom)-(left|right)(-(radius|width|style|color))?\s*:"
    r"|scroll-(padding|margin)-(left|right)\s*:"
    r")"
)

# إعفاء موثّق محصور (أمر المنسق 26/12/2026، الفحصان 20 و28 وحدهما):
# ‏ChartQuad.css وChartTanks.css نسخ حرفي من نموذجيهما المعتمدين
# (micro-r5/1-components §2.4 و§2.6 — القرار 91 «النسخ أولاً»)، وهندسة
# النموذج نفسها مكتوبة بإزاحات فيزيائية (left/right لعمودي الأربعة
# وحافة المكعب) وطبقات z-index رقمية وظل الحافة مدرّجاً خاماً، فتبقى
# في النسخ كما نُقلت حرفياً.
#
# وإعفاء موثّق محصور ثانٍ (أمر المنسق 27/12/2026 — البند 218 حصة
# MicroLogo وحده، الفحصان 20 و28 وحدهما): MicroLogo.css نسخة حرفية
# من ملف نموذج الشعار المعتمد (micro-r6/src/components/MicroLogo/
# MicroLogo.css نفسه — القرار 93 «النسخ أولاً»)، وهندسة النموذج نفسها
# مكتوبة بإزاحات فيزيائية من يسار لوحة الشعار (left: 0 لمواضع القطعة
# واللوحة والانتقال وسطر الكتابة، ورأس التلميح من --mds-micro-logo-
# tip-point) — والشعار لا يُعكس في RTL (مواضع القطع محسوبة من يسار
# اللوحة كما في ملفه)، فتبقى في النسخة كما نُقلت حرفياً.
#
# الإعفاءان محصوران بهذه الملفات وحدها وبالفحصين وحدهما: كل ملف آخر
# يُرصد كأمس، وشواهد bad/clean لا تمس (أسماؤها مختلفة)، والمواضع
# المعفاة تُذكر في سطر النتيجة لا تُمسكت مسكوتاً — نمط الاستثناءات
# الموثقة نفسه (README §5 للقرارين 91 و93).
CHART_COPY_EXEMPT_SUFFIXES = (
    "components/ChartQuad/ChartQuad.css",
    "components/ChartTanks/ChartTanks.css",
)

MICROLOGO_COPY_EXEMPT_SUFFIXES = (
    "components/MicroLogo/MicroLogo.css",
)


def is_chart_copy_exempt(path, target_root):
    """الملفات المُعفاة وحدها — بالموضع لا بالاسم: مسار نسبي ينتهي
    بإحدى لاحقات المجلدات المُعفاة داخل components (ChartQuad و
    ChartTanks بقرار 91، وMicroLogo بقرار 93 — النسخ أولاً)."""
    rel = rel_of(path, target_root).replace("\\", "/")
    return (
        rel.endswith(CHART_COPY_EXEMPT_SUFFIXES)
        or rel.endswith(MICROLOGO_COPY_EXEMPT_SUFFIXES)
    )


def check_css_logical(gate, target_root, files):
    """الفحص 20 — لا left ولا right ولا margin-left وأخواتها في CSS."""
    violations = []
    by_file = {}
    waived = 0
    for path in files:
        src = path.read_text(encoding="utf-8")
        lines = src.splitlines()
        exempt = is_chart_copy_exempt(path, target_root)
        i = 0
        while i < len(lines):
            line = lines[i]
            m = PHYSICAL_PROPS_RE.match(line)
            if m:
                prop = m.group(1).strip().rstrip(":")
                # استثناء قوس الدوّار: الجانب الملون واحد من ثلاثة متناظرة
                if prop.startswith("border-") and prop.endswith("-color"):
                    prev = lines[i - 1].strip() if i > 0 else ""
                    nxt = lines[i + 1].strip() if i + 1 < len(lines) else ""
                    same_val = re.match(r"^\s*border-(top|bottom)-color\s*:", prev if prev.startswith("border-") else nxt)
                    if same_val:
                        i += 1
                        continue
                # الإعفاء الموثّق المحصور: مواضع النسخ الحرفي في الملفين
                # المُعفيين تُحصى وتُذكر، ولا تُرصد أعطالاً (القرار 91).
                if exempt:
                    waived += 1
                    i += 1
                    continue
                violations.append(f"{rel_of(path, target_root)}:{i + 1}: {prop}")
                by_file.setdefault(rel_of(path, target_root), 0)
                by_file[rel_of(path, target_root)] += 1
            i += 1
    detail = f"{len(violations)} موضعاً" + (
        " — " + ", ".join(violations[:6]) + ("…" if len(violations) > 6 else "")
        if violations else "")
    if waived:
        detail = (detail or "كل الخصائص منطقية") + f"؛ {waived} مواضع معفاة موثقة (نسخ حرفي — القراران 91 و93) في ChartQuad/ChartTanks/MicroLogo"
    (gate.fail if violations else gate.ok)("13.20/physical-css", detail or "كل الخصائص منطقية")


def check_readme_status(gate, target_root, comps_dir):
    """الفحص 24 — كل README.md مكوّن يبدأ بسطر الحالة (N2)."""
    if not comps_dir.is_dir():
        gate.na("13.24/readme-status", f"لا مجلد مكوّنات في {rel_of(comps_dir, target_root)}")
        return
    missing, bad = [], []
    status_re = re.compile(r"^الحالة:\s*(مسودة|معتمد|مهجور)")
    for comp in sorted(p for p in comps_dir.iterdir() if p.is_dir()):
        readme = comp / "README.md"
        if not readme.is_file():
            missing.append(comp.name)
            continue
        head = [ln.strip() for ln in readme.read_text(encoding="utf-8").splitlines()[:12] if ln.strip()]
        if not any(status_re.match(ln) for ln in head):
            bad.append(comp.name)
    problems = [f"بلا README: {', '.join(missing)}"] if missing else []
    problems += [f"بلا سطر حالة: {', '.join(bad)}"] if bad else []
    (gate.fail if problems else gate.ok)(
        "13.24/readme-status",
        "؛ ".join(problems) if problems else f"{len(list(comps_dir.iterdir()))} مكوّناً، كل واحد بسطر حالة",
    )


def check_shadow_layer(gate, target_root, files):
    """الفحص 28 — box-shadow الظل لا يكون إلا elevation.float، ولا z-index
    خارج layer.* (F12). الحلقات (0 0 0 W color — هالة التركيز وحلقة
    النقطة وحد الصورة والقص inset) ليست ظلال ارتفاع فلا تُحظر؛ الظل فيه
    إزاحة أو غباش غير مسموح به إلا برمز الارتفاع."""
    shadow_v, z_v = [], []
    waived = 0
    ring_re = re.compile(r"box-shadow\s*:\s*(inset\s+)?0\s+0\s+0\s+")
    for path in files:
        exempt = is_chart_copy_exempt(path, target_root)
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines()):
            stripped = line.strip()
            if "box-shadow" in stripped:
                value = stripped.split(":", 1)[1].strip().rstrip(";").strip() if ":" in stripped else ""
                is_ring = bool(ring_re.match(stripped)) or value.startswith("inset")
                # البند 253: عائلة elevation.* كلها رموز ارتفاع (float وsurface
                # وnotification-banner من micro-r5/2) — الظل برمز منها حلال.
                is_none_or_float = value in ("none",) or "var(--mds-elevation-" in value
                if not (is_ring or is_none_or_float):
                    if exempt:
                        waived += 1
                    else:
                        shadow_v.append(f"{rel_of(path, target_root)}:{i + 1}")
            m = re.match(r"^\s*z-index\s*:\s*(.+?)\s*;?\s*$", stripped)
            if m:
                value = m.group(1).rstrip(";").strip()
                if "var(--mds-layer-" not in value:
                    if exempt:
                        waived += 1
                    else:
                        z_v.append(f"{rel_of(path, target_root)}:{i + 1} ({value})")
    problems = []
    if shadow_v:
        problems.append(f"ظل خارج elevation.float: {', '.join(shadow_v[:6])}{'…' if len(shadow_v) > 6 else ''}")
    if z_v:
        problems.append(f"z-index خارج layer.*: {', '.join(z_v[:6])}{'…' if len(z_v) > 6 else ''}")
    detail = "؛ ".join(problems) if problems else "كل الظلال ارتفاع وكل الطبقات رموز"
    if waived:
        detail += f"؛ {waived} مواضع معفاة موثقة (نسخ حرفي — القراران 91 و93) في ChartQuad/ChartTanks/MicroLogo"
    (gate.fail if problems else gate.ok)("13.28/shadow-layer", detail)


def run_static_checks(gate, target):
    """الفحوص الثابتة على شجة الهدف (ds/src أو شاهد)."""
    root = Path(target)
    css_files = []
    for sub in ("ds/src", "src"):
        base = root / sub
        if base.is_dir():
            css_files = sorted(base.rglob("*.css"))
            break
    else:
        if (root / "styles.css").is_file():
            css_files = [root / "styles.css"]
    if not css_files:
        gate.na("13.20/physical-css", "لا ملفات CSS في الهدف")
        gate.na("13.28/shadow-layer", "لا ملفات CSS في الهدف")
    else:
        check_css_logical(gate, root, css_files)
        check_shadow_layer(gate, root, css_files)
    comps = None
    for sub in ("ds/src/components", "src/components", "components"):
        if (root / sub).is_dir():
            comps = root / sub
            break
    if comps is None and root.name in ("bad", "clean"):
        comps = root
    check_readme_status(gate, root, comps if comps else root / "nonexistent")


# ---------------------------------------------------------------------------
# مسبار DOM واحد لكل الفحوص المتصفحية (يعمل داخل الصفحة؛ بايثون تقرر)
# ---------------------------------------------------------------------------

PROBE_JS = r"""
(args) => {
  const scope = args.scopeSelector ? document.querySelector(args.scopeSelector) : document.body;
  if (!scope) return { missing: true, scopeSelector: args.scopeSelector };
  const vw = document.documentElement.clientWidth;
  const parse = (s) => {
    if (!s || typeof s !== 'string') return null;
    const m = s.match(/^rgba?\(\s*(\d+)\s*[, ]\s*(\d+)\s*[, ]\s*(\d+)(?:\s*[,/]\s*([\d.]+))?/);
    return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null;
  };
  const same = (a, b) => !!a && !!b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  const desc = (el) => {
    const cls = (typeof el.className === 'string' && el.className) || '';
    return el.tagName.toLowerCase() + (cls ? '.' + cls.split(/\s+/).slice(0, 2).join('.') : '');
  };
  const vis = (el) => {
    if (!el || !el.getBoundingClientRect) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  };
  const px = (v) => { const m = /^([\d.]+)px$/.exec(v || ''); return m ? parseFloat(m[1]) : null; };
  // الحافة المنطقية للبداية (RTL: اليمين) — كل مقارنات المحاذاة تقرأها
  const isRtl = () => getComputedStyle(document.documentElement).direction === 'rtl';
  const startOf = (el) => { const r = el.getBoundingClientRect(); return isRtl() ? r.right : r.left; };

  const T = args.tokens;   // {signal, signalText, signalTint, surfaceToSurface, sectionToSection,
                           //  emptyMark, screenMargin, contentMax, scrollPeekMin, touchMin}
  const SIGNALS = [T.signal, T.signalText, T.signalTint];
  const isSignalColor = (rgb) => SIGNALS.some((s) => same(s, rgb));

  // الرمز المجمد (شعار): كما في ds-signal — لا يُحسب (T5).
  const isBrandSymbol = (el) => {
    if (el.closest('.mds-guest-mark')) return true;
    if (!el.closest('.mds-ask-button, .mds-ask-answer-symbol, .mds-ask-thinking-symbol, .mds-ask-about-this')) return false;
    const svg = el.ownerSVGElement || (el.tagName && el.tagName.toLowerCase() === 'svg' ? el : null);
    return !!svg && !!svg.querySelector('#micro-symbol-master-2');
  };
  const CHART_ROOTS = '.mds-chart-line-svg, .mds-chart-bars, .mds-chart-compare, .mds-chart-stacked, .mds-chart-ranked';
  // K6: علامة الفراغ موضع واحد (الدائرة وأيقونتها معاً)
  // القرار 71 (استثناء بسطر L6 وحده): سطر «طلبات اليوم» يُحسب وحدة
  // إشارة واحدة بمواضع التراكوتا الثلاثة (النقطة، وكلمة «اليوم»،
  // والمجموع). العلامة ثابتة يضعها مكوّنه أو المحاكاة على جذره:
  // data-ds-signal-line="l6-today" — ولا تُكرَّم إلا على موضعيها
  // المعلنين (ObjectRow سطر L6 الأصلي، ورأس قسم اليوم المدموج بعد
  // القرار 75(د): النقطة والكلمة والمجموع انتقلت إلى الرأس)، فأي صف
  // آخر بمواضع متعددة يبقى يُحسبها كلها ويفشل.
  const L6_TODAY = '.mds-object-row[data-ds-signal-line="l6-today"], .sim-ord-day-head[data-ds-signal-line="l6-today"]';
  // K2.4 (القرار 17): صف اقتراحات «اسأل مايكرو» موضع إشارة واحداً —
  // الأزرار الثلاثة/الأربعة كلها brand-signal-tint كقناة واحدة تحت
  // آخر جواب، لا أربعة مواضع (نمط تجميع الرسوم وعلامة الفراغ نفسه).
  // القرار 75(ز1): مركز الاقتراحات الثاني فوق مربع الكتابة في المنطقة
  // العائمة (المحادثة الفارغة) — القناة نفسها بقلمها نفسه، فالتجميع
  // نفسه: حتى 4 أزرار tint موضع واحد.
  const ASK_SUGGESTIONS = '.mds-ask-suggestions, .mds-ask-panel-suggestions';
  const UNIT_GROUP = CHART_ROOTS + ', .mds-empty-state-mark, ' + L6_TODAY + ', ' + ASK_SUGGESTIONS;

  const out = {};

  // ── الفحص 2: h1 واحد ────────────────────────────────────────────────
  out.h1Count = [...scope.querySelectorAll('h1')].filter(vis).length;

  // ── الفحص 3: زر رجوع واحد ──────────────────────────────────────────
  out.backButtons = [...scope.querySelectorAll('button, a')]
    .filter((el) => vis(el) && (el.getAttribute('aria-label') || '').includes('رجوع'))
    .map(desc);

  // ── الفحص 12: رأس ملتصق بخلفية شفافة ────────────────────────────────
  // البند 182 (أمر المنسق 23/12/2026 — لا يكفي التوثيق وحده): الحالة
  // الوحيدة المقبولة لشفافية عنصر لاصق هي أن يغطي ابنُه المعتم كل
  // الجزء المرسوم منه — بقياس فعلي لا باسم صنف: عيّنات elementFromPoint
  // على مستطيله داخل الشاشة (القصّ clip-path يقطع اللمس كما يقطع
  // الرسم — عقد طيّ 496fbf98 — فالنقطة التي لا تصيب شجرته لا تُرسم
  // أصلاً ولا تُحسب عليه، والتي تصيبها يجب أن تجد خلفية معتمة بين
  // العنصر المصاب واللاصق نفسه). عنصر لاصق شفاف لا يرسم شيئاً البتة،
  // أو يرسم نقطة بلا سند معتم، يبقى مخالفاً كما كان — الشاهد في
  // --prove (bad) يثبت بقاء فشل الرأس اللاصق الشفاف العاري.
  const opaqueUpToSticky = (el, sticky) => {
    let n = el;
    while (n && n !== sticky) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c && c[3] >= 0.99) return true;
      n = n.parentElement;
    }
    return false;
  };
  const coveredDrawnPart = (sticky) => {
    const r = sticky.getBoundingClientRect();
    const left = Math.max(r.left, 0), right = Math.min(r.right, vw);
    const top = Math.max(r.top, 0), bottom = Math.min(r.bottom, document.documentElement.clientHeight);
    if (right - left < 2 || bottom - top < 2) return false; // خارج الشاشة: لا قياس — مخالفة كما كانت
    const step = 16;
    let drawn = 0;
    for (let y = top + step / 2; y < bottom; y += step) {
      for (let x = left + step / 2; x < right; x += step) {
        const hit = document.elementFromPoint(x, y);
        if (!hit || !sticky.contains(hit)) continue; // لا رسم هنا — ليس على اللاصق
        drawn++;
        if (!opaqueUpToSticky(hit, sticky)) return false; // يرسم بلا سند معتم
      }
    }
    return drawn > 0; // لم يرسم شيئاً → ليست الحالة المقبولة
  };
  out.stickyTransparent = [...scope.querySelectorAll('*')]
    .filter((el) => vis(el) && getComputedStyle(el).position === 'sticky')
    .filter((el) => { const c = parse(getComputedStyle(el).backgroundColor); return !c || c[3] < 0.99; })
    .filter((el) => !coveredDrawnPart(el))
    .map(desc);

  // ── الفحص 11: StatusBadge بنصه وأيقونته ──────────────────────────────
  const badges = [...scope.querySelectorAll('.mds-status-badge')].filter(vis);
  out.badgeNoIcon = badges.filter((b) => !b.querySelector('svg')).map(desc);
  out.badgeNoText = badges.filter((b) => !b.textContent.trim()).map(desc);

  // ── الفحص 10: EntityMark في الصفوف التشغيلية ────────────────────────
  const opRows = [...scope.querySelectorAll(args.operationalRows.join(','))].filter(vis);
  out.marksInRows = [];
  for (const row of opRows) {
    for (const m of row.querySelectorAll('.mds-entity-mark')) {
      // استثناءا القرار 33: صورة الشخص في صفوف القرار وصورة الغلاف —
      // العلامة التي تحمل صورة (mds-entity-mark-image) مسموحة.
      if (!m.querySelector('.mds-entity-mark-image')) {
        out.marksInRows.push(desc(row) + ' يحمل ' + desc(m));
      }
    }
  }

  // ── الفحص 5: Surface داخل Surface وبطاقة داخل بطاقة ────────────────
  const cardSel = args.cardRoots.join(',');
  out.nestedSurfaces = [...scope.querySelectorAll('.mds-surface .mds-surface')].filter(vis).map(desc);
  out.nestedCards = [...scope.querySelectorAll(cardSel)]
    .filter((c) => vis(c) && c.parentElement && c.parentElement.closest(cardSel))
    .map((c) => desc(c.parentElement) + ' داخل ' + desc(c));

  // ── الفحص 6: صف خارج Surface ───────────────────────────────────────
  const ROW_HOSTS = '.mds-surface, .mds-sheet-panel, .mds-side-panel, .mds-notification-center, .mds-agenda-list';
  out.orphanRows = [...scope.querySelectorAll(args.rowClasses.join(','))]
    .filter(vis)
    .filter((r) => !r.closest(ROW_HOSTS))
    .map(desc);

  // ── الفحص 4: سطحان متجاوران بأقل من الحد ────────────────────────────
  const minGap = T.surfaceToSurface - 1;
  const surfaceEls = [...scope.querySelectorAll('.mds-surface')];
  if (cardSel) surfaceEls.push(...scope.querySelectorAll(cardSel));
  const surfaces = surfaceEls.filter(vis).filter((el, i, arr) => arr.indexOf(el) === i);
  out.closeSurfaces = [];
  for (let i = 0; i < surfaces.length; i++) {
    for (let j = i + 1; j < surfaces.length; j++) {
      const a = surfaces[i], b = surfaces[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const xOverlap = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const yOverlap = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (xOverlap > 1 && yOverlap <= 1) {
        const gap = Math.max(rb.top, ra.top) - Math.min(ra.bottom, rb.bottom);
        if (gap > 0 && gap < minGap) out.closeSurfaces.push(desc(a) + ' ↔ ' + desc(b) + ' (' + gap.toFixed(1) + 'px)');
      } else if (yOverlap > 1 && xOverlap <= 1) {
        const gap = Math.max(rb.left, ra.left) - Math.min(ra.right, rb.right);
        if (gap > 0 && gap < minGap) out.closeSurfaces.push(desc(a) + ' ↔ ' + desc(b) + ' (' + gap.toFixed(1) + 'px)');
      }
    }
  }

  // ── الفحص 48 (ط.1 من POLISH-1.0 — القرار 75): سطحان متتاليان أو
  // أكثر، كل منهما فيه صف واحد من المكوّن نفسه (OrderRow أو
  // BalanceRow أو MovementRow أو ObjectRow): فشل — P1: الصفوف من نوع
  // واحد تُقرأ بالتتابع فتُجمع داخل سطح واحد لكل مجموعة. «المتتالية»:
  // سطحان مفردان أشقاء في الحاوية نفسها بلا سطح غير مفرد ولا رأس
  // قسم بينهما (رأس القسم يفصل المجموعات — المسافة وحدها لا تفصل).
  out.singleRowSurfaces = [];
  {
    const ROW_SELS = '.mds-order-row, .mds-balance-row, .mds-movement-row, .mds-object-row';
    const rowHost = (r) => r.closest('.mds-surface');
    const flat = [...scope.querySelectorAll('.mds-surface')].filter(vis)
      .filter((s, i, arr) => arr.indexOf(s) === i);
    const singlesOf = (s) => [...s.querySelectorAll(ROW_SELS)].filter(vis);
    let run = [];
    const flush = () => {
      if (run.length >= 2) {
        out.singleRowSurfaces.push(
          'أسطح متتالية (' + run.length + ') صفٌّ واحد في كل منها: '
          + run.map((s) => { const r = singlesOf(s)[0]; return desc(s) + ' [' + (r ? (r.textContent || '').trim().slice(0, 18) : '') + ']'; }).join(' ثم '));
      }
      run = [];
    };
    for (const s of flat) {
      // السطح المفرد: صف تشغيلي واحد يستضيفه السطح نفسه (لا صف داخل
      // سطح ابن — ذلك تركيب أعمق لا يُحسب)، والصف بلا أشقاء من فئات
      // الصفوف في السطح نفسه.
      const rows = singlesOf(s);
      let isSingle = false;
      if (rows.length === 1) {
        const r = rows[0];
        if (rowHost(r) === s) {
          const sibs = [...s.children].filter((c) => c.contains(r) || r.contains(c) || c.querySelector(ROW_SELS));
          isSingle = sibs.filter((c) => c !== r && c.querySelector && c.querySelector(ROW_SELS) === r).length > 0
            || s.children.length === 1;
        }
      }
      if (isSingle) {
        const prev = run[run.length - 1];
        if (prev && prev.parentElement === s.parentElement
            && [...prev.parentElement.children].indexOf(prev) === [...prev.parentElement.children].indexOf(s) - 1) {
          run.push(s);
        } else if (prev && prev.parentElement === s.parentElement) {
          run.push(s);
        } else {
          flush();
          run = [s];
        }
      } else {
        flush();
      }
    }
    flush();
  }

  // ── الفحص 7: مسافة بين متتاليين أكبر من الحد ────────────────────────
  const maxGap = T.sectionToSection + 1;
  out.bigGaps = [];
  const scanGaps = (container) => {
    const kids = [...container.children].filter(vis);
    for (let i = 0; i + 1 < kids.length; i++) {
      const ra = kids[i].getBoundingClientRect(), rb = kids[i + 1].getBoundingClientRect();
      if (Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left) <= 1) continue; // ليس فوق بعض
      const gap = rb.top - ra.bottom;
      if (gap > maxGap) out.bigGaps.push(desc(kids[i]) + ' ← ' + gap.toFixed(0) + 'px → ' + desc(kids[i + 1]));
    }
  };
  scanGaps(scope);
  for (const sec of scope.querySelectorAll('.mds-section, section')) scanGaps(sec);

  // ── الفحص 8: عنوان صف مقصوص في بيانات العينة ────────────────────────
  out.clippedTitles = [];
  for (const t of scope.querySelectorAll(args.rowTitleClasses.join(','))) {
    if (!vis(t)) continue;
    if (t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1) {
      out.clippedTitles.push(desc(t) + ' «' + t.textContent.trim().slice(0, 20) + '»');
    }
  }

  // ── الفحص 9: فاصل يبدأ أو ينهي سطراً مرسوماً ────────────────────────
  // C2.4: القراءة بالقياس لا innerText (حكم المالك في البند 95): كروميوم
  // يكسر innerText عند حدود الصناديق داخل سطر مرسوم واحد (عناصر المال
  // المرنة ونص القارئ المقصوص) فتظهر فواصل سليمة «سطوراً» زوراً. هنا
  // يُقاس السطر المرسوم فعلاً: صندوق الفاصل نفسه بRange.getClientRects
  // يقارن بما حوله في النطاق — بالشريط الرأسي (نفس السطر) ومعه جهة
  // البداية (RTL: ما على يمينه قبل وما على يساره بعد): فاصل لا شيء
  // مرسوم قبله على سطره يبدأ السطر، ولا شيء بعده ينهيه. النمط المقصوص
  // (mds-visually-hidden) ليس حبراً فلا يُحسب، والقياس هندسي صرف فلا
  // يكسره تجبير display للعناصر المرنة داخل inline.
  out.badLines = [];
  {
    const drawnEl = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      if ((cs.position === 'absolute' || cs.position === 'fixed')
          && el.getBoundingClientRect().width <= 2) return false;
      return true;
    };
    const drawnNode = (node) => {
      let el = node.parentElement;
      while (el && el !== scope.parentElement) {
        if (!drawnEl(el)) return false;
        el = el.parentElement;
      }
      return true;
    };
    const rectsOf = (node, from, to) => {
      try {
        const r = document.createRange();
        r.setStart(node, from); r.setEnd(node, to);
        return [...r.getClientRects()].filter((x) => x.width > 0 && x.height > 0);
      } catch { return []; }
    };
    const rtl = isRtl();
    const sameBand = (a, b) => a.top < b.bottom - 1 && b.top < a.bottom - 1;
    const isBefore = (a, s) => rtl ? a.right > s.right - 1 : a.left < s.left + 1;
    const isAfter = (a, s) => rtl ? a.left < s.left + 1 : a.right > s.right - 1;
    // كل العقد النصية المرسومة في النطاق بصناديقها (كل سطر مرسوم صندوق)
    const texts = [];
    {
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        if (!n.textContent || !n.textContent.trim()) continue;
        if (!drawnNode(n)) continue;
        texts.push({ node: n, rects: rectsOf(n, 0, n.textContent.length) });
      }
    }
    for (const { node, rects } of texts) {
      const txt = node.textContent;
      for (let i = 0; i < txt.length; i++) {
        const ch = txt[i];
        if (ch !== '·' && ch !== '،') continue;
        const sepRects = rectsOf(node, i, i + 1);
        if (!sepRects.length) continue;                     // غير مرسوم
        let hasBefore = false, hasAfter = false;
        for (const { node: n2, rects: r2 } of texts) {
          if (n2 === node) continue;                         // العقدة نفسها أدناه بأجزائها
          for (const x of r2) {
            for (const s of sepRects) {
              if (!sameBand(x, s)) continue;
              if (!hasBefore && isBefore(x, s)) hasBefore = true;
              if (!hasAfter && isAfter(x, s)) hasAfter = true;
            }
          }
        }
        // أجزاء العقدة نفسها قبل الفاصل وبعده (بلا صندوق الفاصل نفسه)
        const pre = txt.slice(0, i), post = txt.slice(i + 1);
        if (pre.trim()) {
          for (const x of rectsOf(node, 0, i)) for (const s of sepRects) {
            if (sameBand(x, s) && isBefore(x, s)) hasBefore = true;
          }
        }
        if (post.trim()) {
          for (const x of rectsOf(node, i + 1, txt.length)) for (const s of sepRects) {
            if (sameBand(x, s) && isAfter(x, s)) hasAfter = true;
          }
        }
        const clean = (s) => s.replace(/\s+/g, ' ').trim().slice(0, 28);
        /* 126 (الدياغنوزس): حكم بالنص — C2.4 يحكم « · » وحده (لا يبدأ سطراً
           ولا ينهيه)، وC4 يحكم «،» البادئة فقط («، 2» خطأ يُصلح). أما نهاية
           سطر ملفوف بـ«،» ملتصقة بكلمتها فسليمة طباعياً ولا نصّ يحكمها —
           لا إرخاء لما يطلبه C2.4: الذراعان كاملتان للـ« · ». */
        if (!hasBefore) out.badLines.push('«' + clean(ch + post) + '» يبدأ سطراً مرسوماً');
        if (ch === '·' && !hasAfter) out.badLines.push('«' + clean(pre + ch) + '» ينهي سطراً مرسوماً');
      }
    }
  }

  // ── الفحص 17: تركيز واحد وزر أساسي واحد ─────────────────────────────
  out.focusSurfaces = [...scope.querySelectorAll('.mds-surface--focus')].filter(vis).map(desc);
  out.primaryButtons = [...scope.querySelectorAll('.mds-button--primary')].filter(vis).map(desc);

  // ── الفحص 18: شاشة TabBar بلا عنصر ثابت آخر أسفلها ──────────────────
  out.tabBarPresent = !!document.querySelector('.mds-tab-bar');
  out.extraFixedBottom = [];
  out.actionBars = [...scope.querySelectorAll('.mds-action-bar')].filter(vis).map(desc);
  if (out.tabBarPresent) {
    for (const el of document.querySelectorAll('body *')) {
      if (!vis(el) || el.tagName === 'HTML' || el.tagName === 'BODY') continue;
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
      if (el.closest('.mds-tab-bar') || el.matches('.mds-tab-bar')) continue;
      if (el.closest('[data-sim-tabbar]')) continue;
      const r = el.getBoundingClientRect();
      if (r.height > 220) continue;                    // طبقة كاملة (غشاء/ورقة) لا شريط
      // عنصر داخل المنظر فقط: ما خارج الشاشة الحالية ليس في هذه الشاشة
      if (r.top >= window.innerHeight || r.bottom <= 0) continue;
      if (r.bottom > window.innerHeight * 0.72 && r.top > window.innerHeight * 0.4) {
        out.extraFixedBottom.push(desc(el));
      }
    }
  }

  // ── الفحص 19: صف الأفعال ───────────────────────────────────────────
  // نطاقه P6.1 (سطر الأزرار تحت الملخص) لا أزرار قرار P11 (قائمة
  // الاختيارات من زر إلى ثلاثة بمواصفتها الخاصة) ولا أزرار الأوراق
  const P11_ZONE = '.mds-next-action-card, .mds-decision-card, .mds-review-card, .mds-driver-approval-card, .mds-sheet, .mds-side-panel, .mds-confirm-sheet';
  out.actionRows = [];
  for (const btn of scope.querySelectorAll('.mds-button--sm')) {
    if (!vis(btn)) continue;
    if (btn.closest(P11_ZONE)) continue;
    const row = btn.parentElement;
    if (!row || /mds-object-row|mds-quick-actions-tile|mds-tab-bar/.test(row.className || '')) continue;
    const cs = getComputedStyle(row);
    if (cs.display !== 'flex' && cs.display !== 'grid') continue;
    const kids = [...row.children].filter(vis);
    const buttons = kids.filter((k) => [...(k.classList || [])].some((c) => c.startsWith('mds-button')));
    if (buttons.length < 1 || buttons.length > 2) { if (buttons.length > 2) out.actionRows.push({ desc: desc(row), problem: buttons.length + ' أزرار' }); continue; }
    if (!buttons.some((b) => b.classList.contains('mds-button--primary') || b.classList.contains('mds-button--tone-anchor'))) continue;
    const first = buttons[0].classList;
    const firstOk = first.contains('mds-button--primary') || first.contains('mds-button--tone-anchor');
    const oneLine = buttons.every((b) => {
      const rb = b.getBoundingClientRect(), r0 = buttons[0].getBoundingClientRect();
      return rb.top < r0.bottom - 2 && rb.bottom > r0.top + 2;
    });
    // سطر واحد على المقاس الأساسي (P6.1 «سطر واحد على 320») — وعند خط
    // 200% يُسمح بالالتفاف لسطرين ويزيد الارتفاع (عمود 23.20 نفسه الذي
    // بُني عليه إصلاح ActionBar للوكيل الأول 427a3c84: الزر ينكسر لسطرين
    // لا يفيض أفقياً). القراءة من الخط المحسوب للجذر — المختبر والمحاكاة
    // يضبطانه بالطريقة نفسها (fontSize %).
    const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const font200 = rootFont / 16 >= 1.99;
    const problems = [];
    if (!firstOk) problems.push('الأول ليس primary/tone-anchor');
    if (!oneLine && !font200) problems.push('ملتف على سطرين');
    if (problems.length) out.actionRows.push({ desc: desc(row), problem: problems.join(' و') });
  }

  // ── الفحص 13: SearchField في المحتوى (محاكاة) ──────────────────────
  out.searchFieldsInContent = [];
  if (args.sim) {
    const bar = scope.querySelector('.mds-context-bar');
    if (bar) {
      out.searchFieldsInContent = [...scope.querySelectorAll('.mds-search-field')]
        .filter(vis)
        .filter((f) => !f.closest('.mds-context-bar'))
        .map(desc);
    }
  }

  // ── الفحص 21: تاريخ ووقت وهاتف خارج العزل ──────────────────────────
  out.unisolated = [];
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const DATE_RE = /\d{1,2}\/\d{1,2}(\/\d{2,4})?/;
  const TIME_RE = /\d{1,2}:\d{2}/;
  const PHONE_RE = /(\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7})/;
  let tn;
  while ((tn = walker.nextNode())) {
    const txt = tn.textContent;
    if (!/\d/.test(txt)) continue;
    const hit = DATE_RE.test(txt) || TIME_RE.test(txt) || PHONE_RE.test(txt);
    if (!hit) continue;
    const el = tn.parentElement;
    if (!el || !vis(el)) continue;
    let node = el, isolated = false;
    while (node && node !== scope.parentElement) {
      if (node.tagName === 'BDI' || node.getAttribute('dir') === 'ltr') { isolated = true; break; }
      node = node.parentElement;
    }
    if (!isolated) out.unisolated.push(desc(el) + ' «' + txt.trim().slice(0, 22) + '»');
  }

  // ── الفحص 34: ميزانية التراكوتا الثلاث درجات ────────────────────────
  const unitKey = (el) => {
    let node = el;
    while (node && node.tagName && node.tagName.toLowerCase() !== 'svg') node = node.parentElement;
    return (node && node.tagName && node.tagName.toLowerCase() === 'svg') ? node : el;
  };
  const units = [];
  const unitMap = new Map();
  for (const el of scope.querySelectorAll('*')) {
    if (!vis(el)) continue;
    if (isBrandSymbol(el)) continue;
    const cs = getComputedStyle(el);
    const props = [];
    for (const colorProp of ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor']) {
      const c = parse(cs[colorProp]);
      if (c && c[3] > 0.5 && isSignalColor(c)) { props.push(colorProp); break; }
    }
    if (!props.length) continue;
    if (el.closest('.mds-object-row--landed')) continue;      // «وصل هنا» لحظي — لا يُحسب
    const key = el.closest(UNIT_GROUP) || unitKey(el);        // الرسم الواحد موضع واحد
    if (!unitMap.has(key)) { unitMap.set(key, { els: [] }); units.push(unitMap.get(key)); }
    unitMap.get(key).els.push(el);
  }
  const ROOTS = args.componentRoots;
  const rootOf = (el) => {
    let node = el;
    while (node) {
      const cls = typeof node.className === 'string' ? node.className.split(/\s+/) : [];
      for (const c of cls) if (ROOTS.includes(c)) return c;
      node = node.parentElement;
    }
    return null;
  };
  out.signalUnits = [];
  out.signalPerComponent = [];
  const perComponent = new Map();
  for (const u of units) {
    out.signalUnits.push(u.els.map(desc).slice(0, 2).join('+'));
    const root = rootOf(u.els[0]);
    if (root) perComponent.set(root, (perComponent.get(root) || 0) + 1);
  }
  for (const [root, count] of perComponent) {
    if (count > 1) out.signalPerComponent.push(root + ' يحمل ' + count);
  }

  // ── الفحص 37: محاذاة السطح ─────────────────────────────────────────
  out.alignment = [];
  for (const sec of scope.querySelectorAll('.mds-section')) {
    const title = sec.querySelector('.mds-section-title');
    const surface = sec.querySelector('.mds-surface');
    if (title && surface && vis(title) && vis(surface)) {
      const dx = Math.abs(startOf(title) - startOf(surface));
      if (dx > 1) out.alignment.push('رأس «' + title.textContent.trim().slice(0, 14) + '» مزاح ' + dx.toFixed(1) + 'px عن سطحه');
    }
    // بداية نص الصفوف على خط واحد + لا خلط أيقونة/بلا أيقونة
    const surfaces = [...sec.querySelectorAll('.mds-surface')].filter(vis);
    for (const s of surfaces) {
      const rows = [...s.querySelectorAll('.mds-object-row, .mds-movement-row, .mds-transfer-row, .mds-balance-row, .mds-ledger-row, .mds-order-row')].filter(vis);
      if (rows.length < 2) continue;
      // العلامة/الأيقونة الأولى: أول عنصر مرئي في الصف نفسه (لا أيقونة داخل شارة في نهايته)
      const leadsWithMark = (r) => {
        const first = [...r.children].filter(vis)[0];
        if (!first) return false;
        return first.tagName.toLowerCase() === 'svg'
          || first.classList.contains('mds-entity-mark')
          || !!first.querySelector(':scope > svg, :scope > .mds-entity-mark');
      };
      const withMark = rows.filter(leadsWithMark);
      if (withMark.length > 0 && withMark.length < rows.length) {
        out.alignment.push(desc(s) + ': صفوف بأيقونة (' + withMark.length + ') مع بلا أيقونة (' + (rows.length - withMark.length) + ')');
      }
      const labels = rows.map((r) => r.querySelector('.mds-object-row-label, [class*="row-label"]')).filter(Boolean).filter(vis);
      if (labels.length >= 2) {
        const xs = labels.map(startOf);
        if (Math.max(...xs) - Math.min(...xs) > 1) {
          out.alignment.push(desc(s) + ': نصوص الصفوف على خطين (فرق ' + (Math.max(...xs) - Math.min(...xs)).toFixed(1) + 'px)');
        }
      }
    }
  }

  // ── الفحص 38: القوائم الأفقية ────────────────────────────────────────
  // نطاقها أسطح المكوّنات والشاشات لا أدوات المختبر نفسها
  // FilterChips استثناء L9 نصاً؛ FundChips استثناء بقرار المالك 2026-12-13
  // (جنس FilterChips: الرقائق صغيرة والتوقف يقطع السحب) — موثق في L9.
  // قرارا المالك 2026-12-14 (الرقمان 69 و70):
  // (69) ممر المعرض gallery-strip وحده: صورة كاملة دائماً في كل سحبة،
  //      مع عدّاد أو نقاط — مستثنى من الحافة الظاهرة ومن scroll-padding
  //      (التوقف عند هامش يزيح الصورة الكاملة عن حافة الممر)؛ والتوقف
  //      mandatory والمحاذاة يبقيان — هما حارس «صورة كاملة دائماً».
  // (70) على 320 فقط: الممر الذي يملؤه عنصره (عرض العنصر × عدده يملأ
  //      288 = عرض المحتوى) بأرضية لمس 48 لكل عنصر لا يتسع لطرف العنصر
  //      التالي (24) دون كسر الأرضية — إعفاء بالقياس لا بالاسم (مثاله
  //      fund-card-list وquick-actions)؛ وعلى 360 فأعلى القاعدة كما هي.
  out.horizLists = [];
  const touchMin = T.touchMin || 48;
  for (const el of scope.querySelectorAll('*')) {
    if (!vis(el) || el.classList.contains('mds-filter-chips') || el.classList.contains('mds-fund-chips')) continue;
    if (el.closest('nav.lab-index, .lab-tools, .lab-header')) continue;
    const hasMds = [...(el.classList || [])].some((c) => c.startsWith('mds-'))
      || !!el.closest('[data-ds-check$="-compose"], [data-sim-screen]');
    if (!hasMds) continue;
    const cs = getComputedStyle(el);
    if (cs.overflowX !== 'auto' && cs.overflowX !== 'scroll') continue;
    if (el.scrollWidth <= el.clientWidth + 2) continue;      // لا يفيض — لا حاجة لحافة
    const isGalleryStrip = el.classList.contains('mds-gallery-strip');
    const problems = [];
    if (cs.scrollSnapType === 'none') problems.push('بلا توقف');
    const items = [...el.children].filter(vis);
    // المحاذاة تقرأ أهداف التوقف الفعلية: الأبناء المباشرين، ومعها أحفاد
    // أي ابن بلا محاذاة (نمط الغلاف الواحد — QuickActions بعد إصلاح 92:
    // المحاذاة على كل رقاقة داخل الغلاف). ابن بلا محاذاة وبلا أبناء يبقى
    // هو الهدف — لا إعفاء بل قراءة الهدف الصحيح.
    const snapTargets = [];
    for (const it of items) {
      if (getComputedStyle(it).scrollSnapAlign !== 'none') { snapTargets.push(it); continue; }
      const kids = [...it.children].filter(vis);
      snapTargets.push(...(kids.length ? kids : [it]));
    }
    if (snapTargets.some((t) => getComputedStyle(t).scrollSnapAlign === 'none')) problems.push('بلا محاذاة بداية');
    if (!isGalleryStrip) {
      const sp = px(cs.scrollPaddingLeft);
      if (sp === null || Math.abs(sp - T.screenMargin) > 0.5) problems.push('scroll-padding=' + cs.scrollPaddingLeft);
    }
    // استثناء الحافة الظاهرة (69): ممر المعرض وحده؛ (70): بالقياس على
    // 320 فقط — كل عنصر على أرضية اللمس ومجموعها يملأ عرض المحتوى 288
    const itemWs = items.map((it) => it.getBoundingClientRect().width);
    const fullAt320 = vw === 320 && items.length > 1
      && itemWs.every((w) => w >= touchMin - 0.5)
      && itemWs.reduce((a, b) => a + b, 0) >= vw - 2 * T.screenMargin - 0.5;
    if (!isGalleryStrip && !fullAt320) {
      const r = el.getBoundingClientRect();
      // حافة ظاهرة في أي من الطرفين: عنصر مقطوع عند حافة الممر بجزء ≥
      // layout.scroll-peek-min (في RTL التالي يُقطع عند اليسار)
      const peek = items.some((it) => {
        const ri = it.getBoundingClientRect();
        const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= T.scrollPeekMin;
        const cutRight = (r.right - ri.left) >= T.scrollPeekMin && ri.right > r.right + 1;
        return cutLeft || cutRight;
      });
      if (!peek && items.length > 1) problems.push('العنصر التالي غير ظاهر عند الحافة');
    }
    if (problems.length) out.horizLists.push(desc(el) + ': ' + problems.join('، '));
  }

  // ── الفحص 39: علامة K6 في كل EmptyState ────────────────────────────
  out.emptyStates = [];
  for (const es of document.querySelectorAll('.mds-empty-state')) {
    if (!vis(es)) continue;
    const mark = es.querySelector(':scope > .mds-empty-state-mark');
    const problems = [];
    // البند 260 (MICRO-R8 — micro-r8/1/4-new-project، القرار المعتمد
    // 30/12/2026): خيار `art` المعتمد يضع الرسم (جزء من لوحة StartArt)
    // مكان علامة K6 في شاشة المشروع الجديد الفارغة («بلا الخيارين يبقى
    // كما هو») — فالحالة ذات art تُفحص على عقد الرسم: أول عنصر ظاهر هو
    // .mds-empty-state-art وفيه رسم، والجملة على بدايته؛ وكل EmptyState
    // بلا art يبقى على عقد K6 كاملاً كما كان.
    const art = es.classList.contains('mds-empty-state--art') ? es.querySelector(':scope > .mds-empty-state-art') : null;
    if (art) {
      const ar = art.getBoundingClientRect();
      if (ar.width < 1 || ar.height < 1) problems.push('رسم الفراغ بلا حجم');
      if (!art.firstElementChild) problems.push('رسم الفراغ فارغ');
      const firstArt = [...es.children].filter(vis)[0];
      if (firstArt !== art) problems.push('الرسم ليس أول عنصر');
      const sentenceArt = es.querySelector('.mds-empty-state-sentence');
      if (sentenceArt && Math.abs(startOf(sentenceArt) - startOf(art)) > 1) problems.push('الجملة ليست محاذاة بداية الرسم');
    } else if (!mark) {
      problems.push('بلا علامة K6');
    } else {
      const cs = getComputedStyle(mark);
      const r = mark.getBoundingClientRect();
      if (Math.abs(r.width - T.emptyMark) > 0.5 || Math.abs(r.height - T.emptyMark) > 0.5) {
        problems.push('حجم ' + r.width.toFixed(0) + '×' + r.height.toFixed(0));
      }
      const bg = parse(cs.backgroundColor);
      if (!same(bg, T.signalTint)) problems.push('تعبئة ليست brand-signal-tint');
      if (px(cs.borderRadius) < 1000) problems.push('ليست دائرة كاملة');
      const icon = mark.querySelector('svg');
      if (!icon) {
        problems.push('بلا أيقونة');
      } else {
        const ir = icon.getBoundingClientRect();
        if (Math.abs(ir.width - 24) > 0.5) problems.push('أيقونة ' + ir.width.toFixed(0));
        const ic = parse(getComputedStyle(icon).color);
        if (!same(ic, T.signalText)) problems.push('لون الأيقونة ليس brand-signal-text');
      }
      const first = [...es.children].filter(vis)[0];
      if (first !== mark) problems.push('ليست أول عنصر');
      const sentence = es.querySelector('.mds-empty-state-sentence');
      if (sentence && Math.abs(startOf(sentence) - startOf(mark)) > 1) problems.push('ليست محاذاة البداية');
    }
    if (problems.length) out.emptyStates.push(desc(es) + ': ' + problems.join('، '));
  }

  // ── الفحص 35: الزائر ────────────────────────────────────────────────
  if (args.guest) {
    out.guestProblems = [];
    const txt = (document.body.innerText || '');
    if (/(\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7})/.test(txt)) out.guestProblems.push('رقم هاتف في الصفحة');
    if (document.querySelector('a[href^="tel:"], a[href^="https://wa.me"]')) out.guestProblems.push('رابط هاتف');
    if (document.querySelector('.mds-notifications-button')) out.guestProblems.push('NotificationsButton');
    if (document.querySelector('.mds-ask-button')) out.guestProblems.push('AskButton');
    if (document.querySelector('button[aria-label*="القائمة"]')) out.guestProblems.push('زر قائمة');
  }

  // ── الفحص 36: تلميح/لفة دعوة لغير صاحب المشروع ─────────────────────
  if (args.noInviteRole) {
    out.inviteFound = [];
    for (const el of document.querySelectorAll('[class*="invite-tip"], [data-ds-invite-tip], .mds-ask-button [class*="invite"], .mds-ask-button[data-invite]')) {
      if (vis(el)) out.inviteFound.push(desc(el));
    }
  }

  // ── الفحص 33: ثوابت TabBar للدور ────────────────────────────────────
  if (args.expectedTabs) {
    const bar = document.querySelector('.mds-tab-bar');
    if (!bar) {
      out.tabBar = { present: false, expected: args.expectedTabs.length };
    } else {
      // اسم التبويب بلا شارة العدد: الشارة (K7) aria-hidden فلا تدخل
      // الاسم المتاح للقارئ — والقراءة كانت تلتقطها مع النص فتفشل
      // المطابقة ('1الطلبات' ≠ 'الطلبات') وهي سليمة (التعديل للرابع
      // بالدليل — بند المراجعة مسجّل).
      const labelOf = (t) => {
        const c = t.cloneNode(true);
        c.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
        return c.textContent.trim();
      };
      const tabs = [...bar.querySelectorAll('button')].filter(vis);
      out.tabBar = {
        present: true,
        labels: tabs.map(labelOf),
        iconless: tabs.filter((t) => !t.querySelector('svg')).map(labelOf),
        expected: args.expectedTabs,
      };
    }
  }

  // ── الفحص 40: TabBar في شاشة فرعية ──────────────────────────────────
  if (args.subScreen) out.tabBarInSubScreen = !!document.querySelector('.mds-tab-bar');

  // ── الفحص 1: عنصر يتجاوز عرض الصفحة ────────────────────────────────
  out.wideElements = [];
  for (const el of scope.querySelectorAll('*')) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el);
    let node = el.parentElement, inScroller = false;
    while (node) {
      const pcs = getComputedStyle(node);
      if (pcs.overflowX !== 'visible') { inScroller = true; break; }
      node = node.parentElement;
    }
    if (inScroller) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {
      out.wideElements.push(desc(el) + ' (' + r.left.toFixed(0) + '→' + r.right.toFixed(0) + ' من ' + vw + ')');
      if (out.wideElements.length >= 12) break;
    }
  }

  // ── الفحص 41 (Y7): كل مكوّن له حالة يُرسم بحالتين — القناتان
  // والتباين بين الحالتين على الخلفية التي يقف عليها المكوّن فعلاً.
  // يجمع أزواج العناصر (selected/unselected أو on/off) من أصناف
  // المكوّنات نفسها ثم يقيس خاصيتين مختلفتين على الأقل.
  out.statePairs = [];
  {
    const PAIR_SELECTORS = [
      '.mds-tab--active', '.mds-filter-chip--selected',
      '.mds-segmented-segment--selected', '.mds-toggle--selected',
      '.mds-week-day--today', '.mds-slot--selected',
    ];
    for (const sel of PAIR_SELECTORS) {
      const selEls = [...scope.querySelectorAll(sel)].filter(vis);
      if (!selEls.length) continue;
      // العنصر المقابل من النوع نفسه: أول عنصر من القائمة يشاركه
      // الأب (الشريط/الصف/المجموعة) وليس مختاراً.
      let found = false;
      for (const s of selEls) {
        const parent = s.parentElement;
        if (!parent) continue;
        const siblings = [...parent.children].filter((c) => c !== s && vis(c));
        const base = siblings.find((c) => !c.className.includes('--selected') && !c.className.includes('--active'));
        if (!base) continue;
        // البند 221 (جولة الجولة القادمة): قنوات حالة Toggle تسكن
        // المسار والإبهام في الأبناء لا جذر الصف (كما يستنسخ فرع
        // «بلا شقيق» أدناه) — فتُقاس الأزواج على الشجرتين المتوازيتين
        // (الجذر والفرعان) كذلك؛ الصنوف التي حالتها على جذرها (التبويب
        // والرقاقة) فرعاها يؤولان إلى الجذر نفسه فقياسها كما كان.
        const branch = (root) => ({
          root,
          track: root.querySelector('.mds-switch-track') || root.querySelector('.mds-tab-capsule') || root,
          thumb: root.querySelector('.mds-switch-thumb') || root,
        });
        const A = branch(s), B = branch(base);
        // خاصيتان مختلفتان على الأقل من الخمس المقيسة
        let diff = 0;
        for (const prop of ['backgroundColor', 'color', 'fontWeight', 'borderTopColor', 'transform']) {
          let hit = false;
          for (let i = 0; i < 3; i++) {
            const a = getComputedStyle([A.root, A.track, A.thumb][i]);
            const b = getComputedStyle([B.root, B.track, B.thumb][i]);
            if (a[prop] !== b[prop]) { hit = true; break; }
          }
          if (hit) diff++;
        }
        if (diff < 2) {
          out.statePairs.push(desc(s) + ' وضده يفرقان بقناة واحدة (' + diff + ')');
        }
        found = true;
        break; // زوج واحد لكل صنف يكفي (الحكم على قاعدة CSS واحدة)
      }
      if (!found) {
        // 13.41 (البند 119/الجولة 106): لا شقيق في الصفحة — Toggle وحيد
        // في شاشته سليم بنص د4 (إذن الإشعارات يملكه النظام فلا مفتاح
        // له)، وحالته من جهاز المستخدم (selected={hidden}) فظهر مختارًا
        // وحده. نص Y7 يحكم على قاعدتي حالة المكوّن («تختلف عن ضدها
        // بقناتين... مقاساً على الخلفية التي يوضع عليها فعلاً») لا على
        // وجود زوج في الصفحة — فتُبنى الحالة المضادة استنساخًا في الأب
        // نفسه بحذف صنف الحالة (القاعدة نفسها على الخلفية الفعلية)،
        // والنسخة عرضها صفر فلا تدخل أي فحص آخر، وتُقاس الأشجار
        // المتوازية (الجذر وكل فرع — قنوات Toggle على الأبناء:
        // المسار والإبهام) فتبقى قناتا الحد نصًّا: الفحص بلا إرخاء
        // يمسك مخالفة قناة واحدة أينما سكنت في الشجرة.
        let measured = false;
        for (const s of selEls) {
          const parent = s.parentElement;
          if (!parent) continue;
          let anti;
          try {
            anti = s.cloneNode(true);
          } catch (e) { continue; }
          anti.classList.remove(sel.slice(1));
          /* جولة المكوّنات البند 3 (13.41 وشهاداته): مفتاح Toggle (والحوافز
             المدفوعة بـinput:checked مثل Switch) تحمل حالتها في عنصر
             الإدخال لا في الصنف وحده — النسخة المضادة تُفقد صنف الحالة
             وتُلغي اختيار كل إدخال فيها، وإلا قيست الحالة بنفسها (صفر قناة)
             وأسقطت الشهادة النظيفة. */
          anti.querySelectorAll('input').forEach((n) => { n.checked = false; n.removeAttribute('checked'); });
          anti.style.width = '0';
          anti.style.height = '0';
          anti.style.position = 'absolute';
          anti.style.pointerEvents = 'none';
          anti.removeAttribute('id');
          anti.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
          parent.appendChild(anti);
          try {
            // قناتان مختلفتان على الأقل — في أي فرع متوازٍ من الشجرتين
            const branch = (root) => ({
              root,
              track: root.querySelector('.mds-switch-track') || root.querySelector('.mds-tab-capsule') || root,
              thumb: root.querySelector('.mds-switch-thumb') || root,
            });
            const A = branch(s), B = branch(anti);
            let diff = 0; const where = [];
            for (const prop of ['backgroundColor', 'color', 'fontWeight', 'borderTopColor', 'transform']) {
              let hit = false;
              for (let i = 0; i < 3; i++) {
                const a = getComputedStyle([A.root, A.track, A.thumb][i]);
                const b = getComputedStyle([B.root, B.track, B.thumb][i]);
                if (a[prop] !== b[prop]) { hit = true; break; }
              }
              if (hit) { diff++; where.push(prop); }
            }
            if (diff < 2) {
              out.statePairs.push(desc(s) + ' وحالته المضادة (استنساخ بلا شقيق) تفرقان بقناة واحدة (' + diff + ': ' + where.join(',') + ')');
            }
            measured = true;
            break; // قاعدة واحدة تُقاس (نفس منطق الزوج)
          } finally {
            anti.remove();
          }
        }
        if (!measured) out.statePairs.push(sel + ': لا زوج مقارن في الصفحة');
      }
    }
  }

  // ── الفحص 42 (L11): هامش الأمان خارج الارتفاع. القياس المحسوب
  // يسوّي env() إلى صفر على سطح المكتب فلا يفرّق، لذا يُقرأ الحكم
  // البنيوي من قواعد CSSOM نفسها: الشريط العلوي يصرّح
  // min-height: calc(size + safe-top)، والسفلي يصرّح هامشه padding
  // خارج min-height المقياس (والتبويب نفسه 64 صافية بلا هامش داخلي).
  out.safeAreaBars = [];
  {
    const ruleOf = (cls, prop) => {
      for (const sheet of document.styleSheets) {
        let rules; try { rules = sheet.cssRules; } catch { continue; }
        for (const rule of rules) {
          if (rule.selectorText === cls && rule.style && rule.style[prop] !== '') {
            return rule.style[prop];
          }
        }
      }
      return null;
    };
    const bars = [...scope.querySelectorAll('.mds-tab-bar, .mds-context-bar, .mds-guest-bar')].filter(vis);
    for (const bar of bars) {
      if (bar.classList.contains('mds-tab-bar')) {
        const pbe = ruleOf('.mds-tab-bar', 'padding-block-end');
        if (pbe === null || !/--mds-safe-bottom|env\(/.test(pbe)) {
          out.safeAreaBars.push(desc(bar) + ': بلا هامش أسفل خارج الـ64');
        }
        const tabMh = ruleOf('.mds-tab', 'min-height');
        if (tabMh && /calc\(/.test(tabMh) && /safe/.test(tabMh)) {
          out.safeAreaBars.push(desc(bar) + ': الهامش داخل ارتفاع التبويب');
        }
      } else {
        const mh = ruleOf('.mds-context-bar', 'min-height')
          || ruleOf('.mds-guest-bar', 'min-height');
        if (mh === null || !/calc\(|safe/.test(mh)) {
          out.safeAreaBars.push(desc(bar) + ': min-height بلا هامش خارج المقاس');
        }
      }
    }
  }

  // ── الفحص 43 (K7): كل تبويب فيه أيقونة، والنشط الوزن المملوء،
  // والعدد من badge وحده ──────────────────────────────────────────
  out.tabIcons = [];
  {
    for (const bar of [...scope.querySelectorAll('.mds-tab-bar')]) {
      const tabs = [...bar.querySelectorAll(':scope > .mds-tab')].filter(vis);
      for (const tab of tabs) {
        if (!tab.querySelector('.mds-tab-icon svg')) {
          out.tabIcons.push('تبويب بلا أيقونة: ' + desc(tab));
        }
      }
      const active = bar.querySelector('.mds-tab--active');
      if (active) {
        // الوزن المملوء: المكوّن يمرر weight=fill — الأثر المرئي أن
        // أيقونة النشط تختلف عن أيقونة غير النشط (مسار fill غير مسار
        // regular). نقيس بمقارنة innerHTML مع أول تبويب غير نشط له
        // أيقونة (إن لم يوجد فقاعدة «أيقونة لكل تبويب» فوق تلتقطه).
        const other = tabs.find(
          (tb) => !tb.classList.contains('mds-tab--active') && tb.querySelector('.mds-tab-icon svg'));
        const aIcon = active.querySelector('.mds-tab-icon svg');
        const oIcon = other ? other.querySelector('.mds-tab-icon svg') : null;
        if (aIcon && oIcon && aIcon.innerHTML === oIcon.innerHTML) {
          out.tabIcons.push('أيقونة النشط ليست الوزن المملوء');
        }
      }
      // العدد من badge وحده: نص رقمي داخل .mds-tab-label مخالف
      for (const tab of tabs) {
        const label = tab.querySelector('.mds-tab-label');
        if (label && /^\d+$/.test((label.textContent || '').trim())) {
          out.tabIcons.push('عدد في الاسم لا في الشارة: ' + desc(tab));
        }
      }
    }
  }

  // ── الفحص 23: عمود المحتوى على التابلت ──────────────────────────────
  if (args.tablet) {
    const r = scope.getBoundingClientRect();
    out.tabletColumn = {
      width: r.width,
      centered: Math.abs(r.left - (vw - r.right)),
      max: T.contentMax,
      okWidth: r.width <= T.contentMax + 1,
      okCentered: Math.abs(r.left - (vw - r.right)) <= 1,
    };
  }

  // ── الفحص 44 (الملحق ب، P4/P4.1 + R2 §3): صفوف الفلاتر —
  // الخلايا (.mds-filter-cells) ثابتة لا تتمرر أبداً وكل خلية ظاهرة
  // كاملة على 360 و320 (P4)، والشريط (.mds-filter-chips) سطر واحد
  // يتحرك أفقياً بلا التفاف (R2 §3/ف20 — قرار المالك المعتمد ينسخ
  // حظر P4 للتمرير على الشريط كما نسخه قبله على شريط الاختصارات)
  // لكن بعقد الحافة المقيسة: طرف الرقاقة التالية عند حافة الشريط
  // ≥ layout.scroll-peek-min وإلا فشل — 75و للروابط وR2 §3 لصف
  // الفلاتر، القياس واحد لا إعفاء بالاسم.
  out.filterRowProblems = [];
  for (const row of scope.querySelectorAll('.mds-filter-chips, .mds-filter-cells')) {
    if (!vis(row)) continue;
    const over = row.scrollWidth - row.clientWidth;
    const strip = row.classList.contains('mds-filter-chips');
    if (over > 1 && strip) {
      const r = row.getBoundingClientRect();
      const chips = [...row.querySelectorAll('.mds-filter-chip')].filter(vis);
      const peek = chips.some((c) => {
        const ri = c.getBoundingClientRect();
        const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= T.scrollPeekMin;
        const cutRight = (r.right - ri.left) >= T.scrollPeekMin && ri.right > r.right + 1;
        return cutLeft || cutRight;
      });
      if (!peek) {
        out.filterRowProblems.push(desc(row) + ' شريط يتمرر بلا طرف ظاهر للرقاقة التالية (75و/R2 §3-ف20: scroll-peek-min)');
      }
      continue;
    }
    if (over > 1) {
      out.filterRowProblems.push(desc(row) + ' يتمرر أفقياً (' + over + 'px) — الخلايا الثابتة لا تتمرر (P4)');
      continue;
    }
    for (const c of row.querySelectorAll('.mds-filter-cell, .mds-filter-chip')) {
      if (!vis(c)) continue;
      const r = c.getBoundingClientRect();
      if (r.left < -1 || r.right > vw + 1) {
        out.filterRowProblems.push(desc(row) + ' خلية غير ظاهرة كاملة: ' + desc(c));
        break;
      }
    }
  }

  // ── الفحص 47 (مراجعة الهاتف، البند 136): أعمدة الشبكات مقابل
  // مواصفتها. شبكة الأقسام (rows=2): الحالة المستقرة صفان × ceil(n/2)
  // (2.1.2: صفّان من 4) والانهيار إلى عمودين فقط حين لا يتسع أعرض
  // اسم مختصر فعلاً بسطرين في بلاطة الصف أو حين يكسر العمود أرضية
  // اللمس — والقياس حي من الصفحة نفسها (الحاوية والخط وعرض الأسماء)
  // فيعمل في الكتالوج والشاشات وشواهد الإثبات سواء. شبكة العمليات
  // (rows=1): كل المرئي في صف واحد أو انهيار 2×2 — لا بينية (3.3).
  out.gridColumns = [];
  scope.querySelectorAll('[data-ds-check="quick-actions"]').forEach((grid, gi) => {
    const track = grid.querySelector('.mds-quick-actions-grid-track');
    if (!track) return;
    const tiles = [...grid.querySelectorAll('.mds-quick-actions-tile')];
    if (tiles.length <= 2) return; // بلا انهيار أصلاً
    const container = (track.parentElement && track.parentElement.clientWidth) || track.clientWidth;
    const xs = [...new Set(tiles.map((t) => Math.round(t.getBoundingClientRect().x)))].length;
    if (!grid.classList.contains('mds-quick-actions-grid--rows-2')) {
      // البند 221 (السوق 2.0 — S15/§1.4): شبكة كتالوج «كل الأقسام»
      // ثلاثة في الصف دائماً — عقد النموذج نفسه تثبته اختبارات الرحلة
      // (repeat(3))، فلكل شبكة عقدها الصارم: الكتالوج ثلاثتها، وكل
      // شبكة أخرى صف واحد أو انهيار 2×2 (3.3).
      if (grid.classList.contains('mds-quick-actions-grid--art-catalog')) {
        if (xs !== 3) {
          out.gridColumns.push('شبكة كتالوج السوق ' + (gi + 1) + ': ' + xs
            + ' أعمدة لـ' + tiles.length + ' بلاطات — الكتالوج ثلاثة في الصف دائماً (§1.4)');
        }
        return;
      }
      if (xs !== tiles.length && xs !== 2) {
        out.gridColumns.push('شبكة العمليات ' + (gi + 1) + ': ' + xs
          + ' أعمدة لـ' + tiles.length + ' بلاطات — إما صف واحد وإما انهيار 2×2 (3.3)');
      }
      return;
    }
    // عقد rows=2 كما في المكوّن نفسه: العرض والخط والفجوة والحشوة
    // والأرضية من الصفحة، وأعرض اسم بلا لفّ باستنساخ nowrap.
    const GAP = 8, PAD = 4, TOUCH = 48;
    const labelEl = grid.querySelector('.mds-quick-actions-tile-label');
    const font = parseFloat(getComputedStyle(labelEl || track).fontSize) || 14;
    const perRow = Math.max(1, Math.ceil(tiles.length / 2));
    // البند 253: الشبكة المرسومة (art-home) لا تنهار أبداً بأمر
    // المطابقة 26/12 (MARKET 2.0 §1.4: الرئيسية أربعة في الصف في
    // صفّين على كل عرض وخط — «لا حالة عمودين في نموذج الأقسام أصلاً»،
    // والمكوّن لا يُدخلها قياس الانهيار: `if (art) return`). فعمودها
    // المرتسم هو عقدها كما catalog أعلاه، ولا اختبار اتساع اسم عليها.
    if (grid.classList.contains('mds-quick-actions-grid--art-home')) {
      if (xs !== perRow) {
        out.gridColumns.push('شبكة الرئيسية المرسومة ' + (gi + 1) + ': ' + xs
          + ' أعمدة لـ' + tiles.length + ' بلاطات — الصفّان من ' + perRow + ' على كل عرض وخط (§1.4)');
      }
      return;
    }
    const colW = (container - (perRow - 1) * GAP) / perRow;
    let widest = 0;
    tiles.forEach((t2) => {
      const l = t2.querySelector('.mds-quick-actions-tile-label');
      if (!l || !l.parentElement) return;
      const c2 = l.cloneNode(true);
      const cs2 = c2.style;
      cs2.position = 'absolute'; cs2.visibility = 'hidden';
      cs2.whiteSpace = 'nowrap'; cs2.width = 'auto'; cs2.maxWidth = 'none';
      cs2.overflow = 'visible';
      l.parentElement.appendChild(c2);
      const w = c2.getBoundingClientRect().width;
      c2.remove();
      if (w > widest) widest = w;
    });
    let expected = perRow;
    if (colW < TOUCH) expected = 2;
    else if (widest > 2 * (colW - 2 * PAD)) expected = 2;
    if (out.qaObserved === undefined) out.qaObserved = xs;
    if (xs !== expected) {
      out.gridColumns.push('شبكة الأقسام (rows=2، حاوية ' + container + 'px، خط '
        + Math.round(font * 10) / 10 + 'px): ' + xs + ' أعمدة مرسومة والمواصفة (2.1.2) تقول '
        + expected + (expected !== 2 ? ' (صفان من ' + perRow + ')' : ' (الاسم لا يتسع بسطرين)'));
    }
  });
  // شبكة بطاقات السوق (2.1.1): عمودان، وعمود واحد فقط حين تعجز الشبكة
  // عن عمودين (حد أدنى 6em+24 للبطاقة — قرار auto-fill) فتصير البطاقة
  // بعرض المحتوى. القرار 72أ (17/12/2026): بطاقة الشبكة تبقى عمودية
  // عند أي خط — القلب الأفقي نمط القوائم خارج الشبكة وحدها (opt-in
  // عبر الصنف mds-listing-card--flip) فوجوده داخل شبكة السوق خطأ.
  scope.querySelectorAll('.sim-market-grid2').forEach((grid, gi) => {
    const cards = [...grid.children];
    if (cards.length === 0) return;
    const flipped = cards.filter((c) => c.classList.contains('mds-listing-card--flip')).length;
    if (flipped > 0) {
      out.gridColumns.push('شبكة بطاقات السوق ' + (gi + 1) + ': ' + flipped
        + ' بطاقة تحمل صنف القلب الأفقي (flip) داخل الشبكة — القرار 72أ: بطاقة الشبكة عمودية دائماً');
    }
    const xs = [...new Set(cards.map((c) => Math.round(c.getBoundingClientRect().x)))].length;
    // R2 §2 (خط 200%): «البطاقة تبقى عمودية في عمودين (القرار 72)» —
    // عمودان دائماً أيّاً كان الخط؛ الالتقاء القديم بعمود واحد عند
    // 6em+24 (auto-fill) سقط بقرار R2 §2 الأحدث.
    const expected = 2;
    if (xs !== expected) {
      out.gridColumns.push('شبكة بطاقات السوق ' + (gi + 1) + ': ' + xs
        + ' أعمدة وR2 §2 يقول عمودين (البطاقة عمودية في عمودين عند أي خط — القرار 72 + R2 §2)');
    }
  });

  // ── الفحص 50 (R2 §1 + ف9، القرار 78ب/79أ + القرار 88 §6): زوايا شبكة
  // البلاط — الشبكة قطعة واحدة كالشعار: كل زاوية بلاطة تلتقي بزاوية
  // المستطيل الخارجي للشبكة (النقاط الأربع) = radius.signature-outer (28)،
  // وكل زاوية داخلية بين البلاطات = radius.sm (8). القياس هندسي لا ترتيبي:
  // لا فرق بين RTL وLTR ولا بين عمودين وعمود واحد. والقرار 88 (بطاقات
  // «فلوسك» و«رصيدك»): بلاطة المال وحدها (.mds-tile--center) استدارتها
  // 20 في زواياها الأربع كلها — «الاستدارة 20 للكل — زوايا الشعار (28
  // و8) في الشبكة الحالية تُلغى» — فقاعدتها الخاصة عند هذه البلاطة وحدها،
  // وكل بلاطة أخرى تبقى على 28/8 كما كانت. والبند 316 (القسم 9ب): بلاطات
  // أقسام السوق (.mds-tile--action) استدارتها 20 في الأربع كما في الصورة
  // المعتمدة (micro-r3-2/3-market S01) — الصورة المعتمدة تتقدّم، فيُعفى
  // شكل المكوّن في الفحص كما تُعفى بلاطة المال.
  out.tileCorners = [];
  {
    const sigOuter = T.radiusSignatureOuter;
    const innerSm = T.radiusSm;
    const moneyR = T.radiusMoneyTile;
    const near = (a, b) => Math.abs(a - b) <= 1.5;
    for (const grid of scope.querySelectorAll('.mds-tile-grid')) {
      if (!vis(grid)) continue;
      const tiles = [...grid.querySelectorAll(':scope > .mds-tile')].filter(vis);
      if (tiles.length === 0) continue;
      const gr = grid.getBoundingClientRect();
      const gridPts = [[gr.left, gr.top], [gr.right, gr.top], [gr.right, gr.bottom], [gr.left, gr.bottom]];
      const ptNames = [['top-left', 0], ['top-right', 1], ['bottom-right', 2], ['bottom-left', 3]];
      for (const tile of tiles) {
        const isMoney = tile.classList.contains('mds-tile--center');
        const isAction = tile.classList.contains('mds-tile--action');
        const flat20 = isMoney || isAction;
        const tr = tile.getBoundingClientRect();
        const cs = getComputedStyle(tile);
        const rad = (v) => { const m = /^([\d.]+)px/.exec(v || ''); return m ? parseFloat(m[1]) : null; };
        const corners = {
          'top-left': [tr.left, tr.top, rad(cs.borderTopLeftRadius)],
          'top-right': [tr.right, tr.top, rad(cs.borderTopRightRadius)],
          'bottom-right': [tr.right, tr.bottom, rad(cs.borderBottomRightRadius)],
          'bottom-left': [tr.left, tr.bottom, rad(cs.borderBottomLeftRadius)],
        };
        for (const pt of ptNames) {
          const name = pt[0];
          const c = corners[name];
          if (c[2] === null) continue;
          const atGridCorner = gridPts.some((gp) => near(gp[0], c[0]) && near(gp[1], c[1]));
          const expected = flat20 ? moneyR : (atGridCorner ? sigOuter : innerSm);
          if (Math.abs(c[2] - expected) > 0.75) {
            out.tileCorners.push(
              desc(tile) + ' زاوية ' + name + ' محسوبة ' + c[2] + ' والمطلوب '
              + expected + ' (' + (isMoney
                ? 'بلاطة مال — radius.money-tile في زواياها الأربع (القرار 88 §6)'
                : isAction ? 'بلاطة أقسام — radius.money-tile في زواياها الأربع (البند 316، الصورة المعتمدة S01)'
                : (atGridCorner ? 'خارجية عند زاوية الشبكة — signature-outer' : 'داخلية بين البلاطات — radius.sm')) + ')'
              + ' [78ب/79أ' + (flat20 ? ' + القرار 88' : '') + (isAction ? ' + البند 316' : '') + ']');
          }
        }
      }
    }
  }

  // ── الفحص 49 (ف3 + C1 — R2 §8أ/§8ب، القرار 75): قراءة معروضة
  // مرتين في الشاشة نفسها. وحدة القراءة (ملصق دلالي + قيمة منقّطة)
  // تُجمع من أربع عائلات: البطل (mds-hero-surface) والمقاييس
  // (mds-metric-small) والسطر الموسوم (data-ds-signal-line) ورؤوس
  // الأقسام ذات عددية (mds-section-header). قاعدتان:
  // (1) C1 الموثقة: تطابق الملصق والقيمة معاً في قراءتين = تكرار —
  //     مبلغان متشابهان رقمًا لحاجتين مختلفتين ليسا تكراراً (كل قراءة
  //     تحمل سياقها بملصقها)، فمقاييس «الطلبات 12» و«المورّدون 12»
  //     سليمة.
  // (2) ف3 (الرقم المكرر بلا وظيفة — تقوية جولة متابعة 79): رقم في
  //     البطل يكرر رقم مقياس في الشاشة نفسها والبطل لا يسمّي كيان
  //     المقياس في نصه — نمط «أكمل 12» فوق «التوصيلات 12» بعينه:
  //     الرقم الثاني بلا وظيفة لأنه يقرأ الشيء نفسه بلا ملصق يخصه.
  //     البطل×الرؤوس مستثنى من هذه القاعدة عمداً: «في 3 صناديق» فوق
  //     رأس «عند 3 عملاء» حاجتان مختلفتان تحملان سياقيهما في الرأس
  //     نفسه (قرارات 75ج/79أ).
  out.repeatedReadings = [];
  {
    const AR = '٠١٢٣٤٥٦٧٨٩';
    const normDigits = (s) => (s || '').replace(/[٠-٩]/g, (d) => String(AR.indexOf(d)));
    // القيمة المنقّطة: رقم بعلامته وفاصلة آلافه وكسره وعلامة % إن حملها —
    // بلا وحدات ولا كلمات. الفاصلة العربية والغربية و«٬» كلها فواصل آلاف.
    const valueTokens = (text) => {
      const s = normDigits(text);
      const out2 = [];
      const re = /[-−+]?[\d][\d,٬]*(?:\.[\d]+)?%?/g;
      let m;
      while ((m = re.exec(s)) !== null) {
        let t = m[0];
        const pct = t.endsWith('%');
        if (pct) t = t.slice(0, -1);
        const num = parseFloat(t.replace(/[,٬]/g, ''));
        if (Number.isNaN(num)) continue;
        out2.push({ canon: pct ? num + '%' : String(num), num, pct });
      }
      return out2;
    };
    const normLabel = (s) => (s || '').replace(/[«»()\[\]{}:،,·.؟!\s]+/g, '').trim();
    // كلمة الكيان: تحمل حرفاً واحداً على الأقل ليس رقماً ولا علامة — القيمة
    // الرقمية نفسها («12») ليست كياناً وإلا استوفى البطل الشرط برقمه هو.
    const words = (s) => (s || '').split(/\s+/).filter((w) => /[^\d٠-٩.,()%«»:،]/.test(w) && w.replace(/[«»():،,.]/g, '').length >= 2);
    const readings = [];
    for (const hero of scope.querySelectorAll('.mds-hero-surface')) {
      if (!vis(hero)) continue;
      const label = hero.querySelector('.mds-hero-label');
      readings.push({ family: 'hero', label: normLabel(label ? label.textContent : ''), text: hero.textContent || '', vals: valueTokens(hero.textContent) });
    }
    for (const met of scope.querySelectorAll('.mds-metric-small')) {
      if (!vis(met)) continue;
      const lab = met.querySelector('.mds-metric-label');
      const amt = met.querySelector('.mds-metric-amount');
      readings.push({ family: 'metrics', label: normLabel(lab ? lab.textContent : ''), text: met.textContent || '', vals: valueTokens(amt ? amt.textContent : met.textContent) });
    }
    for (const l6 of scope.querySelectorAll('[data-ds-signal-line]')) {
      if (!vis(l6)) continue;
      readings.push({ family: 'l6', label: normLabel(l6.textContent), text: l6.textContent || '', vals: valueTokens(l6.textContent) });
    }
    for (const head of scope.querySelectorAll('.mds-section-header')) {
      if (!vis(head)) continue;
      const t = head.textContent || '';
      if (!/\d/.test(normDigits(t))) continue;   // الرؤوس ذات عددية وحدها
      readings.push({ family: 'header', label: normLabel(head.querySelector('.mds-section-title') ? head.querySelector('.mds-section-title').textContent : t), text: t, vals: valueTokens(t) });
    }
    // (1) C1: تطابق الملصق والقيمة في قراءتين
    const seen = new Map();
    for (const r of readings) {
      if (!r.label) continue;
      for (const v of r.vals) {
        const key = r.label + '|' + v.canon;
        const first = seen.get(key);
        if (first) {
          out.repeatedReadings.push('قراءة معروضة مرتين (' + first.family + ' و' + r.family + '): «'
            + r.label + '» بقيمة «' + v.canon + '» — C1: وحدة القراءة (الملصق + القيمة) واحدة فالثانية بلا وظيفة');
        } else {
          seen.set(key, r);
        }
      }
    }
    // (2) ف3: رقم البطل يكرر رقم مقياس والبطل لا يسمّي كيانه
    const heroes = readings.filter((r) => r.family === 'hero');
    const metrics = readings.filter((r) => r.family === 'metrics');
    for (const h of heroes) {
      for (const hv of h.vals) {
        for (const mt of metrics) {
          if (!mt.label) continue;
          if (!mt.vals.some((mv) => mv.canon === hv.canon)) continue;
          const heroText = normDigits(h.text || '');
          const namesEntity = words(mt.text).some((w) => heroText.indexOf(w) >= 0);
          if (!namesEntity) {
            out.repeatedReadings.push('رقم مكرر بلا وظيفة (ف3): البطل يحمل «' + hv.canon
              + '» والمقياس «' + mt.text.trim().slice(0, 24) + '» يقرأه بالفعل — ورقم البطل لا يسمّي كيانه («أكمل 12» فوق «التوصيلات 12» نمطه)');
          }
        }
      }
    }
  }

  // ── الفحص 45 الجزء الثابت (الملحق ب، P4): صف أدوات واحد فوق المحتوى،
  // وعدد أجزاء المبدّل من 2 إلى quality.max-segments. مبدّل الزائر في
  // GuestShell استثناء مكتوب بالاسم (ب4) فلا يُحسب هنا.
  if (args.sim || args.scopeSelector) {
    out.toolsRowProblems = [];
    const TOOLS = '.mds-segmented, .mds-movement-type, .mds-filter-chips, .mds-filter-cells, .mds-period-switcher';
    const CONTENT = '.mds-hero-surface, .mds-surface, .mds-object-row, .mds-object-card, .mds-order-row,'
      + ' .mds-order-card, .mds-listing-card, .mds-driver-card, .mds-empty-state, .mds-data-table,'
      + ' .mds-chart-line, .mds-chart-bars, .mds-chart-compare, .mds-chart-stacked, .mds-chart-ranked';
    const tools = [...scope.querySelectorAll(TOOLS)].filter(vis)
      .filter((el) => !el.closest('.mds-guest-shell'));
    const contentEl = [...scope.querySelectorAll(CONTENT)].find(vis);
    const above = contentEl
      ? tools.filter((el) => el.compareDocumentPosition(contentEl) & Node.DOCUMENT_POSITION_FOLLOWING)
      : tools;
    if (above.length > 1) {
      out.toolsRowProblems.push('صفّا أدوات فوق المحتوى (' + above.length + '): '
        + above.slice(0, 4).map(desc).join('، '));
    }
    const maxSeg = args.maxSegments || 4;
    for (const sc of scope.querySelectorAll('.mds-segmented, .mds-movement-type')) {
      if (!vis(sc) || sc.closest('.mds-guest-shell')) continue;
      const segs = [...sc.querySelectorAll('.mds-segmented-segment')].filter(vis);
      if (segs.length && (segs.length < 2 || segs.length > maxSeg)) {
        out.toolsRowProblems.push(desc(sc) + ' أجزاؤه ' + segs.length + ' (الحد 2 إلى ' + maxSeg + ')');
      }
    }
  }

  return out;
}
"""

# المسبار التفاعلي للملحق ب: سلوك التبديل (45) وسلوك قوائم الخلايا (46).
# يعمل على نفس نطاق المسبار الثابت بعد جولته — يفتح القوائم ويبدّل
# الأجزاء ويقيس النتيجة، ثم يترك الصفحة كما وجدها حيثما أمكن.
PROBE_INTERACTIVE_JS = r"""
async (args) => {
  const scope = args.scopeSelector ? document.querySelector(args.scopeSelector) : document.body;
  if (!scope) return { missing: true, scopeSelector: args.scopeSelector };
  const vw = document.documentElement.clientWidth;
  const desc = (el) => {
    const cls = (typeof el.className === 'string' && el.className) || '';
    return el.tagName.toLowerCase() + (cls ? '.' + cls.split(/\s+/).slice(0, 2).join('.') : '');
  };
  const vis = (el) => {
    if (!el || !el.getBoundingClientRect) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // ضغطة صادقة: pointerdown ثم مهلة تسمح لـReact بارتكاب حالة الضغط قبل
  // الإفلات (بدونها يعود pointerup قبل isPressed فلا يُطلق onPress)،
  // ثم pointerup وclick — ومستمعو click العاديون (الشواهد) يعملون كذلك.
  const press = async (el) => {
    const r = el.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, composed: true,
                clientX: r.left + r.width / 2, clientY: r.top + r.height / 2,
                pointerId: 1, pointerType: 'touch', isPrimary: true, button: 0, buttons: 1 };
    el.dispatchEvent(new PointerEvent('pointerdown', o));
    await sleep(70);
    const u = { ...o, buttons: 0 };
    el.dispatchEvent(new PointerEvent('pointerup', u));
    el.dispatchEvent(new MouseEvent('mousedown', o));
    el.dispatchEvent(new MouseEvent('mouseup', u));
    el.dispatchEvent(new MouseEvent('click', o));
  };
  const openMenu = () => [...document.querySelectorAll('.mds-filter-menu')].filter(vis)[0] || null;
  // ورقة مفتوحة فعلاً: fixed تُغطي المنفذ كله — أوراق الحدائق
  // (lab-sheet-stage) عيّنات داخلية صغيرة لا تُحسب.
  const openSheet = () => [...document.querySelectorAll('.mds-sheet')].filter((el) => {
    if (!vis(el)) return false;
    const r = el.getBoundingClientRect();
    return r.width >= vw * 0.95 && r.height >= window.innerHeight * 0.9 && Math.abs(r.top) < 2;
  })[0] || null;
  const problems = { segmentProblems: args.withSegments ? [] : null,
                     menuProblems: args.withMenus ? [] : null };

  // ── الفحص 45: التبديل بين أجزاء المبدّل لا يغيّر شيئاً خارج المحتوى.
  // ب4: مبدّل الزائر في GuestShell استثناء مكتوب بالاسم فلا يُختبر.
  if (args.withSegments) {
    // خارج المحتوى = العنوان والشريط والبطل والأفعال وصف الأدوات فوق
    // المحتوى (أدوات داخل المحتوى — كمبدّل شهور التقويم — جزء من
    // المحتوى لا تُحسب عليه، كحرف الفحص 45).
    const TOOLS_SEL = '.mds-segmented, .mds-movement-type, .mds-filter-chips, .mds-filter-cells, .mds-period-switcher';
    const CONTENT_SEL = '.mds-hero-surface, .mds-surface, .mds-object-row, .mds-object-card, .mds-order-row,'
      + ' .mds-order-card, .mds-listing-card, .mds-driver-card, .mds-empty-state, .mds-data-table,'
      + ' .mds-chart-line, .mds-chart-bars, .mds-chart-compare, .mds-chart-stacked, .mds-chart-ranked';
    const digest = () => {
      const contentEl = [...scope.querySelectorAll(CONTENT_SEL)].find(vis);
      const toolsAbove = [...scope.querySelectorAll(TOOLS_SEL)].filter(vis)
        .filter((el) => !contentEl || (el.compareDocumentPosition(contentEl) & Node.DOCUMENT_POSITION_FOLLOWING));
      return [
        'h1=' + ((scope.querySelector('h1') || {}).textContent || '').trim(),
        'bar=' + ((scope.querySelector('.mds-context-bar') || {}).textContent || '').trim().slice(0, 80),
        'hero=' + scope.querySelectorAll('.mds-hero-surface').length,
        'actions=' + scope.querySelectorAll('.mds-quick-actions').length,
        'toolsAbove=' + toolsAbove.length,
        'sheets=' + scope.querySelectorAll('.mds-sheet').length,
      ].join('|');
    };
    const controls = [...scope.querySelectorAll('.mds-segmented, .mds-movement-type')]
      .filter(vis).filter((el) => !el.closest('.mds-guest-shell')).slice(0, 4);
    for (const sc of controls) {
      const segs = [...sc.querySelectorAll('.mds-segmented-segment')].filter(vis);
      if (segs.length < 2) continue;
      const before = digest();
      const other = segs.find((s) => !s.classList.contains('mds-segmented-segment--selected')) || segs[1];
      await press(other);
      await sleep(450);
      const after = digest();
      if (before !== after) {
        problems.segmentProblems.push(desc(sc) + ' التبديل غيّر خارج المحتوى (قبل/بعد مختلفان)');
      }
    }
  }

  // ── الفحص 46: لكل خلية قائمة — haspopup، وفتح قائمتها وحدها،
  // والاختيار يغلق ويعيد التركيز، والخارج يغلق فقط ولا يضغط ما تحته،
  // وخياراتها لا تزيد على 15. خلية «كل الفلاتر» وحدها تفتح الشاشة الكاملة.
  if (args.withMenus) {
    const cells = [...scope.querySelectorAll('.mds-filter-cell')].filter(vis).slice(0, 8);
    for (const cell of cells) {
      const isAll = cell.classList.contains('mds-filter-cell--all');
      if (isAll) continue; // «كل الفلاتر» تفتح شاشة الفلاتر وحدها (1ب)
      if (cell.getAttribute('aria-haspopup') !== 'listbox') {
        problems.menuProblems.push(desc(cell) + ' بلا aria-haspopup="listbox"');
        continue;
      }
      // افتح القائمة
      await press(cell);
      await sleep(400);
      const sheet = openSheet();
      if (sheet) {
        // البند 112 (DIAGNOSIS #107/#112 — خلايا السوق بلا قائمة): الخلية
        // التي لا قائمة لها (> 15 خياراً أو متعددة) تفتح ورقة فلتر التطبيق
        // من onCellOpen. صادقة إذا كانت الورقة ورقةَ فلتر حقيقية (بحث
        // الموقع M-08، أو مربعات/راديو القيم M-05) — وأي ورقة أخرى عيب.
        // البند 221: صفوف M-05 صفوف Checkbox بصنف sim-filter-check (الفحص
        // القديم سمّى sim-check ولم يعد قائمةً)، وزر «اعرض N إعلانات»
        // يغيب حين تصفّر الفلاتر السابقة النتائج (زر معطّل بنص «لا
        // نتائج») — فالبصمة البنيوية (الصفوف) هي الصادقة لا نص الزر وحده.
        const isFilterSheet = Boolean(
          sheet.querySelector('.mds-search-field')
          || sheet.querySelector('.sim-check')
          || sheet.querySelector('.sim-filter-check')
          || sheet.querySelector('[role="radiogroup"]')
          || /عرض (\d+ )?إعلان/.test(sheet.textContent || ''));
        if (!isFilterSheet) {
          /* 128 (الدياغنوزس): ورقة الاختيار الواحد التي تبنيها مواصفة السوق
             نفسها (2.2.5: «صفوف ObjectRow… الضغط يختار ويغلق فوراً» —
             وللأقسام ذات الفروع صفحة داخلية قبل الإغلاق). البصمة بالنص:
             صفوف ObjectRow بلا معايير فلترة، والضغط على أحدها (حتى ثلاثة —
             الأول قد يكون قسماً بفروع ينقل إلى صفحته الداخلية فلا يغلق)
             يغلق الورقة فوراً. لا إرخاء: ورقة بلا صفوف ObjectRow أو لا تغلق
             بالاختيار تبقى «غير ورقة فلتره». */
          let choseNow = false;
          for (let attempt = 0; attempt < 3 && !choseNow; attempt++) {
            /* الصفوف تُقرأ طازجة كل مرة: القسم ذو الفروع ينقل إلى صفحته
               الداخلية فيعيد الورقة تركيب صفوفها — والمرجع القديم مات.
               صفوف الرجوع الداخلية (رأس الصفحة الثانية، بادئتها «←»)
               تُتخطى في اختيار الضغطة: هي تنقل للخلف فتدوّر المسيرة
               (قسم←رجوع←قسم) ولا تختار شيئاً — جرد الوكيل الخامس جعل
               رأس الرجوع صف ObjectRow كبقية الصفوف (2.1.12/2.2.5) بعد
               أن كان زراً خاماً، فصار على الفحص أن يمشي الصفوف الحقيقية. */
            const rows = [...sheet.querySelectorAll('.mds-object-row')].filter(vis)
              .filter((r) => !(r.textContent || '').trim().startsWith('←'));
            if (!rows.length) break;
            const rowBtn = rows[0].closest('button') || rows[0].querySelector('button');
            if (!rowBtn) break;
            await press(rowBtn);
            await sleep(400);
            if (!openSheet()) choseNow = true;
          }
          if (!choseNow) {
            problems.menuProblems.push(desc(cell) + ' فتح ورقة غير ورقة فلتره — لا خلية تفتح فلاتر غير فلترها');
            const btn = sheet.querySelector('.mds-sheet-close button') || sheet.querySelector('button');
            if (btn) { await press(btn); await sleep(400); }
          }
        } else {
          const btn = sheet.querySelector('.mds-sheet-close button') || sheet.querySelector('button');
          if (btn) { await press(btn); await sleep(400); }
        }
        continue;
      }
      let menu = openMenu();
      if (!menu) {
        problems.menuProblems.push(desc(cell) + ' لا يفتح قائمته');
        continue;
      }
      // قائمة واحدة لفلتر واحد، وخياراتها ≤ 15 (عدا «أي…» المسح أولاً)
      const listboxes = menu.querySelectorAll('[role="listbox"]').length;
      if (listboxes > 1) {
        problems.menuProblems.push(desc(cell) + ' يفتح ' + listboxes + ' قوائم — فلاتر غير فلترها');
      }
      const options = [...menu.querySelectorAll('[role="option"]')];
      if (options.length - 1 > 15) {
        problems.menuProblems.push(desc(cell) + ' ' + (options.length - 1) + ' خياراً (الحد 15، وما زاد فالورقة)');
      }
      // اختيار خيار: يغلق فوراً والتركيز يعود إلى الخلية
      if (options.length > 1) {
        await press(options[1]);
        await sleep(400);
      }
      const stillOpen = openMenu();
      if (stillOpen) {
        problems.menuProblems.push(desc(cell) + ' القائمة لا تُغلق بعد الاختيار');
        const esc = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
        window.dispatchEvent(esc);
        await sleep(300);
      }
      if (document.activeElement !== cell) {
        problems.menuProblems.push(desc(cell) + ' التركيز لا يعود إلى الخلية بعد الاختيار');
      }
      // الخارج يغلق فقط ولا يضغط ما تحته: أعد الفتح ثم اضغط خارج القائمة
      // على حاوية صف الخلايا (غير تفاعلية) وراقب ما ينفذ فعلاً
      await press(cell);
      await sleep(400);
      menu = openMenu();
      if (menu) {
        const row = cell.closest('.mds-filter-cells') || document.body;
        const rr = row.getBoundingClientRect();
        const target = document.elementFromPoint(
          Math.min(vw - 2, rr.left + 4), Math.max(2, rr.top - 2)) || document.body;
        const leaked = [];
        const capture = (e) => { if (!menu.contains(e.target)) leaked.push(e.target); };
        document.addEventListener('pointerdown', capture, true);
        document.addEventListener('click', capture, true);
        await press(target);
        await sleep(400);
        document.removeEventListener('pointerdown', capture, true);
        document.removeEventListener('click', capture, true);
        const closedAfterOutside = !openMenu();
        if (!closedAfterOutside) {
          problems.menuProblems.push(desc(cell) + ' الضغط خارج القائمة لا يغلقها');
          const esc2 = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
          window.dispatchEvent(esc2);
          await sleep(300);
        }
        for (const t of leaked) {
          const interactive = t.closest && t.closest('button, [role="button"], a[href]');
          if (interactive && !interactive.contains(cell)) {
            problems.menuProblems.push(desc(cell) + ' الضغط الخارج نفّذ ما تحته: ' + desc(interactive));
            break;
          }
        }
      }
      await sleep(100);
    }
  }
  return problems;
}
"""

def probe_args(tokens, classes, sim=False, guest=False, no_invite=False, expected_tabs=None,
               sub_screen=False, tablet=False, scope_selector=None):
    """حزمة معاملات المسبار من tokens.json وقوائم الأصناف."""
    sig = _hex(tokens, ["color", "brand-signal"])
    return {
        "scopeSelector": scope_selector,
        "tokens": {
            "signal": sig,
            "signalText": _hex(tokens, ["color", "brand-signal-text"]),
            "signalTint": _hex(tokens, ["color", "brand-signal-tint"]),
            "surfaceToSurface": tokens["layout"]["surface-to-surface"],
            "sectionToSection": tokens["layout"]["section-to-section"],
            "emptyMark": tokens["size"]["empty-mark"],
            "screenMargin": tokens["layout"]["screen-margin-phone"],
            "contentMax": tokens["breakpoint"]["content-max"],
            "scrollPeekMin": tokens["layout"]["scroll-peek-min"],
            "touchMin": tokens["size"]["touch-min"],
            "radiusSignatureOuter": tokens["radius"]["signature-outer"],
            "radiusSm": tokens["radius"]["sm"],
            "radiusMoneyTile": tokens["radius"]["money-tile"],
        },
        "operationalRows": ["." + c for c in OPERATIONAL_ROWS],
        "rowClasses": ["." + c for c in OPERATIONAL_ROWS],
        "cardRoots": ["." + c for c in CARD_ROOTS],
        "rowTitleClasses": ["." + c for c in ROW_TITLE_CLASSES],
        "componentRoots": classes,
        "sim": sim,
        "guest": guest,
        "noInviteRole": no_invite,
        "expectedTabs": expected_tabs,
        "subScreen": sub_screen,
        "tablet": tablet,
        "maxSegments": tokens["quality"].get("max-segments", 4),
    }


def _hex(tokens, path):
    node = tokens
    for key in path:
        node = node[key]
    m = re.match(r"#([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})", node)
    return [int(m.group(1), 16), int(m.group(2), 16), int(m.group(3), 16)]


# ---------------------------------------------------------------------------
# من بيانات المسبار إلى نتائج الفحوص
# ---------------------------------------------------------------------------

def record(gate, cid, engine, scope, problems, ok_detail=""):
    """سطر نتيجة واحد: معرف الفحص + المحرك + نطاق الشاشة."""
    check_id = f"13.{cid}/{engine}" + (f"@{scope}" if scope else "")
    if problems:
        gate.fail(check_id, "؛ ".join(problems[:8]) + ("…" if len(problems) > 8 else ""))
    else:
        gate.ok(check_id, ok_detail)


def record_page_findings(gate, data, engine, scope, tokens):
    """فحوص مستوى الصفحة فقط (تعمل في الكتالوج أيضاً): الشارة (11) والعزل
    (21) والقوائم الأفقية (38) وفراغ K6 (39) وصفوف الفلاتر (44). فحوص
    «الشاشة» نطاقها الشاشات المركّبة — لا الصفحة كلها."""
    if not data or data.get("missing"):
        gate.fail(f"13.probe/{engine}", f"الصفحة غير موجودة: {scope}")
        return
    record(gate, 11, engine, scope, data.get("badgeNoIcon", []) + data.get("badgeNoText", []))
    record(gate, 21, engine, scope, data.get("unisolated", []))
    record(gate, 38, engine, scope, data.get("horizLists", []))
    if data.get("emptyStates"):
        record(gate, 39, engine, scope, data["emptyStates"])
    # الملحق ب: صفوف الفلاتر بلا تمرير — في الحدائق أيضاً
    record(gate, 44, engine, scope, data.get("filterRowProblems", []),
           "صفوف الفلاتر كلها ظاهرة بلا تمرير")
    # مراجعة الهاتف (البند 136): أعمدة الشبكات مقابل المواصفة — صفحة
    # (يعمل في الشواهد والحدائق أيضاً فُُثبت بـ--prove)
    record(gate, 47, engine, scope, data.get("gridColumns", []),
           "أعمدة الشبكات مطابقة لمواصفتها")


def record_findings(gate, data, engine, scope, tokens, screen_keys=None, sim_role=None, idata=None):
    """يحوّل مخرجات المسبار إلى صفوف الفحوص (بيانات ناقصة = الشاشة غير موجودة)."""
    if not data or data.get("missing"):
        gate.fail(f"13.probe/{engine}", f"نطاق الشاشة غير موجود: {scope}")
        return
    max_signal = tokens["quality"]["max-signal-per-screen"]

    # الفحص 2 — h1 واحد
    h1 = data.get("h1Count", 0)
    if ":ask:" in scope:
        # S4 (خطة 1.8): شاشة «اسأل مايكرو» عمق (K2.1: «بلا عنوان مكتوب
        # للشاشة») — لا h1 فيه بقرار المعيار، والاسم «اسأل مايكرو»
        # للقارئ في حوار الورقة (K2.7، القرار 22). تسجيل فئة العمق، لا
        # إعفاء لفحص الشاشات ذات الأشرطة (L7 يحكم مربعها وحده).
        record(gate, 2, engine, scope, [], "العمق بلا h1 (K2.1: بلا عنوان مكتوب)")
    else:
        record(gate, 2, engine, scope, [] if h1 == 1 else [f"h1 عدد {h1}"] if h1 else ["لا h1"])

    # الفحص 3 — رجوع واحد
    record(gate, 3, engine, scope, data.get("backButtons", []) if len(data.get("backButtons", [])) > 1 else [],
           f"رجوع {len(data.get('backButtons', []))}")

    # الفحص 4 — سطحان متجاوران
    record(gate, 4, engine, scope, data.get("closeSurfaces", []))

    # الفحص 48 (ط.1/القرار 75): أسطح متتالية صف واحد في كل منها
    record(gate, 48, engine, scope, data.get("singleRowSurfaces", []),
           "لا أسطح متتالية بصف واحد (P1)")

    # الفحص 50 (R2 §1 + ف9 + القرار 88): زوايا شبكة البلاط — العادية
    # الخارجية signature والداخلية sm، وبلاطات المال 20 في الأربع
    record(gate, 50, engine, scope, data.get("tileCorners", []),
           "زوايا الشبكة: الخارجية signature-outer والثلاث الداخلية sm، وبلاطات المال 20 في الأربع (القرار 88)")

    # الفحص 49 (ف3 + C1 — R2 §8ب): قراءة معروضة مرتين في الشاشة نفسها
    record(gate, 49, engine, scope, data.get("repeatedReadings", []),
           "لا قراءة معروضة مرتين: وحدة القراءة (الملصق + القيمة)")




    # الفحص 5 — Surface داخل Surface وبطاقة داخل بطاقة
    record(gate, 5, engine, scope, data.get("nestedSurfaces", []) + data.get("nestedCards", []))

    # الفحص 6 — صف خارج Surface
    record(gate, 6, engine, scope, data.get("orphanRows", []))

    # الفحص 47 (مراجعة الهاتف): أعمدة الشبكات مقابل المواصفة على الشاشة
    record(gate, 47, engine, scope, data.get("gridColumns", []),
           "أعمدة الشبكات مطابقة لمواصفتها")

    # الفحص 7 — مسافة أكبر من الحد
    record(gate, 7, engine, scope, data.get("bigGaps", []))

    # الفحص 8 — عنوان مقصوص
    record(gate, 8, engine, scope, data.get("clippedTitles", []))

    # الفحص 9 — سطر يبدأ/ينتهي بفاصل
    record(gate, 9, engine, scope, data.get("badLines", []))

    # الفحص 10 — EntityMark في صفوف تشغيلية
    record(gate, 10, engine, scope, data.get("marksInRows", []))

    # الفحص 11 — StatusBadge بنصه وأيقونته
    record(gate, 11, engine, scope, data.get("badgeNoIcon", []) + data.get("badgeNoText", []))

    # الفحص 12 — رأس ملتصق شفاف
    record(gate, 12, engine, scope, data.get("stickyTransparent", []))

    # الفحص 17 — تركيز واحد وزر أساسي واحد
    p17 = []
    if len(data.get("focusSurfaces", [])) > 1:
        p17.append("أسطح تركيز " + str(len(data["focusSurfaces"])))
    if len(data.get("primaryButtons", [])) > 1:
        p17.append("أزرار أساسية " + str(len(data["primaryButtons"])))
    record(gate, 17, engine, scope, p17)

    # الفحص 13 — SearchField في المحتوى (محاكاة)
    if data.get("searchFieldsInContent"):
        record(gate, 13, engine, scope, data["searchFieldsInContent"])

    # الفحص 19 — صف الأفعال
    if data.get("actionRows"):
        record(gate, 19, engine, scope, [f"{r['desc']}: {r['problem']}" for r in data["actionRows"]])

    # الفحص 21 — عزل التواريخ والأوقات والهواتف
    record(gate, 21, engine, scope, data.get("unisolated", []))

    # الفحص 34 — ميزانية التراكوتا (ثلاث درجات)
    units = data.get("signalUnits", [])
    p34 = []
    if len(units) > max_signal:
        p34.append(f"{len(units)} مواضع (الحد {max_signal}): " + "، ".join(units[:5]))
    p34 += data.get("signalPerComponent", [])
    record(gate, 34, engine, scope, p34, f"{len(units)} مواضع")

    # الفحص 37 — محاذاة السطح
    record(gate, 37, engine, scope, data.get("alignment", []))

    # الفحص 38 — القوائم الأفقية
    record(gate, 38, engine, scope, data.get("horizLists", []))

    # الفحص 39 — علامة K6 (بمستوى الصفحة كلها)
    if data.get("emptyStates"):
        record(gate, 39, engine, scope, data["emptyStates"])

    # الفحص 1 — عنصر أعرض من الصفحة
    record(gate, 1, engine, scope, data.get("wideElements", []))

    # الفحص 18 — لا عنصر ثابت آخر أسفل شاشة TabBar
    if data.get("tabBarPresent"):
        p18 = data.get("extraFixedBottom", []) + [
            "ActionBar في شاشة TabBar: " + b for b in data.get("actionBars", [])]
        record(gate, 18, engine, scope, p18)

    # الفحص 23 — عمود التابلت
    if "tabletColumn" in data:
        tc = data["tabletColumn"]
        p23 = []
        if not tc["okWidth"]:
            p23.append(f"عرض العمود {tc['width']:.0f} > {tc['max']}")
        if not tc["okCentered"]:
            p23.append(f"غير متمركز (فرق {tc['centered']:.1f}px)")
        record(gate, 23, engine, scope, p23)

    # الفحص 33 — ثوابت TabBar للدور (محاكاة)
    if "tabBar" in data:
        tb = data["tabBar"]
        p33 = []
        if not tb["present"] and tb["expected"]:
            p33.append("لا TabBar والدور له تبويبات")
        if tb["present"] and not tb["expected"]:
            p33.append("TabBar والدور بلا تبويبات")
        if tb["present"] and tb["expected"]:
            if tb["labels"] != tb["expected"]:
                p33.append(f"التبويبات {tb['labels']} ≠ {tb['expected']}")
            if tb.get("iconless"):
                p33.append("تبويبات بلا أيقونة: " + "، ".join(tb["iconless"]))
        record(gate, 33, engine, scope, p33, "ثوابت الدور مطابقة")

    # الفحص 35 — الزائر
    if "guestProblems" in data:
        record(gate, 35, engine, scope, data["guestProblems"], "لا هاتف ولا أزرار حساب")

    # الفحص 36 — لا تلميح دعوة لغير صاحب المشروع
    if "inviteFound" in data:
        record(gate, 36, engine, scope, data["inviteFound"], "لا تلميح ولا لفة")

    # الفحص 41 (Y7) — حالتان بقناتين وتباين مقيس على الأرضية
    if "statePairs" in data:
        record(gate, 41, engine, scope, data["statePairs"], "الحالات تُقرأ بقناتين")

    # الفحص 42 (L11) — هامش الأمان خارج ارتفاع الشريط
    if "safeAreaBars" in data:
        record(gate, 42, engine, scope, data["safeAreaBars"], "الهامش خارج المقاس")

    # الفحص 43 (K7) — أيقونة لكل تبويب والنشط Fill والعدد من الشارة
    if "tabIcons" in data:
        record(gate, 43, engine, scope, data["tabIcons"], "أيقونة لكل تبويب والنشط Fill")

    # الفحص 40 — TabBar في شاشة فرعية
    if data.get("tabBarInSubScreen"):
        record(gate, 40, engine, scope, ["TabBar في شاشة فرعية"])
    elif "tabBarInSubScreen" in data:
        record(gate, 40, engine, scope, [], "بلا TabBar")

    # ── الملحق ب (الفحوص 44 و45 و46) ────────────────────────────
    # 44 — صفوف الفلاتر لا تتمرر (ثابت)
    record(gate, 44, engine, scope, data.get("filterRowProblems", []),
           "صفوف الفلاتر كلها ظاهرة بلا تمرير")
    # 45 — صف أدوات واحد، وعدد الأجزاء، وسلوك التبديل (ثابت + تفاعلي)
    if "toolsRowProblems" in data or (idata and "segmentProblems" in idata):
        p45 = (data.get("toolsRowProblems") or []) + ((idata or {}).get("segmentProblems") or [])
        record(gate, 45, engine, scope, p45,
               "صف أدوات واحد والمبدّل للعروض وحدها (والزائر استثناء بب4)")
    # 46 — قوائم الخلايا: تفتح فلترها وحدها وتغلق صادقة (تفاعلي)
    if idata and "menuProblems" in idata:
        record(gate, 46, engine, scope, idata["menuProblems"],
               "كل خلية تفتح فلترها وحده بقائمة صادقة")


# ---------------------------------------------------------------------------
# وضع المختبر
# ---------------------------------------------------------------------------

LAB_COMBOS = [
    # (width, height, font, tablet, ما يعمل فيها)
    (360, 780, 100, False, "phone"),
    (320, 780, 100, False, "phone"),
    (360, 780, 200, False, "phone"),
    (320, 780, 200, False, "phone"),
    (744, 1133, 100, True, "tablet"),
    (1024, 1366, 100, True, "tablet"),
]


def run_lab(gate, page, url_fn, tokens, classes, args, engine, fixture=False):
    views = ["fixture"] if fixture else args.views
    for view in views:
        for width, height, font, tablet, kind in LAB_COMBOS:
            if kind == "tablet" and args.widths and width not in args.widths:
                continue
            page.set_viewport_size({"width": width, "height": height})
            url = url_fn(view, width)
            page.goto(url, wait_until="load")
            wait_lab_ready(page)
            # استرجاع التمرير: إعادة تحميل الرابط نفسه تعيد المتصفح إلى
            # موضع الجولة السابقة (منتصف الصفحة)، وحينها يفوت المكوّن
            # إعادة ضمان إطلالة ف20 على الأشرطة خارج الشاشة (مراقبات
            # القياس لا تصلها والصفحة مثبتة هناك) — القراءة القانونية
            # من الأعلى كما يفتح المستخدم الصفحة، والضمان يعمل وقت
            # التحميل في التطبيق الحقيقي دائماً.
            page.evaluate("() => { window.scrollTo(0, 0); }")
            page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
            if font == 200:
                page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
            # مهلة استقرار بعد كبر الخط: عقود الحافة والتوقف في المكوّنات
            # (إطلالة ف20 بجولات الدلتا والتوقف ف38) تُضمنها مراقبات
            # القياس داخل المكوّن وهي تعمل إطاراً غير متزامن بعد تغيّر
            # المقاس — فالقياس بعد الاستقرار لا في عابرة التخطيط الأولى
            # (دقة قياس لا إرخاء قاعدة). 1500ms لأن سلسلة رصد ويبكِت
            # (مراقبة → إطار → React → إعادة قياس) أبطأ من كروميوم
            # ولوحت عابراتها على خط 200% في فحص 13.44.
            page.wait_for_timeout(1500)
            scope_name = f"{view}-{width}-f{font}"
            if fixture:
                _run_fixture_pass(gate, page, tokens, classes, engine, scope_name, tablet)
                continue
            # فحوص مستوى الصفحة (حديقة الكتالوج أيضاً): الشارة والعزل
            # والقوائم والفراغ فقط — فحوص الشاشة (h1 والرجوع وTabBar…)
            # نطاقها الشاشات، وعرض المستند يغطيه ds-small-screen
            pargs = probe_args(tokens, classes, tablet=tablet)
            data = page.evaluate(PROBE_JS, pargs)
            record_page_findings(gate, data, engine, scope_name, tokens)
            # الملحق ب (فحص 46): خلايا القوائم في حديقة الكتالوج أيضاً —
            # جولتها التفاعلية على الصفحة كلها مرة لكل تركيبة
            idata = page.evaluate(PROBE_INTERACTIVE_JS, {
                "scopeSelector": None,
                "withSegments": False,
                "withMenus": True,
            })
            if idata and not idata.get("missing"):
                record(gate, 46, engine, scope_name, idata.get("menuProblems", []),
                       "كل خلية تفتح فلترها وحده بقائمة صادقة")
            if view == "catalog":
                # صفحات التركيب في الكتالوج شاشات كاملة تُفحص شاشةً شاشة
                screens = page.evaluate(
                    "() => [...document.querySelectorAll('[data-ds-check$=\"-compose\"]')]"
                    ".map((el) => el.getAttribute('data-ds-check'))")
                for scr in (screens or []):
                    pargs = probe_args(tokens, classes, tablet=tablet, scope_selector=f'[data-ds-check="{scr}"]')
                    sdata = page.evaluate(PROBE_JS, pargs)
                    # الملحق ب (45): سلوك التبديل داخل الشاشة
                    idata = page.evaluate(PROBE_INTERACTIVE_JS, {
                        "scopeSelector": f'[data-ds-check="{scr}"]',
                        "withSegments": True, "withMenus": False})
                    record_findings(gate, sdata, engine, f"{scr}@{width}-f{font}", tokens, idata=idata)
            else:
                # العرض المركَّب: شاشة العرض نفسها — والجولة التفاعلية معها:
                # التبديل (45) والقوائم (46) داخل نطاقها وحده
                pargs = probe_args(tokens, classes, tablet=tablet, scope_selector='[data-ds-check="compose"]')
                sdata = page.evaluate(PROBE_JS, pargs)
                idata = page.evaluate(PROBE_INTERACTIVE_JS, {
                    "scopeSelector": '[data-ds-check="compose"]',
                    "withSegments": True, "withMenus": True})
                record_findings(gate, sdata, engine, f"compose@{width}-f{font}", tokens, idata=idata)


def _run_fixture_pass(gate, page, tokens, classes, engine, scope_name, tablet):
    """جولة شاهد (وضع الـprove): الصفحة تعلن سياقها بصفات data-ds-*
    (شاشة المحاكاة المزيفة: التبويبات المتوقعة، والشاشة الفرعية، والزائر،
    والدور بلا دعوة) — العقد نفسه الذي يمرره وضع المحاكاة من جداوله."""
    ctx = page.evaluate(
        "() => ({"
        " screen: !!document.querySelector('[data-ds-check=\"fixture-screen\"]'),"
        " expectedTabs: document.documentElement.getAttribute('data-ds-expected-tabs'),"
        " subScreen: !!document.querySelector('[data-ds-sub-screen]'),"
        " guest: !!document.querySelector('[data-ds-guest]'),"
        " })")
    if not ctx["screen"]:
        gate.fail(f"13.fixture/{engine}", "الشاهد بلا [data-ds-check=fixture-screen]")
        return
    pargs = probe_args(
        tokens, classes, sim=True, guest=ctx["guest"], no_invite=True,
        expected_tabs=(ctx["expectedTabs"].split("|") if ctx["expectedTabs"] else None),
        sub_screen=ctx["subScreen"], tablet=tablet,
        scope_selector='[data-ds-check="fixture-screen"]')
    data = page.evaluate(PROBE_JS, pargs)
    # الملحق ب: الجولة التفاعلية للشاهد — التبديل (45) والقوائم (46)
    idata = page.evaluate(PROBE_INTERACTIVE_JS, {
        "scopeSelector": '[data-ds-check="fixture-screen"]',
        "withSegments": True, "withMenus": True,
    })
    record_findings(gate, data, engine, f"fixture@{scope_name}", tokens, idata=idata)


# ---------------------------------------------------------------------------
# وضع المحاكاة — دوران 13.1: كل دور، وكل شاشاته
# ---------------------------------------------------------------------------

ROLE_ROWS = {
    # القرار 92: الاسم المعروض للمشروع الأساسي صار «Zman Greens»
    # (المعرّف الداخلي yasmine باقٍ لا يظهر للمالك).
    "owner": "Zman Greens",
    "driver": "عمر الزعبي",
    "supplier": "مخبز الأصيل",
    "reviewer": "مراجعة المنصة",
    "guest": "بلا حساب",
}


def tap(page, selector, label):
    """لمسة حقيقية؛ حين تتعطل عوائق التخطيط (توست/شريط ثابت فوق الهدف)
    تسقط إلى لمسة الإحداثيات في مركز العنصر — نفس ما تفعله أدوات
    المحاكاة القائمة (touch_audit)."""
    el = page.locator(selector).first
    try:
        el.scroll_into_view_if_needed(timeout=4000)
        el.tap(timeout=3000)
    except Exception:
        box = el.bounding_box(timeout=4000)
        if not box:
            raise
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    page.wait_for_timeout(400)


def current_screen(page):
    return page.evaluate(
        "() => document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null")


def wait_screen(page, key, ms=6000):
    import time as _t
    t0 = _t.time()
    while _t.time() - t0 < ms / 1000:
        if current_screen(page) == key:
            page.wait_for_timeout(700)   # تهدئة حركة الدخول قبل القياس
            return True
        page.wait_for_timeout(120)
    return False


def current_body(page):
    """جسم شاشة المحاكاة (data-sim-screen-body) — هوية شاشات جولة السوق
    القادمة (البند 221): كلها data-sim-screen=market فيتميّزها الجسم.
    هيكل الزائر يحمل جسم «market» خارجياً فوق جسم الجولة الداخلي (شوكة
    الخامس 26/12) فتُفضّل أجسام الجولة عند وجودها."""
    return page.evaluate(
        """() => { const all = [...document.querySelectorAll('[data-sim-screen-body]')];
          const nxt = all.find((el) => (el.getAttribute('data-sim-screen-body') || '').startsWith('marketNext-'));
          return nxt ? nxt.getAttribute('data-sim-screen-body')
                     : (all[0]?.getAttribute('data-sim-screen-body') ?? null); }""")


def wait_body(page, body, ms=6000):
    import time as _t
    t0 = _t.time()
    while _t.time() - t0 < ms / 1000:
        if current_body(page) == body:
            page.wait_for_timeout(700)
            return True
        page.wait_for_timeout(120)
    return False


def _market_next_build(page, role):
    """عقد بناء السوق (البند 221): هل رئيسية الجولة القادمة (مفتاح
    MARKET_NEXT_READY مفتوح في هذا البناء) أم عقد v1؟ يُقرأ من البناء
    نفسه بعد دخول الدور: المورد والزائر أول شاشاتهما السوق، والمالك
    يُدخل من تبويبه (رئيسيته عنده أولًا)."""
    try:
        if "market" in ROLE_TAB_SCREENS.get(role, {}) and current_screen(page) != "market":
            tap(page, '.mds-tab-bar button:has-text("السوق")',
                "تبويب السوق (اكتشاف عقد بناء السوق)")
            page.wait_for_timeout(800)
        page.wait_for_timeout(400)
        return current_body(page) == "marketNext-home"
    except Exception:
        return False


def _normalize_market_entry(page, role):
    """البند 120 (نمط #34 — نقرة الدخول الشبحية): النقرة المصنّعة بعد
    touchend لصف الدور تسقط على محتوى الشاشة الجديدة فتفتحه (بلاطة
    قسم أو بطاقة عرض في رئيسية السوق — رصد الخامس في البند 221 كله
    من هذه النقرة). تُعاد الرحلة إلى المدخل الصادق قبل المشي — في
    العقدين كليهما (v1 والجولة القادمة)."""
    if role not in ("supplier", "guest"):
        return
    for _ in range(3):
        b = current_body(page)
        deep = b in ("marketCategory", "marketResults", "marketAllCats", "marketListing",
                     "marketNext-section", "marketNext-allSections", "marketNext-results",
                     "marketNext-filters")
        if not deep:
            return
        try:
            if b.startswith("marketNext-"):
                tap(page, 'button[aria-label="رجوع"]', "رجوع نقرة الدخول الشبحية (نمط #34)")
            else:
                tap(page, '.mds-tab-bar button:has-text("السوق"), button[aria-label="رجوع إلى السوق"]',
                    "رجوع نقرة الدخول الشبحية (نمط #34)")
        except Exception:
            return
        page.wait_for_timeout(800)


def sim_data_version():
    """إصدار بيانات المحاكاة (مفتاح التخزين micro-sim:vN) — يُقرأ من مصدر
    المحاكاة نفسه (DATA_VERSION في storage.ts) فلا تنكسر كتابة خط 200%
    عند قفز الإصدار (قفزت من 2 إلى 3 بالقرار 75ج: ثلاثة صناديق)."""
    try:
        src = ROOT / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            return int(m.group(1))
    except Exception:
        pass
    return 2  # آخر إصدار معروف (السلوك القديم) إن غاب المصدر


def enter_role(page, role, font=100):
    page.evaluate("() => window.localStorage.clear()")
    if font == 200:
        page.evaluate(
            """(args) => { const key = args.key;
                 const raw = localStorage.getItem(key);
                 let env = { version: args.version, state: {} };
                 try { env = JSON.parse(raw) || env; } catch { }
                 env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: 200 } };
                 localStorage.setItem(key, JSON.stringify(env)); }""",
            {"key": f"micro-sim:v{sim_data_version()}", "version": sim_data_version()})
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.wait_for_timeout(600)
    tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{ROLE_ROWS[role]}")', role)
    page.wait_for_selector("[data-sim-screen]", timeout=10000)
    # شاشة البدء (ح34) تغطي الشاشة أول دخول: نقطة تُهدر عليها — ننتظرها،
    # ثم توست المهام (3s) قد يفتح ورقته آلياً — ننتظره ونغلق ما فتح
    import time as _time
    t0 = _time.time()
    while _time.time() - t0 < 12:
        alive = page.evaluate(
            "() => Boolean(document.querySelector('[data-sim-splash]'))")
        if not alive:
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(3500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


def hard_reset(page, role, font):
    """إعادة ضبط كاملة: تنظيف تسجيلات service worker والكاش ثم تحميل
    ودخول الدور من جديد — احتياط الجولة عند العلق في عمق لا يخرج منه
    (كعيب المحاكاة الموثق DIAGNOSIS-PHONE #56: ثاني forward يصفّر
    prevScreen فيعلق «اخرج» — يسجَّل معطوباً ولا يُخفى)."""
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    enter_role(page, role, font)


def enter_role_any_font(page, role, font):
    """مراجعة الهاتف (الجزء 4): دخول الدور بأي خط نظام (115 و130
    وغيرهما) — يكتب fontScale في هوية التخزين قبل الدخول كما يفعل
    enter_role لخط 200 وحده، ثم يسلك المسار نفسه (إعادة التحميل
    تحمل الهوية المكتوبة فخط الجذر يركبها)."""
    page.evaluate("() => window.localStorage.clear()")
    page.evaluate(
        """(args) => { const key = args.key;
             let env = { version: args.version, state: {} };
             try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
             env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
             localStorage.setItem(key, JSON.stringify(env)); }""",
        {"key": f"micro-sim:v{sim_data_version()}", "version": sim_data_version(), "font": font})
    enter_role(page, role, 100)  # فرع 100 لا يكتب شيئاً في التخزين
    # فيبقى المكتوب أعلاه هو خط الجلسة


def run_sim(gate, page, tokens, classes, args, engine):
    import tempfile
    import shutil
    sim_dist = Path(args.sim_dist)
    if not sim_dist.is_dir():
        gate.na(f"13.sim/{engine}", f"لا بناء محاكاة في {rel_of(sim_dist, ROOT)} — يبنيه الوكيل الثالث")
        return
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    try:
        os.symlink(sim_dist.resolve(), link)
        from common import LocalServer
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        # الانتقال أولاً: localStorage لا يُقرأ على about:blank، وتنظيف
        # تسجيلات service worker القديمة (جولة 0.3.14 في touch_audit) قبل
        # أول دخول للدور
        page.goto(url, wait_until="load")
        page.evaluate(
            "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
            " for (const r of regs) await r.unregister();"
            " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        try:
            for role in args.roles:
                # القرار 82: كل شاشة بخط 100 ثم 200 دائماً (كما كان) —
                # --fonts يحصر المقاييس أثناء العمل (بلا تغيير أي فحص).
                for font in (tuple(args.fonts) if args.fonts else (100, 200)):
                    enter_role(page, role, font)
                    _normalize_market_entry(page, role)
                    screens = [s for s in SIM_SCREENS if _role_has_screen(role, s)]
                    if args.screens:
                        screens = [s for s in screens if s in args.screens]
                    # البند 221: عقد البناء يقود قائمة شاشات السوق — بناء
                    # بمفتاح مفتوح يجول شاشات الجولة القادمة (نظيراتها من
                    # MARKET_NEXT_VIEW_MAP) وتُضاف شاشة كل الفلاتر الجديدة
                    # (§2.3) لمن كان يمشي القسم — عقد v1 المطفي كما هو.
                    nxt = _market_next_build(page, role)
                    if nxt:
                        screens = [MARKET_NEXT_VIEW_MAP.get(s, s) for s in screens]
                        if "marketNext-section" in screens and "marketNext-filters" not in screens:
                            screens.append("marketNext-filters")
                    unreached = []
                    for screen in screens:
                        # رحلة قد ترمي استثناءً (عنصر لا يستقبل اللمس أصلاً
                        # كخلل مكوّن موثق) — يُسجَّل الشاشة غير مغطاة وتكمل
                        # الجولة، لا انهيار الأداة كلها (قوة لا إضعاف: الفشل
                        # يسجل باسمه).
                        try:
                            ok = _goto_screen(page, role, screen)
                        except Exception as exc:
                            ok = False
                            print(f"  [walk] {screen}: EXCEPTION {type(exc).__name__}", flush=True)
                        import os as _os
                        if _os.environ.get("DS_WALK_DEBUG"):
                            print(f"  [walk] {screen}: ok={ok} now={current_screen(page)}", flush=True)
                        if not ok:
                            # إعادة ضبط كاملة ثم محاولة أخيرة: شاشة العمق التي
                            # لا يخرج منها رجوعها (عيب المحاكاة #56) لا تعلّق
                            # بقية الجولة — يسجَّل #56 معطوباً في مكانه
                            hard_reset(page, role, font)
                            ok = _goto_screen(page, role, screen)
                            if _os.environ.get("DS_WALK_DEBUG"):
                                print(f"  [walk] {screen} (retry): ok={ok} now={current_screen(page)}", flush=True)
                        if not ok:
                            unreached.append(screen)
                            continue
                        tab_keys = list(ROLE_TAB_SCREENS.get(role, {}).keys())
                        is_ask = screen == "ask"
                        # قرار 21 (سوق v1): الشريط ظاهر في شاشات تبويب الدور
                        # (لا S-01 للمورد — تخفى فيه رغم أنه وجهة تبويبه)
                        # وفي شاشات تصفح السوق الفرعية كذلك (تشديد: 33
                        # يطالب به فيها، و40 يظل يحرم الشريط في بقية
                        # الفرعية وفي S-01 نفسها).
                        bar_visible = (
                            (screen in tab_keys and screen not in TAB_BAR_HIDDEN_ON.get(role, ()))
                            or screen in MARKET_BROWSE_TABS.get(role, ())
                        )
                        pargs = probe_args(
                            tokens, classes, sim=True,
                            guest=(role == "guest"),
                            no_invite=(role in ("driver", "reviewer", "supplier")),
                            expected_tabs=(ROLE_TABS.get(role) if bar_visible else None),
                            # S4: العمق (L1.1) يغطي TabBar ولا يرفعه من الشجرة —
                            # الفحص 40 للشاشات الفرعية وحدها (بلا TabBar أصلاً)،
                            # والعمق ليس فرعية.
                            sub_screen=(not bar_visible) and not is_ask,
                            scope_selector=('[data-ds-check="ask-panel"]' if is_ask
                                            else ".sim-screen-layer:not(.sim-screen-layer--leaving) main, [data-sim-screen]"),
                        )
                        data = page.evaluate(PROBE_JS, pargs)
                        # الملحق ب: الجولة التفاعلية على الشاشة نفسها —
                        # التبديل (45) والقوائم (46). فشلها هنا بند للوكيل
                        # الثالث (المحاكاة ملكه) لا إخفاء ولا إضعاف.
                        try:
                            idata = page.evaluate(PROBE_INTERACTIVE_JS, {
                                "scopeSelector": pargs["scopeSelector"],
                                "withSegments": True, "withMenus": True,
                            })
                        except Exception:
                            idata = None
                        record_findings(gate, data, engine, f"sim:{role}:{screen}:f{font}", tokens, idata=idata)
                    if unreached:
                        gate.fail(f"13.walk/{engine}@{role}", "شاشات لم تصلها الجولة: " + ", ".join(unreached))
                    else:
                        gate.ok(f"13.walk/{engine}@{role}",
                                f"{len(screens)} شاشة، كلها وصلتها الجولة (خط {font}%)")
                # ── مراجعة الهاتف (الجزء 4): الرحلة المثبتة للفحص 47 —
                # أعمدة شبكتَي السوق على هاتفي المالك الحقيقيين (390
                # iPhone 13 و384 Galaxy S25) بخطي 100% و130% حيث كانت كل
                # الفحوص خضراء وخطأ عين المالك حياً (البند 136). الفحص
                # نفسه (47) يعمل في كل جولة فوق ذلك — هذه تثبيتات على
                # الظروف التي فاتت الجولات.
                for (pin_w, pin_h, pin_name) in ((390, 844, "v390"), (384, 832, "v384")):
                    # صفحة جديدة من السياق نفسه (لمس وDSF على مستوى السياق)
                    # — run_sim يستلم page لا session فتُفحص العروض الأوسع
                    # من صفحات السياق ذاته.
                    pin_page = page.context.new_page()
                    pin_page.set_viewport_size({"width": pin_w, "height": pin_h})
                    pin_page.goto(url, wait_until="load")
                    pin_page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of await regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    for pin_font in (100, 130):
                        enter_role_any_font(pin_page, "owner", pin_font)
                        _goto_screen(pin_page, "owner", "market")
                        pin_pargs = probe_args(
                            tokens, classes, sim=True, guest=False, no_invite=False,
                            expected_tabs=None, sub_screen=False,
                            scope_selector=".sim-screen-layer:not(.sim-screen-layer--leaving) main, [data-sim-screen]",
                        )
                        pin_data = pin_page.evaluate(PROBE_JS, pin_pargs)
                        pin_ok_detail = (f"هاتف المالك {pin_name} خط {pin_font}%: "
                                         + (f"الأقسام {pin_data.get('qaObserved', '?')} أعمدة"
                                            if pin_data.get("qaObserved") is not None else ""))
                        record(gate, 47, engine, f"pin-{pin_name}-f{pin_font}",
                               pin_data.get("gridColumns", []), pin_ok_detail)
                    pin_page.close()
        finally:
            server.stop()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)


def _role_has_screen(role, screen):
    tab_screens = ROLE_TAB_SCREENS.get(role, [])
    if screen in tab_screens:
        return True
    # الشاشات الفرعية والعمق لكل دور (خريطة 5.1 الحالية)
    if role == "owner":
        return screen in ("movements", "balances", "driverFile", "bookingDetail",
                          "bookingForm", "settingsProject", "settingsApp", "settingsAccount",
                          "driverApply", "driverApplyForm", "notificationsSetup", "ask",
                          # S-سوق: فرعيات السوق للمالك
                          "marketAllCats", "marketCategory", "marketResults",
                          "marketListing", "savedListings",
                          # أدواتي (الوكيل الرابع): الشاشة والأدوات الخمس
                          "tools", "pricingTool", "hourTool", "quantityTool",
                          "shareTool", "ideaTool")
    if role == "driver":
        return screen in ("driverBooking", "settingsApp", "settingsAccount",
                          "driverPrices", "driverEdit", "notificationsSetup", "ask")
    if role == "supplier":
        return screen in ("settingsApp", "settingsAccount", "myListings", "market", "ask",
                          # S-سوق: فرعيات السوق للمورد (المحرر عمقه)
                          "marketAllCats", "marketCategory", "marketResults",
                          "marketListing", "listingEditor", "savedListings")
    if role == "reviewer":
        return screen in ("settingsApp", "settingsAccount", "notificationsSetup",
                          "adminDriverRequests", "adminDriverReview", "adminDriverRecord",
                          "adminSuspend", "adminHoldings", "adminBooking", "adminSignals",
                          "adminDocs", "adminRoad", "adminProject", "ask")
    if role == "guest":
        return screen in ("market", "usageChoice", "quickProject",
                          # S-سوق: الرابط المشارك يفتح M-09 للزائر
                          "marketListing", "marketCategory", "marketResults")
    return False


def _goto_screen(page, role, screen):
    """الوصول إلى شاشة: تبويبها مباشرة، أو رحلتها خطوة خطوة (أول خطوة
    غالباً تبويب البداية ثم لمس العنصر الذي يقود إليها)."""
    tab_map = ROLE_TAB_SCREENS.get(role, {})
    tab_keys = list(tab_map.keys())
    # من شاشة فرعية: الرجوع أولاً بزر الرجوع (لا TabBar في الفرعية — قرار 30)
    if tab_keys and current_screen(page) not in tab_keys:
        for _ in range(5):
            # ورقة «هل تريد الخروج؟» في النماذج العميقة: «اخرج/تجاهل» أولاً
            if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                page.evaluate(
                    "() => { const b = [...document.querySelectorAll('.mds-sheet button')]"
                    ".find((x) => /اخرج|تجاهل/.test(x.textContent)); if (b) b.click(); }")
                page.wait_for_timeout(700)
                if current_screen(page) in tab_keys:
                    break
                continue
            try:
                # تسمية الزر «رجوع إلى {الشاشة}» في المحاكاة (parts.tsx)
                tap(page, '[aria-label^="رجوع"]', "رجوع")
            except Exception:
                break
            if current_screen(page) in tab_keys:
                break
    if screen in tab_map:
        label = tab_map[screen]
        if current_screen(page) != screen:
            try:
                tap(page, f'.mds-tab-bar button:has-text("{label}")', label)
            except Exception:
                return False
        return wait_screen(page, screen)
    # ── S-سوق (مواصفة السوق): رحلات شاشات السوق ──
    if screen in ("marketAllCats", "marketCategory", "marketResults", "marketListing", "savedListings",
                  "marketNext-allSections", "marketNext-section", "marketNext-results", "marketNext-filters"):
        # من تبويب السوق نفسه (أو شاشة الزائر الأساسية).
        base_tab = "market" if "market" in tab_map else (tab_keys[0] if tab_keys else "market")
        if current_screen(page) != base_tab:
            if not _goto_screen(page, role, base_tab):
                return False
        page.wait_for_timeout(600)
        nxt = current_body(page) == "marketNext-home" or screen.startswith("marketNext-")
        if nxt:
            # البند 221: رئيسية الجولة القادمة أولاً — تبويب «السوق» يصفّر
            # عمقها (قرار 21: من داخل السوق تصفير تام؛ من تبويب آخر آخر
            # شاشة كما تُركت، والجولة تفتح على ما تركته الجولة السابقة)،
            # والزائر بلا تبويب فيرقى سهم رأس الجولة خطوة خطوة.
            for _ in range(6):
                b = current_body(page)
                if b == "marketNext-home":
                    break
                if not (b and b.startswith("marketNext-")):
                    break   # لسنا في عمق جولة السوق — ما قبلها تكفّل به
                if "market" in tab_map:
                    try:
                        tap(page, f'.mds-tab-bar button:has-text("{tab_map["market"]}")',
                            "تبويب السوق (تصفير عمق الجولة)")
                    except Exception:
                        return False
                else:
                    try:
                        tap(page, '[aria-label="رجوع"]', "سهم رأس الجولة (رجوع)")
                    except Exception:
                        return False
                page.wait_for_timeout(700)
            if current_body(page) != "marketNext-home":
                return False
            page.wait_for_timeout(300)
        if screen == "marketNext-allSections":
            page.evaluate(
                "() => { const b = [...document.querySelectorAll('button')]"
                ".find((x) => (x.textContent || '').includes('كل الأقسام')); if (b) b.click(); }")
        elif screen == "marketNext-section":
            page.evaluate(
                "() => { const b = [...document.querySelectorAll('button')]"
                ".find((x) => (x.textContent || '').includes('التغليف')); if (b) b.click(); }")
        elif screen == "marketNext-results":
            tap(page, '.mds-section:has-text("أحدث الإعلانات") .mds-section-see-all',
                "رابط «الكل» في «أحدث الإعلانات»")
        elif screen == "marketNext-filters":
            # من القسم: بلاطة «التغليف» تدخل القسم، ثم خلية «الفلاتر»
            # (علامة --all — البند 221) تفتح شاشة كل الفلاتر (§2.3).
            page.evaluate(
                "() => { const b = [...document.querySelectorAll('button')]"
                ".find((x) => (x.textContent || '').includes('التغليف')); if (b) b.click(); }")
            if not wait_body(page, "marketNext-section", 6000):
                return False
            page.wait_for_timeout(400)
            # زر فتح التصفية (SearchFilters .mds-filter-bar-open، نصه
            # «تصفية النتائج» من القاموس) — لمسة حقيقية (click الصناعي لا
            # يصلها). البند 345 جزء 2 (1/1/2027): كان المسبار ينتظر خلية
            # «الفلاتر» (علامة --all من البند 221) وقد حلّ محلَّها زرُّ
            # الشريط، فانهار 13/internal على دور الزائر. الصنف الثابت أولًا،
            # والاسم القديم احتياطًا.
            tap(page, '[data-market-next-filters] .mds-filter-bar-open, '
                      '[data-market-next-filters] button[aria-label*="الفلاتر"], '
                      '[data-market-next-filters] button:has-text("الفلاتر")',
                "زر «تصفية النتائج» (شاشة كل الفلاتر)")
            # البند 345 جزء 2: «كل الفلاتر» ورقة كاملة (mds-sheet--size-full)
            # داخل شاشة القسم — لا جسم شاشة باسم marketNext-filters في
            # المحاكي (قياس 1/1/2027) — فالوصول إليها هو ظهور الورقة.
            try:
                page.wait_for_selector('.mds-sheet--size-full', state="visible", timeout=6000)
            except Exception:
                return False
            page.wait_for_timeout(700)
            return True
        elif screen == "marketAllCats":
            page.evaluate(
                "() => { const b = [...document.querySelectorAll('button')]"
                ".find((x) => x.textContent === 'كل الأقسام'); if (b) b.click(); }")
        elif screen == "marketCategory":
            page.evaluate(
                "() => { const b = [...document.querySelectorAll('button')]"
                ".find((x) => (x.textContent || '').includes('التغليف')); if (b) b.click(); }")
        elif screen == "marketResults":
            # «أحدث الإعلانات» ثم رابط «الكل» في القسم — لمسة حقيقية:
            # زر القسم usePress (K5) لا يستقبل click الصناعي.
            tap(page, '.mds-section:has-text("أحدث الإعلانات") .mds-section-see-all',
                "رابط «الكل» في «أحدث الإعلانات»")
        elif screen == "marketListing":
            # أول بطاقة في شبكة «أحدث الإعلانات» — البطاقة usePress
            # (بطاقة الرابط — 5.1) فلا يكفيها click الصناعي.
            tap(page, '.sim-market-grid2 .mds-listing-card',
                "أول بطاقة إعلان في «أحدث الإعلانات»")
        elif screen == "savedListings":
            if nxt:
                # صف السوق في الجولة القادمة: أزراره أيقونات باسم
                # قارئ الشاشة (§1.3) — لا بلاطة نصية كما في عقد v1.
                tap(page, 'button[aria-label="المحفوظة"]',
                    "زر «المحفوظة» (صف السوق — §1.3)")
            else:
                page.evaluate(
                    "() => { const b = [...document.querySelectorAll('button')]"
                    ".find((x) => x.textContent === 'المحفوظة'); if (b) b.click(); }")
        page.wait_for_timeout(900)
        if screen.startswith("marketNext-"):
            return wait_body(page, screen)
        return wait_screen(page, screen)
    if screen == "listingEditor":
        # المورد وحده: «أضف إعلاناً» من إعلاناتي يفتح المحرر (عمق S-05) —
        # زر المكتبة usePress فلمسة حقيقية (لا click صناعي). §5
        # (MICRO-POLISH-R2): زر أيقونة في الشريط باسمه لقارئ الشاشة.
        if not _goto_screen(page, role, "myListings"):
            return False
        page.wait_for_timeout(600)
        tap(page, '[data-sim-screen] button[aria-label="أضف إعلاناً"]',
            "زر «أضف إعلاناً» (أيقونة الشريط — §5)")
        page.wait_for_timeout(900)
        return wait_screen(page, screen)

    if screen in ("settingsApp", "settingsAccount", "settingsProject"):
        if tab_keys and current_screen(page) not in tab_keys:
            if not _goto_screen(page, role, tab_keys[0]):
                return False
        # ورقة مفتوكة من خطوة سابقة تغطي مربع الحساب — تُغلق أولًا (لا
        # يصل الضغط إلى الشريط تحتها).
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet'); if (s) { const b = s.querySelector('.mds-sheet-close button') || [...s.querySelectorAll('button')].find((x) => /إغلاق|رجوع/.test(x.textContent)); if (b) b.click(); } }")
        page.wait_for_timeout(700)
        tap(page, 'button[aria-label="القائمة"]', "زر القائمة (فتح اللوحة — 115/K4)")
        page.wait_for_selector(".mds-side-panel, .mds-sheet", timeout=6000)
        page.wait_for_timeout(600)
        row = {"settingsApp": "إعدادات التطبيق",
               "settingsAccount": "إعدادات الحساب",
               "settingsProject": "إعدادات المشروع"}[screen]
        tap(page, f'.mds-side-panel .mds-object-row:has-text("{row}"), '
                  f'.mds-sheet .mds-object-row:has-text("{row}")', row)
        return wait_screen(page, screen)
    # S4 (خطة 1.8): «اسأل مايكرو» عمق يفتح من زر الشريط (المسار الموجود
    # نفسه: ui/openSheet 'ask') — الوصول حضور اللوحة المفتوحة فوق
    # الشاشة، لا مفتاح شاشة في الرئيس (العمق يغطيه).
    if screen == "ask":
        if tab_keys and current_screen(page) not in tab_keys:
            if not _goto_screen(page, role, tab_keys[0]):
                return False
        try:
            tap(page, ".mds-ask-button", "زر اسأل")
        except Exception:
            return False
        try:
            page.wait_for_selector('[data-ds-check="ask-panel"]', timeout=6000)
        except Exception:
            return False
        page.wait_for_timeout(700)   # تهدئة حركة دخول العمق قبل القياس
        return True
    # الشاشة غير التبويبية التي نحن فيها أصلاً (كمستقر الدخول للمورد):
    # الرحلة لاحقة قد تترك المستخدم في شاشته — الوصول تحقق لا يحتاج لمسة.
    if current_screen(page) == screen:
        return True
    journey = SIM_JOURNEYS.get(role, {}).get(screen)
    if journey is None:
        return False
    for sel in journey:
        try:
            tap(page, sel, screen)
        except Exception:
            return False          # خطوة بلا هدفها: الشاشة غير مغطاة بالجولة
        page.wait_for_timeout(400)
    return wait_screen(page, screen)


# ---------------------------------------------------------------------------
# المُشغِّل الرئيسي
# ---------------------------------------------------------------------------

def run(gate, target, args):
    tokens = read_tokens(target) or read_tokens(ROOT)
    if not tokens:
        gate.fail("13/tokens", "tokens.json غير موجود")
        return
    classes = _component_classes()
    print_coverage(gate)
    run_static_checks(gate, target)

    mode = getattr(args, "mode", "lab")
    target_is_root = Path(target).resolve() == ROOT.resolve()
    if mode == "lab" and target_is_root:
        from common import LocalServer
        root = ROOT / "previews" / "ds-lab"
        standalone = root / "standalone.html"
        if not standalone.is_file():
            gate.na("13.lab", "previews/ds-lab/standalone.html غير موجود بعد")
            return
        server = LocalServer(root)
        base = server.start()

        def url_fn(view, width):
            return f"{base}/standalone.html?view={view}&tools=1"

        try:
            for engine in args.engines:
                from common import browser_session
                with browser_session(engine) as session:
                    page = session.page(viewport={"width": 360, "height": 780},
                                        device_scale_factor=3)
                    run_lab(gate, page, url_fn, tokens, classes, args, engine)
        finally:
            server.stop()
    elif mode == "lab":
        # هدف آخر: شاهد (prove) — صفحة page.html تُخدم وتُفحص بجولتها الخاصة
        kind, resolved = resolve_page_target(target, default_file="page.html",
                                             default_dir="previews/ds-lab")
        if kind == "na":
            gate.na("13.lab", str(resolved))
            return
        if kind == "url":
            url, server = resolved, None
        else:
            server, url = resolved
        try:
            for engine in args.engines:
                from common import browser_session
                with browser_session(engine) as session:
                    page = session.page(viewport={"width": 360, "height": 780},
                                        device_scale_factor=3)
                    run_lab(gate, page, lambda v, w: url, tokens, classes, args, engine,
                            fixture=True)
        finally:
            if server:
                server.stop()
    else:
        for engine in args.engines:
            from common import browser_session
            with browser_session(engine) as session:
                # الجولة باللمس الحقيقي كما في أدوات المحاكاة (touch_audit):
                # hasTouch هو ما يفعّل tap() على المشغّل
                page = session.page(viewport={"width": 360, "height": 780},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                run_sim(gate, page, tokens, classes, args, engine)


def _component_classes():
    comps = ROOT / "ds" / "src" / "components"
    classes = []
    if comps.is_dir():
        for p in comps.iterdir():
            if p.is_dir():
                classes.append("mds-" + re.sub(r"(?<!^)(?=[A-Z])", "-", p.name).lower())
    return classes


def _parse_args(argv):
    parser = argparse.ArgumentParser(description="design-standard-check (DESIGN-STANDARD-4.0 13.1)")
    parser.add_argument("--target", help="مسار أو URL (الافتراضي: جذر المستودع)")
    parser.add_argument("--prove", action="store_true", help="شواهد bad/clean")
    parser.add_argument("--out", help="تقرير JSON")
    parser.add_argument("--engine", default="both", choices=["both", "chromium", "webkit"])
    parser.add_argument("--mode", default="lab", choices=["lab", "sim"])
    parser.add_argument("--views", default=["catalog", "compose"],
                        nargs="+", choices=["catalog", "compose"])
    parser.add_argument("--widths", default=None, type=str,
                        help="حصر عروض التابلت (مثال: 744,1024)")
    parser.add_argument("--roles", default=SIM_ROLES, nargs="+", choices=SIM_ROLES)
    parser.add_argument("--screens", default=None, type=str)
    parser.add_argument("--fonts", default=None, type=str,
                        help="مقاييس خط وضع sim مفصولة بفواصل (مثال: 100) — "
                             "الافتراضي 100,200 كما هو (القرار 82: أثناء العمل "
                             "قد تُحصر في 100؛ بلا تغيير أي فحص)")
    parser.add_argument("--sim-dist", default=str(ROOT / "ds" / "sim" / "dist"))
    parser.add_argument("--list", action="store_true", help="اطبع خريطة الجزء 13 واخرج")
    args = parser.parse_args(argv)
    args.engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    if args.widths:
        args.widths = [int(w) for w in args.widths.split(",")]
    if args.screens:
        args.screens = [s.strip() for s in args.screens.split(",")]
    # القرار 82: الافتراضي كما كان (100 ثم 200 على كل شاشة)؛ ‏--fonts يحصر
    # المقاييس أثناء العمل — لا يتغير أي فحص، فقط أي جولات خط تُؤدى.
    if args.fonts:
        try:
            args.fonts = sorted({int(f) for f in args.fonts.split(",")})
        except ValueError:
            parser.error("--fonts: أرقام مفصولة بفواصل (مثال: 100,200)")
        bad = [f for f in args.fonts if f not in (100, 200)]
        if bad:
            parser.error(f"--fonts: المقاييس المقبولة 100 و200 فقط (ورد: {bad})")
    return args


def main(argv=None):
    args = _parse_args(argv if argv is not None else None)
    if args.list:
        gate = Gate("design-standard-check")
        print_coverage(gate)
        return gate.report()
    if args.prove:
        # عقد البوابات المشترك: bad يفشل وclean يجتاز
        from common import prove_main
        return prove_main("design-standard-check", lambda g, t, a: run(g, t, a), args)
    gate = Gate("design-standard-check")
    try:
        run(gate, args.target or str(ROOT), args)
    except Exception as exc:  # بوابة انهارت = بوابة فاشلة، لا خضراء أبداً
        gate.fail("13/internal", f"الأداة انهارت: {exc!r}")
    rc = gate.report()
    if args.out:
        payload = {
            "tool": "design-standard-check",
            "target": args.target or str(ROOT),
            "mode": args.mode,
            "exit": rc,
            "checks": [{"id": cid, "ok": ok, "detail": detail} for cid, ok, detail in gate.checks],
            "failed": len(gate.failed),
        }
        from pathlib import Path as _P
        _P(args.out).parent.mkdir(parents=True, exist_ok=True)
        _P(args.out).write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return rc


if __name__ == "__main__":
    raise SystemExit(main())
