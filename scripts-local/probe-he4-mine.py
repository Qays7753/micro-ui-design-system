#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار هـ.4: قياس «إعلاناتي» الحي بالمحركين بخطي 100 و200% — تبويب
«الكل» أولاً وافتراضياً و«تحتاج إجراء» في مقدمته، والصفوف: غلاف 64
وعنوان بسطرين وسطر واحد (وقت · مشاهدات) والشارة في نهاية الصف، وتحديث
سريع و«⋯» باقيان، ولا فيض أفقي. ومعه التحقق من إصلاح «الخيال» (915e123f):
فتح «إعلاناتي» من الشريط (تبويب→تبويب) مرتين متتاليتين — حركة الدخول
تبدأ ولا شبح للشاشة السابقة فوق الجديدة. يكتب
reports/ds-standard/he4-mine-{engine}.json.
Usage: .venv/bin/python scripts-local/probe-he4-mine.py
"""
import json
import os
import re
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

MEASURE = """(() => {
  const out = {};
  const tabs = [...document.querySelectorAll('.sim-market-tabs .mds-filter-chip')]
    .map((c) => (c.textContent || '').trim());
  out.tabs = tabs;
  out.tabCount = tabs.length;
  out.firstTabIsAll = tabs[0] ? /الكل \\(\\d+\\)/.test(tabs[0]) : false;
  const rows = [...document.querySelectorAll('.mds-order-row')];
  out.rowCount = rows.length;
  if (rows.length > 0) {
    const first = rows[0].getBoundingClientRect();
    const row = rows[0];
    const mark = row.querySelector('.mds-order-row-leading .mds-entity-mark');
    const markR = mark ? mark.getBoundingClientRect() : null;
    const name = row.querySelector('.mds-order-row-name');
    const nameCs = name ? getComputedStyle(name) : null;
    const cap = row.querySelector('.mds-order-row-caption');
    const end = row.querySelector('.mds-order-row-end');
    const endR = end ? end.getBoundingClientRect() : null;
    const textR = row.querySelector('.mds-order-row-text')?.getBoundingClientRect();
    out.firstRow = {
      h: Math.round(first.height),
      mark: markR ? Math.round(markR.width) + 'x' + Math.round(markR.height) : null,
      nameClamp: nameCs ? nameCs.webkitLineClamp : null,
      nameWhite: nameCs ? nameCs.whiteSpace : null,
      caption: (cap?.textContent || '').slice(0, 46),
      captionOneLine: cap ? getComputedStyle(cap).whiteSpace === 'nowrap' : null,
      badgeAtEnd: !!end,
      badgeAfterText: !!(endR && textR && endR.left <= textR.left),
      badgeNotBesideName: !row.querySelector('.mds-order-row-first .mds-status-badge'),
      quickAction: !!row.querySelector('.mds-order-row-action'),
      more: !!row.querySelector('.mds-order-row-more'),
    };
    // «تحتاج إجراء» أولاً: أول صفين حالاتهما من الطائيفة المعلقة.
    const needsActionText = rows.slice(0, 3).map((r) =>
      r.querySelector('.mds-order-row-end .mds-status-badge')?.textContent || '');
    out.firstRowsBadges = needsActionText;
  }
  const body = document.querySelector('.sim-screen__body');
  out.bodyOverX = body ? body.scrollWidth - body.clientWidth : null;
  return out;
})()"""

GHOST = """async () => {
  // التحقق من إصلاح «الخيال» (915e123f): تبويب متتالٍ من نوع واحد —
  // طبقة الدخول عنصر جديد لكل تنقل فحركتها تبدأ (حالات محسوبة متمايزة
  // عبر الزمن) ولا نسخة جامدة فوق الشاشة الجديدة.
  const layers = [...document.querySelectorAll('.sim-screen-layer')];
  if (layers.length === 0) return { layer: false };
  const enter = layers[layers.length - 1];
  const read = () => {
    const cs = getComputedStyle(enter);
    let running = 0;
    let states = 0;
    for (const a of enter.getAnimations()) {
      if (a.playState === 'running') running++;
      const t = a.currentTime ?? 0;
      if (t > 0 && t < 400) states++;
    }
    return { running, states, progress: (enter.getAnimations()[0]?.currentTime ?? 0) };
  };
  const a = read();
  await new Promise((r) => setTimeout(r, 60));
  const b = read();
  return {
    layer: true,
    enterAttr: enter.getAttribute('data-ds-screen'),
    layers: layers.length,
    runningA: a.running, runningB: b.running,
    progressed: b.progress > a.progress && b.progress > 0,
    animStates: Math.max(a.states, b.states),
  };
}"""


def _sim_version_args(font):
    v = 2
    try:
        src = REPO / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            v = int(m.group(1))
    except Exception:
        pass
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


SET_FONT = """(args) => { const key = args.key;
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def fresh(page, url, font):
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate(SET_FONT, _sim_version_args(font))
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.4)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="probe-he4-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    report = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 390, "height": 844},
                                    device_scale_factor=2, has_touch=True, is_mobile=True)
                report[engine] = {}
                for font in (100, 200):
                    fresh(page, url, font)
                    # المورد ← تبويب «إعلاناتي».
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("إعلاناتي")').first.tap()
                    time.sleep(1.2)
                    m = page.evaluate(MEASURE)
                    # إصلاح «الخيال»: التبويب المتتالي (سوق ← إعلاناتي ← سوق
                    # ← إعلاناتي) — حركة الدخول تبدأ في كل مرة.
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(0.8)
                    page.locator('.mds-tab-bar .mds-tab:has-text("إعلاناتي")').first.tap()
                    time.sleep(0.12)
                    m['ghostCheck'] = page.evaluate(GHOST)
                    report[engine][f"f{font}"] = m
        for engine in ("chromium", "webkit"):
            out = REPO / "reports" / "ds-standard" / f"he4-mine-{engine}.json"
            out.write_text(json.dumps(report[engine], ensure_ascii=False, indent=1), encoding="utf-8")
            print(f"wrote {out}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
