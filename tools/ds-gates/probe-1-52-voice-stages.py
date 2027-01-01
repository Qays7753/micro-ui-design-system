#!/usr/bin/env python3
"""52/53 probe — the recording row's stages in the built lab (360×780).

Opens the standalone lab at the voice-input catalog section, walks the
VoiceInput garden's real controls (press path + decision-86 host path),
and captures what the row looks like in each stage. Writes PNGs to the
agent-1 library-fix folder.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "docs/plans/design-system-batch2/library-fix/agent-1"
STANDALONE = REPO / "previews/ds-lab/standalone.html"


def shot(page, name):
    page.screenshot(path=str(OUT / name), clip={"x": 0, "y": 0, "width": 360, "height": 780})
    print("shot", name)


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 360, "height": 780})
        page.goto(STANDALONE.as_uri() + "?view=catalog&tools=1#voice-input")
        wait_lab_ready(page)
        # The catalog's section nav: scroll the voice-input section into view.
        page.evaluate("document.getElementById('voice-input')?.scrollIntoView()")
        page.wait_for_timeout(400)
        shot(page, "52-before-voice-section.png")

        # Walk the garden's own controls (the ask domain's VoiceInputGarden):
        # press-path recording: the mic button inside the FIRST sample row.
        mic = page.locator("#voice-input button[aria-label*='التسجيل'], #voice-input button[aria-label*='تسجيل']").first
        mic.click()
        page.wait_for_timeout(600)
        shot(page, "52-before-press-path-live.png")
        # cancel it (X)
        page.locator("#voice-input .mds-voice-cancel").first.click()
        page.wait_for_timeout(300)

        # decision-86 host path: the garden's own buttons
        page.get_by_role("button", name="جهّز التسجيل بلا ضغطة").click()
        page.wait_for_timeout(400)
        shot(page, "52-before-arming.png")
        page.get_by_role("button", name="الميكروفون التقط").click()
        page.wait_for_timeout(500)
        shot(page, "52-before-live-logo.png")
        page.get_by_role("button", name="أطعم الكلام").click()
        page.wait_for_timeout(400)
        shot(page, "52-before-live-word.png")
        page.locator("#voice-input .mds-voice-finish").first.click()
        page.wait_for_timeout(500)
        shot(page, "52-before-after-check.png")
        page.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
