#!/usr/bin/env python3
"""54 probe — the empty ask conversation as in the simulator.

Opens the gallery entry `ask-panel` (collapsed: the shape block alone) and
verifies, measured in the built lab at 360:
1. the header is the SIMULATOR's two lines — the project in label-strong
   first, «من: المالية» under it, then history and close buttons;
2. the welcome cluster sits mid-conversation: the MicroLogo 64
   (size.ask-landing-symbol) and «كيف أساعدك اليوم؟»;
3. three full questions in a column, the first with its reason line
   («3 دفعات فات موعدها»), then «كل الأسئلة»;
4. the composer's placeholder is «اسأل أو اطلب…» and the mic is there.

Writes 54-after-gallery.png + 54-after-measure.json into the agent-1 folder.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "docs/plans/design-system-batch2/library-fix/agent-1"
STANDALONE = REPO / "previews/ds-lab/standalone.html"

READ_JS = """
() => {
  const visibleSection = [...document.querySelectorAll('[data-lab-gallery-section]')].find((sec) => !sec.hasAttribute('data-lab-gallery-hidden'));
  const panel = visibleSection?.querySelector('.mds-ask-panel');
  if (!panel) return { missing: 'panel' };
  const chip = panel.querySelector('.mds-ask-context-chip');
  const chipText = chip ? (chip.textContent ?? '').trim() : null;
  const label = chip?.querySelector('.mds-ask-context-chip-text');
  const caption = chip?.querySelector('.mds-ask-context-chip-caption, .mds-type-caption');
  const hist = panel.querySelector('.mds-ask-panel-history');
  const close = panel.querySelector('.mds-ask-panel-close');
  const welcome = panel.querySelector('.mds-ask-panel-welcome');
  const welcomeMark = welcome?.querySelector('.mds-ask-panel-welcome-mark svg, .mds-ask-panel-welcome-mark .mds-micro-logo-symbol');
  const welcomeText = welcome?.querySelector('.mds-ask-panel-welcome-text');
  const sugg = panel.querySelector('.mds-ask-panel-suggestions');
  const suggList = [...(sugg?.querySelectorAll('.mds-ask-suggestion') ?? [])].map((b) => {
    const line = b.querySelector('.mds-ask-suggestion-line');
    const r = b.getBoundingClientRect();
    return { text: (b.textContent ?? '').trim().replace(/\\s+/g, ' ').slice(0, 60), hasLine: line !== null, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width) };
  });
  const field = panel.querySelector('.mds-ask-panel-field');
  const mic = panel.querySelector('.mds-voice-input, [data-ds-check="voice-input"], button[aria-label*="ميكروفون"]');
  const r = (el) => { const b = el?.getBoundingClientRect(); return b ? { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) } : null; };
  const conv = panel.querySelector('.mds-ask-panel-conversation');
  return {
    chip: { text: chipText, labelStrong: label?.className ?? null, labelSize: label ? getComputedStyle(label).fontSize : null,
            caption: caption?.textContent ?? null },
    history: { label: hist?.getAttribute('aria-label') ?? null, box: r(hist) },
    close: { label: close?.getAttribute('aria-label') ?? null, box: r(close) },
    welcome: { markBox: r(welcomeMark), markSize: welcomeMark ? getComputedStyle(welcomeMark).width : null, text: welcomeText?.textContent ?? null, textBox: r(welcomeText) },
    conversation: { box: r(conv), centered: welcome ? (() => { const c = conv.getBoundingClientRect(), w = welcome.getBoundingClientRect(); return Math.abs((c.left + c.right) / 2 - (w.left + w.right) / 2) < 2; })() : false },
    suggestions: suggList,
    field: { placeholder: field?.getAttribute('placeholder') ?? null, aria: field?.getAttribute('aria-label') ?? null },
    mic: { found: mic !== null },
  };
}
"""


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 360, "height": 780})
        page.goto(STANDALONE.as_uri() + "?view=gallery&focus=ask-panel")
        wait_lab_ready(page)
        page.wait_for_timeout(2500)
        m = page.evaluate(READ_JS)
        page.screenshot(path=str(OUT / "54-after-gallery.png"), clip={"x": 0, "y": 0, "width": 360, "height": 780})
        page.close()
    (OUT / "54-after-measure.json").write_text(json.dumps(m, ensure_ascii=False, indent=2), encoding="utf8")

    checks = {
        "header_two_lines": m.get("chip", {}).get("caption") == "من: المالية" and "الياسمين" in (m.get("chip", {}).get("text") or ""),
        "history_button": bool(m.get("history", {}).get("label")),
        "close_button": bool(m.get("close", {}).get("label")),
        "welcome_text": m.get("welcome", {}).get("text") == "كيف أساعدك اليوم؟",
        "logo_64": m.get("welcome", {}).get("markSize") == "64px",
        "welcome_centered": m.get("conversation", {}).get("centered") is True,
        "three_questions": len([s for s in m.get("suggestions", []) if not s["text"].startswith("كل الأسئلة")]) == 3,
        "first_has_reason": m.get("suggestions", [{}])[0].get("hasLine") is True,
        "reason_text": "3 دفعات فات موعدها" in (m.get("suggestions", [""])[0].get("text") or ""),
        "all_questions_button": any(s["text"].startswith("كل الأسئلة") for s in m.get("suggestions", [])),
        "column_layout": len({s["y"] for s in m.get("suggestions", [])}) == len(m.get("suggestions", [])),
        "placeholder": m.get("field", {}).get("placeholder") == "اسأل أو اطلب…",
        "mic_present": m.get("mic", {}).get("found") is True,
    }
    for k, v in checks.items():
        print(("PASS " if v else "FAIL ") + k)
    if not all(checks.values()):
        print(json.dumps(m, ensure_ascii=False, indent=2)[:1500])
        return 1
    print("PASS: الفتح الفارغ كما في المحاكي — الرأس بسطرين والشعار في الوسط وثلاثة أسئلة أولها بسببه وكل الأسئلة")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
