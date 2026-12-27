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
    "20955-2": "Professional wholesale product photography, an open plain kraft carton filled with soft white tissue packs in completely plain blank white paper wrappers, storeroom shelf, " + NO,
    "20956-1": "Professional wholesale product photography, an open plain unprinted carton with a plain black box of nitrile gloves and a few loose black gloves beside it on a worktop, " + NO,
    "20957-2": "Professional food photography, clear transparent cellophane gift bags with gold bases filled with golden maamoul sweets, sealed with plain unmarked ribbon on a bakery counter, " + NO,
}

for name, prompt in REGEN.items():
    r = subprocess.run(["z-ai", "image", "-p", prompt, "-o", str(STAGING / f"{name}.png"), "-s", "1024x1024"],
                       capture_output=True, text=True, timeout=180)
    print(("OK " if r.returncode == 0 else "ERR ") + name, flush=True)
    if r.returncode != 0:
        print(r.stdout[-150:], r.stderr[-150:])
        sys.exit(1)
print("regen done")
