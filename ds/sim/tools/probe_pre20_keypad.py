"""probe_pre20_keypad.py — فحص بندَي ما قبل نشر 0.20.0 (2 و3) باللمس الحقيقي:

البند 2 — لوحة الأرقام لوحتنا لا لوحة الهاتف: تفتح وحدها مع سؤال
«كم دفعت؟» بلا لمس الحقل، ولمس الحقل يفتحها إن أُغلقت.

البند 3 — علامة التركيز حد المربع المدوّر وحده: بعد لمس حقل المبلغ
لا يظهر إطار مستطيل حاد داخل المربع المدوّر (outline:none)، وحد
المربع يأخذ لون role.focus-ring ما دام الحقل موصولًا (يبقى ظاهرًا
لمستعمل لوحة المفاتيح).

الاستعمال: uv run python ds/sim/tools/probe_pre20_keypad.py [chromium|webkit] [عرض]
"""
import os
import pathlib
import sys
import time

TOOLS = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))
import sim_server  # noqa: E402

engine = sys.argv[1] if len(sys.argv) > 1 else 'chromium'
width = int(sys.argv[2]) if len(sys.argv) > 2 else 360
if engine == 'webkit':
    from touch_audit import apply_webkit_env
    apply_webkit_env()
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
# خادم المحاكاة: إن كان 5077 يخدم أصلًا (كحالة touch_audit) نستعمله
# كما هو؛ وإلا نرفعه نحن.
import urllib.request  # noqa: E402

_served = False
try:
    urllib.request.urlopen('http://127.0.0.1:5077/micro-ui-design-system/', timeout=2)
    _served = True
except Exception:
    pass
if not _served:
    sim_server.serve(str(TOOLS.parent / 'dist'), 5077)

from playwright.sync_api import sync_playwright  # noqa: E402
from touch_audit import enter_owner_with_devbar  # noqa: E402

VIEW = {'width': width, 'height': 780}
URL = 'http://127.0.0.1:5077/micro-ui-design-system/'

results = []


def check(name, ok, detail=''):
    results.append((name, ok, detail))
    print(('✓' if ok else '✗') + f' {name}' + (f' — {detail}' if detail else ''))


