#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A8/F5.4: rebuild the motion family in docs/design-system/tokens.json.

Structure (single source, F5.4):
  - the NEW ladder exactly as the motion addendum §8.1 + §1.1 §4 (+ the
    manage-spec §6.2-8 additions) — the same object ds/sim's handwritten
    motion/tokens.ts carries today, i.e. the addendum values verbatim;
  - brand.welcome (T3, stays as planted in A3);
  - hold-confirm + drag-lift (from the library);
  - landed.color = brand-signal-tint (owner Decision 20);
  - the F5.5 legacy names under "synonyms": the old flat names pointing at
    the new values (deleted wholesale in A13 by removing the synonyms
    object + one generator rule). The generator drops the "synonyms" path
    segment when emitting CSS vars so old --mds-motion-* names keep
    resolving during the rollout, and EXCLUDES synonyms from the two
    generated tokens.ts trees.
"""
import json
import collections

TOKENS = "/tmp/my-project/micro-ui-design-system/docs/design-system/tokens.json"

# --- the new ladder (addendum 8.1 / 1.1 §4 / manage §6.2-8, verbatim) ---
MOTION = collections.OrderedDict()

MOTION["duration"] = {"press": 80, "press-out": 160, "xs": 120, "sm": 200, "md": 280, "lg": 360}
MOTION["exit"] = {"xs": 80, "sm": 120, "md": 200, "lg": 250}
MOTION["ease"] = {
    "micro": "cubic-bezier(.22,1,.36,1)",
    "exit": "cubic-bezier(.4,0,1,1)",
    "move": "cubic-bezier(.65,0,.35,1)",
    "linear": "linear",
}
MOTION["press-scale"] = {"surface": 0.98, "button": 0.96}
MOTION["press-cancel-px"] = 8
MOTION["response-max-ms"] = 100
MOTION["gesture"] = {
    "release-slope": 4.55,
    "release-min": 160,
    "release-max": 420,
    "velocity-floor": 0.3,
    "sheet-dismiss-ratio": 0.3,
    "sheet-dismiss-velocity": 0.6,
    "overdrag-factor": 0.25,
    "overdrag-max": 24,
    "back-edge": 24,
    "back-commit-ratio": 0.35,
    "back-commit-velocity": 0.5,
}
MOTION["screen"] = {"forward": 280, "back": 200, "underlay-shift": 0.3, "underlay-opacity": 0.6}
MOTION["tab"] = {"out": 120, "in": 200, "shift": 8}
MOTION["stagger"] = {"step": 30, "max-index": 5, "shift": 8, "duration": 200}
MOTION["presence"] = {"enter": 200, "enter-delay": 80, "leave": 120, "reflow": 200}
MOTION["value"] = {"shift": 6, "out": 120, "in": 200, "overlap": 60, "flash": 800}
MOTION["chart"] = {"appear": 200, "morph": 280, "labels-in": 120}
MOTION["track"] = {"fill": 280, "dot": 160, "dot-delay": 200, "dot-from-scale": 0.6, "text": 160, "text-delay": 280}
MOTION["pending-delay"] = 300
MOTION["check-draw"] = 300
# Decision 20: landed.color = brand-signal-tint (replaces the addendum's
# brand-selected-pressed — more frequent moment of the day, clearer 1.29:1).
MOTION["landed"] = {
    "color": "brand-signal-tint",
    "frequent": {"hold": 200, "fade": 600},
    "rare": {"hold": 400, "fade": 800},
    "reduced": {"hold": 1000, "fade": 150},
}
MOTION["toast"] = {"in": 200, "out": 120, "shift": 16, "ms": 3000, "with-action-ms": 5000}
MOTION["skeleton"] = {"show-after": 300, "min-visible": 500, "pulse": 1400, "from": 1, "to": 0.55, "to-content": 200}
MOTION["spinner"] = 800
MOTION["dot"] = 120
MOTION["opened-fade"] = 600
MOTION["time"] = {"tick": 60000}
MOTION["keyboard"] = 280
MOTION["brand"] = {
    "offset-max": 32,
    "welcome": {"ms": 900, "ease": "cubic-bezier(.65,0,.35,1)"},  # T3 (A3) — move curve
    "first-launch": {
        "enter-android": 120,
        "split": {"ms": 240, "offset": 16, "ease": "move"},
        "join": {"ms": 240, "delay": {"left": 0, "top": 40, "bottom": 80, "right": 160}},
        "wordmark-out": 120,
        "flight": 360,
        "layer-fade": 200,
        "tile-in": 120,
        "tile-in-at": 880,
        "label-in-at": 1000,
        "total": 1000,
    },
    "handoff": {"flight": 360, "layer-fade": 200, "total": 360},
    "invite": {
        "idle": 3000,
        "max-wait": 20000,
        "turn": -360,
        "ms": 1200,
        "signal-extra": 80,
        "offset": 24,
        "open-at": 0.35,
        "close-at": 0.65,
    },
    "assemble": {
        "ms": 440,
        "offset": 32,
        "opacity-end": 0.4,
        "delay": {"left": 0, "top": 60, "bottom": 120, "right": 200},
        "total": 640,
    },
    "think": {"step": 240, "pause": 120, "finish-step": 160, "angle": -90, "caption-after": 6000},
    "listen": {"attack": 50, "release": 200, "update": 80, "reduced-offset": 8},
}
MOTION["tier"] = {"slow-frame": 34, "slow-max": 3, "min-frames": 15}
MOTION["driver-factor"] = 0.75
MOTION["max-concurrent"] = 12
MOTION["event-wait-max"] = 400
MOTION["scale"] = 1
MOTION["save-hold"] = 200
MOTION["save-hold-reduced"] = 500
MOTION["swipe"] = {"slop": 8, "axis-ratio": 1.5, "open-ratio": 0.5, "velocity": 0.5}
MOTION["hold-confirm"] = {"ms": 600}          # from the library (SlideToConfirm)
MOTION["drag-lift"] = {"scale": 1.04, "elevation": "float"}  # from the library (PhotoUploader)

# --- F5.5 legacy names: old flat tokens pointing at the new values.
# Deleted in A13 together with the generator's synonyms rule.
MICRO_CURVE = MOTION["ease"]["micro"]
MOTION["synonyms"] = {
    "press-in": {"ms": 80, "ease": "ease-out", "scale-surface": 0.98, "scale-button": 0.96},
    "press-out": {"ms": 160, "ease": MICRO_CURVE},
    "quick": {"ms": 120, "ease": MICRO_CURVE},
    "standard": {"ms": 280, "ease": MICRO_CURVE},
    "emphasized": {"ms": 360, "ease": MICRO_CURVE},
    "exit": {"ms": 200, "ease": MOTION["ease"]["exit"]},
    "fade": {"ms": 200, "tab-shift": 8},
    "count": {"out": 120, "in": 200},
    "reveal-delay": {"ms": 80},
    "growth": {"ms": 200, "ease": "ease-out", "once": True},
    "stagger": {"ms": 30, "max-items": 5, "only-first-entry": True},
    "ask-think-step": {"ms": 240, "pause": 120},
    "splash": {"ms": 1000},
    "skeleton-pulse": {"ms": 1400, "ease": "ease-in-out", "from": 1, "to": 0.55,
                       "show-after": 300, "min-visible": 500},
    "toast": {"ms": 3000, "with-action-ms": 5000, "enter-shift": 16},
    "sheet-dismiss": {"drag-ratio": 0.3, "velocity-px-per-ms": 0.6},
    "sheet-open-settle": {"ms": 360},
    "landed": {"ms": 1200, "ease": "ease-out", "from": "brand-signal-tint",
               "to": "transparent", "once": True},
}

# --- 8.3 extras that rode in the sim's MOTION_EXTRAS: real tokens, into
# their own families now that tokens.json is the single source.
data = json.load(open(TOKENS), object_pairs_hook=collections.OrderedDict)
data["size"]["splash-lockup"] = 240
data["size"]["ask-button"] = 40
data["size"]["ask-button-symbol"] = 24
data["size"]["micro-symbol"] = {"sm": 28, "lg": 96}
data["layer"]["brand"] = 80
data["color"]["value-flash-on-anchor"] = "rgb(255 255 255 / 14%)"

data["motion"] = MOTION

with open(TOKENS, "w") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
    f.write("\n")
print("motion family rebuilt:", list(MOTION.keys()))
