#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-ask-logo-motion.py — دليل حركات الشعار في «اسأل» (أمر المالك
27/12/2026 الجزء 2): على Chromium وWebKit لقطة كل 120 مث لكل حركة
(الفتح، التفكير، الجواب، الحفظ، العودة إلى الزر — والفتح: أول مرة
واليومي وبعد غياب 3 أيام)، وكل حركة في صورة واحدة بجانب لقطات
micro-r6 في reports/ask-logo-motion، وقياس موضع كل قطعة وزاويتها في
كل لقطة مقابل المرجع.

المرجع: نموذج micro-r6 نفسه — مثبَّت في صفحته (?scene=X&at=T&bare=1
تجميد حتمي) على شبكة 120 مث، ورحلتا الطيران (من الزر وإليه) حيّتان
فيها، ومع تقليل الحركة الشعار ساكن.

البناء: ds/sim/dist (المفتاح مفتوح محلياً في بناء الفحص وحده)، رحلات
حقيقية باللمس.

الأوامر الفرعية:
  model                لقطات وقياسات المرجع (شبكة مثبتة + رحلتان + مقلّل)
  build <engine>       لقطات وقياسات البناء الحية (chromium|webkit)
  reduced <engine>     فحص السكون مع تقليل الحركة محركين
  compare              قياس موضع كل قطعة وزاويتها مقابل المرجع
  compose              صورة واحدة لكل حركة بجانب لقطات micro-r6
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session, LocalServer  # noqa: E402
import sim_server  # noqa: E402

OUT = REPO / "reports" / "ask-logo-motion"
DEMO = REPO / "docs" / "design-system" / "micro-r6"
DIST = str((REPO / "ds" / "sim" / "dist").resolve())
STEP = 120  # مث لكل لقطة

# الحركات الثماني: المشهد في صفحة النموذج، مدة الالتقاط، هل هي فتح.
# ‏'return' بلا مشهد مثبَّت: رحلة حية في النموذج (زر «أغلق» فيها).
MOTIONS: dict[str, dict] = {
    "start": {"scene": "start", "dur": 1300},
    "think": {"scene": "think", "dur": 1300},
    "answer": {"scene": "answer", "dur": 1500},
    "saved": {"scene": "saved", "dur": 950},
    "return": {"scene": None, "dur": 700},
    "open-first": {"scene": "first", "dur": 2700, "opening": True},
    "open-daily": {"scene": "daily", "dur": 900, "opening": True},
    "open-return": {"scene": "back", "dur": 2100, "opening": True},
}
# اسم الحركة في بيانات المكوّن (data-motion) لكل مفتاح أعلاه.
R6_MOTION = {
    "start": "start", "think": "think", "answer": "answer", "saved": "saved",
    "open-first": "open-first", "open-daily": "open-daily", "open-return": "open-return",
}

# ── القياس في الصفحة: كل جرم شعار ظاهر بموضعه وقطعه ─────────────────
SAMPLE_JS = r"""() => {
  const info = (logo) => {
    if (!logo) return null;
    const r = logo.getBoundingClientRect();
    const pieces = Array.from(logo.querySelectorAll('[data-piece]')).map(p => {
      const b = p.getBoundingClientRect();
      const cs = getComputedStyle(p);
      return { cx: b.x + b.width / 2, cy: b.y + b.height / 2, w: b.width, h: b.height,
               fill: cs.fill, vis: cs.visibility };
    });
    return { motion: logo.getAttribute('data-motion'), x: r.x, y: r.y, w: r.width, h: r.height,
             cx: r.x + r.width / 2, cy: r.y + r.height / 2, pieces };
  };
  const moving = document.querySelector('.mds-micro-logo-moving');
  const openingRoot = document.querySelector('.mds-micro-logo-opening');
  const boardEl = openingRoot ? openingRoot.querySelector('.mds-micro-logo-board') : null;
  const openSym = openingRoot ? openingRoot.querySelector('.mds-micro-logo-symbol') : null;
  const openName = openingRoot ? openingRoot.querySelector('.mds-micro-logo-name') : null;
  const openLogo = openSym ? info(openSym) : null;
  if (openLogo && openName) {
    const nb = openName.getBoundingClientRect();
    openLogo.name = { x: nb.x, y: nb.y, w: nb.width, h: nb.height };
  }
  return {
    moving: info(moving),
    landing: info(document.querySelector('.mds-ask-panel-welcome-mark .mds-micro-logo')),
    turn: info((() => { const ts = document.querySelectorAll('.sim-ask-turn');
      return ts.length ? ts[ts.length - 1].querySelector('.mds-ask-answer-first .mds-micro-logo') : null; })()),
    btn: info(document.querySelector('button[aria-label="اسأل مايكرو"] .mds-micro-logo')),
    openLogo: openLogo,
    openPresent: Boolean(openingRoot),
    board: boardEl ? (() => { const b = boardEl.getBoundingClientRect();
      return { x: b.x, y: b.y, w: b.width, h: b.height }; })() : null,
    askPanel: Boolean(document.querySelector('.mds-ask-panel')),
    ms: performance.now(),
  };
}"""

