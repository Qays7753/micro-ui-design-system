#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""measure_dash — قياس عيوب «أرقام مشروعك» (أمر المنسق 27/12 الجزء 2)
من البناء: على 360 و320، خلف DASHBOARD_NEXT_READY مفتوحاً محلياً:
  1. هالة ChartQuad: هل يبقى عنصر mds-chart-quad-halo في DOM؟ وما ظل
     النص المحسوب (text-shadow)؟ وأين يقع النص من العمود الملون؟
  2. البطاقة العليا: هل شارة نسبة «خرج» مقصوصة عند حافة البطاقة؟
     (حدود الصفة مقابل حدود البطاقة)
  3. الأبعاد الهندسية لكل خلية: النص/العمود/المربع في كل خلية من
     خلايا المربعين (مالك + طلباتك) — للقرار في إصلاح الشكل.
Usage: uv run python measure_dash.py [--dist PATH]
"""
import argparse
import glob
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402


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


def quad_cells_js():
    return """() => {
    const cells = [...document.querySelectorAll('.mds-chart-quad-cell')];
    return cells.map((c) => {
      const r = c.getBoundingClientRect();
      const bar = c.querySelector('.mds-chart-quad-bar');
      const barR = bar ? bar.getBoundingClientRect() : null;
      const halo = c.querySelector('.mds-chart-quad-halo');
      const haloShadow = halo ? getComputedStyle(halo).textShadow : null;
      const haloColor = halo ? getComputedStyle(halo).color : null;
      const textEl = c.querySelector('.mds-chart-quad-text:not(.mds-chart-quad-halo)');
      const numEl = c.querySelector('.mds-chart-quad-text:not(.mds-chart-quad-halo) .mds-chart-quad-number');
      const nameEl = c.querySelector('.mds-chart-quad-text:not(.mds-chart-quad-halo) .mds-chart-quad-name');
      const num = numEl ? numEl.getBoundingClientRect() : null;
      const name = nameEl ? nameEl.getBoundingClientRect() : null;
      const numStyle = numEl ? getComputedStyle(numEl) : null;
      const style = getComputedStyle(c);
      return {
        cell: { left: r.left, right: r.right, width: r.width, height: r.height },
        bar: barR ? { left: barR.left, right: barR.right, width: barR.width } : null,
        barColor: bar ? getComputedStyle(bar).backgroundColor : null,
        name: name ? { left: name.left, right: name.right, text: nameEl.textContent } : null,
        number: num ? {
          left: num.left, right: num.right, width: num.width,
          text: numEl.textContent,
          fontSize: numStyle ? numStyle.fontSize : null,
        } : null,
        haloInDom: !!halo,
        haloShadowLen: haloShadow ? haloShadow.split(',').length : 0,
        haloColor,
        cellOverflow: style.overflow,
        scrollW: c.scrollWidth, clientW: c.clientWidth,
        dir: style.direction,
      };
    });
  }"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default=os.path.join(os.path.dirname(TOOLS), "dist"))
    ap.add_argument("--widths", default="360,320")
    args = ap.parse_args()
    port = 5099
    sim_server.serve(args.dist, port)
    url = f"http://127.0.0.1:{port}/micro-ui-design-system/?dash=normal"
    out = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for width in [int(w) for w in args.widths.split(",")]:
            ctx = browser.new_context(viewport={"width": width, "height": 780}, has_touch=True, is_mobile=True)
            page = ctx.new_page()
            page.goto(url, wait_until="networkidle")
            page.wait_for_selector(".mds-chart-quad", timeout=15000)
            page.evaluate("() => document.querySelectorAll('.mds-chart-quad-bar').forEach((b) => { const a = b.getAnimations()[0]; if (a) a.finish(); })")
            page.evaluate("() => new Promise((r) => setTimeout(r, 400))")
            quads = page.evaluate(quad_cells_js())
            # البطاقة العليا: شارتا دخل وخرج
            hero = page.evaluate("""() => {
              const hero = document.querySelector('.sim-dash-hero');
              if (!hero) return null;
              const hr = hero.getBoundingClientRect();
              const rows = [...hero.querySelectorAll('.sim-dash-hero-value-row')].map((row) => {
                const rr = row.getBoundingClientRect();
                const kids = [...row.children].map((k) => {
                  const kr = k.getBoundingClientRect();
                  const ks = getComputedStyle(k);
                  return {
                    cls: k.className, text: k.textContent.trim().slice(0, 30),
                    left: kr.left, right: kr.right, width: kr.width,
                    fontSize: ks.fontSize,
                  };
                });
                return { left: rr.left, right: rr.right, width: rr.width, kids };
              });
              return { left: hr.left, right: hr.right, width: hr.width, overflow: getComputedStyle(hero).overflow, rows };
            }""")
            out[str(width)] = {"quads": quads, "hero": hero}
            # مقطع: هل النص داخل حدود الخلية؟ وهل يتقاطع مع العمود؟
            for i, c in enumerate(quads):
                num = c["number"]
                bar = c["bar"]
                if num and bar:
                    overlap = num["left"] < bar["right"] - 0.5 and num["right"] > bar["left"] + 0.5
                    cut = num["left"] < c["cell"]["left"] - 0.5 or num["right"] > c["cell"]["right"] + 0.5
                    print(f"W{width} cell{i + 1}: cell=[{c['cell']['left']:.0f},{c['cell']['right']:.0f}] "
                          f"bar=[{bar['left']:.0f},{bar['right']:.0f}] num=[{num['left']:.0f},{num['right']:.0f}] "
                          f"fs={num['fontSize']} overlapBar={overlap} cut={cut} halo={c['haloInDom']} "
                          f"text={num['text'][:14]!r}")
                if c["name"] and bar:
                    n = c["name"]
                    overlap = n["left"] < bar["right"] - 0.5 and n["right"] > bar["left"] + 0.5
                    print(f"         name {n['text'][:12]!r} [{n['left']:.0f},{n['right']:.0f}] overlapBar={overlap}")
            if hero:
                for r_i, row in enumerate(hero["rows"]):
                    for k in row["kids"]:
                        cut = k["left"] < hero["left"] - 0.5 or k["right"] > hero["right"] + 0.5
                        print(f"W{width} hero row{r_i} {k['cls'][:24]!r} text={k['text'][:16]!r} "
                              f"[{k['left']:.0f},{k['right']:.0f}] hero=[{hero['left']:.0f},{hero['right']:.0f}] cut={cut}")
            ctx.close()
        browser.close()
    path = os.path.join(os.path.dirname(TOOLS), "..", "..", "..", "reports", "dash-fit", "measure.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print("saved", path)


if __name__ == "__main__":
    main()
