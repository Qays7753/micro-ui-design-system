#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-94-context-search.py — DIAGNOSIS #94: does the lab's ContextBar
search specimen (context-bar-search) stay open over the ask-panel close
buttons after a real user-press opened it, and does the component's own
Escape path (window keydown while expanded) close it at all?

Answers three questions with the gate's own machinery:
1. Does a press on the search tile expand the bar (--searching, and does
   it cover the ask-panel close buttons in the SAME viewport)?
2. Does window Escape close it (the component's K1.3 exit path)?
3. Does the gate's ISOLATION (press-then-isolate) leave it closed before
   the next press?
"""
import sys
from pathlib import Path

sys.path.insert(0, 'tools/ds-gates')
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STEPS = """
async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const out = [];
  const findSearchTile = () => {
    const stage = document.querySelector('[data-ds-check="context-bar-search"]');
    if (!stage) return null;
    return stage.querySelector('.mds-context-bar-box');
  };
  const closeBtn = () => {
    const btns = [...document.querySelectorAll('button')];
    return btns.find((b) => (b.getAttribute('aria-label') || '') === 'أغلق Ask Micro');
  };
  // 1) expand via a real press on the search tile
  const tile = findSearchTile();
  if (!tile) { out.push('no-search-tile'); return out; }
  out.push('found-tile=' + String(!!tile));
  return out;
  // 2) does the expanded bar cover an ask close button (if any visible)?
  const cb = document.querySelector('.mds-context-bar--searching');
  if (cb) {
    const r = cb.getBoundingClientRect();
    out.push('searching-rect=' + Math.round(r.top) + '..' + Math.round(r.bottom));
    const b = closeBtn();
    if (b && b.getClientRects().length) {
      const br = b.getBoundingClientRect();
      const top = document.elementFromPoint(br.x + br.width / 2, br.y + br.height / 2);
      out.push('cover-at-close-btn=' + (top ? top.tagName + '.' + String(top.className).slice(0, 40) : 'null'));
    } else {
      out.push('no-visible-close-btn (the ask section is elsewhere on the long page)');
    }
  }
  // 3) the component's own Escape path
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await sleep(600);
  out.push('after-escape searching=' + String(document.querySelectorAll('.mds-context-bar--searching').length));
  return out;
}
"""

server = LocalServer(Path('previews/ds-lab'))
url = server.start() + "/standalone.html?view=catalog"
try:
    with browser_session('chromium') as s:
        page = s._browser.new_context(viewport={"width": 360, "height": 780}).new_page()
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        # locate the tile with JS, then press it with a REAL mouse press
        box = page.evaluate("""() => {
          const stage = document.querySelector('[data-ds-check="context-bar-search"]');
          const tile = stage && stage.querySelector('.mds-context-bar-box');
          if (!tile) return null;
          tile.scrollIntoView({ block: 'center' });
          return tile.getBoundingClientRect().toJSON();
        }""")
        print('CHROMIUM: tile-found=', bool(box))
        if box:
            cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
            page.mouse.move(cx, cy)
            page.mouse.down()
            page.wait_for_timeout(120)
            page.mouse.up()
            page.wait_for_timeout(700)
            print('CHROMIUM: after-press searching=', page.evaluate(
                "() => document.querySelectorAll('.mds-context-bar--searching').length"))
            # does it cover the ask close buttons?
            print('CHROMIUM:', page.evaluate("""() => {
              const cb = document.querySelector('.mds-context-bar--searching');
              if (!cb) return 'no-searching';
              const r = cb.getBoundingClientRect();
              const b = [...document.querySelectorAll('button')].find((x) => (x.getAttribute('aria-label')||'') === 'أغلق Ask Micro' && x.getClientRects().length);
              if (!b) return 'searching-rect=' + Math.round(r.top) + '..' + Math.round(r.bottom) + ' no-close-visible';
              const br = b.getBoundingClientRect();
              const top = document.elementFromPoint(br.x + br.width/2, br.y + br.height/2);
              return 'cover=' + (top ? top.tagName + '.' + String(top.className).slice(0,44) : 'null');
            }"""))
            # ALSO: the m09-detail compose screen carries its OWN sub
            # ContextBar — a press on ITS search tile (a probed element
            # before ask in the same round) may leave it open. Try it.
            m09box = page.evaluate("""() => {
              const stage = document.querySelector('[data-ds-check="m09-detail"]');
              if (!stage) return null;
              const tile = stage.querySelector('.mds-context-bar-box');
              if (!tile) return null;
              tile.scrollIntoView({ block: 'center' });
              return tile.getBoundingClientRect().toJSON();
            }""")
            if m09box:
                cx2, cy2 = m09box['x'] + m09box['width'] / 2, m09box['y'] + m09box['height'] / 2
                page.mouse.move(cx2, cy2)
                page.mouse.down(); page.wait_for_timeout(120); page.mouse.up()
                page.wait_for_timeout(700)
                print('CHROMIUM: m09-after-press searching=',
                      page.evaluate("() => document.querySelectorAll('.mds-context-bar--searching').length"))
            # THE gate's exact scenario: with the search still open, scroll
            # the ask section's close button into view (the gate scrolls to
            # each element) and ask elementFromPoint at its center.
            tgt = page.evaluate("""() => {
              const b = [...document.querySelectorAll('button')].find((x) => (x.getAttribute('aria-label')||'') === 'أغلق Ask Micro');
              if (!b) return null;
              b.scrollIntoView({ block: 'center' });
              return b.getBoundingClientRect().toJSON();
            }""")
            page.wait_for_timeout(400)
            if tgt:
                print('CHROMIUM: close-btn-rect=', round(tgt['top']), round(tgt['bottom']))
                print('CHROMIUM: cover-after-scroll=', page.evaluate("""() => {
                  const b = [...document.querySelectorAll('button')].find((x) => (x.getAttribute('aria-label')||'') === 'أغلق Ask Micro' && x.getClientRects().length);
                  if (!b) return 'gone';
                  const br = b.getBoundingClientRect();
                  const top = document.elementFromPoint(br.x + br.width/2, br.y + br.height/2);
                  if (!top) return 'null-top';
                  const tr = top.getBoundingClientRect();
                  return top.tagName + '.' + String(top.className).slice(0,44) + ' rect=' + Math.round(tr.top) + ',' + Math.round(tr.bottom);
                }"""))
            # the component's own Escape path
            page.evaluate("() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))")
            page.wait_for_timeout(700)
            print('CHROMIUM: after-escape searching=', page.evaluate(
                "() => document.querySelectorAll('.mds-context-bar--searching').length"))
finally:
    server.stop()