# القياس في صفحة النموذج: شعار الحركة المطلوب لوحده (+ لوحة الفتح).
MODEL_JS = r"""(motion) => {
  const byData = document.querySelector('.mds-micro-logo[data-motion="' + motion + '"]');
  const openingRoot = document.querySelector('.mds-micro-logo-opening');
  let logo = byData;
  if (!logo && openingRoot) logo = openingRoot.querySelector('.mds-micro-logo-symbol');
  if (!logo) return null;
  const r = logo.getBoundingClientRect();
  const pieces = Array.from(logo.querySelectorAll('[data-piece]')).map(p => {
    const b = p.getBoundingClientRect();
    const cs = getComputedStyle(p);
    return { cx: b.x + b.width / 2, cy: b.y + b.height / 2, w: b.width, h: b.height,
             fill: cs.fill, vis: cs.visibility };
  });
  const boardEl = openingRoot ? openingRoot.querySelector('.mds-micro-logo-board') : null;
  const nameEl = openingRoot ? openingRoot.querySelector('.mds-micro-logo-name') : null;
  const out = { motion: byData ? byData.getAttribute('data-motion') : (openingRoot ? 'opening' : null),
           x: r.x, y: r.y, w: r.width, h: r.height,
           cx: r.x + r.width / 2, cy: r.y + r.height / 2, pieces,
           board: boardEl ? (() => { const b = boardEl.getBoundingClientRect();
             return { x: b.x, y: b.y, w: b.width, h: b.height }; })() : null,
           name: nameEl ? (() => { const b = nameEl.getBoundingClientRect();
             return { x: b.x, y: b.y, w: b.width, h: b.height }; })() : null,
           ms: performance.now() };
  return out;
}"""


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")


def crop_logo(png: Path, box: dict, pad: float = 90) -> tuple[int, int, int, int] | None:
    """قُصّ حول جرم الشعار (نظام إحداثيات CSS → بكسل لقطة 1x)."""
    if not png.is_file():
        return None
    cx, cy = box.get("cx", box.get("x", 0) + box.get("w", 0) / 2), box.get("cy", box.get("y", 0) + box.get("h", 0) / 2)
    return (max(0, int(cx - pad)), max(0, int(cy - pad)), int(pad * 2), int(pad * 2))


def active_slot(geo: dict, motion: str) -> dict | None:
    """أي جرم هو بطل هذه الحركة في إطار البناء."""
    if motion in ("open-first", "open-daily", "open-return"):
        return geo.get("openLogo") or geo.get("moving") or geo.get("board")
    if motion == "start":
        return geo.get("moving") or geo.get("landing")
    if motion == "return":
        return geo.get("moving") or geo.get("btn")
    if motion in ("think", "answer", "saved"):
        return geo.get("moving") or geo.get("turn")
    return None


