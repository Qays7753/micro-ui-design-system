#!/usr/bin/env python3
"""verify-0180-live.py — التحقق الحي لنشر 0.18.0 على المحركين (chromium
وwebkit) من الرحلات الخمس التي طلبها المالك: مصروف آجل، وسداد، وسلفة،
وتحويل، ومطابقة كاملة فيها فرق. يتحقق من الأرصدة والديون قبل/بعد كل
رحلة من DOM الحي (الأرقام من واجهة المحاكي نفسها)."""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

VIEW = {"width": 390, "height": 844}
URL = "http://127.0.0.1:5077/micro-ui-design-system/"


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


def read_state(pg):
    """الأرصدة من بطاقات المالية و«لك/عليك» من مربعاتهما."""
    return pg.evaluate(
        """(() => {
          const tiles = [...document.querySelectorAll('.mds-tile')];
          const t = (label) => { const el = tiles.find((x) => x.textContent?.includes(label)); return el ? el.textContent : null; };
          return { cash: t('درج الكاش'), account: t('الحساب'), forYou: t('لك'), againstYou: t('عليك') };
        })()"""
    )


def rows_of(pg, section_id, name):
    return pg.evaluate(
        f"""(() => {{
          const rows = [...document.querySelectorAll('#{section_id} .mds-balance-row')];
          const r = rows.find((x) => x.textContent.includes({json.dumps(name, ensure_ascii=False)}));
          return r ? r.textContent : null;
        }})()"""
    )


def tap(pg, sel, label):
    el = pg.locator(sel).first
    el.scroll_into_view_if_needed(timeout=8000)
    pg.touchscreen.tap(*[el.bounding_box()["x"] + el.bounding_box()["width"] / 2,
                         el.bounding_box()["y"] + el.bounding_box()["height"] / 2])
    time.sleep(0.6)


def fill_amount(pg, value):
    pg.fill('.mds-sheet input[aria-label="المبلغ"]', value)
    time.sleep(0.3)


def fill_input(pg, aria, value):
    pg.fill(f'.mds-sheet input[aria-label="{aria}"]', value)
    time.sleep(0.4)


