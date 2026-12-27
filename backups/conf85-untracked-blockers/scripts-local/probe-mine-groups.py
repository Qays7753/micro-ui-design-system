#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار «إعلاناتي» المجمّعة (R2 §5) + لقطات قبل/بعد: محركان × 360×780
× خط 100/200% — الخط يُطبّق بلا إعادة تحميل (fontSize على الجذر)،
وmd5 بين الخطين مختلفة، وh1 وfont-size صحيحان.

Usage:
  .venv/bin/python scripts-local/probe-mine-groups.py            # قياس + لقطات «بعد»
  .venv/bin/python scripts-local/probe-mine-groups.py قبل /tmp/before-wt/ds/sim/dist
"""
import hashlib
import json
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

MODE = sys.argv[1] if len(sys.argv) > 1 else "بعد"
DIST = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else REPO / "ds" / "sim" / "dist")
OUT_DIR = REPO / "reports" / "review-phone" / "mine-r2"
OUT_DIR.mkdir(parents=True, exist_ok=True)

MEASURE = r"""(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const groups = $$('.sim-market-group').map((g) => ({
    title: g.querySelector('.sim-market-group__title')?.textContent ?? '',
    rows: g.querySelectorAll('.mds-order-row').length,
  }));
  const needs = $$('.sim-market-group').find((g) => (g.querySelector('.sim-market-group__title')?.textContent ?? '').includes('تحتاج إجراء'));
  const published = $$('.sim-market-group').find((g) => (g.querySelector('.sim-market-group__title')?.textContent ?? '').includes('منشورة'));
  // الصف الأول «تحتاج إجراء» (مرفوض — أكواب ورقية).
  const row = needs ? needs.querySelector('.mds-order-row') : null;
  const rb = row ? row.getBoundingClientRect() : null;
  const thumb = row ? row.querySelector('.mds-order-row-leading .mds-entity-mark') : null;
  const tcs = thumb ? getComputedStyle(thumb) : null;
  const tb = thumb ? thumb.getBoundingClientRect() : null;
  const caption = row ? row.querySelector('.mds-order-row-caption') : null;
  const ccs = caption ? getComputedStyle(caption) : null;
  const badgeInCaption = caption ? caption.querySelector('.mds-status-badge') : null;
  const metaLine = row ? row.querySelector('.mds-order-row-meta-line') : null;
  const action = row ? row.querySelector('.mds-order-row-action') : null;
  const actionWrap = row ? row.querySelector('.mds-order-row-action-wrap') : null;
  const textCol = row ? row.querySelector('.mds-order-row-text') : null;
  const more = row ? row.querySelector('.mds-order-row-more') : null;
  const pubRows = published ? [...published.querySelectorAll('.mds-order-row')] : [];
  const pubFirst = pubRows[0] ?? null;
  const stats = $('.sim-market-stats');
  const statsCells = stats ? [...stats.children].map((c) => c.textContent ?? '') : [];
  const statsCols = stats ? getComputedStyle(stats).gridTemplateColumns.split(' ').length : 0;
  const addBtn = $$('[aria-label="أضف إعلاناً"]').find((b) => !!b.closest('.mds-context-bar'));
  const h1 = $('h1');
  const body = $('[data-sim-screen-body]');
  const vendor = [...$$('.mds-section')].find((s) => (s.querySelector('.mds-section-title')?.textContent ?? '').includes('حسابك كمورد'));
  const lastGroup = $$('.sim-market-group').pop();
  return {
    screen: body?.getAttribute('data-sim-screen-body') ?? null,
    rootFont: getComputedStyle(document.documentElement).fontSize,
    h1: h1 ? h1.textContent : null,
    h1Tag: !!h1,
    groups: groups.map((g) => `${g.title}:${g.rows}`),
    groupsN: groups.length,
    addInBar: !!addBtn,
    statsCells,
    statsCols,
    row: row && rb ? {
      badgeInline: !!badgeInCaption,
      badgeFirstInCaption: caption && badgeInCaption
        ? (caption.compareDocumentPosition(badgeInCaption) & Node.DOCUMENT_POSITION_PRECEDING) !== 0 : false,
      priceTypography: ccs ? { size: ccs.fontSize, weight: ccs.fontWeight } : null,
      thumb: tb ? { w: Math.round(tb.width), h: Math.round(tb.height), radius: tcs.borderRadius } : null,
      metaHasReason: metaLine ? metaLine.textContent : null,
      metaNoReasonWord: metaLine ? !(metaLine.textContent ?? '').includes('السبب:') : null,
      actionInTextCol: !!(actionWrap && textCol && textCol.contains(actionWrap)),
      actionMoreSameLine: !!(action && more && actionWrap && actionWrap.contains(action) && actionWrap.contains(more)),
      hasAction: !!action,
      hasMore: !!more,
      actionW: action ? Math.round(action.getBoundingClientRect().width) : null,
      noListingId: !/\d{5}/.test(row.textContent ?? ''),
      contentDirection: getComputedStyle(row.querySelector('.mds-order-row-content')).flexDirection,
    } : null,
    published: pubFirst ? {
      noAction: pubRows.every((r) => !r.querySelector('.mds-order-row-action')),
      metaLine: pubFirst.querySelector('.mds-order-row-meta-line')?.textContent ?? '',
      hasMore: !!pubFirst.querySelector('.mds-order-row-more'),
    } : null,
    vendorAtBottom: !!(vendor && lastGroup &&
      (lastGroup.compareDocumentPosition(vendor) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0),
    vendorRows: vendor ? vendor.querySelectorAll('.mds-object-row').length : 0,
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
})()"""


def serve_dist(dist):
    serve_root = Path(tempfile.mkdtemp(prefix="probe-mine-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(Path(dist).resolve(), link)
    server = LocalServer(serve_root)
    return server, server.start()


def run_engine(engine, base):
    out = {}
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780},
                            device_scale_factor=2, has_touch=True, is_mobile=True)
        page.goto(f"{base}/micro-ui-design-system/", wait_until="load")
        page.evaluate(
            "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
            " for (const r of regs) await r.unregister();"
            " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
        time.sleep(0.8)
        # المورد ← تبويب «إعلاناتي».
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("مخبز الأصيل للجملة")').first.tap()
        time.sleep(1.4)
        page.locator('.mds-tab-bar button:has-text("إعلاناتي")').first.tap()
        time.sleep(1.6)
        shot_meta = {}
        for font in (100, 200):
            if font == 200:
                # الخط بلا إعادة تحميل: fontSize على الجذر مباشرة — ومعه
                # data-sim-font كما تضبطه هوية المحاكاة (قواعد 200%).
                page.evaluate(
                    "() => { document.documentElement.style.fontSize = '200%';"
                    " document.documentElement.setAttribute('data-sim-font', '200'); }")
                time.sleep(0.8)
            m = page.evaluate(MEASURE)
            png = page.screenshot(full_page=True)
            name = OUT_DIR / f"mine-r2-{MODE}-{engine}-f{font}-360.png"
            name.write_bytes(png)
            shot_meta[f"f{font}"] = hashlib.md5(png).hexdigest()
            out[f"f{font}"] = m
        out["md5"] = {"f100": shot_meta["f100"], "f200": shot_meta["f200"],
                      "differ": shot_meta["f100"] != shot_meta["f200"]}
    return out


def judge(engine, rows):
    bad = []
    for font in (100, 200):
        m = rows[f"f{font}"]
        tag = f"{engine}/f{font}"
        if m["screen"] != "myListings":
            bad.append(f"{tag}/الشاشة={m['screen']}")
            continue
        expect_font = "16px" if font == 100 else "32px"
        if m["rootFont"] != expect_font:
            bad.append(f"{tag}/خط-الجذر={m['rootFont']}")
        if m["h1Tag"] is not True or m["h1"] != "إعلاناتي":
            bad.append(f"{tag}/h1={m['h1']}")
        if m["overflowX"] > 0:
            bad.append(f"{tag}/فيض-أفقي={m['overflowX']}")
        if m["groupsN"] != 5:
            bad.append(f"{tag}/مجموعات={m['groupsN']}")
        if font == 100:
            want = ["تحتاج إجراء (4):4", "قيد المراجعة (1):1", "منشورة (4):4", "موقوفة (2):2", "مسودات (1):1"]
            if m["groups"] != want:
                bad.append(f"{tag}/عناوين-المجموعات={m['groups']}")
            if not m["addInBar"]:
                bad.append(f"{tag}/زر-الإضافة-ليس-في-الشريط")
            if m["statsCells"] and ("1,554" not in " ".join(m["statsCells"])):
                bad.append(f"{tag}/فاصل-الآلاف={m['statsCells']}")
            if m["statsCols"] != 3:
                bad.append(f"{tag}/خلايا-الإحصاءات-أعمدة={m['statsCols']}")
            r = m["row"] or {}
            if not r.get("badgeInline"):
                bad.append(f"{tag}/الشارة-ليست-في-سطر-السعر")
            if not r.get("hasAction") or not r.get("hasMore") or not r.get("actionInTextCol"):
                bad.append(f"{tag}/سطر-الفعل-داخل-عمود-النص")
            if r.get("thumb") and not (abs(r["thumb"]["w"] - 56) <= 1 and abs(r["thumb"]["h"] - 56) <= 1):
                bad.append(f"{tag}/الصورة-المصغرة={r['thumb']}")
            if r.get("thumb") and r["thumb"]["radius"] != "10px":
                bad.append(f"{tag}/استدارة-الصورة={r['thumb']['radius']}")
            if r.get("priceTypography") and not (r["priceTypography"]["size"] == "14px" and r["priceTypography"]["weight"] == "500"):
                bad.append(f"{tag}/خط-السعر={r['priceTypography']}")
            if r.get("metaNoReasonWord") is not True:
                bad.append(f"{tag}/كلمة-السبب-باقية")
            if r.get("noListingId") is not True:
                bad.append(f"{tag}/رقم-الإعلان-في-الصف")
            p = m["published"] or {}
            if p.get("noAction") is not True:
                bad.append(f"{tag}/زر-في-صف-منشور")
            if "مشاهدة" not in (p.get("metaLine") or ""):
                bad.append(f"{tag}/سطر-مشاهدات={p.get('metaLine')}")
            if m.get("vendorAtBottom") is not True or m.get("vendorRows") != 2:
                bad.append(f"{tag}/حسابك-كمورد-الأسفل={m.get('vendorRows')}")
        else:
            # §5 خط 200%: الإحصاءات ثلاثة صفوف، والصورة فوق النص، والزر
            # بعرض الصف.
            if m["statsCols"] != 1:
                bad.append(f"{tag}/الإحصاءات-صفوف={m['statsCols']}")
            r = m["row"] or {}
            if r.get("contentDirection") != "column":
                bad.append(f"{tag}/الصف-عمودي={r.get('contentDirection')}")
            if r.get("actionW") is not None and r["actionW"] < 200:
                bad.append(f"{tag}/عرض-الزر={r['actionW']}")
    if rows["md5"]["differ"] is not True:
        bad.append(f"{engine}/md5-متطابقة")
    return bad


def main():
    server, base = serve_dist(DIST)
    report = {}
    try:
        for engine in ("chromium", "webkit"):
            rows = run_engine(engine, base)
            # «قبل» = بناء ما قبل §5: لقطات ومقاييس توثيقية فقط — الحكم
            # للبنية الجديدة وحدها (البنية القديمة تفشلها بطلب).
            rows["failures"] = [] if MODE == "قبل" else judge(engine, rows)
            report[engine] = rows
        report["mode"] = MODE
        ok = all(not r["failures"] for r in [report["chromium"], report["webkit"]])
        report["pass"] = ok
        out_json = REPO / "reports" / "review-phone" / ("probe-mine-groups.json" if MODE == "بعد" else "probe-mine-groups-before.json")
        out_json.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
        print(json.dumps({"pass": ok,
                          "chromium": report["chromium"]["failures"],
                          "webkit": report["webkit"]["failures"]},
                         ensure_ascii=False))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
