#!/usr/bin/env python3
"""FLASH-AUDIT-1 — transition capture harness (الوكيل الثالث), v2.

Real-time screenshot loop: each transition is triggered by a real touch, then
screenshots are taken back-to-back (~33ms apart) until the screen settles —
every frame carries its TRUE elapsed ms (no video timeline drift).

Usage:
  uv run python flash_capture.py --engine chromium --font 100 \
      --out reports/review-phone/flash-audit-1 [--only sheet,search] [--reduced] [--roles owner,driver]
"""
import argparse
import json
import os
import shutil
import sys
import time

from playwright.sync_api import sync_playwright

BASE = os.environ.get("SIM_URL", "http://localhost:5077/micro-ui-design-system/")
VIEW = {"width": 360, "height": 780}
ROLES = {
    "owner": "ورشة الياسمين للخياطة",
    "driver": "عمر الزعبي",
    "supplier": "مخبز الأصيل للجملة",
    "reviewer": "مراجعة المنصة",
    "guest": "بلا حساب",
}


def apply_webkit_env():
    import glob

    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl) and os.path.isdir(dri)):
        return
    os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
    os.environ.setdefault("EGL_PLATFORM", "surfaceless")
    os.environ.setdefault("LIBGL_ALWAYS_SOFTWARE", "1")
    os.environ.setdefault("__EGL_VENDOR_LIBRARY_DIRS", egl)
    os.environ.setdefault("LIBGL_DRIVERS_PATH", dri)


