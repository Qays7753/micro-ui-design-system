#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-100b-geometry.py — DIAGNOSIS #100 step 2: the ask-compose bubble
(DIV.mds-ask-user-message, pos=static) covers i=727's center in the
bisect. Is this a REAL layout overlap (two sections sharing pixels) or an
optical scroll artifact? Measures, after the gate's exact scroll to 727:

  * 727's own rect and its section (ask-panel);
  * the covering bubble's rect and its section (ask-compose);
  * the VERTICAL GAP between ask-panel's section bottom and ask-compose's
    section top — the two sections' document-space extents;
  * every elementFromPoint hit straight down 727's center column, with each
    hit's section id — the exact stack of pixels at that x.

If the bubble's rect and 727's rect intersect in document space, the
layout truly stacks two sections over each other (a lab page bug); if
they only coincide at THIS scroll position via scrollIntoView, the
bubble is still a plain flow element ABOVE the button in the same
column — which cannot happen in a sane flow layout unless something
transformed it (the entry animation's translateY? a sticky?)."""
import sys
from pathlib import Path

sys.path.insert(0, 'tools/ds-gates')
import importlib.util

spec = importlib.util.spec_from_file_location('dsg', 'tools/ds-gates/ds-states.py')
dsg = importlib.util.module_from_spec(spec)
sys.modules['dsg'] = dsg
spec.loader.exec_module(dsg)

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

BASE_JS = dsg.BASE_JS
CENTER_JS = dsg.CENTER_JS

GEOM_JS = """
() => {
  const out = { btn: null, cover: null, sections: {}, column: [] };
  const btn = document.querySelector('[data-ds-state-probe="727"]')
    || [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label')||'') === 'أغلق Ask Micro');
  if (!btn) return { error: 'no-727' };
  const r = btn.getBoundingClientRect();
  out.btn = { top: r.top, bottom: r.bottom, x: r.x, w: r.width, h: r.height,
              sec: (btn.closest('section[id]') || {}).id,
              stage: btn.closest('.lab-sheet-stage') ? 'sheet-stage' : '-' };
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const t = document.elementFromPoint(cx, cy);
  if (t && !(t === btn || btn.contains(t) || t.contains(btn))) {
    const tr = t.getBoundingClientRect();
    const cs = getComputedStyle(t);
    out.cover = { tag: t.tagName, cls: String(t.className).slice(0, 60),
                  top: tr.top, bottom: tr.bottom, x: tr.x, w: tr.width,
                  pos: cs.position, transform: cs.transform,
                  anim: cs.animationName + ' ' + cs.animationPlayState,
                  sec: (t.closest('section[id]') || {}).id };
  }
  for (const id of ['ask-panel', 'ask-compose']) {
    const s = document.getElementById(id);
    if (s) {
      const sr = s.getBoundingClientRect();
      out.sections[id] = { top: sr.top, bottom: sr.bottom, h: sr.height,
                           docTop: sr.top + window.scrollY, docBottom: sr.bottom + window.scrollY };
    }
  }
  // the pixel column straight down 727's center: who owns each y?
  for (let y = Math.max(0, r.top - 24); y < Math.min(window.innerHeight, r.bottom + 24); y += 4) {
    const hit = document.elementFromPoint(cx, y);
    if (!hit) continue;
    const sec = (hit.closest('section[id]') || {}).id || '-';
    const cls = String(hit.className).slice(0, 40);
    const key = hit.tagName + '.' + cls + '@' + sec;
    const last = out.column[out.column.length - 1];
    if (!last || last.key !== key) out.column.push({ key, y: Math.round(y) });
  }
  out.scrollY = window.scrollY;
  out.vh = window.innerHeight;
  return out;
}
"""

server = LocalServer(Path('previews/ds-lab'))
url = server.start() + "/standalone.html?view=catalog"
try:
    with browser_session('chromium') as s:
        page = s._browser.new_context(viewport={"width": 360, "height": 780},
                                      device_scale_factor=3).new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(150)
        # FIRST: replay the gate's presses over [605:620] — the leak's
        # trigger window — then measure the exact geometry.
        elements = page.evaluate(BASE_JS)
        # dump the four «أغلق Ask Micro» buttons' document geometry FIRST
        dump = page.evaluate("""() => {
          const out = [];
          document.querySelectorAll('button').forEach((b, i) => {
            if ((b.getAttribute('aria-label')||'') !== 'أغلق Ask Micro') return;
            const r = b.getBoundingClientRect();
            out.push({ i, top: Math.round(r.top), inView: r.top >= 0 && r.bottom <= window.innerHeight,
              stage: b.closest('.lab-sheet-stage') ? 'sheet-stage' : '-',
              sec: (b.closest('section[id]')||{}).id,
              screen: !!b.closest('.mds-ask-panel-sheet--screen') });
          });
          return out;
        }""")
        for d in dump:
            print('ASKBTN', d)
        stages = page.evaluate("""() => {
          const sec = document.getElementById('ask-panel');
          return [...sec.querySelectorAll('.lab-sheet-stage')].map((st, k) => {
            const r = st.getBoundingClientRect();
            const sheet = st.querySelector('.mds-sheet');
            const sr = sheet ? sheet.getBoundingClientRect() : null;
            return { k, stageTop: Math.round(r.top + window.scrollY), stageBottom: Math.round(r.bottom + window.scrollY),
                     sheetTop: sr ? Math.round(sr.top + window.scrollY) : null,
                     sheetBottom: sr ? Math.round(sr.bottom + window.scrollY) : null,
                     overflow: getComputedStyle(st).overflow, height: Math.round(r.height) };
          });
        }""")
        for st in stages:
            print('STAGE', st)
        ISOLATE_JS = dsg.ISOLATE_JS
        CLEANUP_JS = dsg.CLEANUP_JS
        OVERLAYS_JS = dsg.OVERLAYS_JS
        for el in elements[605:620]:
            arg = {"i": el["i"], "path": el["path"], "text": el["text"], "sec": el["sec"], "tag": el["tag"]}
            center = page.evaluate(CENTER_JS, arg)
            if center is None:
                continue
            page.mouse.move(center["x"], center["y"])
            page.mouse.down()
            for ms in (70, 80, 110):
                page.wait_for_timeout(ms)
            page.mouse.up()
            page.wait_for_timeout(120)
            page.evaluate(ISOLATE_JS)
            page.evaluate(CLEANUP_JS)
            print("pressed i=%d %r overlays=%d" % (el["i"], el["text"][:20], len(page.evaluate(OVERLAYS_JS))))
        # scroller diff: which ancestor of 727 holds a scroll offset?
        SCROLL_JS = """() => {
          const el = document.querySelector('[data-ds-state-probe="727"]')
            || [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label')||'') === 'أغلق Ask Micro');
          if (!el) return ['no-727'];
          const out = [];
          for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
            const scrollable = n.scrollHeight > n.clientHeight + 2 || n.scrollTop !== 0;
            if (scrollable) out.push({
              cls: String(n.className).slice(0, 44),
              tag: n.tagName,
              scrollTop: n.scrollTop, scrollHeight: n.scrollHeight, clientH: n.clientHeight,
              overflow: getComputedStyle(n).overflowY,
              rectTop: Math.round(n.getBoundingClientRect().top) });
          }
          return out;
        }"""
        # compare the four stages' content vs box heights (who overflows?)
        ovf = page.evaluate("""() => {
          const sec = document.getElementById('ask-panel');
          return [...sec.querySelectorAll('.lab-sheet-stage')].map((st, k) => {
            const sheet = st.querySelector('.mds-sheet');
            return { k, clientH: st.clientHeight, scrollH: st.scrollHeight,
                     sheetClientH: sheet ? sheet.clientHeight : null, sheetScrollH: sheet ? sheet.scrollHeight : null };
          });
        }""")
        for o in ovf:
            print('OVF', o)
        # stage 3's children: how many sheets live inside it?
        kids = page.evaluate("""() => {
          const sec = document.getElementById('ask-panel');
          const st = sec.querySelectorAll('.lab-sheet-stage')[3];
          return [...st.children].map((c) => {
            const r = c.getBoundingClientRect();
            return { cls: String(c.className).slice(0, 50), h: Math.round(r.height), top: Math.round(r.top + window.scrollY) };
          });
        }""")
        for k in kids:
            print('KID3', k)
        print('SCROLLERS-BEFORE', page.evaluate(SCROLL_JS))
        page.evaluate(CENTER_JS, {"i": 727, "path": None, "text": None, "sec": None, "tag": None})
        page.wait_for_timeout(300)
        print('SCROLLERS-AFTER ', page.evaluate(SCROLL_JS))
        # list elements 713..730 (names + sections) for the record
        elements0 = page.evaluate(BASE_JS)
        for e in elements0[713:731]:
            print('EL', e['i'], repr(e['text'][:30]), e['sec'])
        # THE decisive replay: press 727 like the gate, wait out the exit
        # motion, then ask: is 727 (the fresh twin) still covered, and is
        # the closing class stuck?
        page.evaluate(CENTER_JS, {"i": 727, "path": None, "text": None, "sec": None, "tag": None})
        page.wait_for_timeout(250)
        c = page.evaluate("""() => {
          const el = document.querySelector('[data-ds-state-probe="727"]');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        }""")
        page.mouse.move(c['x'], c['y'])
        page.mouse.down()
        for ms in (70, 80, 110):
            page.wait_for_timeout(ms)
        page.mouse.up()
        page.wait_for_timeout(900)  # past the sheet's exit duration
        stuck = page.evaluate("""() => {
          const sec = document.getElementById('ask-panel');
          const st = sec.querySelectorAll('.lab-sheet-stage')[3];
          const sheet = st.querySelector('.mds-sheet');
          const fresh = [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label')||'') === 'أغلق Ask Micro' && b.getClientRects().length);
          const cs = fresh ? getComputedStyle(fresh) : null;
          const cover = fresh ? (() => {
            const r = fresh.getBoundingClientRect();
            const t = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2);
            return t === fresh || fresh.contains(t) ? 'self' : (t ? t.tagName + '.' + String(t.className).slice(0,40) : 'null');
          })() : 'no-fresh';
          return { sheetCls: String(sheet.className), stScrollH: st.scrollHeight, stClientH: st.clientHeight,
                   freshTop: fresh ? Math.round(fresh.getBoundingClientRect().top) : null,
                   freshDocY: fresh ? Math.round(fresh.getBoundingClientRect().top + window.scrollY) : null,
                   cover: cover };
        }""")
        print('AFTER-PRESS-727', stuck)
        # check ALL FOUR close buttons the gate's way: CENTER_JS + cover
        for bi in (713, 719, 722, 727):
            page.evaluate(CENTER_JS, {"i": bi, "path": None, "text": None, "sec": None, "tag": None})
            page.wait_for_timeout(250)
            info = page.evaluate("""(bi) => {
              const el = document.querySelector('[data-ds-state-probe="' + bi + '"]');
              if (!el) return 'no-node';
              const r = el.getBoundingClientRect();
              const cx = r.x + r.width/2, cy = r.y + r.height/2;
              const t = document.elementFromPoint(cx, cy);
              const same = t && (t === el || el.contains(t) || t.contains(el));
              const sec = t ? ((t.closest('section[id]')||{}).id || '-') : '-';
              return 'btn=' + bi + ' top=' + Math.round(r.top)
                + ' docY=' + Math.round(r.top + window.scrollY)
                + ' cover=' + (same ? 'self' : (t ? t.tagName + '.' + String(t.className).slice(0,36) + '@' + sec : 'null'));
            }""", bi)
            print('CENTERED', info)
        # scroll to 727 exactly like the gate (final measure as before)
        page.evaluate(CENTER_JS, {"i": 727, "path": None, "text": None, "sec": None, "tag": None})
        page.wait_for_timeout(300)
        g = page.evaluate(GEOM_JS)
        print("BTN   :", g.get("btn"))
        print("COVER :", g.get("cover"))
        print("SECTS :", g.get("sections"))
        print("scrollY:", g.get("scrollY"), "vh:", g.get("vh"))
        for c in g.get("column", []):
            print("COL  y=%d %s" % (c["y"], c["key"]))
finally:
    server.stop()
