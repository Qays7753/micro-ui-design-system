#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ورقة لقطات المراجعة النهائية لجولة الوكيل الرابع (§5 + ف1–ف22):
لقطة لكل شاشة سوق ومورد وزائر بحالتها الرئيسية — 360×780، Chromium،
خط 100% — ثم ورقة مجمّعة (PIL) وindex.md بأسماء الشاشات.

Usage: .venv/bin/python scripts-local/shots-agent4-final.py
"""
import os
import sys
import time

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DIST = os.path.join(REPO, "ds", "sim", "dist")
OUT = os.path.join(REPO, "reports", "review-phone", "agent4-final")
os.makedirs(OUT, exist_ok=True)

sys.path.insert(0, os.path.join(REPO, "ds", "sim", "tools"))
import sim_server  # noqa: E402
sim_server.serve(DIST, 5077)
URL = "http://127.0.0.1:5077/micro-ui-design-system/"

from playwright.sync_api import sync_playwright  # noqa: E402

# (اسم الملف، اسم الشاشة بالعربي) — بالترتيب: المورد ثم سوقه ثم الزائر.
SHOTS = [
    ("mine", "إعلاناتي — قائمة مجمّعة (§5)"),
    ("editor", "محرر الإعلان S-05 — الخطوة 1"),
    ("market", "السوق M-01 (المورد)"),
    ("allCats", "كل الأقسام M-02"),
    ("category", "قسم التغليف M-03"),
    ("results", "نتائج «أحدث الإعلانات» M-04"),
    ("listing", "تفاصيل الإعلان M-09"),
    ("viewer", "معرض الصور M-10"),
    ("saved", "المحفوظة M-11"),
    ("guestMarket", "سوق الزائر (M-01 زائر)"),
    ("guestDelivery", "دليل السائقين عند الزائر"),
]


def capture(page, shoot):
    """رحلة واحدة تمر بكل الشاشات وتلتقط في خطوتها (لا بعد الرحلة —
    لقطة كل شاشة بحالتها لحظتها)."""
    out = {}
    # ── المورد ──
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل للجملة")').first.tap()
    time.sleep(1.4)
    page.locator('.mds-tab-bar button:has-text("إعلاناتي")').first.tap()
    time.sleep(1.5)
    shoot("mine")
    # المحرر من أيقونة «أضف».
    page.locator('button[aria-label="أضف إعلاناً"]').tap()
    time.sleep(1.3)
    shoot("editor")
    page.locator('.sim-editor-bar__back').tap()
    time.sleep(1.0)
    # السوق المورد.
    page.locator('.mds-tab-bar button:has-text("السوق")').first.tap()
    time.sleep(1.5)
    shoot("market")
    # M-02 كل الأقسام.
    page.locator('button:has-text("كل الأقسام")').tap()
    time.sleep(1.2)
    shoot("allCats")
    page.locator('[aria-label^="رجوع"]').tap()
    time.sleep(0.9)
    # M-04 نتائج «أحدث الإعلانات» — رابط «الكل» من M-01.
    page.locator('.mds-section:has-text("أحدث الإعلانات") .mds-section-see-all').tap()
    time.sleep(1.2)
    shoot("results")
    page.locator('[aria-label^="رجوع"]').tap()
    time.sleep(0.9)
    # M-03 قسم التغليف (البلاطة نفسها زر — onClick أصلي).
    page.locator('.mds-quick-actions-tile:has-text("التغليف")').first.tap()
    time.sleep(1.2)
    shoot("category")
    # M-09 أول بطاقة.
    page.locator('.sim-market-grid2 .mds-listing-card').first.scroll_into_view_if_needed()
    time.sleep(0.4)
    page.locator('.sim-market-grid2 .mds-listing-card').first.tap()
    time.sleep(1.3)
    shoot("listing")
    # M-10 المعرض من صورة التفاصيل.
    gal = page.locator('.mds-gallery img').first
    if gal.count():
        gal.tap()
        time.sleep(1.0)
        shoot("viewer")
        page.locator('button[aria-label="إغلاق العارض"], .mds-gallery-viewer-close').first.tap(timeout=3000)
        time.sleep(0.6)
    # المحفوظة: رجوع حتى شاشة السوق الرئيسية (M-09 ← M-03 كلاهما فرعيتان
    # بلا TabBar) ثم التبويب.
    for _ in range(4):
        body = page.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') ?? ''")
        if body == "market":
            break
        page.locator('[aria-label^="رجوع"]').tap()
        time.sleep(0.9)
    page.locator('.mds-tab-bar button:has-text("المحفوظة")').first.tap()
    time.sleep(1.2)
    shoot("saved")
    return out


def capture_guest(page, shoot):
    out = {}
    # الزائر من شاشة الدور.
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(1.2)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
    time.sleep(1.8)
    shoot("guestMarket")
    # دليل السائقين عند الزائر: مبدّل «السوق / دليل السائقين» في رأس سوقه
    # (استثناء موثق — شاشات الدليل القديمة خارج مواصفة السوق).
    page.locator('.sim-guest-seg button:has-text("دليل السائقين")').first.tap()
    time.sleep(1.4)
    shoot("guestDelivery")
    return out


def main():
    names = {key: label for key, label in SHOTS}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 360, "height": 780},
                            device_scale_factor=2, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate(
            "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
            " for (const r of regs) await r.unregister();"
            " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
        time.sleep(1.0)

        def shoot(key):
            path = os.path.join(OUT, f"{key}.png")
            page.screenshot(path=path)
            print("shot:", key, "->", path)
        # ── رحلة المورد والسوق ──
        capture(page, shoot)
        # ── الزائر ──
        capture_guest(page, shoot)
        b.close()

    # ── الورقة المجمّعة (PIL): شبكة 3 أعمدة بلوحات معنونة ──
    from PIL import Image, ImageDraw, ImageFont
    files = [k for k, _ in SHOTS if os.path.exists(os.path.join(OUT, f"{k}.png"))]
    if not files:
        print("NO SHOTS")
        return
    tw, th = 360, 780
    scale = 0.55
    tw_s, th_s = int(tw * scale), int(th * scale)
    pad, head = 14, 44
    cols = 3
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (tw_s + pad) + pad, rows * (th_s + head + pad) + pad + 30), "#F2F4F5")
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf", 17)
        title_font = ImageFont.truetype("/usr/share/fonts/truetype/chinese/NotoSansSC-Bold.ttf", 22)
    except Exception:
        font = ImageFont.load_default()
        title_font = font
    draw.text((pad, 8), "Micro — جولة الوكيل الرابع: السوق والمورد والزائر (360×780، Chromium، خط 100%)", font=title_font, fill="#164D59")
    for i, key in enumerate(files):
        img = Image.open(os.path.join(OUT, f"{key}.png")).convert("RGB").resize((tw_s, th_s))
        c, r = i % cols, i // cols
        x = pad + c * (tw_s + pad)
        y = 30 + pad + r * (th_s + head + pad)
        sheet.paste(img, (x, y))
        draw.rectangle([x, y, x + tw_s, y + th_s], outline="#C8CDD0", width=1)
        draw.text((x, y + th_s + 8), names.get(key, key), font=font, fill="#3A464C")
    sheet_path = os.path.join(OUT, "contact-sheet.png")
    sheet.save(sheet_path)
    print("contact sheet:", sheet_path)

    # ── index.md ──
    lines = [
        "# ورقة لقطات المراجعة النهائية — الوكيل الرابع (السوق والمورد والزائر)",
        "",
        "كل لقطة بحالة الشاشة الرئيسية: 360×780، Chromium، خط 100%.",
        "",
        "| اللقطة | الشاشة | الملف |",
        "|---|---|---|",
    ]
    for key, label in SHOTS:
        if key in files:
            lines.append(f"| {key} | {label} | {key}.png |")
    lines += ["", f"الورقة المجمّعة: contact-sheet.png ({len(files)} شاشة).", ""]
    with open(os.path.join(OUT, "index.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print("index.md written;", len(files), "screens")


if __name__ == "__main__":
    main()