class T:
    """Touch driver + transition frame capture."""

    def __init__(self, page, outdir, tag):
        self.page = page
        self.outdir = outdir
        self.tag = tag
        self.log = []

    def _shot(self, path):
        self.page.screenshot(path=path, type="jpeg", quality=72)

    def settle(self, ms=700):
        self.page.wait_for_timeout(ms)

    def mark(self, name):
        self.log.append({"step": name})

    def tap(self, sel, label=None):
        el = self.page.locator(sel).first
        el.wait_for(state="visible", timeout=6000)
        try:
            el.scroll_into_view_if_needed(timeout=2500)
            self.page.wait_for_timeout(300)
        except Exception:
            pass
        box = el.bounding_box()
        if not box:
            raise RuntimeError(f"no box for {sel}")
        self.page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

    def tap_text(self, text, exact=True):
        el = self.page.get_by_text(text, exact=exact).first
        el.wait_for(state="visible", timeout=6000)
        box = el.bounding_box()
        if not box:
            raise RuntimeError(f"no box for text {text}")
        self.page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

    def trans(self, name, fn, max_ms=950, min_ms=160):
        """Run `fn` (the trigger) then shoot frames until quiet."""
        fdir = os.path.join(self.outdir, f"{name}-{self.tag}")
        os.makedirs(fdir, exist_ok=True)
        t0 = time.monotonic()
        fn()
        frames = []
        quiet = 0
        n = 0
        while True:
            el = time.monotonic() - t0
            p = os.path.join(fdir, f"{n:02d}.jpg")
            self._shot(p)
            ms = round((time.monotonic() - t0) * 1000)
            frames.append({"f": os.path.basename(p), "ms": ms})
            if n:
                prev = os.path.join(fdir, frames[-2]["f"])
                from PIL import Image, ImageChops, ImageStat

                a = Image.open(prev).convert("L").resize((90, 195))
                b = Image.open(p).convert("L").resize((90, 195))
                d = ImageStat.Stat(ImageChops.difference(a, b)).mean[0]
                frames[-1]["d"] = round(d, 1)
                if d < 0.9 and ms > min_ms:
                    quiet += 1
                else:
                    quiet = 0
            n += 1
            if quiet >= 3 or (time.monotonic() - t0) * 1000 > max_ms:
                break
        self.log.append({"trans": name, "frames": len(frames)})
        self._sheet(fdir, frames, name)
        return frames

    def drag_trans(self, name, x1, y1, x2, y2, steps=12, step_ms=16):
        """Screenshot interleaved with a real pointer drag (sheets, edge back)."""
        fdir = os.path.join(self.outdir, f"{name}-{self.tag}")
        os.makedirs(fdir, exist_ok=True)
        t0 = time.monotonic()
        frames = []

        def grab():
            p = os.path.join(fdir, f"{len(frames):02d}.jpg")
            self._shot(p)
            frames.append({"f": os.path.basename(p), "ms": round((time.monotonic() - t0) * 1000)})

        self.page.mouse.move(x1, y1)
        self.page.mouse.down()
        grab()
        for i in range(1, steps + 1):
            self.page.mouse.move(x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps)
            grab()
            self.page.wait_for_timeout(step_ms)
        self.page.mouse.up()
        # follow-through after release
        quiet = 0
        deadline = time.monotonic() + 0.85
        from PIL import Image, ImageChops, ImageStat

        while time.monotonic() < deadline:
            p = os.path.join(fdir, f"{len(frames):02d}.jpg")
            self._shot(p)
            frames.append({"f": os.path.basename(p), "ms": round((time.monotonic() - t0) * 1000)})
            if len(frames) >= 2:
                a = Image.open(os.path.join(fdir, frames[-2]["f"])).convert("L").resize((90, 195))
                b = Image.open(p).convert("L").resize((90, 195))
                d = ImageStat.Stat(ImageChops.difference(a, b)).mean[0]
                frames[-1]["d"] = round(d, 1)
                quiet = quiet + 1 if d < 0.9 else 0
                if quiet >= 4:
                    break
        self.log.append({"trans": name, "frames": len(frames), "drag": True})
        self._sheet(fdir, frames, name)
        return frames

    def _sheet(self, fdir, frames, name):
        from PIL import Image, ImageDraw

        cols, tw = 6, 200
        th = round(tw * VIEW["height"] / VIEW["width"])  # 433
        rows = (len(frames) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * (tw + 4), rows * (th + 22)), "white")
        d = ImageDraw.Draw(sheet)
        for n, fr in enumerate(frames):
            im = Image.open(os.path.join(fdir, fr["f"])).convert("RGB").resize((tw, th))
            x, y = (n % cols) * (tw + 4), (n // cols) * (th + 22)
            sheet.paste(im, (x, y))
            d.text((x + 3, y + th + 3), f"{fr['ms']}ms d{fr.get('d', '-')}", fill="black")
        sheet.save(os.path.join(self.outdir, f"{name}-{self.tag}.png"))
        with open(os.path.join(fdir, "frames.json"), "w") as fh:
            json.dump(frames, fh)


def enter_role(page, role, t=None):
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    if t is not None:
        t.trans("role-enter", lambda: page.locator(
            f'[data-sim-role-screen] .mds-object-row:has-text("{ROLES[role]}")').first.tap(), max_ms=1600)
    else:
        page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{ROLES[role]}")').first.tap()
        page.wait_for_timeout(1000)


def set_reduced(page):
    """Long-press the version badge on the role screen, toggle «تقليل الحركة»."""
    page.wait_for_selector("[data-sim-role-screen] .sim-version", timeout=15000)
    box = page.locator("[data-sim-role-screen] .sim-version").first.bounding_box()
    page.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    page.mouse.down()
    page.wait_for_timeout(700)
    page.mouse.up()
    page.wait_for_timeout(800)
    sw = page.locator('[data-ds-check="toggle"]:has-text("تقليل الحركة") .mds-toggle-input').first
    sw.wait_for(state="attached", timeout=6000)
    box = sw.bounding_box()
    page.touchscreen.tap(box["x"] + 8, box["y"] + box["height"] / 2)
    page.wait_for_timeout(600)
    page.keyboard.press("Escape")
    page.wait_for_timeout(900)


def save_state(page, outdir, tag):
    """Console errors + final screenshot for the record."""
    pass


# ── scenarios ────────────────────────────────────────────────────────────
def sc_tab(page, t):
    enter_role(page, "owner", t)
    t.settle(1100)
    t.trans("tab-finance", lambda: t.tap('.mds-tab-bar button:has-text("المالية")'))
    t.trans("tab-orders", lambda: t.tap('.mds-tab-bar button:has-text("الطلبات")'))
    t.trans("tab-today", lambda: t.tap('.mds-tab-bar button:has-text("مشروعي الآن")'))
    t.trans("tab-finance#2", lambda: t.tap('.mds-tab-bar button:has-text("المالية")'))
    t.settle(600)


def sc_subpage(page, t):
    enter_role(page, "owner", t)
    t.settle(900)
    t.tap('.mds-tab-bar button:has-text("التوصيل")')
    t.settle(700)
    t.trans("m1-directory", lambda: t.tap_text("دليل السائقين"), max_ms=800)
    t.settle(400)
    t.trans("m2-driverFile", lambda: t.tap(".mds-driver-card:visible"), max_ms=800)
    t.settle(400)
    t.trans("back-driverFile", lambda: t.tap('[aria-label^="رجوع إلى"]'), max_ms=800)
    t.settle(500)
    t.trans("m2-driverFile#2", lambda: t.tap(".mds-driver-card:visible"), max_ms=800)
    t.trans("m3-bookingForm", lambda: t.tap('button:has-text("احجز")'), max_ms=800)
    t.settle(400)
    t.trans("back-bookingForm", lambda: t.tap('[aria-label^="رجوع إلى"]'), max_ms=800)
    t.trans("back-driverDirectory", lambda: t.tap('[aria-label^="رجوع إلى"]'), max_ms=800)
    t.settle(500)


def sc_sheet(page, t):
    enter_role(page, "owner", t)
    t.settle(900)
    t.tap('.mds-tab-bar button:has-text("المالية")')
    t.settle(700)
    t.trans("sheet-open", lambda: t.tap_text("بيع", exact=True), max_ms=800)
    t.settle(300)
    t.trans("sheet-close-button", lambda: t.tap(".mds-sheet-close button"), max_ms=700)
    t.settle(400)
    t.trans("sheet-open#2", lambda: t.tap_text("بيع", exact=True), max_ms=800)
    t.settle(400)
    box = page.locator(".mds-sheet-grab").first.bounding_box()
    t.drag_trans("sheet-drag", box["x"] + box["width"] / 2, box["y"] + 10, box["x"] + box["width"] / 2, 720, steps=10)
    t.settle(500)
    t.trans("sheet-open#3", lambda: t.tap_text("بيع", exact=True), max_ms=800)
    t.settle(400)
    t.trans("sheet-close-scrim", lambda: page.touchscreen.tap(18, 200), max_ms=700)
    t.settle(400)


def sc_sheet_over_sheet(page, t):
    enter_role(page, "owner", t)
    t.settle(900)
    t.tap('.mds-tab-bar button:has-text("المالية")')
    t.settle(700)
    t.trans("s1-open", lambda: t.tap('#finance-for-you .mds-balance-row:has-text("سلمى الحوراني")'), max_ms=800)
    t.settle(300)
    t.trans("s2-open", lambda: t.tap('.mds-action-bar button:has-text("تحصيل")'), max_ms=800)
    t.settle(300)
    t.trans("s2-close", lambda: t.tap(".mds-sheet-close button >> nth=-1"), max_ms=700)
    t.settle(300)
    t.trans("s1-close", lambda: t.tap(".mds-sheet-close button"), max_ms=700)


def sc_dialog_over_sheet(page, t):
    enter_role(page, "owner", t)
    t.settle(900)
    t.tap('.mds-tab-bar button:has-text("الطلبات")')
    t.settle(700)
    opened = False
    for i in range(4):
        t.tap(f".mds-order-row >> nth={i}")
        page.wait_for_timeout(600)
        btn = page.locator('.mds-sheet button:has-text("تم التسليم")')
        if btn.count() and btn.first.is_visible():
            t.trans("d-confirm-open", lambda: t.tap('.mds-sheet button:has-text("تم التسليم")'), max_ms=800)
            confirm = page.locator('button:has-text("نعم، سُلّم فعلاً")')
            if confirm.count():
                t.trans("d-confirm-close", lambda: t.tap('button:has-text("نعم، سُلّم فعلاً")'), max_ms=900)
                opened = True
            break
        t.tap(".mds-sheet-close button")
        page.wait_for_timeout(600)
    if not opened:
        t.mark("no-confirmable-order")
    t.settle(400)


def sc_search(page, t):
    enter_role(page, "owner", t)
    t.settle(1000)
    t.trans("search-open", lambda: t.tap(".mds-context-bar-box"), max_ms=800)
    t.settle(200)
    page.keyboard.type("ورشة", delay=55)
    t.settle(800)
    t.trans("search-cancel", lambda: t.tap(".mds-context-bar-cancel"), max_ms=800)
    t.settle(400)


def sc_ask(page, t):
    enter_role(page, "owner", t)
    t.settle(1000)
    t.trans("ask-open", lambda: t.tap(".mds-ask-button"), max_ms=800)
    t.settle(300)
    t.trans("ask-close", lambda: t.tap(".mds-ask-panel-close"), max_ms=700)
    t.settle(400)


def sc_account(page, t):
    enter_role(page, "owner", t)
    t.settle(1000)
    t.trans("account-open", lambda: t.tap('[aria-label="القائمة"]'), max_ms=800)
    t.settle(300)
    t.trans("account-close", lambda: page.touchscreen.tap(18, 180), max_ms=700)
    t.settle(400)


def sc_search_result(page, t):
    enter_role(page, "owner", t)
    t.settle(900)
    t.tap('.mds-tab-bar button:has-text("السوق")')
    t.settle(700)
    t.trans("sr-open", lambda: t.tap(".mds-context-bar-box"), max_ms=800)
    page.keyboard.type("رول", delay=55)
    t.settle(800)
    t.trans("sr-to-listing", lambda: t.tap(".sim-barsearch-results .mds-object-row >> nth=0"), max_ms=900)
    t.settle(400)
    t.trans("sr-back", lambda: t.tap('[aria-label^="رجوع إلى"]'), max_ms=800)
    t.settle(400)


def sc_role_switch(page, t):
    enter_role(page, "owner", t)
    t.settle(1100)
    t.trans("rs-panel-open", lambda: t.tap('[aria-label="القائمة"]'), max_ms=800)
    t.settle(300)
    t.trans("rs-to-role", lambda: t.tap('button:has-text("سجّل الخروج")'), max_ms=1100)
    t.settle(400)
    t.trans("rs-enter-driver", lambda: page.locator(
        '[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap(), max_ms=1700)
    t.settle(500)


def sc_toast(page, t):
    enter_role(page, "owner", t)
    t.settle(900)
    t.tap('.mds-tab-bar button:has-text("المالية")')
    t.settle(700)
    t.trans("t-sheet-open", lambda: t.tap('#finance-for-you .mds-balance-row:has-text("سلمى الحوراني")'), max_ms=800)
    t.settle(300)
    t.trans("t-pay-open", lambda: t.tap('.mds-action-bar button:has-text("تحصيل")'), max_ms=800)
    t.settle(300)
    t.trans("t-save", lambda: t.tap('button:has-text("تحصيل") >> nth=-1'), max_ms=1600)
    t.settle(900)


SCENARIOS = {
    "tab": sc_tab,
    "subpage": sc_subpage,
    "sheet": sc_sheet,
    "sheet-over-sheet": sc_sheet_over_sheet,
    "dialog-over-sheet": sc_dialog_over_sheet,
    "search": sc_search,
    "ask": sc_ask,
    "account": sc_account,
    "search-result": sc_search_result,
    "role-switch": sc_role_switch,
    "toast": sc_toast,
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="chromium")
    ap.add_argument("--font", type=int, default=100)
    ap.add_argument("--reduced", action="store_true")
    ap.add_argument("--out", required=True)
    ap.add_argument("--only", default="")
    args = ap.parse_args()
    if args.engine == "webkit":
        apply_webkit_env()
    os.makedirs(args.out, exist_ok=True)
    tag = f"{args.engine}-f{args.font}" + ("-reduced" if args.reduced else "")
    only = [s for s in args.only.split(",") if s]

    results = {}
    with sync_playwright() as p:
        browser = p.webkit.launch() if args.engine == "webkit" else p.chromium.launch()
        for name, fn in SCENARIOS.items():
            if only and name not in only:
                continue
            ctx = browser.new_context(
                viewport=VIEW,
                screen=VIEW,
                device_scale_factor=1,
                has_touch=True,
                is_mobile=True,
            )
            ctx.add_init_script(
                "localStorage.setItem('micro-sim:v3', JSON.stringify({version:3,state:{identity:{fontScale:%d}}}))"
                % args.font
            )
            page = ctx.new_page()
            errors = []
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(BASE, wait_until="load")
            t = T(page, args.out, tag)
            err = None
            try:
                fn(page, t)
                page.wait_for_timeout(700)
                page.screenshot(path=os.path.join(args.out, f"END-{name}-{tag}.jpg"), type="jpeg", quality=72)
            except Exception as e:
                err = str(e)[:260]
                try:
                    page.screenshot(path=os.path.join(args.out, f"ERR-{name}-{tag}.png"))
                except Exception:
                    pass
            ctx.close()
            results[name] = {"error": err, "console": errors[:6], "trans": t.log}
            print(f"[{tag}] {name}: err={err}")
            with open(os.path.join(args.out, f"_log-{tag}.json"), "w") as fh:
                json.dump(results, fh, ensure_ascii=False, indent=1)
        browser.close()
    print("done", tag)


if __name__ == "__main__":
    main()
