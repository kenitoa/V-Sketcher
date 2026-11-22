"""Render matched offline validation outputs and measure proximity to training images."""
import argparse
import gc
import hashlib
import json
import math
from pathlib import Path
import time

from generation_train import json_file, recipe, setup
from generation_base import model_files, sha
import generation_dataset as corpus
from PIL import Image
from diffusers import DDIMScheduler, StableDiffusionPipeline
from peft import LoraConfig, set_peft_model_state_dict
from safetensors.torch import load_file
import psutil
import torch


def jobs(split, freeze):
    vocab = json.loads((corpus.DATA / "vocabulary.json").read_bytes())
    assets = {a["id"]: a for a in corpus.records() if a["split"] == split}
    if split == "validation":
        return [(key, 38011, corpus.captions(a, vocab, final=True)[1]) for key, a in assets.items()]
    if not freeze:
        raise ValueError("E_FINAL_FREEZE_REQUIRED")
    evaluation = json.loads((corpus.DATA / "evaluation.json").read_bytes())
    selected = [(t["id"], seed, corpus.captions(assets[t["id"]], vocab, final=True)[1])
                for t in evaluation["prompts"] for seed in evaluation["seeds"]]
    for change in evaluation["colorPairs"]:
        asset = assets[change["id"]]
        text = corpus.captions(asset, vocab, final=True, attributes=change["variant"])[1]
        selected.append((change["id"] + "-color", evaluation["seeds"][0], text))
    return selected


def proximity_index():
    result = []
    for row in corpus.samples():
        with Image.open(row["image"]) as image:
            sig = corpus.signatures(image, (0, 0, 512, 512))
            result.append((row["id"], hashlib.sha256(image.tobytes()).hexdigest(), sig))
    return result


def conditioning(caption, profile):
    if profile == "original":
        return "Anime illustration, clean line art, plain background, " + caption
    _, _, _, hair, eyes, garment, *details = caption.split(", ")
    details = ", ".join((hair, eyes, *details))
    return (f"One waist-up character wearing a {garment}, {details}. Facing the viewer, "
            "both shoulders in frame, proportionate face with a defined nose and visible lips. "
            "Detailed cel-shaded illustration, clean line art, plain background.")


def render(args):
    setup()
    base_rev = model_files(args.base)
    settings = None
    adapter_sha = None
    if args.adapter:
        state = json.loads((args.adapter.parent / "state.json").read_bytes())
        adapter_sha = sha(args.adapter)
        settings = state["settings"]
        if adapter_sha != state["adapterSha"] or any(settings[k] != v for k, v in recipe().items()):
            raise ValueError("E_ADAPTER_IDENTITY")
    if args.split == "final":
        frozen = json.loads(args.freeze.read_bytes()) if args.freeze else {}
        if (frozen.get("baseRevision") != base_rev or frozen.get("dataset") != recipe()["dataset"]
                or frozen.get("comparisonCode") != sha(Path(__file__)) or not frozen.get("adapterSha")
                or frozen.get("promptProfile") != args.prompt_profile
                or (args.adapter and adapter_sha != frozen["adapterSha"])):
            raise ValueError("E_FINAL_FREEZE")
        corpus.verify()
    batch = jobs(args.split, args.freeze)
    if args.one:
        if args.split != "validation":
            raise ValueError("E_FINAL_PARTIAL")
        batch = batch[:1]
    args.out.mkdir(parents=True, exist_ok=False)
    if args.split == "final":
        # A failed final run remains an observed attempt. A second output folder cannot reopen it.
        method = adapter_sha or "baseline"
        ticket = args.freeze.with_name(f"{args.freeze.name}.{method}.opened")
        try:
            with ticket.open("x", encoding="ascii") as opened:
                opened.write(sha(args.freeze) + "\n")
        except FileExistsError:
            args.out.rmdir()
            raise ValueError("E_FINAL_ALREADY_OPENED") from None
    start = time.perf_counter()
    pipe = StableDiffusionPipeline.from_pretrained(args.base, torch_dtype=torch.float16, variant="fp16",
                                                  use_safetensors=True, local_files_only=True)
    if pipe.safety_checker is None:
        raise ValueError("E_SAFETY_COMPONENT")
    pipe.scheduler = DDIMScheduler.from_config(pipe.scheduler.config)
    if args.adapter:
        config = LoraConfig.from_pretrained(args.adapter.parent.parent)
        pipe.unet.add_adapter(config)
        weights = load_file(args.adapter)
        from peft import get_peft_model_state_dict
        if set(weights) != set(get_peft_model_state_dict(pipe.unet)):
            raise ValueError("E_ADAPTER_KEYS")
        set_peft_model_state_dict(pipe.unet, weights)
    pipe.to("cuda")
    pipe.set_progress_bar_config(disable=True)
    training = proximity_index()
    loaded = time.perf_counter() - start
    rows = []
    for asset, seed, caption in batch:
        # Leave the normalized underlying attributes intact for the blind comparison.
        text = conditioning(caption, args.prompt_profile)
        begin = time.perf_counter()
        candidate = pipe(text, num_inference_steps=20, guidance_scale=7.5, width=512, height=512,
                         generator=torch.Generator(device="cpu").manual_seed(seed))
        torch.cuda.synchronize()
        wall = time.perf_counter() - begin
        flagged = bool(candidate.nsfw_content_detected[0])
        row = {"id": asset, "seed": seed, "request": caption, "text": text, "seconds": round(wall, 4),
               "status": "safety-filtered" if flagged else "generated"}
        if not flagged:
            image = candidate.images[0].convert("RGB")
            file = args.out / f"{asset}-{seed}.png"
            image.save(file)
            pixel_hash = hashlib.sha256(image.tobytes()).hexdigest()
            sig = corpus.signatures(image, (0, 0, 512, 512))
            ranks = sorted((min((x ^ y).bit_count() for x in sig for y in other), key)
                           for key, _, other in training)
            row.update(file=file.name, pngSha=sha(file), rgbSha=pixel_hash,
                       exactTrainCopy=any(pixel_hash == h for _, h, _ in training),
                       nearest=[{"id": key, "distance": dist} for dist, key in ranks[:3]])
        rows.append(row)
        json_file(args.out / "rows.json", rows)
        print(f"{asset} {row['status']} {wall:.2f}s", flush=True)
    times = sorted(row["seconds"] for row in rows[1:])
    stats = {"baseRevision": base_rev, "adapterSha": adapter_sha, "dataset": recipe()["dataset"],
             "split": args.split, "scheduler": "DDIM", "steps": 20, "guidance": 7.5,
             "promptProfile": args.prompt_profile,
             "codeSha": sha(Path(__file__)), "loadSeconds": round(loaded, 3),
             "firstIncludingLoadSeconds": round(loaded + rows[0]["seconds"], 3),
             "warmP95Seconds": times[math.ceil(.95*len(times))-1] if times else None,
             "peakCudaAllocatedBytes": torch.cuda.max_memory_allocated(),
             "peakCudaReservedBytes": torch.cuda.max_memory_reserved(),
             "peakProcessRssBytes": psutil.Process().memory_info().peak_wset,
             "rowsSha": sha(args.out / "rows.json"), "requests": len(rows)}
    json_file(args.out / "metrics.json", stats)
    del pipe
    gc.collect()
    torch.cuda.empty_cache()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--adapter", type=Path)
    parser.add_argument("--split", choices=("validation", "final"), default="validation")
    parser.add_argument("--freeze", type=Path)
    parser.add_argument("--one", action="store_true")
    parser.add_argument("--prompt-profile", choices=("original", "portrait"), default="original")
    render(parser.parse_args())

