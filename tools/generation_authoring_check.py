"""Measure generated validation images using the existing one-image structure worker."""
import argparse
from collections import Counter
import json
from pathlib import Path
import sys
import tempfile
import time

from PIL import Image, ImageChops

from generation_base import ROOT, sha

sys.path.insert(0, str(ROOT / "worker"))
from structure import analyze, build


def composite(folder, regions, active=None):
    with Image.open(folder / "structure-base.png") as source:
        frame = source.convert("RGBA")
    for part in regions:
        if not part["enabled"]:
            continue
        key = part["key"]
        neutral = "closed" if key == "mouth" else "open"
        state = ("open" if neutral == "closed" else "closed") if key == active else neutral
        with Image.open(folder / f"structure-{key}-{state}.png") as patch:
            frame.alpha_composite(patch, dest=(part["rect"]["x"], part["rect"]["y"]))
    return frame


def assess(image, model):
    begin = time.perf_counter()
    report = analyze(image, model)
    result = {"status": report["status"], "warnings": report["warnings"],
              "observed": [row["key"] for row in report["regions"] if row["observed"]]}
    if report["face"]:
        with tempfile.TemporaryDirectory() as tmp:
            directory = Path(tmp)
            built = build(image, report, directory, "estimated")
            neutral = composite(directory, built["regions"])
            result["neutralMatchesInput"] = not ImageChops.difference(neutral, image).getbbox(alpha_only=False)
            channels = {}
            for row in built["regions"]:
                if row["enabled"]:
                    key = row["key"]
                    changed = composite(directory, built["regions"], key)
                    box = ImageChops.difference(neutral, changed).getbbox(alpha_only=False)
                    rect = row["rect"]
                    channels[key] = bool(box and box[0] >= rect["x"] and box[1] >= rect["y"] and
                                         box[2] <= rect["x"] + rect["width"] and
                                         box[3] <= rect["y"] + rect["height"])
            result["independentPixelChanges"] = channels
    result["workerSeconds"] = round(time.perf_counter() - begin, 4)
    return result


def run(folder):
    metrics = json.loads((folder / "metrics.json").read_bytes())
    if sha(folder / "rows.json") != metrics["rowsSha"]:
        raise ValueError("E_ROWS")
    rows = json.loads((folder / "rows.json").read_bytes())
    if metrics["split"] == "final":
        evaluation = json.loads((ROOT / "experiments/phase37/v1/evaluation.json").read_bytes())
        rows = [r for r in rows if r["id"] in evaluation["editing"] and r["seed"] == evaluation["seeds"][0]]
    model = ROOT / ".local/models/face_landmarker.task"
    results = []
    for row in rows:
        out = {"id": row["id"], "seed": row["seed"], "status": row["status"]}
        if row["status"] == "generated":
            file = folder / row["file"]
            if sha(file) != row["pngSha"]:
                raise ValueError("E_IMAGE")
            with Image.open(file) as image:
                out.update(assess(image.convert("RGBA"), model))
        results.append(out)
    report = {"landmarkerSha": sha(model), "structureCodeSha": sha(ROOT / "worker/structure.py"),
              "statusCounts": dict(Counter(r["status"] for r in results)), "rows": results}
    (folder / "authoring.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    run(parser.parse_args().folder)

