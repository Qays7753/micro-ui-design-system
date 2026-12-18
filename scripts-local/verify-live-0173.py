#!/usr/bin/env python3
"""verify-live-0173.py — التحقق الحي بعد نشر 0.17.3: الرقم «0.17.3 · 19/12/2026»،
شاشة كل دور تفتح (المالك today والسائق driverOrders والمراجع review والمورد
market والزائر market)، وصفر أخطاء كونسول — ثم أفحاص هذه النسخة:
(1) العدسة ظاهرة في مربع البحث (R2-S1 — الوكيل الأول)،
(2) التقويم يطوي إلى صف أسبوع بالسحب لأعلى ويعود بالسحب لأسفل (القرار 73أ)،
(3) سعر «شرنك تغليف — رول 500 م» يظهر 18.900 د لا مضروباً بألف (R4-49)،
(4) الزائر يرى التصفح أولاً (البحث والأقسام) وأفعال البائع تحت «أحدث
    الإعلانات» (R4-44)."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session  # noqa: E402

URL = "https://qays7753.github.io/micro-ui-design-system/"

# علامة شاشة الدور الأولى بعد الدخول (تبويب أو عنوان يعرفه كل دور).
ROLE_MARKER = {
    "owner": "مشروعي الآن",
    "driver": "الطلبات",
    "reviewer": "المراجعة",
    "supplier": "السوق",
    "guest": "",
}

errors = []
with browser_session("chromium") as session:
    page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL, wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="load")
    page.wait_for_timeout(1500)

    version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || document.body.textContent.match(/0\\.\\d+\\.\\d+[^·]*·[^\\s]+/)?.[0] || 'NOT_FOUND'")
    print("LIVE_VERSION:", version)

    for role in ("owner", "driver", "reviewer", "supplier", "guest"):
        dsc.enter_role(page, role, 100)
        page.wait_for_timeout(700)
        marker = page.evaluate(
            """(m) => {
              const tabs = [...document.querySelectorAll('[role=tab]')].map(t => t.textContent.trim());
              const h = document.querySelector('.sim-screen__body h1, .sim-screen__body h2');
              return { tabs, head: h ? h.textContent.trim() : null,
                       screen: Boolean(document.querySelector('[data-sim-screen]')) };
            }""", ROLE_MARKER[role])
        joined = " | ".join(marker["tabs"] or []) + " | " + (marker["head"] or "")
        ok = marker["screen"] and (not ROLE_MARKER[role] or ROLE_MARKER[role] in joined)
        print(f"ROLE {role}: screen={marker['screen']} tabs={marker['tabs'][:6]} head={marker['head']} opens_ok={ok}")

    # ── (1) العدسة ظاهرة في مربع البحث (R2-S1) — على شاشة المالك الأولى ──
    dsc.enter_role(page, "owner", 100)
    page.wait_for_timeout(800)
    lens = page.evaluate(
        """() => {
          const box = document.querySelector('.mds-context-bar-box');
          if (!box) return { found: false };
          const svg = box.querySelector('svg');
          const hidden = box.classList.contains('mds-context-bar-box--icon-hidden');
          const r = svg ? svg.getBoundingClientRect() : null;
          return { found: true, hasSvg: Boolean(svg), hidden,
                   visible: Boolean(r && r.width > 0 && r.height > 0) };
        }""")
    lens_ok = lens["found"] and lens["hasSvg"] and (not lens["hidden"]) and lens["visible"]
    print("SEARCH_LENS:", lens, "— العدسة ظاهرة " + ("محققة" if lens_ok else "غير محققة!"))

    # ── (2) التقويم يطوي للأسبوع بالسحب لأعلى ويعود بالسحب لأسفل (القرار 73أ) ──
    # التقويم في تبويب «الطلبات» (شاشة المالك الأولى هي «مشروعي الآن»).
    dsc.tap(page, '[role="tab"]:has-text("الطلبات")', "تبويب الطلبات (التقويم)")
    page.wait_for_timeout(1200)
    grid_before = page.evaluate(
        "() => { const g = document.querySelector('.sim-month-strip.mds-month-grid');"
        " return { rows: g ? g.querySelectorAll('.mds-month-week').length : -1,"
        " collapsed: g ? g.classList.contains('mds-month-grid--collapsed') : null }; }")
    strip = page.locator(".sim-month-strip").first
    bb = strip.bounding_box()
    if bb:
        cx, cy = bb["x"] + bb["width"] / 2, bb["y"] + min(bb["height"] / 2, 120)
        # قذفة لأعلى: لمس سريع (dt ≤ 500 وdy ≥ 32)
        page.touchscreen.tap(cx, cy)
        page.wait_for_timeout(300)
        up = page.evaluate("""([x, y]) => { const t = new Touch({identifier: 1, target: document.elementFromPoint(x, y), clientX: x, clientY: y}); document.elementFromPoint(x, y).dispatchEvent(new TouchEvent('touchstart', {touches: [t], changedTouches: [t], bubbles: true})); return true; }""", [cx, cy])
        # سلسلة pointer: down ثم move لأعلى 90px في أقل من 500ms ثم up
        page.evaluate("""([x, y]) => {
            const el = document.elementFromPoint(x, y) || document.body;
            const fire = (type, py, id) => {
              el.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: py, bubbles: true, cancelable: true}));
            };
            fire('pointerdown', y, 9);
            const steps = 8, dy = 90 / steps;
            for (let i = 1; i <= steps; i++) { fire('pointermove', y - dy * i, 9); }
            fire('pointerup', y - 90, 9);
            return true;
        }""", [cx, cy])
        page.wait_for_timeout(900)
    grid_after_up = page.evaluate(
        "() => { const g = document.querySelector('.sim-month-strip.mds-month-grid');"
        " return { rows: g ? g.querySelectorAll('.mds-month-week').length : -1,"
        " collapsed: g ? g.classList.contains('mds-month-grid--collapsed') : null }; }")
    cal_up_ok = grid_after_up["collapsed"] is True
    # قذفة لأسفل تعيد الشهر
    page.evaluate("""([x, y]) => {
        const el = document.elementFromPoint(x, y) || document.body;
        const fire = (type, py, id) => {
          el.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: py, bubbles: true, cancelable: true}));
        };
        fire('pointerdown', y, 11);
        const steps = 8, dy = 90 / steps;
        for (let i = 1; i <= steps; i++) { fire('pointermove', y + dy * i, 11); }
        fire('pointerup', y + 90, 11);
        return true;
    }""", [cx, cy])
    page.wait_for_timeout(900)
    grid_after_down = page.evaluate(
        "() => { const g = document.querySelector('.sim-month-strip.mds-month-grid');"
        " return { rows: g ? g.querySelectorAll('.mds-month-week').length : -1,"
        " collapsed: g ? g.classList.contains('mds-month-grid--collapsed') : null }; }")
    cal_down_ok = grid_after_down["collapsed"] is False and grid_after_down["rows"] >= 4
    print("CALENDAR_COLLAPSE: before=", grid_before, " after_up=", grid_after_up,
          " after_down=", grid_after_down,
          "— طي السحب " + ("محقق" if cal_up_ok else "غير محقق!"),
          "— عودة الشهر " + ("محققة" if cal_down_ok else "غير محققة!"))

    # ── (3) سعر «شرنك تغليف — رول 500 م» بالدينار الصحيح (R4-49) ──
    dsc.tap(page, '[role="tab"]:has-text("السوق")', "سوق المالك")
    page.wait_for_timeout(1200)
    roll = page.evaluate(
        """() => {
          const cards = [...document.querySelectorAll('.mds-listing-card, [class*=listing]')];
          const hit = cards.find(c => (c.textContent || '').includes('شرنك تغليف'));
          if (!hit) {
            const all = [...document.querySelectorAll('article, section, div')].find(d => (d.textContent || '').includes('شرنك تغليف') && (d.textContent || '').length < 400);
            return all ? { text: all.textContent.trim().slice(0, 200) } : { found: false };
          }
          return { found: true, text: hit.textContent.trim().slice(0, 200) };
        }""")
    roll_ok = roll.get("found") or "text" in roll
    price_ok = "18.900" in roll.get("text", "") and "18,900" not in roll.get("text", "")
    print("ROLL_PRICE:", roll, "— السعر الصحيح 18.900 د " + ("محقق" if price_ok else "غير محقق!"))

    # ── (4) الزائر يرى التصفح أولاً (R4-44) ──
    page.evaluate("() => { try { localStorage.clear(); } catch {} }")
    dsc.enter_role(page, "guest", 100)
    page.wait_for_timeout(1200)
    guest = page.evaluate(
        """() => {
          const t = document.body.innerText || '';
          // الزائر: SearchField أول الجسم (القرار 40) لا مربع شريط.
          const search = Boolean(document.querySelector('[data-ds-check="search-field"]'));
          const sections = t.includes('الأقسام');
          const latest = t.includes('أحدث الإعلانات');
          const addBtn = [...document.querySelectorAll('button')].some(b => (b.textContent || '').includes('أضف إعلاناً'));
          // القرار 73ب: التصفح (البحث والأقسام والإعلانات) قبل أفعال البائع —
          // موضع الحقل قبل «أحدث الإعلانات»، وموضع «أضف إعلاناً» بعده.
          const sf = document.querySelector('[data-ds-check="search-field"]');
          const posSearch = sf ? sf.getBoundingClientRect().top : -1;
          const posLatest = t.indexOf('أحدث الإعلانات');
          const latestEl = [...document.querySelectorAll('h2,h3,section,div')].find(e => (e.textContent || '') === 'أحدث الإعلانات');
          const posLatestTop = latestEl ? latestEl.getBoundingClientRect().top : -1;
          const addEl = [...document.querySelectorAll('button')].find(b => (b.textContent || '').includes('أضف إعلاناً'));
          const posAdd = addEl ? addEl.getBoundingClientRect().top : -1;
          const browseFirst = posSearch >= 0 && posLatestTop > posSearch && (posAdd < 0 || posAdd > posLatestTop);
          return { search, sections, latest, addBtn,
                   posSearch: Math.round(posSearch), posLatest: Math.round(posLatestTop), posAdd: Math.round(posAdd),
                   browseFirst };
        }""")
    guest_ok = guest["search"] and guest["sections"] and guest["browseFirst"]
    print("GUEST_BROWSE_FIRST:", guest, "— التصفح أولاً " + ("محقق" if guest_ok else "غير محقق!"))

    print("CONSOLE_ERRORS:", len(errors))
    for e in errors[:5]:
        print("  ERR:", e[:150])
