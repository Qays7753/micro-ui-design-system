#!/usr/bin/env python3
"""conf75-shots.py — لقطات «ملفي» و«حجوزاتي» على 390×844 بخط 100/130/200%.

جولة التصحيح (رأي المنسّق): النسخة السابقة كتبت fontScale في التخزين ثم
أعادت التحميل — فالريلود يعيد شاشة الأدوار (role وui شريحتان مؤقتتان لا
تُحفظان في storage.ts) فصارت لقطات 130 و200 طبق الأصل بين الدورين.
الإصلاح: دخول الدور والوصول للشاشة أولًا، ثم تطبيق الخط على جذر الصفحة
مباشرة (documentElement.style.fontSize — نفس ما يفعله applyRootFontScale
في App.tsx:68) بلا ريلود؛ وقبل كل لقطة تحققان: (1) عنوان الشاشة الصحيح
ظاهر في الشريط (h1) و(2) font-size المحسوب للجذر تغيّر فعلاً إلى قيمة
الخط المطلوبة، وإلا يفشل السكربت بخطأ صريح (لا لقطة كاذبة)."""
import hashlib
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
os.chdir(ROOT)

import importlib.util

spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

DIST = (ROOT / "ds/sim/dist").resolve()
OUT = ROOT / "reports" / "conf75-shots"
OUT.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp(prefix="shots-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

# (دور الشاشة في أداة 13، عنوانها المتوقع في الشريط h1، اسم الملف)
TARGETS = (
    ("driver", "driverMine", "ملفي", "mine-driver"),
    ("owner", "delivery", "التوصيل", "bookings-owner"),
)
BASE_FS = 16.0  # خط الجذر الافتراضي للمحاكي (100% => 16px)

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"
hashes = {}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for (role, screen_key, want_title, name) in TARGETS:
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        page.evaluate(
            "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
            " for (const r of regs) await r.unregister();"
            " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        for font in (100, 130, 200):
            dsc.enter_role(page, role, 100)
            ok = dsc._goto_screen(page, role, screen_key)
            if not ok:
                raise SystemExit(f"FAIL: {role}/{screen_key} unreachable at font {font}")
            # الخط يُطبَّق على الجذر مباشرة كما يفعل applyRootFontScale
            # (identityStyle.ts:58) — بلا ريلود فتبقى الشاشة قائمة.
            page.evaluate(
                "(f) => { document.documentElement.style.fontSize = f + '%'; }", font)
            page.wait_for_timeout(500)
            # التحقق 1: عنوان الشاشة الصحيح ظاهر (h1 الوحيد في مربع الشريط)
            h1 = page.evaluate("() => (document.querySelector('h1')?.textContent || '').trim()")
            if want_title not in h1:
                raise SystemExit(f"FAIL: {name} f{font}: h1='{h1}' لا يحمل «{want_title}»")
            # التحقق 2: font-size المحسوب للجذر تغيّر فعلاً
            fs = page.evaluate(
                "() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
            want_fs = round(BASE_FS * font / 100, 2)
            if abs(fs - want_fs) > 0.15:
                raise SystemExit(f"FAIL: {name} f{font}: root font-size {fs} ≠ {want_fs}")
            page.screenshot(path=str(OUT / f"{name}-390-f{font}.png"), full_page=True)
            h = hashlib.md5((OUT / f"{name}-390-f{font}.png").read_bytes()).hexdigest()
            hashes[f"{name}-390-f{font}.png"] = h
            print(f"{name} f{font}: h1='{h1}' root={fs}px ✓")
        ctx.close()
    browser.close()
server.stop()

if len(set(hashes.values())) != 6:
    raise SystemExit(f"FAIL: md5 ليست مختلفة كلها: {hashes}")
print("OK: ست لقطات، md5 مختلفة كلها:")
for k, v in hashes.items():
    print(f"  {v[:10]}  {k}")