with sync_playwright() as pw:
    bt = pw.chromium if engine == 'chromium' else pw.webkit
    browser = bt.launch(**({'args': ['--force-device-scale-factor=3']} if engine == 'chromium' else {}))
    ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, device_scale_factor=3, locale='ar')
    page = ctx.new_page()
    page.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:200]))
    page.goto(URL, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of await keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')

    enter_owner_with_devbar(page)
    time.sleep(0.5)

    # فتح «اسأل مايكرو» من شريط اليوم
    page.locator('.mds-context-bar [aria-label*="اسأل مايكرو"]').first.tap()
    time.sleep(0.9)

    field = page.locator('.mds-ask-panel textarea').first
    # بند 4: الفعل المحكي أمر بذاته — «دفعت كهرباء» بلا «سجّل»
    field.fill('دفعت كهرباء')
    time.sleep(0.3)
    page.locator('.mds-ask-panel [aria-label="أرسل"]').first.tap()
    time.sleep(2.2)  # تفكير الرحلة 1200 + هامش

    check('بند4: «دفعت كهرباء» فُهمت — سؤال المبلغ ظهر', page.locator('text=كم دفعت؟').count() >= 1)

    # ══ البند 2: اللوحة فتحت مع السؤال نفسه — بلا أي لمس للحقل ══
    keypad = page.locator('.mds-ask-panel-keypad')
    auto_open = keypad.count() >= 1
    check('بند2: لوحة الأرقام فتحت وحدها مع السؤال', auto_open,
          f'keypad count={keypad.count()}')

    input_el = page.locator('.mds-ask-panel-amount-input').first

    # لون حد المربع قبل التركيز (border-field)
    border_before = page.evaluate(
        "() => getComputedStyle(document.querySelector('.mds-ask-panel-box')).borderTopColor")

    # ══ البند 3 — الحالة أ: اللمس (جوال محاكى: اللمسة لا تنقل التركيز
    # أصلاً) — لا إطار حاد ولا أي علامة ثانية فوق المربع المدوّر ══
    input_el.tap()
    time.sleep(0.6)
    style = page.evaluate(
        """() => {
             const i = document.querySelector('.mds-ask-panel-amount-input');
             const s = getComputedStyle(i);
             return { outlineStyle: s.outlineStyle };
           }""")
    check('بند3/لمس: لا إطار حاد داخل المربع بعد لمس الحقل (outline-style none)',
          style['outlineStyle'] == 'none', f"outline={style['outlineStyle']}")

    # ══ البند 2 تكملة: اللمس أغلقها (تبديل) ثم لمسة ثانية تعيد فتحها ══
    closed = keypad.count() == 0
    check('بند2: لمسة الحقل تغلق اللوحة المفتوحة (تبديل كالسابق)', closed)
    input_el.tap()
    time.sleep(0.5)
    reopened = keypad.count() >= 1
    check('بند2: لمس الحقل يفتحها إن أُغلقت', reopened)

    # ══ البند 3 — الحالة ب: الفأرة (حيث يُنقل التركيز فعلاً): الإطار الحاد
    # القديم كان يظهر هنا — الآن علامة التركيز الوحيدة حد المربع المدوّر ══
    box2 = input_el.bounding_box()
    page.mouse.click(box2['x'] + box2['width'] / 2, box2['y'] + box2['height'] / 2)
    time.sleep(0.4)
    mouse_style = page.evaluate(
        """() => {
             const i = document.querySelector('.mds-ask-panel-amount-input');
             const box = document.querySelector('.mds-ask-panel-box');
             return { outlineStyle: getComputedStyle(i).outlineStyle,
                      borderTopColor: getComputedStyle(box).borderTopColor,
                      within: box.matches(':focus-within') };
           }""")
    check('بند3/فأرة: لا إطار حاد (outline none) والحد المدوّر وحده اتصل بلون التركيز',
          mouse_style['outlineStyle'] == 'none' and mouse_style['within']
          and mouse_style['borderTopColor'] != border_before,
          f"outline={mouse_style['outlineStyle']} within={mouse_style['within']} "
          f"border {border_before} → {mouse_style['borderTopColor']}")

    # ══ البند 3 — الحالة ج: لوحة المفاتيح — التركيز يبقى مرئيًا بحد المربع ══
    kb_style = page.evaluate(
        """() => {
             const i = document.querySelector('.mds-ask-panel-amount-input');
             i.focus();
             const box = document.querySelector('.mds-ask-panel-box');
             return { outlineStyle: getComputedStyle(i).outlineStyle,
                      borderTopColor: getComputedStyle(box).borderTopColor,
                      within: box.matches(':focus-within') };
           }""")
    check('بند3/لوحة مفاتيح: التركيز ظاهر بحد المربع المدوّر وحده (يبقى لمستعملها)',
          kb_style['outlineStyle'] == 'none' and kb_style['within']
          and kb_style['borderTopColor'] != border_before,
          f"within={kb_style['within']} border → {kb_style['borderTopColor']}")
    # لمس المربع نفسه بعد التركيز يعيد الوضع (لا علامة معلقة بلا تركيز)
    page.evaluate("document.querySelector('.mds-ask-panel-amount-input').blur()")
    time.sleep(0.2)

    # ══ الرحلة تُكمل: فتح اللوحة بلمسة الحقل ثم مفتاح 7 ثم الإرسال ══
    input_el.tap()  # التبديل: كانت مغلقة بعد خطوات الفأرة → تفتح
    time.sleep(0.5)
    page.locator('.mds-ask-panel-keypad button:has-text("7")').first.tap()
    time.sleep(0.35)
    page.locator('.mds-ask-panel [aria-label="أرسل"]').first.tap()
    time.sleep(2.2)
    check('الرحلة تُكمل: «من أين دفعتها؟» بعد المبلغ', page.locator('text=من أين دفعتها؟').count() >= 1)

    # ══ البند 4 تكملة: البند من كلام المستخدم — «كهرباء» في البطاقة ══
    page.locator('.mds-ask-replies button:has-text("درج الكاش")').first.tap()
    time.sleep(2.0)
    card_text = page.evaluate(
        "() => document.querySelector('[data-ds-check=\"ask-draft-card\"]')?.textContent || ''")
    check('بند4: البطاقة تحمل بند المستخدم «كهرباء» (لا «مصروف»)',
          'كهرباء' in card_text, card_text[:80])

    browser.close()

fails = [r for r in results if not r[1]]
print(f"\nprobe_pre20_keypad [{engine} {width}]: {len(results) - len(fails)}/{len(results)}")
sys.exit(1 if fails else 0)
