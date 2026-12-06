#!/usr/bin/env python3
"""Round-2 eye-check shots: per-section strips of the ds-lab catalog and
compose views, at 360/320 widths and 100/200% root fonts, on both engines.
Outputs CONTACT SHEETS (100% column | 200% column side by side) so the
whole page state fits a handful of images for visual review."""
import os
import sys

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
sys.path.insert(0, "/home/z/my-project/micro-ui-b/tools/ds-gates")

import pathlib

from PIL import Image

REPO = pathlib.Path("/home/z/my-project/micro-ui-b")
LAB = (REPO / "previews/ds-lab/standalone.html").as_uri() + "?view={view}&tools=1"
OUT = pathlib.Path("/home/z/my-project/fix-shots/r2-eyes")
OUT.mkdir(parents=True, exist_ok=True)

CONDITIONS = [
    ("chromium", 360, "catalog"),
    ("chromium", 320, "catalog"),
    ("chromium", 360, "compose"),
    ("chromium", 320, "compose"),
    ("webkit", 390, "catalog"),
    ("webkit", 390, "compose"),
]
SCALES = (100, 200)


def shoot(engine, width, scale, view, tag):
    with browser_session(engine) as session:
        pg = session.page(
            viewport={"width": width, "height": 780},
            device_scale_factor=2,
            has_touch=True,
            is_mobile=engine == "webkit",
        )
        pg.goto(LAB.format(view=view), wait_until="load")
        pg.wait_for_timeout(700)
        if scale != 100:
            pg.evaluate(f"document.documentElement.style.fontSize = '{scale}%'")
            pg.wait_for_timeout(700)
        for sid in pg.eval_on_selector_all(
            ".lab-section", "els => els.map(s => s.id)"
        ):
            if not sid:
                continue
            el = pg.query_selector(f"#{sid}")
            if el is None:
                continue
            try:
                el.scroll_into_view_if_needed()
                pg.wait_for_timeout(120)
                el.screenshot(path=str(OUT / f"{tag}--{scale}--{sid}.png"), scale="device")
            except Exception as e:
                print("shot fail", tag, scale, sid, str(e)[:80])
        pg.close()


def sheet(tag):
    """Compose the 100/200 pair per section into one reviewable image."""
    ids = sorted({p.name.split("--", 1)[1][:-4] for p in OUT.glob(f"{tag}--100--*.png")})
    n = 0
    for sid in ids:
        p100 = OUT / f"{tag}--100--{sid}.png"
        p200 = OUT / f"{tag}--200--{sid}.png"
        if not (p100.is_file() and p200.is_file()):
            continue
        a, b = Image.open(p100), Image.open(p200)
        canvas = Image.new("RGB", (a.width + b.width + 8, max(a.height, b.height)), (255, 255, 255))
        canvas.paste(a, (0, 0))
        canvas.paste(b, (a.width + 8, 0))
        canvas.save(OUT / f"SHEET-{tag}--{sid}.png")
        n += 1
    print("sheets", tag, n)


if __name__ == "__main__":
    from common import browser_session  # noqa: E402  (ds-gates common)

    for engine, width, view in CONDITIONS:
        base = f"{engine}-{'iPhone' if engine == 'webkit' else width}{'x320' if width == 320 else ''}-{view}"
        for scale in SCALES:
            shoot(engine, width, scale, view, base)
        sheet(base)
    print("DONE", sorted(p.name for p in OUT.glob("SHEET-*.png")))
