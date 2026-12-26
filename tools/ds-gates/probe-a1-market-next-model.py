#!/usr/bin/env python3
"""probe-a1-market-next-model.py — the market 2.0 screens (behind the flag,
opened in a LOCAL build only) measured against design-kit/13-market's own
screens (S01/S03/S04/S05/S06): the home (tool row, the 8 drawn tiles 4×2,
«شاهدتها مؤخرا» without the white card, seller line), the section page
(«التغليف» short title, the cells row, the result line, the spacings), and
the S06 counts sheet (checkbox rows + «امسح» + «اعرض N إعلانات»).

Serves ds/sim/dist (vite build) over http like the toggle probe. The model
numbers ride each measurement as `model` (PIL-measured from the 2x screens
+ MICRO-MARKET-2.0's own tables).

Usage: uv run python tools/ds-gates/probe-a1-market-next-model.py [360|320|390]
"""
import functools
import glob
import http.server
import json
import os
import socketserver
import sys
import threading
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SIM_DIST = REPO / 'ds' / 'sim' / 'dist'
OUT = REPO / 'logs' / 'probe-a1-market-next'
PORT = 8841

WIDTH = int(sys.argv[1]) if len(sys.argv) > 1 else 360

# The model's own numbers (S01/S05 PIL at 360, S04 at 320; §1.4/§1.5/§2.1/§2.4)
M = {
    'toolRow_h': 56,
    'tile_h': 96, 'tile_gap': 8, 'tile_pitch': 84, 'tile_margin': 16,
    'art_44': 44, 'word13': 13, 'word_line18': 18,
    'art_40': 40, 'word12': 12,
    'recent_img': 104, 'recent_gap': 8,
    'cells_h': 56, 'cells_gap_topbar': 16,
    'sheet_rows_h': 56,
}


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def translate_path(self, path):
            if path.startswith('/micro-ui-design-system/'):
                path = path[len('/micro-ui-design-system'):]
            return super().translate_path(path)

    handler = functools.partial(Quiet, directory=str(SIM_DIST))
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', PORT), handler)
    srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


MEASURE_HOME = """
() => {
  const out = {};
  const tool = document.querySelector('.sim-next-toolrow');
  if (tool) { const r = tool.getBoundingClientRect(); out.toolRow = { y: Math.round(r.y), h: Math.round(r.height) }; }
  const grid = document.querySelector('.mds-quick-actions-grid--art-home');
  if (grid) {
    const track = grid.querySelector('.mds-quick-actions-grid-track');
    const tiles = [...grid.querySelectorAll('.mds-quick-actions-tile--art')];
    out.grid = {
      columns: getComputedStyle(track).gridTemplateColumns,
      n: tiles.length,
      tile: tiles.length ? (() => { const r = tiles[0].getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x) }; })() : null,
      row2Top: tiles.length > 4 ? Math.round(tiles[4].getBoundingClientRect().y) : null,
      row1Top: tiles.length ? Math.round(tiles[0].getBoundingClientRect().y) : null,
      art: (() => { const a = tiles[0]?.querySelector('.mds-quick-actions-tile-art svg'); if (!a) return null; const r = a.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; })(),
      word: (() => { const l = tiles[0]?.querySelector('.mds-quick-actions-tile-label--art'); if (!l) return null; const cs = getComputedStyle(l); return { font: cs.fontSize, line: cs.lineHeight, weight: cs.fontWeight, oneLine: cs.whiteSpace }; })(),
      gridTop: Math.round(grid.getBoundingClientRect().y),
    };
  }
  const recent = document.querySelector('.sim-next-recent');
  if (recent) {
    const items = [...recent.querySelectorAll('.mds-listing-card--mini')];
    const fig = recent.querySelector('.mds-listing-card-figure');
    const cs = items[0] ? getComputedStyle(items[0]) : null;
    out.recent = {
      n: items.length,
      item: items.length ? (() => { const r = items[0].getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x) }; })() : null,
      gap: items.length > 1 ? Math.round(items[0].getBoundingClientRect().x - (items[1].getBoundingClientRect().x + items[1].getBoundingClientRect().width)) : null,
      bg: cs ? cs.backgroundColor : null,
      pad: cs ? cs.padding : null,
      fig: fig ? (() => { const r = fig.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; })() : null,
      titleY: (() => { const t = recent.querySelector('.mds-listing-card-title'); return t ? Math.round(t.getBoundingClientRect().y) : null; })(),
    };
  }
  const seller = document.querySelector('.sim-next-sellerline');
  out.sellerLine = seller ? { y: Math.round(seller.getBoundingClientRect().y), h: Math.round(seller.getBoundingClientRect().height) } : null;
  const latest = [...document.querySelectorAll('.sim-screen__body .mds-section, .sim-screen__body section')].find((s) => s.textContent.includes('أحدث الإعلانات'));
  out.latest = latest ? { y: Math.round(latest.getBoundingClientRect().y) } : null;
  return out;
}
"""

