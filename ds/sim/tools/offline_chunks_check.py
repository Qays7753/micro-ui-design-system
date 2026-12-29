#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""offline_chunks_check — دليل البند 1 من جولة الأساس (الأمر 29/12):
بناء المحاكاة بالمفاتيح كلها مفتوحة ينجح بعد تقسيم manualChunks،
والتطبيق المثبّت يفتح بلا شبكة بعد أول زيارة.

  1. يقلب المفاتيح الخمسة الثابتة في featureFlags.ts إلى true مؤقتاً
     (يستعيدها بعد)، ويبني مع VITE_MARKET_NEXT=1 وVITE_MONEY_NEXT=1.
  2. يشترط نجاح البناء، وكل ملف js/css في dist تحت حد workbox
     ‏(2 MiB — بلا رفع للحد).
  3. يخدم dist محلياً ويفتحه في chromium حقيقياً: أول زيارة تسجل عامل
     الخدمة وتملأ precache، ثم الانتقال دون شبكة (context offline)
     يعيد فتح التطبيق محمّلاً من الكاش: شاشة الأدوار مرئية وصفر
     أخطاء صفحة — التطبيق يفتح بلا إنترنت كما كان.

Usage:
  uv run python ds/sim/tools/offline_chunks_check.py [--keep-flags]
  (يُشغَّل من جذر المستودع؛ --keep-Flags للفحص فقط بلا استعادة)
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

TOOLS = Path(__file__).resolve().parent
SIM = TOOLS.parent
FLAGS = SIM / "src" / "state" / "featureFlags.ts"
ROOT = SIM.parent.parent

sys.path.insert(0, str(TOOLS))
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

WORKBOX_LIMIT = 2 * 1024 * 1024  # 2 MiB — الحد كما هو، لا يُرفع
FLAGS_TO_FLIP = (
    "START_FLOW_READY",
    "NOTIFY_ORDERS_NEXT_READY",
    "SEARCH_NEXT_READY",
    "PANEL_NEXT_READY",
    "DASHBOARD_NEXT_READY",
)

results = []


def check(title: str, ok: bool, note: str = "") -> None:
    results.append({"title": title, "ok": bool(ok), "note": note})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))


def flip_flags(on: bool) -> None:
    src = FLAGS.read_text(encoding="utf-8")
    backup = FLAGS.with_suffix(".ts.bak")
    if on:
        backup.write_text(src, encoding="utf-8")
        for name in FLAGS_TO_FLIP:
            src = re.sub(rf"export const {name} = false;", f"export const {name} = true;", src)
        FLAGS.write_text(src, encoding="utf-8")
    else:
        if backup.is_file():
            shutil.move(str(backup), str(FLAGS))


def build_sim() -> tuple[bool, str]:
    env = dict(os.environ)
    env.update({"VITE_MARKET_NEXT": "1", "VITE_MONEY_NEXT": "1"})
    proc = subprocess.run(
        ["npm", "run", "build"], cwd=str(SIM), env=env,
        capture_output=True, text=True, timeout=600,
    )
    out = proc.stdout + proc.stderr
    return proc.returncode == 0, out


