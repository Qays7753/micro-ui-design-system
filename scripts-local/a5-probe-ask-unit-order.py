#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-probe-ask-unit-order.py — ع5: اختبار متصفح يقيس أن «د» على يسار الرقم
(الجزء 1 من التصليح — لا يُحذف ولا يُضعف).

الاستعمال: uv run python scripts-local/a5-probe-ask-unit-order.py before|after [engine]

Serves ds/sim/dist, enters the owner, opens «اسأل», asks «كم دخل هذا الأسبوع؟»
(a computed answer) and measures, per engine/width:
  - the computed value (AskComputedResult): every glyph's x position (Range),
    so the unit «د» placement vs the digits is a measured fact, plus the
    value's computed font-size (number-lg 28);
  - the answer sentence's raw text (the doubled «د» regression);
  - a webp screenshot of the ask panel.
"""
import json
import os
import re
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))

from sim_server import serve, SIM_URL  # noqa: E402
from touch_audit import apply_webkit_env, enter_owner_with_devbar  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else "run"
ENGINE = sys.argv[2] if len(sys.argv) > 2 else "chromium"
WIDTHS = [360, 320]
QUESTION = "كم دخل هذا الأسبوع؟"
OUT_DIR = REPO / "logs" / "a5-ask-unit"
SHOTS = REPO / "logs" / "a5-ask-unit" / "shots"

MEASURE_JS = """
() => {
  const out = { sentence: null, computed: [], doubledD: null };
  const s = document.querySelector('.sim-ask-sentence');
  if (s) out.sentence = s.textContent;
  for (const el of document.querySelectorAll('.mds-ask-computed-value')) {
    const cs = getComputedStyle(el);
    const rec = { classes: el.className, fontSize: cs.fontSize,
                  fontFamily: cs.fontFamily.slice(0, 40), chars: [], text: el.textContent };
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (/\\s/.test(ch)) continue;
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rects = range.getClientRects();
        if (!rects.length) continue;
        rec.chars.push({ ch, x: Math.round(rects[0].x * 10) / 10, w: Math.round(rects[0].width * 10) / 10 });
      }
    }
    out.computed.push(rec);
  }
  // the answer sentence's amount cluster: the bdi + the words around it
  const bdis = document.querySelectorAll('.sim-ask-sentence bdi');
  out.sentenceBdis = Array.from(bdis).map(b => ({ text: b.textContent, dir: b.getAttribute('dir') }));
  out.doubledD = /د\\s*د/.test(out.sentence || '');
  return out;
}
"""


def shot_webp(page, name):
    SHOTS.mkdir(parents=True, exist_ok=True)
    png = SHOTS / f"{name}.png"
    page.screenshot(path=str(png))
    try:
        from PIL import Image
        img = Image.open(png)
        webp = SHOTS / f"{name}.webp"
        img.save(webp, "WEBP", quality=85)
        png.unlink()
        return str(webp)
    except Exception:
        return str(png)


def ask_and_measure(page):
    """Open the ask panel, submit the computed question, return the measurement."""
    page.locator('.mds-ask-button').first.tap()
    try:
        page.wait_for_selector('[data-ds-check="ask-panel"]', timeout=8000)
    except Exception:
        return {"error": "ask panel did not open"}
    time.sleep(0.5)
    field = page.locator('.mds-ask-panel-field').first
    field.scroll_into_view_if_needed()
    field.fill(QUESTION)
    time.sleep(0.15)
    send = page.locator('.mds-ask-panel-send').first
    if send.count() == 0:
        return {"error": "no send button"}
    send.tap()
    try:
        page.wait_for_selector('.mds-ask-computed-value', timeout=10000)
    except Exception:
        return {"error": "computed value never rendered", "body": page.evaluate("() => document.body.innerText.slice(0, 300)")}
    time.sleep(0.8)
    return page.evaluate(MEASURE_JS)


def verdict(m):
    """ع5 gate: the unit «د» must sit LEFT of the first digit in the computed value."""
    for rec in m.get("computed", []):
        ds = [c for c in rec["chars"] if c["ch"] == "د"]
        digits = [c for c in rec["chars"] if c["ch"] in "0123456789"]
        if not ds or not digits:
            return f"NO DATA (د: {len(ds)}, digits: {len(digits)})"
        if not all(d["x"] + d["w"] <= digits[0]["x"] + 1.0 for d in ds):
            first_digit_x = digits[0]["x"]
            unit_positions = [d["x"] for d in ds]
            return f"FAIL: unit at x={unit_positions} is NOT left of first digit x={first_digit_x}"
    if m.get("doubledD"):
        return "FAIL: doubled «د» in the sentence"
    return "PASS"


def main():
    if ENGINE == "webkit":
        apply_webkit_env()
    dist = str(REPO / "ds" / "sim" / "dist")
    serve(dist, 5077)
    results = {}
    with sync_playwright() as pw:
        bt = pw.chromium if ENGINE == "chromium" else pw.webkit
        browser = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if ENGINE == "chromium" else {}))
        for w in WIDTHS:
            ctx = browser.new_context(viewport={"width": w, "height": 780 if w == 360 else 740},
                                     has_touch=True, is_mobile=True, device_scale_factor=3, locale="ar")
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(SIM_URL, wait_until="networkidle")
            page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of await caches.keys()) await caches.delete(k); } catch {} }")
            page.reload(wait_until="networkidle")
            enter_owner_with_devbar(page)
            m = ask_and_measure(page)
            m["verdict"] = verdict(m)
            m["pageErrors"] = errors[:3]
            shot = shot_webp(page, f"{ENGINE}-{TAG}-w{w}")
            m["shot"] = shot
            page.close()
            ctx.close()
            results[f"{ENGINE}/w{w}"] = m
        browser.close()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / f"{TAG}-{ENGINE}.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print("saved", out)
    for k, v in results.items():
        comp = (v.get("computed") or [{}])[0]
        chars = " ".join(f"{c['ch']}@{c['x']}" for c in comp.get("chars", [])[:16])
        print(f"[{k}] {v.get('verdict')}")
        print(f"   value text: {comp.get('text')!r} fontSize={comp.get('fontSize')}")
        print(f"   chars: {chars}")
        print(f"   sentence: {v.get('sentence')!r}")
        print(f"   bdis: {v.get('sentenceBdis')}")
        print(f"   shot: {v.get('shot')}")


if __name__ == "__main__":
    main()