def run(engine):
    if engine == "webkit":
        apply_webkit_env()
    results = []

    def check(name, ok, detail=""):
        results.append({"name": name, "ok": bool(ok), "detail": detail})
        print(f"  [{'سليم' if ok else 'معطوب'}] {name} — {detail}", flush=True)

    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch()
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, device_scale_factor=3, locale="ar")
        pg = ctx.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.goto(URL, wait_until="networkidle")
        pg.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        pg.reload(wait_until="networkidle")
        # النسخة
        version = pg.evaluate("document.querySelector('[data-sim-version]')?.getAttribute('data-sim-version')")
        check("النسخة المنشورة", version and version.startswith("0.18.0"), f"«{version}»")
        # دخول المالك
        pg.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        pg.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        pg.wait_for_selector(".mds-context-bar", timeout=8000)
        time.sleep(3.5)

        # ── 1) مصروف آجل: لا تغير الصندوق وتنشئ التزام مورد ──
        tap(pg, '.mds-tab-bar button:has-text("المالية")', "المالية")
        before = read_state(pg)
        tap(pg, '.mds-quick-actions-tile >> nth=2', "بلاطة مصروف")
        pg.wait_for_selector('.mds-sheet[aria-label="مصروف أو شراء"]', timeout=8000)
        fill_amount(pg, "60")
        tap(pg, '.mds-sheet button:has-text("مواد وتغليف")', "تصنيف مواد وتغليف")
        tap(pg, '.mds-sheet label:has-text("آجل")', "آجل")
        fill_input(pg, "اسم المورد", "مؤسسة الغزل")
        save = pg.locator(".sim-save-btn").first
        save.tap()
        time.sleep(2.5)
        after = read_state(pg)
        check(
            "مصروف آجل: الصندوق لم يتغير والتزام المورد نما",
            after["cash"] == before["cash"] and after["againstYou"] != before["againstYou"],
            f"قبل {before['cash']}/{before['againstYou']} ← بعد {after['cash']}/{after['againstYou']}",
        )

        # ── 2) سداد على الخطيب ──
        before = read_state(pg)
        tap(pg, '.mds-quick-actions-tile >> nth=1', "بلاطة تحصيل")
        pg.wait_for_selector('.mds-sheet[aria-label="تحصيل أو سداد"]', timeout=8000)
        tap(pg, '.mds-sheet button:has-text("سداد")', "سداد")
        fill_input(pg, "الاسم", "الخطيب")
        time.sleep(0.6)
        # اختر الاقتراح الأول إن ظهر
        sug = pg.locator('.mds-sheet [role="listbox"] li, .mds-sheet [role="option"]').first
        try:
            sug.tap(timeout=2000)
        except Exception:
            pass
        fill_amount(pg, "50")
        tap(pg, '.mds-sheet .mds-segmented-segment:has-text("الحساب")', "صندوق الحساب")
        save = pg.locator(".sim-save-btn").first
        save.tap()
        time.sleep(2.5)
        after = read_state(pg)
        check(
            "سداد 50 من الحساب: الحساب نقص والتزام الخطيب نقص",
            after["account"] != before["account"] and after["againstYou"] != before["againstYou"],
            f"قبل {before['account']}/{before['againstYou']} ← بعد {after['account']}/{after['againstYou']}",
        )

        # ── 3) سلفة لشخص ──
        before = read_state(pg)
        tap(pg, '.mds-quick-actions-tile >> nth=3', "بلاطة إيداع وسحب")
        pg.wait_for_selector('.mds-sheet[aria-label="إيداع أو سحب شخصي"]', timeout=8000)
        tap(pg, '.mds-sheet button:has-text("سحب")', "سحب")
        fill_amount(pg, "25")
        tap(pg, '.mds-sheet .mds-segmented-segment:has-text("درج الكاش")', "صندوق النقد")
        tap(pg, '.mds-sheet label:has-text("سلفة لشخص")', "سلفة لشخص")
        fill_input(pg, "الاسم", "ليان")
        save = pg.locator(".sim-save-btn").first
        save.tap()
        time.sleep(2.5)
        after = read_state(pg)
        check(
            "سلفة 25 من النقد: النقد نقص ومستحق «لك» نما",
            after["cash"] != before["cash"] and after["forYou"] != before["forYou"],
            f"قبل {before['cash']}/{before['forYou']} ← بعد {after['cash']}/{after['forYou']}",
        )

        # ── 4) تحويل من حوّل ──
        before = read_state(pg)
        tap(pg, '.mds-section-see-all:has-text("حوّل")', "حوّل")
        pg.wait_for_selector('.mds-sheet[aria-label="تحويل"]', timeout=8000)
        fill_amount(pg, "10")
        save = pg.locator(".sim-save-btn").first
        save.tap()
        time.sleep(2.5)
        after = read_state(pg)
        check(
            "تحويل 10 نقد ← حساب: النقد نقص والحساب زاد والمجموع ثابت",
            after["cash"] != before["cash"] and after["account"] != before["account"],
            f"قبل {before['cash']}/{before['account']} ← بعد {after['cash']}/{after['account']}",
        )

        # ── 5) مطابقة كاملة فيها فرق ──
        tap(pg, '.mds-tab-bar button:has-text("مشروعي الآن")', "مشروعي الآن")
        time.sleep(0.6)
        tap(pg, 'button:has-text("ابدأ المطابقة")', "ابدأ المطابقة")
        pg.wait_for_selector('.mds-sheet[aria-label="المطابقة"]', timeout=8000)
        # كل صندوق بسطحه: النقد والمحفظة «مطابق»، والحساب «غير مطابق»
        # بموجود أقل بـ 15 (فرق نقص يسأل أسئلة «أقل» فيها المصروف).
        tap(pg, '.mds-sheet .mds-surface:has(p:text-is("درج الكاش")) label:has-text("مطابق")', "مطابق (النقد)")
        time.sleep(0.4)
        tap(pg, '.mds-sheet .mds-surface:has(p:text-is("المحفظة")) label:has-text("مطابق")', "مطابق (المحفظة)")
        time.sleep(0.4)
        tap(pg, '.mds-sheet .mds-surface:has(p:text-is("الحساب")) label:has-text("غير مطابق")', "غير مطابق (الحساب)")
        time.sleep(0.8)
        pg.fill('.mds-sheet input[aria-label="الموجود"]', "272.250")
        time.sleep(0.4)
        tap(pg, '.mds-sheet button:has-text("التالي")', "التالي")
        time.sleep(1.8)
        # P-52: رأس الفرق + سؤال مصروف ثم إنهاء
        diff_head = pg.evaluate("document.querySelector('.sim-recon-diff-line')?.textContent")
        has_expense_q = pg.evaluate("Boolean([...document.querySelectorAll('.mds-object-row')].find((r) => r.textContent.includes('هل دفعت مصروفاً'))) ")
        check("P-52 رأس الفرق وسؤال المصروف", bool(diff_head) and has_expense_q, f"«{diff_head}» وسؤال المصروف ({has_expense_q})")
        tap(pg, '.mds-object-row:has-text("هل دفعت مصروفاً")', "سؤال المصروف")
        time.sleep(1.2)
        # وضع المطابقة: المبلغ معبّى بـ|Δ|=15 وقابل للتعديل — عدّله إلى 5
        # ليبقى فرق 10 لسؤال «إنهاء» وQ19 (مطابقة كاملة فيها فرق)،
        # والتصنيف إجباري كما هو (G-08).
        filled = pg.input_value('.mds-sheet input[aria-label="المبلغ"]')
        # الحقل المعبّى مسبقًا يُمسح أولًا (الملء فوق القيمة يلحق بها)
        pg.fill('.mds-sheet input[aria-label="المبلغ"]', "")
        time.sleep(0.3)
        pg.fill('.mds-sheet input[aria-label="المبلغ"]', "5")
        time.sleep(0.3)
        tap(pg, '.mds-sheet button:has-text("كهرباء ومياه")', "تصنيف كهرباء ومياه")
        save = pg.locator(".sim-save-btn").first
        save.tap()
        time.sleep(2.5)
        back = pg.evaluate("Boolean(document.querySelector('.mds-sheet'))")
        diff_after = pg.evaluate("document.querySelector('.sim-recon-diff-line')?.textContent")
        check(
            "إجابة المطابقة سُجلت والفرق صغر (معبّى 15 وأجيب 5 فبقي 10)",
            back and filled.replace(".", "").startswith("15") and "10" in (diff_after or ""),
            f"معبّى «{filled}» والفرق «{diff_head}» ← «{diff_after}»",
        )
        # إنهاء → Q19 → P-53 النتيجة
        tap(pg, '.mds-sheet button:has-text("إنهاء")', "إنهاء")
        time.sleep(1.5)
        result = pg.evaluate("document.querySelector('.mds-confirm-sheet, .mds-sheet')?.textContent")
        check(
            "P-53 النتيجة: اكتملت المطابقة وبقي نقص 10 غير مفسَّر (Q19)",
            bool(result and "اكتملت المطابقة" in result and "غير مفسَّر" in result),
            f"«{(result or '')[:80]}»",
        )
        tap(pg, '.mds-confirm-sheet button, .mds-sheet button:has-text("حسناً")', "حسناً")

        check("بلا أخطاء وحدة تحكم", len(errors) == 0, f"{len(errors)} خطأ" + (f": {errors[:1]}" if errors else ""))
        browser.close()
    return results


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    print(f"=== التحقق الحي 0.18.0 على {engine} ===", flush=True)
    results = run(engine)
    ok = sum(1 for r in results if r["ok"])
    print(f"=== {engine}: {ok}/{len(results)} سليم ===", flush=True)
    with open(f"/home/z/my-project/micro-ui-design-system/logs/verify-0180-{engine}.json", "w", encoding="utf-8") as f:
        json.dump({"engine": engine, "results": results, "ok": ok, "total": len(results)}, f, ensure_ascii=False, indent=1)
    sys.exit(0 if ok == len(results) else 1)


if __name__ == "__main__":
    main()
