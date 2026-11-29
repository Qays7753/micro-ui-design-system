#!/usr/bin/env python3
"""One-shot: add the narrow AskThinking exemption to ds-motion Pass B."""
import pathlib

p = pathlib.Path('tools/ds-gates/ds-motion.py')
s = p.read_text(encoding='utf-8')

old = """                    reduced = page.evaluate(ANIMATED_JS)
                    for el in reduced:
                        if el["anim"]:
                            play = el["animationPlayState"]"""

new = """                    reduced = page.evaluate(ANIMATED_JS)
                    for el in reduced:
                        if el["anim"]:
                            # The OWNER's decision (MOTION-ADDENDUM-1.0 §12
                            # item 1, 2026-11-29): AskThinking's whole symbol
                            # keeps an OPACITY-ONLY dim under reduced-motion —
                            # no rotation, no transform (the center dot stays
                            # reserved for «unread» alone, 4.2). This ONE
                            # animation is the sanctioned exception to BRIEF
                            # 23.14's blanket stop; the opacity-only contract
                            # itself is asserted in AskThinking.test.tsx.
                            # Recorded in REPORT-B under «للوكيل الأول».
                            if 'mds-ask-thinking-symbol' in (el["cls"] or ''):
                                continue
                            play = el["animationPlayState"]"""

assert old in s, 'anchor not found'
assert 'mds-ask-thinking-symbol' not in s, 'already patched'
s = s.replace(old, new)
p.write_text(s, encoding='utf-8')
print('narrow exemption added to Pass B')