# ── المرجع: التثبيت الحتمي + الرحلتان الحيتان + المقلّل ────────────
def cmd_model() -> None:
    server = LocalServer(DEMO)
    base = server.start()
    prev = OUT / "model" / "model-geo.json"
    data = (json.loads(prev.read_text(encoding="utf-8"))
            if prev.is_file() else {"pinned": {}, "flights": {}, "reduced": {}})
    try:
        with browser_session("chromium") as session:
            # 1) شبكة التثبيت لكل مشهد (0..المدة خطوة 120) — حتمية محرك-مستقلة.
            for key, meta in MOTIONS.items():
                scene = meta.get("scene")
                if not scene:
                    continue
                if key in data["pinned"]:
                    print(f"model pinned {key}: cached")
                    continue
                frames = []
                t = 0
                while t <= meta["dur"]:
                    pg = session.page(viewport={"width": 390, "height": 844})
                    pg.goto(f"{base}/MICRO-R6-demo.html?scene={scene}&at={t}&bare=1",
                            wait_until="load")
                    pg.wait_for_timeout(500)
                    geo = pg.evaluate(MODEL_JS, R6_MOTION[key])
                    shot = OUT / "model" / key / f"m-{t:04d}ms.png"
                    shot.parent.mkdir(parents=True, exist_ok=True)
                    pg.screenshot(path=str(shot))
                    frames.append({"ms": t, "geo": geo, "shot": str(shot.relative_to(REPO))})
                    pg.close()
                    t += STEP
                data["pinned"][key] = frames
                print(f"model pinned {key}: {len(frames)} frames")

            # 2) الرحلتان الحيتان في النموذج: من الزر (فتح) وإليه (إغلاق).
            for name, tap, wait_ms, dur in (
                ("outbound", None, 0, 700),      # ضغط زر الشعار الحقيقي
                ("inbound", "أغلق", 1600, 700),   # إغلاق المحادثة
            ):
                if name in data["flights"]:
                    print(f"model flight {name}: cached")
                    continue
                pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
                pg.goto(f"{base}/MICRO-R6-demo.html?scene=btn&bare=1", wait_until="load")
                pg.wait_for_timeout(900)
                if tap is None:
                    pg.locator('button[aria-label="اسأل مايكرو"]').first.tap()
                else:
                    pg.locator('button[aria-label="اسأل مايكرو"]').first.tap()
                    try:
                        pg.wait_for_selector('button:text-is("أغلق")', timeout=4000)
                        pg.wait_for_timeout(300)
                        pg.locator('button:text-is("أغلق")').first.tap()
                    except Exception:
                        # زر الإغلاق عابر في صفحة النموذج (لا سلسلة له) —
                        # المرجع للعودة: منحنى الرحلة الخارج معكوساً (محرك واحد).
                        print(f"model flight {name}: SKIP (no close control) — outbound mirror")
                        pg.close()
                        continue
                frames = []
                t0 = time.time()
                while True:
                    ms = round((time.time() - t0) * 1000)
                    if ms > dur:
                        break
                    geo = pg.evaluate(SAMPLE_JS)
                    shot = OUT / "model" / "flights" / name / f"m-{ms:04d}ms.png"
                    shot.parent.mkdir(parents=True, exist_ok=True)
                    pg.screenshot(path=str(shot))
                    frames.append({"ms": ms, "moving": geo.get("moving"),
                                   "shot": str(shot.relative_to(REPO))})
                    time.sleep(max(0.0, (len(frames) * STEP / 1000) - (time.time() - t0)))
                data["flights"][name] = frames
                print(f"model flight {name}: {len(frames)} frames")
                pg.close()

            # 3) المقلّل: الشعار ساكن — قياسان متباعدان لكل مشهد مثبَّت.
            for key, meta in MOTIONS.items():
                scene = meta.get("scene")
                if not scene:
                    continue
                if key in data["reduced"]:
                    print(f"model reduced {key}: cached")
                    continue
                pg = session.page(viewport={"width": 390, "height": 844})
                pg.goto(f"{base}/MICRO-R6-demo.html?scene={scene}&at=650&bare=1&reduced=1",
                        wait_until="load")
                pg.wait_for_timeout(600)
                g1 = pg.evaluate(MODEL_JS, R6_MOTION[key])
                pg.wait_for_timeout(500)
                g2 = pg.evaluate(MODEL_JS, R6_MOTION[key])
                shot = OUT / "model" / "reduced" / f"{key}.png"
                shot.parent.mkdir(parents=True, exist_ok=True)
                pg.screenshot(path=str(shot))
                # بلا «ms» (ساعة الأداء تختلف دائماً): الهندسة وحدها أولاً
                # ثم الألوان — حركة think المقللة ضوء يمر (§10) فلونها يتبدل
                # بهندسة ساكنة، والمقصود بالسكون شكل القطع لا لونها.
                strip = lambda g: None if g is None else {
                    k: v for k, v in g.items() if k != "ms"}
                s1, s2 = strip(g1), strip(g2)
                geo_eq = s1 == s2
                fills_eq = (g1 is not None and g2 is not None
                            and [p["fill"] for p in g1.get("pieces", [])]
                                == [p["fill"] for p in g2.get("pieces", [])])
                data["reduced"][key] = {"at650": g1, "at1150": g2,
                                        "geoStatic": geo_eq, "fillsStatic": fills_eq,
                                        "shot": str(shot.relative_to(REPO))}
                pg.close()
                print(f"model reduced {key}: geoStatic={geo_eq} fillsStatic={fills_eq}")
    finally:
        server.stop()
    write_json(OUT / "model" / "model-geo.json", data)


# ── البناء: الرحلات الحية باللمس الحقيقي ──────────────────────────
def role_enter(pg, base: str) -> None:
    pg.goto(base + "/", wait_until="load")
    pg.wait_for_timeout(900)
    pg.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    pg.wait_for_selector('button[aria-label="اسأل مايكرو"]', timeout=9000)
    # بوابة الفتح (open-first على المتصفح البكر) تنتهي قبل لمس «اسأل»:
    # قياس الحركات فوقها وهويا تلوث اللقطات (طبقتها pointer-events:none).
    try:
        pg.wait_for_selector('.mds-micro-logo-opening', state='detached', timeout=6000)
    except Exception:
        pass
    pg.wait_for_timeout(400)


def capture(pg, motion: str, dur: int, subdir: Path) -> tuple[list, float]:
    """لقطات وقياسات كل 120 مث من الآن (يسجل الزمن الفعلي لكل إطار)."""
    frames = []
    t0 = time.time()
    i = 0
    while True:
        ms = round((time.time() - t0) * 1000)
        if ms > dur + STEP:
            break
        geo = pg.evaluate(SAMPLE_JS)
        shot = subdir / f"f{i:02d}_{ms:04d}ms.png"
        pg.screenshot(path=str(shot))
        frames.append({"ms": ms, "geo": geo, "shot": str(shot.relative_to(REPO))})
        i += 1
        time.sleep(max(0.0, (i * STEP / 1000) - (time.time() - t0)))
    return frames, t0


def build_ask_open(pg) -> None:
    pg.locator('button[aria-label="اسأل مايكرو"]').first.tap()


def build_send(pg, question: str) -> None:
    pg.locator('textarea[aria-label="اكتب سؤالك لمايكرو"]').first.fill(question)
    pg.locator('button[aria-label="أرسل"]').first.tap()


