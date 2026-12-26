"""لقطات «اسأل» الختامية (بعد 79د) + ورقة لقطات شاشات الوكيل الثاني.
كل اللقطات 360×780 Chromium خط 100% إلى reports/review-phone/agent2-final/."""
import hashlib
import os

from playwright.sync_api import sync_playwright

OUT = "reports/review-phone/agent2-final"
os.makedirs(OUT, exist_ok=True)
BASE = "http://127.0.0.1:5077/micro-ui-design-system/"

shots = []


def safe(fn):
    try:
        fn()
    except Exception as e:
        print("skip:", type(e).__name__)


def snap(p, name, path=""):
    out = f"{OUT}/{name}.png"
    p.screenshot(path=out)
    md5 = hashlib.md5(open(out, "rb").read()).hexdigest()[:10]
    shots.append((name, md5))
    return out


with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
    p = ctx.new_page()
    p.goto(BASE, wait_until="networkidle")
    p.reload(wait_until="networkidle")

    # ── المالك ──
    p.locator('text=ورشة الياسمين للخياطة').first.tap(); p.wait_for_timeout(900)
    snap(p, "owner-today")
    p.locator('.mds-tab-bar button:has-text("السوق")').first.tap(); p.wait_for_timeout(700)
    snap(p, "owner-market")
    # البحث مفتوحًا (79ج)
    p.locator('.mds-context-bar-box--search').first.tap(); p.wait_for_timeout(700)
    snap(p, "owner-search-open")
    p.locator('.mds-context-bar-cancel').first.tap(); p.wait_for_timeout(600)
    p.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap(); p.wait_for_timeout(700)
    snap(p, "owner-mybookings")
    p.locator('button:has-text("احجز توصيلاً")').first.tap(); p.wait_for_timeout(800)
    snap(p, "owner-driverdirectory")
    p.locator('text=يوسف الخطيب').first.tap(); p.wait_for_timeout(900)
    snap(p, "owner-o04-driverfile")
    # «اسأل» فارغًا — الإرسال والجواب والعودة (خطوات آمنة)
    safe(lambda: p.locator('button[aria-label*="اسأل"]').first.tap(timeout=3500))
    p.wait_for_timeout(900)
    snap(p, "owner-ask-empty")
    # جواب: اسأل كم دخل هذا الأسبوع
    safe(lambda: (p.locator('textarea').first.fill("كم دخل هذا الأسبوع؟")))
    safe(lambda: p.locator('.mds-ask-panel-send').first.tap(timeout=3000))
    p.wait_for_timeout(1400)
    snap(p, "owner-ask-answer")
    # إغلاق
    safe(lambda: p.locator('.mds-ask-panel-close').first.tap(timeout=2500))
    p.wait_for_timeout(600)
    snap(p, "owner-projects")

    # ── المراجع ──
    p.goto(BASE, wait_until="networkidle"); p.reload(wait_until="networkidle")
    safe(lambda: p.locator('text=مراجع الطلبات').first.tap(timeout=3500))
    p.wait_for_timeout(900)
    snap(p, "reviewer-review")
    safe(lambda: p.locator('.mds-tab-bar button:has-text("السائقون")').first.tap(timeout=3500))
    p.wait_for_timeout(700)
    snap(p, "reviewer-drivers")

    # ── السائق ──
    p.goto(BASE, wait_until="networkidle"); p.reload(wait_until="networkidle")
    p.locator('text=عمر الزعبي').first.tap(); p.wait_for_timeout(900)
    p.locator('.mds-tab-bar button:has-text("ملفي")').first.tap(); p.wait_for_timeout(700)
    snap(p, "driver-mine")
    p.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap(); p.wait_for_timeout(700)
    snap(p, "driver-orders")

    b.close()

# contact sheet
from PIL import Image
files = sorted(os.listdir(OUT))
imgs = [f for f in files if f.endswith(".png")]
cols, rows = 4, (len(imgs) + 3) // 4
tw, th = 360 // 2, 780 // 2
sheet = Image.new("RGB", (cols * tw, rows * th), "white")
for i, f in enumerate(imgs):
    im = Image.open(os.path.join(OUT, f)).resize((tw, th))
    sheet.paste(im, ((i % cols) * tw, (i // cols) * th))
sheet.save(f"{OUT}/contact-sheet.png")

index = "# شاشات الوكيل الثاني — ورقة اللقطات النهائية (القرار 79)\n\n360×780، Chromium، خط 100%.\n\n| اللقطة | الشاشة | md5 |\n|---|---|---|\n"
for name, md5 in shots:
    index += f"| [{name}.png](reports/review-phone/agent2-final/{name}.png) | {name} | {md5} |\n"
index += f"\n- contact-sheet.png — ورقة مجمّعة من {len(imgs)} لقطة.\n"
open(f"{OUT}/index.md", "w", encoding="utf-8").write(index)
print("shots:", len(shots))
for name, md5 in shots:
    print(name, md5)
