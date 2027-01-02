#!/usr/bin/env python3
"""52/53 probe — the recording row's stages in the built lab (360×780).

Walks the ask-panel-options garden's decision-86 host path (arm → capture →
speech) and the voice-input section's press path, capturing each stage of the
recording row and measuring the cluster's geometry. Writes PNGs + a JSON
measurement to the agent-1 library-fix folder.

Usage: uv run python tools/ds-gates/probe-1-52-voice-stages.py [label]
  label defaults to "after" (use "before" for a baseline run).
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "docs/plans/design-system-batch2/library-fix/agent-1"
STANDALONE = REPO / "previews/ds-lab/standalone.html"


def shot(page, name):
    page.screenshot(path=str(OUT / name), clip={"x": 0, "y": 0, "width": 360, "height": 780})
    print("shot", name)


def main() -> int:
    label = sys.argv[1] if len(sys.argv) > 1 else "after"
    OUT.mkdir(parents=True, exist_ok=True)
    measures: dict = {}
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 360, "height": 780})
        page.goto(STANDALONE.as_uri() + "?view=catalog&tools=1")
        wait_lab_ready(page)

        # ── The ask-panel-options garden: the decision-86 host path ──
        page.evaluate("document.getElementById('voice-input')?.scrollIntoView()")
        page.wait_for_timeout(400)
        page.locator('#voice-input').get_by_role('button', name='يجهّز (ضغطة طويلة)').click()
        page.wait_for_timeout(600)
        shot(page, f"52-{label}-arming.png")
        measures["arming"] = page.evaluate("""() => {
          const c = document.querySelector('.mds-voice-input--recording');
          const logo = c?.querySelector('.mds-voice-logo .mds-micro-logo');
          const r = c?.getBoundingClientRect();
          return {
            logo: logo ? { motion: logo.getAttribute('data-motion'), w: logo.getBoundingClientRect().width, h: logo.getBoundingClientRect().height } : null,
            text: c?.innerText ?? null,
            cluster: r ? { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } : null,
          };
        }""")
        page.locator('#voice-input').get_by_role('button', name='الميكروفون التقط').click()
        page.wait_for_timeout(500)
        shot(page, f"52-{label}-listen.png")
        measures["listen"] = page.evaluate("""() => {
          const c = document.querySelector('.mds-voice-input--recording');
          const logo = c?.querySelector('.mds-voice-logo .mds-micro-logo');
          const svgs = logo ? [...logo.querySelectorAll('[data-piece]')] : [];
          return {
            motion: logo?.getAttribute('data-motion'),
            pieces: svgs.map(p => { const b = p.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; }),
            ring: !!logo?.querySelector('.mds-micro-logo-ring'),
            clock: c?.querySelector('.mds-voice-clock')?.textContent,
            word: c?.querySelector('.mds-voice-live')?.textContent,
          };
        }""")
        page.locator('#voice-input').get_by_role('button', name='الكلام وصل').click()
        page.wait_for_timeout(400)
        shot(page, f"52-{label}-live-word.png")
        measures["live_word"] = page.evaluate("""() => document.querySelector('.mds-voice-input--recording .mds-voice-live')?.textContent""")
        # ✓ ends it
        page.locator(".mds-voice-input--recording .mds-voice-finish").click()
        page.wait_for_timeout(400)
        shot(page, f"52-{label}-after-check.png")
        measures["after_check"] = page.evaluate("""() => {
          const field = document.querySelector('.mds-ask-panel-box textarea');
          return { field: field ? field.value : null };
        }""")
        page.close()

    (OUT / f"52-{label}-measure.json").write_text(json.dumps(measures, ensure_ascii=False, indent=2), encoding="utf8")
    print(json.dumps(measures, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