def build_cmd_build(engine: str) -> None:
    server = sim_server.serve(DIST, 5091)
    base = "http://127.0.0.1:5091/micro-ui-design-system"
    data = {}
    try:
        # ─ start + think + answer: جلسة واحدة متصلة ──
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
            role_enter(pg, base)
            build_ask_open(pg)
            frames, _ = capture(pg, "start", MOTIONS["start"]["dur"],
                                OUT / "build" / engine / "start")
            data["start"] = frames
            print(f"{engine} start: {len(frames)} frames")
            pg.wait_for_timeout(700)
            build_send(pg, "كم دخل هذا الأسبوع؟")
            frames, _ = capture(pg, "think", MOTIONS["think"]["dur"],
                                OUT / "build" / engine / "think")
            data["think"] = frames
            print(f"{engine} think: {len(frames)} frames")
            # الجواب: يبدأ حين تقلب العلامة إلى answer (استطلاع كل 60 مث).
            t0 = None
            for _ in range(120):
                g = pg.evaluate(SAMPLE_JS)
                if g.get("turn") and g["turn"].get("motion") == "answer":
                    t0 = time.time()
                    break
                time.sleep(0.06)
            if t0 is None:
                print(f"{engine} answer: NEVER FLIPPED")
            else:
                frames, _ = capture(pg, "answer", MOTIONS["answer"]["dur"],
                                    OUT / "build" / engine / "answer")
                data["answer"] = frames
                print(f"{engine} answer: {len(frames)} frames")

        # ─ return: محادثة فارغة ثم «أغلق» ──
        server.shutdown()
        server = sim_server.serve(DIST, 5093)
        base = "http://127.0.0.1:5093/micro-ui-design-system"
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
            role_enter(pg, base)
            build_ask_open(pg)
            pg.wait_for_timeout(1100)
            pg.locator('button[aria-label="أغلق اسأل مايكرو"]').first.tap()
            frames, _ = capture(pg, "return", MOTIONS["return"]["dur"],
                                OUT / "build" / engine / "return")
            data["return"] = frames
            print(f"{engine} return: {len(frames)} frames")

        # ─ saved: رحلة المصروف إلى البطاقة فالحفظ ──
        server.shutdown()
        server = sim_server.serve(DIST, 5094)
        base = "http://127.0.0.1:5094/micro-ui-design-system"
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
            role_enter(pg, base)
            build_ask_open(pg)
            pg.wait_for_timeout(1100)
            build_send(pg, "سجّل مصروف")
            pg.wait_for_selector('text=كم دفعت؟', timeout=9000)
            print("  [saved] كم دفعت؟ ✓")
            pg.locator('button[aria-label="سبعة"]').first.tap()
            pg.locator('button[aria-label="أرسل"]').first.tap()
            pg.wait_for_selector('text=من أين دفعتها؟', timeout=9000)
            print("  [saved] من أين دفعتها؟ ✓")
            # استقرار ورقة الأجوبة قبل اللمس (لمس فوري يسقط الخيار — سباق
            # في التطبيق نفسه يسجل في findings لا يعالجه هذا السكربت)
            pg.wait_for_timeout(400)
            pg.locator('[data-sim-ask-replies] button:has-text("درج الكاش")').first.tap()
            print("  [saved] درج الكاش tapped ✓")
            # البطاقة تنتظر: العلامة wait — الضغط على «تحقّق» يحفظ.
            pg.wait_for_selector('button:has-text("تأكيد")', timeout=12000)
            pg.wait_for_timeout(500)
            pg.locator('button:has-text("تأكيد")').first.tap()
            frames, _ = capture(pg, "saved", MOTIONS["saved"]["dur"],
                                OUT / "build" / engine / "saved")
            data["saved"] = frames
            print(f"{engine} saved: {len(frames)} frames")
    finally:
        server.shutdown()

    # ─ الفتح الثلاثة: تخزين قبل التحميل ثم دور ──
    import datetime
    server = sim_server.serve(DIST, 5092)
    base = "http://127.0.0.1:5092/micro-ui-design-system"
    try:
        # وضع التقييم (الافتراضي على إقلاع بكر: toggles.evaluation=true
        # في initial.ts) يفرض open-first في كل إقلاع — فالفحص يزرع لقطة
        # حالة بمفتاح التقييم مطفأً (micro-sim:v5) ليرى الفتح الحقيقي
        # لكل نوع (ت4: النوع من علمي الوصول والغياب وحدهما).
        SNAP = json.dumps({"version": 5, "state": {"toggles": {"evaluation": False}}})
        for variant, ls in (
            ("open-first", {"clear": ["micro-sim:arrived", "micro-sim:last-use-day"],
                            "set": {"micro-sim:v5": SNAP}}),
            ("open-daily", {"set": {"micro-sim:arrived": "1",
                                    "micro-sim:last-use-day": datetime.date.today().isoformat(),
                                    "micro-sim:v5": SNAP}}),
            ("open-return", {"set": {"micro-sim:arrived": "1",
                                     "micro-sim:last-use-day": (datetime.date.today()
                                                                 - datetime.timedelta(days=3)).isoformat(),
                                     "micro-sim:v5": SNAP}}),
        ):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
                pg.goto(base + "/", wait_until="domcontentloaded")
                pg.evaluate(
                    """(ls) => { for (const k of (ls.clear || [])) localStorage.removeItem(k);
                      for (const [k, v] of Object.entries(ls.set || {})) localStorage.setItem(k, v); }""",
                    ls)
                pg.wait_for_selector('[data-sim-role-screen]', timeout=9000)
                # تحقق البذرة بعد الكتابة — سباق التقييم كان يفلت أحياناً
                # فتنطلق الجلسة بلا علمي الوصول (open-first).
                seeds_ok = pg.evaluate(
                    """(ls) => (Object.entries(ls.set || {}).every(([k, v]) => localStorage.getItem(k) === v)
                      && (ls.clear || []).every(k => localStorage.getItem(k) === null))""", ls)
                if not seeds_ok:
                    pg.evaluate(
                        """(ls) => { for (const k of (ls.clear || [])) localStorage.removeItem(k);
                          for (const [k, v] of Object.entries(ls.set || {})) localStorage.setItem(k, v); }""",
                        ls)
                pg.reload(wait_until="load")
                pg.wait_for_selector('[data-sim-role-screen]', timeout=9000)
                pg.wait_for_timeout(700)
                pg.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
                frames, _ = capture(pg, variant, MOTIONS[variant]["dur"],
                                    OUT / "build" / engine / variant)
                data[variant] = frames
                kind = [f["geo"] for f in frames if f["geo"].get("openLogo")]
                print(f"{engine} {variant}: {len(frames)} frames, "
                      f"gate motions={sorted({k.get('motion') for k in kind})}")
                pg.close()
    finally:
        server.shutdown()
    write_json(OUT / "build" / engine / "build-geo.json", data)