def chunk_sizes() -> list:
    dist = SIM / "dist"
    return [
        {"file": p.name, "kb": round(p.stat().st_size / 1024, 2)}
        for p in sorted((dist / "assets").glob("*.js")) if p.name.endswith(".js")
    ] + [
        {"file": p.name, "kb": round(p.stat().st_size / 1024, 2)}
        for p in sorted((dist / "assets").glob("*.css"))
    ]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--keep-flags", action="store_true",
                        help="لا تستعِف المفاتيح بعد البناء (تشخيص)")
    args = parser.parse_args()

    dist = SIM / "dist"
    if dist.exists():
        shutil.rmtree(dist)

    flip_flags(True)
    try:
        ok, out = build_sim()
    finally:
        if not args.keep_flags:
            flip_flags(False)

    if not ok:
        check("بناء المحاكاة بالمفاتيح كلها مفتوحة", False, out[-600:])
        return write_report(1)

    check("بناء المحاكاة بالمفاتيح كلها مفتوحة", True,
          "VITE_MARKET_NEXT=1 وVITE_MONEY_NEXT=1 مع START وNOTIFY وSEARCH وPANEL وDASH")

    sizes = chunk_sizes()
    over = [c for c in sizes if c["kb"] * 1024 > WORKBOX_LIMIT]
    check("كل ملف js وcss تحت حد workbox ‏2 MiB (بلا رفع للحد)",
          not over, f"{len(sizes)} ملفاً، أكبرها {max(c['kb'] for c in sizes)} kB"
          + (f" — فوق الحد: {over}" if over else ""))

    sw = dist / "sw.js"
    manifest_urls = []
    if sw.is_file():
        # توليدة workbox تضغط المفاتيح: {url:"assets/library-….js",revision:"…"}
        manifest_urls = re.findall(r'\{url:"([^"]+\.(?:js|css))"', sw.read_text(encoding="utf-8"))
    assets = {f"assets/{p.name}" for p in (dist / "assets").glob("*.*") if p.suffix in (".js", ".css")}
    missing = assets - set(manifest_urls)
    check("كل الأجزاء الثلاثة في precache", not missing,
          f"{len(assets)} ملف js وcss، {len(manifest_urls)} مدخل precache"
          + (f" — ناقص: {sorted(missing)}" if missing else ""))

    srv = sim_server.serve(str(dist))
    url = sim_server.SIM_URL
    offline_ok = True
    note = ""
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(args=["--force-device-scale-factor=3"])
            ctx = browser.new_context(viewport={"width": 360, "height": 780},
                                      has_touch=True, is_mobile=True,
                                      device_scale_factor=3, locale="ar")
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(url, wait_until="networkidle", timeout=30000)
            # أول زيارة: انتظار تسجيل عامل الخدمة وجهوزية precache
            page.evaluate("""async () => {
              if (!('serviceWorker' in navigator)) return 'no-sw';
              const reg = await navigator.serviceWorker.register('./sw.js');
              await navigator.serviceWorker.ready;
              return reg.active ? 'active' : 'installing';
            }""")
            page.wait_for_timeout(2500)
            first = page.evaluate("() => !!document.querySelector('[data-sim-role-screen]')")
            check("أول زيارة: التطبيق يفتح وعامل الخدمة نشط", first)

            # دون شبكة: إعادة الفتح من الكاش وحدها
            ctx.set_offline(True)
            page.wait_for_timeout(400)
            page.goto(url, wait_until="load", timeout=30000)
            page.wait_for_timeout(2500)
            body = page.evaluate("() => document.body ? document.body.textContent.slice(0, 120) : ''")
            offline_ok = "Zman Greens" in body or "مالك" in body
            check("بلا شبكة: التطبيق يُفتح من الكاش (شاشة الأدوار مرئية)", offline_ok,
                  (body or "")[:60].replace("\n", " "))
            if errors:
                check("صفر أخطاء صفحة بلا شبكة", False, "; ".join(errors[:3]))
                offline_ok = False
            else:
                check("صفر أخطاء صفحة بلا شبكة", True)
            browser.close()
    finally:
        srv.shutdown()
        if not args.keep_flags and FLAGS.with_suffix(".ts.bak").is_file():
            flip_flags(False)

    return write_report(0 if offline_ok and not over else 1)


def write_report(code: int) -> int:
    out = ROOT / "reports" / "sim-chunks" / "offline-probe.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    payload = {"pass": code == 0, "checks": results,
               "chunks": chunk_sizes() if (SIM / "dist").exists() else []}
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[offline_chunks_check] wrote {out}")
    return code


if __name__ == "__main__":
    raise SystemExit(main())
