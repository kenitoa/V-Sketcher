"""Read the frozen TA2.0 still-image corpus and reproduce it from its pinned sources."""
import argparse
from collections import Counter
from contextlib import closing
import csv
import hashlib
import io
import json
from pathlib import Path
import re
import tempfile
import urllib.request

import cv2
import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "experiments/phase37/v1"
REV = "d1e554cede78d0830349e1fbfb19f7e2a011460b"
BASE = f"https://huggingface.co/datasets/neosapience/TA2.0_animation_dataset/resolve/{REV}/"
SPLITS = {"train": 60, "validation": 20, "final": 40}


def require(condition, code):
    if not condition:
        raise ValueError(code)


def digest(path):
    with path.open("rb") as source:
        return hashlib.file_digest(source, "sha256").hexdigest()


def records():
    with (DATA / "assets.jsonl").open(encoding="utf-8") as source:
        for line in source:
            yield json.loads(line)


def captions(asset, vocab, *, final=False, attributes=None):
    hair, length, eye, garment, color, accessory = attributes or asset["attributes"]
    view = "near-front" if final else asset["view"]
    style = "flat-shading" if final else asset["style"]
    pose = {"near-front": "정면에 가까운", "slight-turn": "살짝 돌아본"}[view]
    shading = {"flat-shading": "셀 채색", "soft-shading": "부드러운 명암"}[style]
    cut = {"짧은": "짧은 머리", "긴": "긴 머리", "단발": "단발머리",
           "묶은": "묶은 머리", "땋은": "땋은 머리"}[length]
    detail = asset.get("detail", {})
    ko = f"{shading}, {pose} 상반신 캐릭터 한 명, {hair} {cut}, {eye} 눈, {color} {garment}"
    en = (f"one illustrated upper-body character, {view}, {style}, {vocab[length]} "
          f"{vocab[hair]} hair, {vocab[eye]} eyes, {vocab[color]} {vocab[garment]}")
    if accessory != "없음":
        ko += ", " + accessory
        en += ", " + vocab[accessory]
    if detail:
        ko += ", " + detail["ko"]
        en += ", " + detail["en"]
    return ko, en


def normalize(square, crop):
    # Apply the publisher's padding metadata on the 512px square proxy.
    left, top, right, bottom = crop
    require(0 <= left < right <= 512 and 0 <= top < bottom <= 512, "E_CROP")
    return ImageOps.pad(square.crop(crop), (512, 512), Image.Resampling.LANCZOS,
                        color=(234, 234, 234))


def signatures(image, crop):
    # Ignore neutral padding and compare the face/torso design even when mirrored.
    content = image.crop(crop).convert("L").resize((32, 32), Image.Resampling.LANCZOS)
    matrix = np.asarray(content, dtype=np.float32)
    result = []
    for pixels in (matrix, matrix[:, ::-1]):
        low = cv2.dct(np.ascontiguousarray(pixels))[:8, :8].ravel()
        bits = np.packbits(low > np.median(low[1:]))
        result.append(int.from_bytes(bits.tobytes(), "big"))
    return result


def image_path(asset):
    require(re.fullmatch(r"clip_[0-9]{5}", asset["id"]), "E_ID")
    return DATA / "images" / (asset["id"] + ".png")


def verify_image(asset):
    path = image_path(asset)
    require(digest(path) == asset["png"], "E_PNG_HASH")
    with Image.open(path) as image:
        require((image.format, image.size, image.mode) == ("PNG", (512, 512), "RGB"), "E_FORMAT")
        image.load()
        return signatures(image, asset["contentBox"])


def verify_source_index():
    release = json.loads((DATA / "release.json").read_bytes())
    with urllib.request.urlopen(BASE + "metadata_export.csv", timeout=40) as response:
        raw = response.read(4 * 1024**2 + 1)
    require(hashlib.sha256(raw).hexdigest() == release["metadataSha256"], "E_METADATA_HASH")
    remaining = {a["id"]: a for a in records()}
    for row in csv.DictReader(io.StringIO(raw.decode("utf-8-sig"))):
        a = remaining.pop(row["clip_id"], None)
        if a is None:
            continue
        left, top, right, bottom = (round(float(row["pad_" + edge]) * 0.4)
                                    for edge in ("left", "top", "right", "bottom"))
        require(row["ref_id"] == a["ref"] and row["motion_mode"] == "static" and
                float(row["vqa_score"]) >= 0.4 and
                a["crop"] == [left, top, 512-right, 512-bottom], "E_SOURCE_METADATA")
    require(not remaining, "E_SOURCE_INVENTORY")


def rebuild(asset, work):
    clip_id = asset["id"]
    require(re.fullmatch(r"clip_[0-9]{5}", clip_id), "E_ID")
    source = f"videos/{int(clip_id[5:]) // 1000:03d}/{clip_id}.mp4"
    path = work / "source.mp4"
    with closing(urllib.request.urlopen(BASE + source, timeout=40)) as response, path.open("wb") as output:
        while chunk := response.read(131072):
            output.write(chunk)
            require(output.tell() <= 48 * 1024**2, "E_SOURCE_SIZE")
    require(digest(path) == asset["video"], "E_SOURCE_HASH")
    capture = cv2.VideoCapture(str(path), cv2.CAP_FFMPEG)
    try:
        for _ in range(4):
            ok, frame = capture.read()
            require(ok, "E_FRAME")
        require(frame.shape == (1280, 1280, 3), "E_SIZE")
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        require(hashlib.sha256(rgb).hexdigest() == asset["rgb"], "E_PIXEL_HASH")
        square = Image.fromarray(rgb).resize((512, 512), Image.Resampling.LANCZOS)
    finally:
        capture.release()
    rebuilt = work / "rebuilt.png"
    normalize(square, asset["crop"]).save(rebuilt, optimize=False)
    require(digest(rebuilt) == asset["png"], "E_REBUILD")