# ── تقليل الحركة: الشعار ساكن (قياسان متباعدان لكل حركة) ──────────
# «تقليل الحركة» في المحاكاة مفتاح لوحة المحاكاة (reducedSim.ts يعيد
# توجيه matchMedia إلى استجابة مصطنعة) — فالفحص يقلب المفتاح نفسه
# الذي يراه المالك، لا محاكاة المتصفح التي تظللها المحاكاة.
def enter_role_tapped(pg) -> None:
    pg.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    pg.wait_for_selector('button[aria-label="اسأل مايكرو"]', timeout=9000)
    try:
        pg.wait_for_selector('.mds-micro-logo-opening', state='detached', timeout=6000)
    except Exception:
        pass
    pg.wait_for_timeout(400)


def sim_reduced_on(pg) -> None:
    badge = pg.locator(".sim-version")
    box = badge.bounding_box()
    pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    pg.mouse.down()
    pg.wait_for_timeout(650)
    pg.mouse.up()
    pg.wait_for_selector(".sim-panel", timeout=6000)
    pg.locator('.sim-panel label:has-text("تقليل الحركة") input[role="switch"]').first.tap()
    pg.wait_for_timeout(300)
    pg.locator('.sim-panel button[aria-label="أغلق"]').first.tap()
    pg.wait_for_timeout(400)


