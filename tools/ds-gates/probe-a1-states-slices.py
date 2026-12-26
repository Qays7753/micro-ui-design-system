#!/usr/bin/env python3
"""probe-a1-states-slices.py — يعدّ عناصر فحص ds-states على شاشة المختبر
ويطبع مواضع بساتين Toggle وSwitch وQuickActions (categories-grid) في
قائمة العناصر المرتّبة — لتحديد نطاق --slice لكل شريحة (القرار 82:
«ds-states بشريحته وحدها» على الآلة البطيئة)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import common as cmn  # noqa: E402

BASE_JS = Path('/tmp/states_base.js').read_text(encoding='utf-8')

SECTION_OF_INTEREST = ('toggle', 'switch', 'quick', 'categories-grid', 'checkbox', 'choice', 'money', 'chart')


def main():
    kind, resolved = cmn.resolve_page_target(None)
    assert kind == 'server', kind
    server, url = resolved
    try:
        with cmn.browser_session('chromium') as session:
            page = session.page(**cmn.DEFAULT_CONTEXT)
            page.goto(url, wait_until='load', timeout=20000)
            cmn.wait_lab_ready(page)
            page.wait_for_timeout(150)
            elements = page.evaluate(BASE_JS)
            print('TOTAL ELEMENTS:', len(elements))
            for i, el in enumerate(elements):
                sec = (el.get('sec') or '').lower()
                if any(k in sec for k in SECTION_OF_INTEREST):
                    print(i, '|', el.get('sec'), '|', el.get('tag'), '|', (el.get('text') or '')[:32])
    finally:
        server.stop()


if __name__ == '__main__':
    main()
