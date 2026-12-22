#!/usr/bin/env python3
"""Turn the original screenshots into the cropped .webp files used by the gallery.

Usage: python3 scripts/make-images.py SRC [--out img]      (needs: pip install pillow)

SRC holds the originals from the project repos, one folder per project:
  SRC/compass/<name>.png      docs/screenshots/ in marwin87/compass
  SRC/agentichire/<name>.jpg  data/preview/ in marwin87/agentic-hire-ai
  SRC/olibilo/<name>.png      assets/ in marwin87/olibilo

Also resizes three gallery images into the start-screen cards (img/cards/), see CARDS.
The first five Compass shots and the older AgenticHire/Olibilo crops were made by hand and
are not reproduced here; the Compass card is resized from one of them, so it must exist in OUT.
"""
import argparse
from pathlib import Path
from PIL import Image

# (project, source file, output name, crop box (l, t, r, b), resize to or None)
COMPASS = [  # 1280x1240 originals -> 1280x860 slice, only the top offset differs
    ("related-notes", "related-notes", 0),
    ("study-question", "study-question", 0),
    ("ai-translate", "translate-pl-en", 80),
    ("ai-settings", "ai-settings", 20),
    ("trash", "trash", 0),
    ("search", "search-forgives-typos", 40),
    ("ai-chat-manage", "manage-conversations", 0),
    ("editor", "markdown-editor", 120),
    ("settings", "settings", 0),
    ("shortcuts", "keyboard-shortcuts", 150),
    ("study-ask-ai", "study-ask-ai", 0),
    ("study-note", "study-source-note", 0),
    ("study-overview", "study-overview", 0),
]
JOBS = [("compass", f"{s}.png", f"{o}.webp", (0, y, 1280, y + 860), None) for s, o, y in COMPASS]
# 1573x2909 originals -> top 3:2 slice, scaled to 1280 wide
JOBS += [
    ("agentichire", f"{s}.jpg", f"{o}.webp", (0, 0, 1573, 1049), (1280, 853))
    for s, o in [
        ("prev_main", "preview-start"),
        ("prev_my_jobs", "preview-my-jobs"),
        ("prev_results_cyber", "preview-results-cyber"),
        ("prev_results_dark", "preview-results-dark"),
        ("prev_results_light", "preview-results-light"),
    ]
]
# 1208x1440 originals -> top 1208x812 slice
JOBS += [
    ("olibilo", f"{s}.png", f"{o}.webp", (0, 0, 1208, 812), None)
    for s, o in [
        ("dashboard", "dashboard"),
        ("bills", "bills"),
        ("settings", "settings"),
        ("payments_light", "payments-light"),
        ("payments_dark", "payments-dark"),
        ("payments_vesperfall", "payments-vesperfall"),
    ]
]

# start-screen cards: (project, gallery image) resized to 840x560 (3:2, 2x of the 420 px card)
CARDS = [
    ("compass", "note-list-and-reader"),
    ("agentichire", "preview-results-dark"),
    ("olibilo", "dashboard"),
]

ap = argparse.ArgumentParser()
ap.add_argument("src", type=Path)
ap.add_argument("--out", type=Path, default=Path(__file__).resolve().parent.parent / "img")
a = ap.parse_args()
for project, src, out, box, size in JOBS:
    im = Image.open(a.src / project / src).convert("RGB").crop(box)
    if size:
        im = im.resize(size, Image.LANCZOS)
    dst = a.out / project / out
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "WEBP", quality=82, method=6)
    print(dst)
for project, name in CARDS:
    dst = a.out / "cards" / f"{project}.webp"
    dst.parent.mkdir(parents=True, exist_ok=True)
    Image.open(a.out / project / f"{name}.webp").convert("RGB").resize((840, 560), Image.LANCZOS).save(
        dst, "WEBP", quality=82, method=6
    )
    print(dst)
