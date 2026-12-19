#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""إعادة توليد الصور الموسومة: مطالبات بلا تغليف مطبوع إطلاقاً."""
import subprocess
import sys
from pathlib import Path

STAGING = Path("/home/z/my-project/market-img-staging")

NO = ("completely plain unprinted surfaces, no words, no letters, no numbers, "
      "no markings, no stamps, no labels, no stickers, no people, no faces, "
      "no logos, no brand marks")

REGEN = {
    "20945-1": "Professional product photography, a plain wooden crate filled with glossy brown Medjool dates, a sunlit Jordan Valley date palm farm softly blurred in the background, " + NO,
    "20945-4": "Professional product photography, clusters of ripe brown dates still on a palm frond in warm Jordan Valley sunlight, " + NO,
    "20946-1": "Professional product photography, plain dark green metal olive oil tins lined on a stone terrace with ancient olive trees in the background, " + NO,
    "20946-2": "Professional product photography, one plain dark green olive oil tin beside a ceramic bowl of fresh green olives on a rustic wooden table, " + NO,
    "20946-3": "Professional product photography, rustic stone olive press with a plain tin of golden olive oil, old Ajloun village stone buildings in the background, " + NO,
    "20947-1": "Professional product photography, a stainless steel double-deck commercial bakery oven standing in a small empty bakery, " + NO,
    "20947-3": "Professional product photography, close-up of plain round control knobs and dials on a stainless steel bakery oven, " + NO,
}

for name, prompt in REGEN.items():
    r = subprocess.run(["z-ai", "image", "-p", prompt, "-o", str(STAGING / f"{name}.png"), "-s", "1024x1024"],
                       capture_output=True, text=True, timeout=180)
    print(("OK " if r.returncode == 0 else "ERR ") + name, flush=True)
    if r.returncode != 0:
        print(r.stdout[-150:], r.stderr[-150:])
        sys.exit(1)
print("regen done")