def build_cmd_reduced(engine: str) -> None:
    server = sim_server.serve(DIST, 5093)
    base = "http://127.0.0.1:5093/micro-ui-design-system"
    out = {"engine": engine, "motions": {}}
    import datetime

    def reduced_pair(pg, motion, trigger, at1=250, at2=950):
        trigger()
        pg.wait_for_timeout(at1)
        g1 = pg.evaluate(SAMPLE_JS)
        shot = OUT / "reduced" / engine / f"{motion}.png"
        shot.parent.mkdir(parents=True, exist_ok=True)
        pg.screenshot(path=str(shot))
        pg.wait_for_timeout(max(100, at2 - at1 - 350))
        g2 = pg.evaluate(SAMPLE_JS)
        a, b = active_slot(g1, motion), active_slot(g2, motion)
        if a is None or b is None:
            return {"static": None, "reason": "active logo absent",
                    "shot": str(shot.relative_to(REPO))}
        def shape_of(s):
            box = max(s["w"], 1)
            return [[round((p["cx"] - s["x"]) / box, 3), round((p["cy"] - s["y"]) / box, 3),
                     round(p["w"] / box, 3), round(p["h"] / box, 3)] for p in s.get("pieces", [])]
        sa, sb = shape_of(a), shape_of(b)
        delta = (max(abs(x[0]-y[0]) + abs(x[1]-y[1]) + abs(x[2]-y[2]) + abs(x[3]-y[3])
                     for x, y in zip(sa, sb)) if len(sa) == len(sb) and sa else 9.99)
        return {"static": delta <= 0.04, "shapeDelta": round(delta, 3),
                "motion1": a.get("motion"), "motion2": b.get("motion"),
                "s1": [round(a['x']), round(a['y'])], "s2": [round(b['x']), round(b['y'])],
                "shot": str(shot.relative_to(REPO))}

    try:
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
            pg.goto(base + "/", wait_until="load")
            pg.wait_for_selector(".sim-version", timeout=9000)
            sim_reduced_on(pg)
            enter_role_tapped(pg)
            build_ask_open(pg)
            out["motions"]["start"] = reduced_pair(pg, "start", lambda: None)
            pg.wait_for_timeout(900)
            build_send(pg, "كم دخل هذا الأسبوع؟")
            out["motions"]["think"] = reduced_pair(pg, "think", lambda: None)
            for _ in range(120):
                if (pg.evaluate(SAMPLE_JS).get("turn") or {}).get("motion") == "answer":
                    break
                time.sleep(0.06)
            out["motions"]["answer"] = reduced_pair(pg, "answer", lambda: None)
            pg.locator('button[aria-label="أغلق اسأل مايكرو"]').first.tap()
            out["motions"]["return"] = reduced_pair(pg, "return", lambda: None)
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
            pg.goto(base + "/", wait_until="load")
            pg.wait_for_selector(".sim-version", timeout=9000)
            sim_reduced_on(pg)
            enter_role_tapped(pg)
            build_ask_open(pg)
            pg.wait_for_timeout(1000)
            build_send(pg, "سجّل مصروف")
            pg.wait_for_selector('text=كم دفعت؟', timeout=9000)
            pg.locator('button[aria-label="سبعة"]').first.tap()
            pg.locator('button[aria-label="أرسل"]').first.tap()
            pg.wait_for_selector('text=من أين دفعتها؟', timeout=9000)
            pg.wait_for_timeout(400)
            pg.locator('[data-sim-ask-replies] button:has-text("درج الكاش")').first.tap()
            pg.wait_for_selector('button:has-text("تأكيد")', timeout=12000)
            pg.wait_for_timeout(400)
            out["motions"]["saved"] = reduced_pair(
                pg, "saved", lambda: pg.locator('button:has-text("تأكيد")').first.tap())
        # وضع التقييم (الافتراضي على إقلاع بكر: toggles.evaluation=true
        # في initial.ts) يفرض open-first في كل إقلاع — فالفحص يزرع لقطة
        # حالة بمفتاح التقييم مطفأً (micro-sim:v5) ليرى الفتح الحقيقي
        # لكل نوع (ت4: النوع من علمي الوصول والغياب وحدهما).
        SNAP = json.dumps({"version": 5, "state": {"toggles": {"evaluation": False}}})
        for variant, ls in (
            ("open-first", {"clear": ["micro-sim:arrived", "micro-sim:last-use-day"],
                            "set": {"micro-sim:v5": SNAP}}),
            ("open-daily", {"set": {"micro-sim:arrived": "1",
                                    "micro-sim:last-use-day": datetime.date.today().isoformat(),
                                    "micro-sim:v5": SNAP}}),
            ("open-return", {"set": {"micro-sim:arrived": "1",
                                     "micro-sim:last-use-day": (datetime.date.today()
                                                                 - datetime.timedelta(days=3)).isoformat(),
                                     "micro-sim:v5": SNAP}}),
        ):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 390, "height": 844}, has_touch=True)
                pg.goto(base + "/", wait_until="domcontentloaded")
                pg.evaluate(
                    """(ls) => { try { for (const k of (ls.clear || [])) localStorage.removeItem(k);
                      for (const [k, v] of Object.entries(ls.set || {})) localStorage.setItem(k, v); } catch {} }""",
                    ls)
                pg.reload(wait_until="load")
                pg.wait_for_selector(".sim-version", timeout=9000)
                sim_reduced_on(pg)
                out["motions"][variant] = reduced_pair(
                    pg, variant,
                    lambda: pg.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap(),
                    at1=150, at2=430)
    finally:
        server.shutdown()
    write_json(OUT / "reduced" / f"reduced-{engine}.json", out)
    print(engine, {k: v.get("static") for k, v in out["motions"].items()})


# ── القياس مقابل المرجع: موضع كل قطعة وزاويتها ────────────────────
def _angle(cx: float, cy: float, ox: float, oy: float) -> float:
    import math
    return math.degrees(math.atan2(cy - oy, cx - ox)) % 360


def _piece_metrics(slot: dict) -> list[dict]:
    ox, oy = slot["cx"], slot["cy"]
    box = max(slot["w"], 1)
    out = []
    for p in slot.get("pieces", []):
        out.append({
            "ncx": (p["cx"] - slot["x"]) / box, "ncy": (p["cy"] - slot["y"]) / box,
            "nw": p["w"] / box, "nh": p["h"] / box,
            "angle": _angle(p["cx"], p["cy"], ox, oy),
            "fill": p.get("fill"), "vis": p.get("vis"),
        })
    return out


def _closest(frames: list[dict], ms: int, window: int = 80) -> dict | None:
    best, bestd = None, 1e9
    for f in frames:
        d = abs(f["ms"] - ms)
        if d < bestd:
            best, bestd = f, d
    return best if best is not None and bestd <= window else None