MEASURE_SECTION = """
() => {
  const out = {};
  const bar = document.querySelector('.sim-next-topbar');
  if (bar) {
    const r = bar.getBoundingClientRect();
    const back = bar.querySelector('.sim-next-topbar__back');
    const title = bar.querySelector('.sim-next-topbar__title');
    out.topbar = {
      y: Math.round(r.y), h: Math.round(r.height),
      back: back ? (() => { const b = back.getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height) }; })() : null,
      title: title ? { text: title.textContent, size: getComputedStyle(title).fontSize, weight: getComputedStyle(title).fontWeight, line: getComputedStyle(title).lineHeight } : null,
    };
  }
  const cellsRow = document.querySelector('[data-market-next-filters] .mds-filter-cells');
  if (cellsRow) {
    const cells = [...cellsRow.querySelectorAll('.mds-filter-cell')];
    const r0 = cells[0].getBoundingClientRect();
    out.cells = {
      n: cells.length,
      y: Math.round(r0.y), h: Math.round(r0.height), w: Math.round(r0.width),
      gap: cells.length > 1 ? Math.round(r0.x - (cells[1].getBoundingClientRect().x + cells[1].getBoundingClientRect().width)) : null,
      firstX: Math.round(r0.x),
      texts: cells.map((c) => c.querySelector('.mds-filter-cell-value')?.textContent ?? ''),
      chosen: cells.map((c) => c.className.includes('--selected')),
    };
  }
  const rl = document.querySelector('.sim-result-line');
  if (rl) {
    const r = rl.getBoundingClientRect();
    const count = rl.querySelector('.sim-result-line__count');
    out.resultLine = {
      y: Math.round(r.y), h: Math.round(r.height),
      count: count ? { text: count.textContent, size: getComputedStyle(count).fontSize, weight: getComputedStyle(count).fontWeight } : null,
      buttons: [...rl.querySelectorAll('button')].map((b) => b.textContent),
    };
  }
  const grid = document.querySelector('[data-sim-screen-body="marketNext-section"] .sim-market-grid2');
  if (grid) {
    const r = grid.getBoundingClientRect();
    out.adsGrid = { y: Math.round(r.y), h: Math.round(r.height) };
    const card = grid.querySelector('.mds-listing-card');
    if (card) { const cr = card.getBoundingClientRect(); out.adsCard = { w: Math.round(cr.width), y: Math.round(cr.y) }; }
  }
  const gaps = {};
  if (out.topbar && out.cells) gaps.topbar_to_cells = out.cells.y - (out.topbar.y + out.topbar.h);
  if (out.cells && out.resultLine) gaps.cells_to_result = out.resultLine.y - (out.cells.y + out.cells.h);
  if (out.resultLine && out.adsGrid) gaps.result_to_ads = out.adsGrid.y - (out.resultLine.y + out.resultLine.h);
  out.gaps = gaps;
  return out;
}
"""

MEASURE_SHEET = """
() => {
  const out = {};
  const panel = document.querySelector('.mds-sheet-panel');
  if (!panel) return { open: false };
  const r = panel.getBoundingClientRect();
  out.sheet = { top: Math.round(r.top), h: Math.round(r.height) };
  const rows = [...panel.querySelectorAll('.mds-checkbox')].map((c) => {
    const rr = c.getBoundingClientRect();
    const label = c.querySelector('.mds-checkbox-label');
    const box = c.querySelector('.mds-checkbox-box, input');
    const count = c.querySelector('.mds-checkbox-count, [class*="count"]');
    return {
      h: Math.round(rr.height),
      text: label ? label.textContent.trim().slice(0, 20) : '',
      box: box ? Math.round(box.getBoundingClientRect().width) : null,
      count: count ? count.textContent.trim() : null,
    };
  });
  out.rows = rows.slice(0, 8);
  const bar = panel.querySelector('[data-ds-check="action-bar"], .mds-action-bar');
  if (bar) {
    const br = bar.getBoundingClientRect();
    out.actionBar = {
      y: Math.round(br.y), h: Math.round(br.height),
      text: bar.textContent.slice(0, 60),
    };
  }
  const buttons = [...panel.querySelectorAll('button')].map((b) => (b.textContent || '').trim()).filter(Boolean);
  out.buttons = buttons.slice(-6);
  return out;
}
"""


