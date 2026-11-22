"""Compare the two installed versions on the same development seeds and verify their app receipts."""

import argparse
import base64
import hashlib
import io
import json
import os
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image

from generation_authoring_check import assess

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("operations", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if args.output.exists():
        raise ValueError("E_RECEIPT_EXISTS")
    versions = json.loads(args.operations.read_bytes())["models"][:2]
    condition = subprocess.check_output(
        [
            "node",
            "-e",
            "const g=require('./dist/electron/packages/generation');process.stdout.write(g.describe(g.EXAMPLE))",
        ],
        cwd=ROOT,
        text=True,
    )
    python = Path(os.environ["LOCALAPPDATA"]) / "2DSketcher/ml38/env/Scripts/python.exe"
    landmark_model = ROOT / ".local/models/face_landmarker.task"
    base_images, results = {}, []
    for index, version in enumerate(versions):
        seeds = [c["seed"] for c in version["candidates"]]
        if seeds != [38011, 38012]:
            raise ValueError("E_SEED_PAIR")
        spec = dict(
            ownerPid=os.getpid(),
            model=version["model"],
            conditioning=condition,
            seeds=seeds,
        )
        run = subprocess.run(
            [python, "-I", "-u", ROOT / "worker/generation.py"],
            input=json.dumps(spec).encode(),
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            timeout=300,
            check=True,
        )
        for line in run.stdout.splitlines():
            message = json.loads(line)
            if message["phase"] != "image":
                continue
            candidate = version["candidates"][message["index"]]
            png = base64.b64decode(message["png"])
            if hashlib.sha256(png).hexdigest() != candidate["sha"]:
                raise ValueError("E_CANDIDATE_IDENTITY")
            with Image.open(io.BytesIO(png)) as im:
                small = np.asarray(
                    im.convert("RGB").resize((128, 128), Image.Resampling.BOX)
                )
                structure = assess(im.convert("RGBA"), landmark_model)
            seed = candidate["seed"]
            if index == 0:
                base_images[seed] = small
            diff = np.abs(small.astype(np.int16) - base_images[seed])
            results.append(
                dict(
                    seed=seed,
                    model=version["model"],
                    pngSha=candidate["sha"],
                    automaticStructure=structure,
                    meanAbsRgbChangeAt128=round(float(diff.mean()), 2),
                )
            )
    if len(results) != 4:
        raise RuntimeError("E_INCOMPLETE_PAIR")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open("x", encoding="utf8") as f:
        json.dump(
            dict(
                comparison="fixed validation example; product structure worker and 128px RGB delta",
                candidates=results,
            ),
            f,
            indent=2,
        )
        f.write("\n")


if __name__ == "__main__":
    main()