def build_cmd_compare() -> None:
    model = json.loads((OUT / "model" / "model-geo.json").read_text(encoding="utf-8"))
    report: dict = {"motions": {}}
    for engine in ("chromium", "webkit"):
        bpath = OUT / "build" / engine / "build-geo.json"
        if not bpath.is_file():
            continue
        build = json.loads(bpath.read_text(encoding="utf-8"))
        for motion, frames in build.items():
            meta = MOTIONS[motion]
            rows = []
            phase = {}
            for f in frames:
                slot = active_slot(f["geo"], motion)
                if not slot or not slot.get("pieces"):
                    continue
                ref = None
                if motion == "return":
                    src_f = (model["flights"].get("inbound")
                             or model["flights"].get("outbound"))
                    if src_f is not None:
                        # الرحلة المعكوسة: منحنى الخروج مقيساً حياً في النموذج
                        # (المحرك واحد حرفياً) — العودة مرآته زمنياً.
                        target = (700 - f["ms"]) if "inbound" not in model["flights"] else f["ms"]
                        ref = _closest(src_f, target)
                elif motion == "start" and meta.get("flight", True) and f["ms"] <= 500:
                    ref = _closest(model["flights"]["outbound"], f["ms"])
                if ref is None and meta.get("scene"):
                    pinned = _closest(model["pinned"][motion], f["ms"])
                    ref = pinned
                if ref is None:
                    continue
                ref_slot = ref.get("moving") or ref.get("geo") or ref
                if not ref_slot or not ref_slot.get("pieces"):
                    continue
                a, b = _piece_metrics(slot), _piece_metrics(ref_slot)
                if len(a) != len(b):
                    continue
                deltas = []
                for x, y in zip(a, b):
                    deltas.append({
                        "dncx": round(abs(x["ncx"] - y["ncx"]), 4),
                        "dncy": round(abs(x["ncy"] - y["ncy"]), 4),
                        "dnw": round(abs(x["nw"] - y["nw"]), 4),
                        "dnh": round(abs(x["nh"] - y["nh"]), 4),
                        "dangle": round(min(abs(x["angle"] - y["angle"]),
                                            360 - abs(x["angle"] - y["angle"])), 1),
                        "fillEq": x["fill"] == y["fill"],
                    })
                rows.append({"ms": f["ms"], "buildMotion": slot.get("motion"),
                             "refMs": ref.get("ms", ref.get("ms")), "pieces": deltas})
            # محاذاة الطور: البوابة تُركَّب بعد اللمس بجزء من الثانية (تركيب
            # الهيكل) فزمن الحركة في البناء مزاح عن شبكة القياس — ابحث عن
            # أفضل إزاحة δ وعنها فقط قس (الشكل نفسه هو العقد).
            if rows and meta.get("scene"):
                def frame_cost(ms, delta):
                    slot = None
                    for f in frames:
                        if abs(f["ms"] - ms) <= 60:
                            slot = active_slot(f["geo"], motion)
                            break
                    if not slot or not slot.get("pieces"):
                        return None
                    cand = _closest(model["pinned"][motion], ms + delta)
                    if not cand:
                        return None
                    ref_slot = cand.get("geo")
                    if not ref_slot or not ref_slot.get("pieces"):
                        return None
                    a, b = _piece_metrics(slot), _piece_metrics(ref_slot)
                    if len(a) != len(b):
                        return None
                    return sum(
                        abs(x["ncx"] - y["ncx"]) + abs(x["ncy"] - y["ncy"])
                        + 0.5 * abs(x["nw"] - y["nw"]) + 0.5 * abs(x["nh"] - y["nh"])
                        + 0.02 * min(abs(x["angle"] - y["angle"]), 360 - abs(x["angle"] - y["angle"]))
                        for x, y in zip(a, b)
                    )
                best_delta, best_cost = 0, None
                for delta in range(-360, 361, 40):
                    costs = [frame_cost(f["ms"], delta) for f in frames]
                    costs = [c for c in costs if c is not None]
                    if len(costs) < max(3, len(frames) // 3):
                        continue
                    cost = sum(costs) / len(costs)
                    if best_cost is None or cost < best_cost:
                        best_cost, best_delta = cost, delta
                rows = []
                for f in frames:
                    slot = active_slot(f["geo"], motion)
                    if not slot or not slot.get("pieces"):
                        continue
                    ref = _closest(model["pinned"][motion], f["ms"] + best_delta)
                    if ref is None:
                        continue
                    ref_slot = ref.get("geo")
                    if not ref_slot or not ref_slot.get("pieces"):
                        continue
                    a, b = _piece_metrics(slot), _piece_metrics(ref_slot)
                    if len(a) != len(b):
                        continue
                    deltas = []
                    for x, y in zip(a, b):
                        deltas.append({
                            "dncx": round(abs(x["ncx"] - y["ncx"]), 4),
                            "dncy": round(abs(x["ncy"] - y["ncy"]), 4),
                            "dnw": round(abs(x["nw"] - y["nw"]), 4),
                            "dnh": round(abs(x["nh"] - y["nh"]), 4),
                            "dangle": round(min(abs(x["angle"] - y["angle"]),
                                                360 - abs(x["angle"] - y["angle"])), 1),
                            "fillEq": x["fill"] == y["fill"],
                        })
                    rows.append({"ms": f["ms"], "buildMotion": slot.get("motion"),
                                 "refMs": ref.get("ms", ref.get("ms")), "pieces": deltas})
                phase[engine] = best_delta
            if rows:
                steady = [r for r in rows if r["ms"] > 240 + abs(phase.get(engine, 0))]
                def worst(rs, key):
                    return max((p[key] for r in rs for p in r["pieces"]), default=0)
                fills_ok = all(p["fillEq"] for r in steady for p in r["pieces"])
                report["motions"].setdefault(motion, {})[engine] = {
                    "frames": len(rows),
                    "phaseOffsetMs": phase.get(engine, 0),
                    "steadyFrames": len(steady),
                    "maxDncx": worst(steady, "dncx"), "maxDncy": worst(steady, "dncy"),
                    "maxDnw": worst(steady, "dnw"), "maxDnh": worst(steady, "dnh"),
                    "maxDangle": worst(steady, "dangle"),
                    "fillsMatch": fills_ok,
                }
    write_json(OUT / "measure.json", report)
    print(json.dumps(report["motions"], ensure_ascii=False, indent=1))


# ── الصورة الواحدة: بناء بجانب لقطات micro-r6 ─────────────────────
APPROVED = {
    "start": ("06-start", "start"), "think": ("09-think", "think"),
    "answer": ("10-answer", "answer"), "saved": ("12-saved", "saved"),
    "open-first": ("01-open-first", "open-first"),
    "open-daily": ("02-open-daily", "open-daily"),
    "open-return": ("03-open-return", "open-return"),
}
APPROVED_DIR = REPO / "docs" / "design-system" / "micro-r6" / "screens"


def _approved_for(motion: str, ms: int, pad: int):
    if motion not in APPROVED:
        return None
    sub, prefix = APPROVED[motion]
    best, bestd = None, 1e9
    for p in (APPROVED_DIR / sub).glob(f"{prefix}-*.png"):
        if "reduced" in p.name:
            continue
        try:
            t = int(p.name.split("-")[-1].replace("ms.png", ""))
        except ValueError:
            continue
        if abs(t - ms) < bestd:
            best, bestd = p, abs(t - ms)
    if best is None or bestd > 150:
        return None
    from PIL import Image
    im = Image.open(best).resize((390, 844))
    im = im.crop((0, 0, 390, 844))
    return im


def _crop_shot(shot: Path, slot: dict | None, pad: int):
    from PIL import Image
    if not shot.is_file():
        return None
    im = Image.open(shot)
    if slot is None:
        return im
    cx = slot.get("cx", slot.get("x", 0) + slot.get("w", 0) / 2)
    cy = slot.get("cy", slot.get("y", 0) + slot.get("h", 0) / 2)
    x, y = max(0, int(cx - pad)), max(0, int(cy - pad))
    w = min(im.width - x, pad * 2)
    h = min(im.height - y, pad * 2)
    return im.crop((x, y, x + w, y + h))


def build_cmd_compose(engine: str) -> None:
    from PIL import Image, ImageDraw
    pad = 200 if any(m.startswith("open-") for m in MOTIONS) else 90
    bpath = OUT / "build" / engine / "build-geo.json"
    build = json.loads(bpath.read_text(encoding="utf-8"))
    model = json.loads((OUT / "model" / "model-geo.json").read_text(encoding="utf-8"))
    for motion, frames in build.items():
        pad_m = 200 if motion.startswith("open-") else 90
        # اختيار إطار كل 240 مث للصورة (القياس الكامل في measure.json)
        picks = [f for i, f in enumerate(frames) if i % 2 == 0] or frames
        rows = []
        for f in picks:
            slot = active_slot(f["geo"], motion)
            b = _crop_shot(REPO / f["shot"], slot, pad_m)
            ref = None
            if motion == "return":
                src_f = (model["flights"].get("inbound")
                         or model["flights"].get("outbound"))
                if src_f is not None:
                    target = (700 - f["ms"]) if "inbound" not in model["flights"] else f["ms"]
                    cand = _closest(src_f, target)
                    if cand:
                        ref = _crop_shot(REPO / cand["shot"], cand.get("moving"), pad_m)
            elif motion == "start" and f["ms"] <= 500:
                cand = _closest(model["flights"]["outbound"], f["ms"])
                if cand:
                    ref = _crop_shot(REPO / cand["shot"], cand.get("moving"), pad_m)
            if ref is None and MOTIONS[motion].get("scene"):
                cand = _closest(model["pinned"][motion], f["ms"])
                if cand:
                    ref = _crop_shot(REPO / cand["shot"], cand.get("geo"), pad_m)
            appr = _approved_for(motion, f["ms"], pad_m) if ref is None else None
            rows.append((f["ms"], b, ref, appr))
        if not rows:
            continue
        cell_w = pad_m * 2
        cell_h = max((im.height for _, im, _, _ in rows if im is not None), default=pad_m * 2)
        header, rowlab, gap = 34, 22, 6
        W = gap + (cell_w + gap) * 3
        H = header + sum(r[1].height + rowlab + gap if r[1] is not None else rowlab + gap
                         for r in rows) + gap
        canvas = Image.new("RGB", (W, max(H, 200)), "#FFFFFF")
        d = ImageDraw.Draw(canvas)
        d.text((gap, 8), f"{motion} — {engine}: بناء (يسار) | micro-r6 مثبت (وسط) | لقطة micro-r6 المعتمدة (يمين)", fill="#111111")
        y = header
        for ms, b, ref, appr in rows:
            d.text((gap, y + 2), f"{ms}ms", fill="#444444")
            y += rowlab
            for j, im in enumerate((b, ref, appr)):
                if im is None:
                    continue
                canvas.paste(im, (gap + j * (cell_w + gap), y))
            y += (b.height if b is not None else 60) + gap
        outp = OUT / f"{motion}-{engine}.png"
        canvas.save(outp)
        print(f"composed {outp.name}: {len(rows)} rows")


def main() -> None:
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "model":
        cmd_model()
    elif cmd == "build":
        build_cmd_build(sys.argv[2])
    elif cmd == "reduced":
        build_cmd_reduced(sys.argv[2])
    elif cmd == "compare":
        build_cmd_compare()
    elif cmd == "compose":
        for engine in ("chromium", "webkit"):
            if (OUT / "build" / engine / "build-geo.json").is_file():
                build_cmd_compose(engine)
    else:
        print(__doc__)
        raise SystemExit(2)


if __name__ == "__main__":
    main()
