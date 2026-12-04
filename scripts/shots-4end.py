#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""4.end visual review: element shots of every phase-4 section + the manage
composition, then contact sheets for the vision review."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

OUT = Path("/tmp/render/4end")
OUT.mkdir(parents=True, exist_ok=True)

PHASE4 = [
    "checkbox", "radio", "toggle", "search-field", "text-area", "amount-field",
    "amount-keypad", "movement-type-control", "quantity-stepper", "date-quick-chips",
    "time-picker", "duration-picker", "period-switcher", "month-grid", "date-picker",
    "party-picker", "fund-picker", "photo-uploader", "voice-input", "slide-to-confirm",
    "price-tier-builder", "key-value-list", "data-table", "disclosure", "activity-log",
    "linked-objects", "error-state", "permission-notice", "object-sheet",
    "google-sign-in-slot", "locked-details", "notification-center", "guest-shell",
    "manage-compose",
]

srv = LocalServer(ROOT / "previews" / "ds-lab")
base = srv.start()
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(400)
        missing = []
        for sec_id in PHASE4:
            el = page.query_selector(f"#{sec_id}")
            if el is None:
                missing.append(sec_id)
                continue
            el.scroll_into_view_if_needed()
            page.wait_for_timeout(120)
            el.screenshot(path=str(OUT / f"{sec_id}.png"))
        print("shots:", len(PHASE4) - len(missing), "| missing:", missing)
finally:
    srv.stop()

# contact sheets: 4 per row
from PIL import Image  # noqa: E402

files = [OUT / f"{s}.png" for s in PHASE4 if (OUT / f"{s}.png").exists()]
COLS, CELL_W = 4, 370
sheets = 0
for i in range(0, len(files), 16):
    batch = files[i:i + 16]
    thumbs = []
    for f in batch:
        img = Image.open(f)
        ratio = CELL_W / img.width
        thumbs.append((f.stem, img.resize((CELL_W, max(1, int(img.height * ratio))))))
    rows = (len(thumbs) + COLS - 1) // COLS
    row_heights = []
    for r in range(rows):
        cells = thumbs[r * COLS:(r + 1) * COLS]
        row_heights.append(max(h for _, im in cells for h in [im.height]) + 26)
    sheet = Image.new("RGB", (COLS * CELL_W + (COLS + 1) * 6, sum(row_heights) + 8), "#666")
    y = 6
    for r in range(rows):
        x = 6
        for name, im in thumbs[r * COLS:(r + 1) * COLS]:
            sheet.paste(im, (x, y + 22))
            x += CELL_W + 6
        y += row_heights[r]
    sheets += 1
    sheet.save(OUT / f"sheet-{sheets}.png")
    print("sheet:", OUT / f"sheet-{sheets}.png", sheet.size)