def _tap(page, selector=None, role=None, name=None, exact=False):
    """Real touch (usePress needs a genuine touch with coordinates — a
    mouse click rides setPointerCapture and never fires the tile)."""
    if role:
        loc = page.get_by_role(role, name=name, exact=exact)
    else:
        loc = page.locator(selector)
    loc.first.wait_for(state='visible', timeout=8000)
    box = loc.first.bounding_box()
    page.touchscreen.tap(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    srv = serve()
    from playwright.sync_api import sync_playwright
    report = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        p = b.new_page(viewport={'width': WIDTH, 'height': 780}, device_scale_factor=2, has_touch=True)
        p.goto(f'http://127.0.0.1:{PORT}/', wait_until='networkidle')
        p.wait_for_timeout(1200)
        # enter as owner (the first project card on the role screen)
        _tap(p, role='button', name='Zman Greens')
        p.wait_for_timeout(800)
        # the market tab (the tab bar's role=tab item)
        _tap(p, role='tab', name='السوق')
        p.wait_for_selector('.sim-next-toolrow', timeout=8000)
        p.wait_for_timeout(900)
        report['home'] = p.evaluate(MEASURE_HOME)
        # into the section: press «التغليف» tile (inside the drawn grid alone)
        _tap(p, selector='.mds-quick-actions-grid--art-home .mds-quick-actions-tile--art')
        p.wait_for_selector('[data-sim-screen-body="marketNext-section"]', timeout=8000)
        p.wait_for_timeout(600)
        report['section'] = p.evaluate(MEASURE_SECTION)
        # the delivers cell -> the S06 sheet
        try:
            _tap(p, role='button', name='يوصّل إلى')
            p.wait_for_selector('.mds-sheet-panel', timeout=6000)
            p.wait_for_timeout(600)
            report['sheet'] = p.evaluate(MEASURE_SHEET)
            # press the first checkbox (draft), then read the show button text
            first = p.query_selector('.mds-sheet-panel .mds-checkbox')
            if first:
                box = first.bounding_box()
                p.touchscreen.tap(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
                p.wait_for_timeout(400)
                report['sheet_after_pick'] = p.evaluate(MEASURE_SHEET)
        except Exception as e:
            report['sheet'] = f'error: {e!r}'
        # the city cell -> dropdown menu -> pick عمان -> the cell must show it
        try:
            # apply + close via the sheet's own PRIMARY button («اعرض…» —
            # never the «امسح» caption that shares the bar)
            for btn in p.query_selector_all('.mds-sheet-panel button'):
                if 'اعرض' in (btn.text_content() or ''):
                    bb = btn.bounding_box()
                    p.touchscreen.tap(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)
                    break
            p.wait_for_timeout(700)
            _tap(p, role='button', name='المدينة')
            p.wait_for_selector('[role="option"]', timeout=5000)
            _tap(p, role='option', name='عمان')
            p.wait_for_timeout(400)
            report['city_after_pick'] = p.evaluate("""
() => {
  const cells = [...document.querySelectorAll('[data-market-next-filters] .mds-filter-cell')];
  return cells.map((c) => ({
    value: c.querySelector('.mds-filter-cell-value')?.textContent ?? '',
    selected: c.className.includes('--selected'),
  }));
}
""")
        except Exception as e:
            report['city_after_pick'] = f'error: {e!r}'
        b.close()
    srv.shutdown()
    (OUT / f'measure-{WIDTH}.json').write_text(
        json.dumps(report, indent=1, ensure_ascii=False), encoding='utf-8')
    print(json.dumps(report, indent=1, ensure_ascii=False))


if __name__ == '__main__':
    main()
