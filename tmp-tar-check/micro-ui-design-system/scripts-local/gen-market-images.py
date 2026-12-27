#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 4: توليد صور السوق (60 صورة).

لكل إعلان عدد صوره من حقل photos (الإعلان 20938 photos:0 يبقى بلا صورة).
كل مطالمة: تصوير منتجات احترافي، بلا أشخاص ولا وجوه ولا نصوص ولا شعارات،
مع سياق أردني حيث يمكن (تمر الغور، وزيت عجلون، ومخازن الجملة).
الناتج: PNG في مجلد التجهيز، ثم تحويل webp أطول ضلع 800 ≤80KB لكل صورة
في ds/sim/public/market/.

Usage: setsid nohup .venv/bin/python scripts-local/gen-market-images.py \
         > logs/gen-market-images.log 2>&1 &
"""
import json
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
STAGING = Path("/home/z/my-project/market-img-staging")
OUT_DIR = REPO / "ds" / "sim" / "public" / "market"
LOG = REPO / "logs" / "gen-market-images-progress.json"

BASE = "Professional wholesale product photography, {subject}, {scene}, clean commercial lighting, high quality, detailed, no people, no faces, no text, no writing, no logos, no brand marks"

# (الإعلان، عنوانه المختصر للمطالمة، [(رقم الصورة، زاوية/مشهد)...])
PLAN = [
    ("20931", "stacked brown corrugated cardboard shipping cartons 40x30cm with fluted edges, five-layer wall", [
        (1, "neat warehouse pallet stack of cartons, warm daylight from loading dock"),
        (2, "close-up of the corrugated fluted cardboard edge and wall layers"),
        (3, "open carton box standing beside a sealed stack, plain concrete warehouse floor"),
        (4, "rows of identical cartons on wooden pallet with plastic strapping"),
    ]),
    ("20932", "large woven polypropylene flour sacks 50kg stacked on wooden pallet in a bakery supply warehouse", [
        (1, "full pallet of white flour sacks, soft daylight"),
        (2, "close-up of a single flour sack with plain stitched top, no writing visible"),
        (3, "bakery worker table with flour sacks in the background, sacks only, no people"),
    ]),
    ("20933", "packaged tea biscuits coated with chocolate, retail boxes of 12 packs arranged on a plain counter", [
        (1, "biscuit boxes neatly stacked in a wholesale carton tray"),
        (2, "open box with two biscuit packs showing chocolate coated tea biscuits"),
    ]),
    ("20934", "stack of round disposable aluminum foil cake pans 8 inch, ribbed walls", [
        (1, "tall stack of silver aluminum cake pans on a bakery worktable"),
    ]),
    ("20935", "fine powdered icing sugar in 10kg paper bags for bakeries, plain kraft bags without printing", [
        (1, "kraft paper sugar bags lined up on a bakery shelf"),
        (2, "bowl of white powdered sugar beside the plain kraft bag"),
    ]),
    ("20936", "sleeve of white single-wall paper coffee cups 7 oz, 1000-count roll packaging", [
        (1, "white paper cups stacked in a sleeve beside a plain cardboard dispenser box"),
    ]),
    ("20937", "clear plastic vacuum-seal packaging trays for sweets and maamoul, stack of trays", [
        (1, "stacked transparent rigid trays with sealed lids reflecting light"),
        (2, "single tray with golden Arabic sweets inside, sealed film, no people"),
    ]),
    ("20939", "instant dry yeast packets in wholesale carton of 20 x 500g packets", [
        (1, "opened carton with rows of plain silver foil yeast packets"),
        (2, "close-up of silver foil packets fanned on a bakery counter"),
    ]),
    ("20940", "date jam jars with sesame, 250g glass jars with plain gold lids in trays of 12", [
        (1, "tray of glass jam jars filled with dark date jam"),
        (2, "single jar in focus with jars behind, warm pantry light"),
    ]),
    ("20941", "retail packaged flour bag 5kg, plain white paper bag without printing", [
        (1, "white paper flour bags stacked on a retail shelf"),
    ]),
    ("20942", "roll of white paper cupcake liners, 500 count bakery supply", [
        (1, "paper cupcake liners arranged in a roll and scattered on a wooden table"),
    ]),
    ("20943", "industrial transparent shrink wrap film roll 50cm wide on a warehouse dispenser", [
        (1, "tall clear shrink film roll standing on a warehouse floor"),
        (2, "two shrink film rolls side by side near pallets of wrapped goods"),
        (3, "pallet of goods wrapped tightly in clear shrink film, warehouse setting"),
    ]),
    ("20944", "blank adhesive label rolls for thermal barcode printers, white labels with faint abstract barcode lines, no readable text", [
        (1, "label rolls arranged on a warehouse table"),
        (2, "close-up of a label roll edge with abstract faint lines"),
    ]),
    ("20945", "premium Medjool dates from the Jordan Valley in a 10kg wholesale carton, plump dark dates", [
        (1, "open wooden crate filled with glossy brown Medjool dates, Jordan Valley farm backdrop"),
        (2, "close-up of Medjool dates in a small woven basket"),
        (3, "dates packed in rows inside a plain kraft carton"),
        (4, "hand-picked date bunches on a palm frond, Jordan Valley sunlight, no people"),
    ]),
    ("20946", "extra virgin olive oil in 16 liter metal tins from the Ajloun hills in Jordan", [
        (1, "green olive oil tins lined on a stone terrace with olive trees in the background"),
        (2, "single olive oil tin beside a bowl of fresh green olives"),
        (3, "rustic olive press stones with tins of golden olive oil, Ajloun village ambiance"),
    ]),
    ("20947", "used commercial double-deck electric oven with 6 trays 60x40, stainless steel bakery oven in good condition", [
        (1, "full view of the stainless steel double electric oven in a small bakery"),
        (2, "oven doors open showing tray racks inside"),
        (3, "close-up of the oven control knobs and dials"),
        (4, "stacked baking trays sliding out of the oven chamber"),
        (5, "side angle of the oven in the bakery with worktop beside it, no people"),
    ]),
    ("20948", "commercial espresso coffee machine with grinder, stainless steel pro cafe equipment", [
        (1, "full front view of the espresso machine on a cafe counter"),
        (2, "close-up of the portafilter and group head"),
        (3, "steam wand frothing milk in a metal pitcher, no people"),
        (4, "espresso cups lined up on the machine's warm tray"),
    ]),
    ("20949", "wholesale cotton restaurant aprons in assorted colors, dozen pack folded", [
        (1, "folded stack of cotton aprons in navy, beige and grey"),
        (2, "apron hanging on a plain wooden hook against a white wall"),
    ]),
    ("20950", "satin fabric bolts 150cm wide in rich colors, textile warehouse rolls", [
        (1, "shelf of satin fabric bolts in ten colors, fabric shop"),
        (2, "unrolled satin cloth cascading from a bolt, soft sheen"),
        (3, "close-up of layered satin folds with light reflections"),
    ]),
    ("20951", "hollow concrete breeze blocks for load bearing walls, stacked at a construction supply yard in Jordan", [
        (1, "neat stacks of grey hollow concrete blocks outdoors"),
        (2, "close-up of one hollow block showing the two empty cores"),
    ]),
    ("20952", "white washable matte interior paint, 18 liter metal paint buckets wholesale stack", [
        (1, "stack of plain white paint buckets in a hardware store"),
        (2, "open paint bucket with white paint and a roller beside it"),
        (3, "paint buckets on a wooden pallet in a building supplies warehouse"),
    ]),
    ("20953", "bakery oven maintenance service, technician tools laid out on a workbench, no people", [
        (1, "wrenches, gauges and a temperature probe arranged on a workbench"),
        (2, "cleaning brushes and spare oven heating elements in an open toolbox"),
    ]),
    ("20954", "professional pest control equipment, compressed air sprayer unit for restaurant pest control", [
        (1, "professional sprayer unit standing beside safety equipment, no people"),
    ]),
    ("20955", "wholesale facial tissue cartons, 40 packs of two 250-sheet boxes per carton", [
        (1, "sealed kraft cartons of tissue packs stacked in a storeroom"),
        (2, "open carton showing plain soft tissue packs, no printing on boxes"),
    ]),
    ("20956", "black nitrile gloves size L, wholesale carton of 100 pairs", [
        (1, "open carton with a box of black nitrile gloves and loose gloves beside"),
    ]),
    ("20957", "transparent cellophane gift bags with gold base for Arabic sweets maamoul, bundle of 500", [
        (1, "fan of clear cellophane bags with gold bases on a bakery counter"),
        (2, "cellophane bags filled with golden maamoul sweets, sealed with plain ribbon"),
    ]),
]


def main():
    STAGING.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    log = []
    LOG.parent.mkdir(parents=True, exist_ok=True)
    done = {p["file"] for p in log}
    if LOG.exists():
        try:
            log = json.loads(LOG.read_text(encoding="utf-8"))
            done = {p["file"] for p in log}
        except Exception:  # noqa: BLE001
            pass

    for lid, subject, shots in PLAN:
        for n, scene in shots:
            webp = f"{lid}-{n}.webp"
            if webp in done:
                continue
            prompt = BASE.format(subject=subject, scene=scene)
            png = STAGING / f"{lid}-{n}.png"
            t0 = time.time()
            r = subprocess.run(
                ["z-ai", "image", "-p", prompt, "-o", str(png), "-s", "1024x1024"],
                capture_output=True, text=True, timeout=180)
            entry = {"file": webp, "listing": lid, "n": n, "png": str(png),
                     "exit": r.returncode, "secs": round(time.time() - t0, 1)}
            log.append(entry)
            LOG.write_text(json.dumps(log, ensure_ascii=False, indent=1), encoding="utf-8")
            print(f"{'OK ' if r.returncode == 0 else 'ERR'} {lid}-{n} ({entry['secs']}s)", flush=True)

    print(f"generation done: {len(log)} entries, "
          f"{sum(1 for e in log if e['exit'] == 0)} ok, "
          f"{sum(1 for e in log if e['exit'] != 0)} failed")


if __name__ == "__main__":
    sys.exit(main())