def samples(split="train", *, final_evaluation=False):
    """Yield a single partition. Callers receive no other partition's paths or captions."""
    require(split in SPLITS and (split != "final" or final_evaluation), "E_SPLIT")
    release = json.loads((DATA / "release.json").read_bytes())
    require(digest(DATA / "assets.jsonl") == release["files"]["assets.jsonl"], "E_FREEZE")
    for asset in records():
        if asset["split"] == split:
            path = image_path(asset)
            require(digest(path) == asset["png"], "E_PNG_HASH")
            yield {"id": asset["id"], "image": path, "text": asset["en"], "ko": asset["ko"]}


def verify():
    release = json.loads((DATA / "release.json").read_bytes())
    require(release["sourceRevision"] == REV and release["splits"] == SPLITS and
            release["rights"] == "ta-apache-v1" and release["frameZeroBased"] == 3, "E_RELEASE")
    for name, expected in release["files"].items():
        path = DATA / name
        require(path.resolve().is_relative_to(DATA.resolve()) and digest(path) == expected, "E_FREEZE")
    assets = list(records())
    with (DATA / "intake.csv").open(encoding="utf-8", newline="") as source:
        intake = list(csv.DictReader(source))
    accepted = {r["id"]: (r["ref"], r["video_sha256"]) for r in intake if r["decision"] == "accepted"}
    require(len(intake) == len({r["id"] for r in intake}) == release["intake"] and
            accepted == {a["id"]: (a["ref"], a["video"]) for a in assets}, "E_INTAKE")
    require(Counter(a["split"] for a in assets) == SPLITS, "E_QUOTA")
    for field in ("id", "ref", "video", "rgb", "png"):
        require(len({a[field] for a in assets}) == len(assets), "E_DUPLICATE")
    require({p.name for p in (DATA / "images").iterdir()} ==
            {image_path(a).name for a in assets}, "E_INVENTORY")
    vocab = json.loads((DATA / "vocabulary.json").read_bytes())
    prior = []
    for a in assets:
        require(re.fullmatch(r"ref_[0-9]{5}", a["ref"]) and a["rights"] == "ta-apache-v1", "E_RIGHTS")
        require(len(a["attributes"]) == 6 and all(t in vocab for t in a["attributes"]), "E_ATTRIBUTES")
        require(captions(a, vocab) == (a["ko"], a["en"]) and
                set(a["parts"]) == {"leftEye", "rightEye", "mouth", "neck"} and
                set(a["parts"].values()) <= {"visible", "covered"}, "E_ANNOTATION")
        pair = verify_image(a)
        require(all(min((x ^ y).bit_count() for x in pair for y in other) > 8
                    for other in prior), "E_NEAR_DUPLICATE")
        prior.append(pair)
    evaluation = json.loads((DATA / "evaluation.json").read_bytes())
    final = {a["id"]: a for a in assets if a["split"] == "final"}
    tasks = evaluation["prompts"]
    require(len(tasks) == len({t["text"] for t in tasks}) == 40 and {t["id"] for t in tasks} == set(final) and
            all(t["text"] == captions(final[t["id"]], vocab, final=True)[0] for t in tasks), "E_FINAL")
    edits = evaluation["editing"]
    require(len(set(edits)) == len(edits) == 20 and set(edits) <= set(final), "E_EDITING")
    require(len(set(evaluation["seeds"])) == 2, "E_SEEDS")
    pairs = evaluation["colorPairs"]
    pair_ids = {p["id"] for p in pairs}
    require(len(pairs) == len(pair_ids) == 20 and pair_ids | set(edits) == set(final), "E_COLOR_COUNT")
    for pair in pairs:
        attrs = final[pair["id"]]["attributes"]
        changed = pair["variant"]
        require(len(changed) == 6 and changed[pair["field"]] in vocab and
                [i for i, (x, y) in enumerate(zip(attrs, changed)) if x != y] == [pair["field"]]
                and pair["field"] in (0, 2, 4) and
                pair["text"] == captions(final[pair["id"]], vocab, final=True, attributes=changed)[0],
                "E_COLOR_PAIR")
    excluded = {r["id"]: r["decision"] for r in intake if r["decision"] != "accepted"}
    require(all(excluded.get(f["id"]) == f["reason"] for f in evaluation["failures"]), "E_FAILURE_SET")
    return len(assets)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("verify", "rebuild", "list"))
    parser.add_argument("--split", choices=SPLITS, default="train")
    parser.add_argument("--final-evaluation", action="store_true")
    args = parser.parse_args()
    if args.action == "list":
        for row in samples(args.split, final_evaluation=args.final_evaluation):
            print(json.dumps(dict(row, image=row["image"].relative_to(ROOT).as_posix()), ensure_ascii=True))
    elif args.action == "verify":
        print(f"verified {verify()} assets")
    else:
        verify()
        verify_source_index()
        with tempfile.TemporaryDirectory() as directory:
            for asset in records():
                rebuild(asset, Path(directory))
        print("reproduced 120 PNG hashes from original clips")

