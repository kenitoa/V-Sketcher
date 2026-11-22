"""Phase 38 offline SD v1.4 attention LoRA training, validation loss and safe local resume."""
import argparse
import json
import math
import os
from pathlib import Path
import platform
import random
import shutil
import subprocess
import tempfile
import time

os.environ.setdefault("CUBLAS_WORKSPACE_CONFIG", ":4096:8")
os.environ["HF_HUB_OFFLINE"] = "1"

import numpy as np
import torch
from diffusers import AutoencoderKL, DDPMScheduler, UNet2DConditionModel
from peft import LoraConfig, get_peft_model_state_dict, set_peft_model_state_dict
from PIL import Image
from safetensors import safe_open
from safetensors.torch import load_file, save_file
from transformers import CLIPTextModel, CLIPTokenizer

import generation_dataset as corpus
from generation_base import SPEC, model_files, sha

SEED = 3801
DATA_SHA = "a1673e1ad16e2b024486539cc5230601282e935625f6cb68945c5ba621816c0c"
TARGETS = ["to_q", "to_k", "to_v", "to_out.0"]
DTYPE = torch.bfloat16


def setup():
    if not torch.cuda.is_available() or not torch.cuda.is_bf16_supported():
        raise RuntimeError("E_BF16_CUDA")
    torch.use_deterministic_algorithms(True)
    torch.backends.cuda.matmul.allow_tf32 = False
    torch.backends.cudnn.benchmark = False
    torch.manual_seed(SEED)


def json_file(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, suffix=".tmp", delete=False) as output:
        tmp = Path(output.name)
    try:
        tmp.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n", encoding="utf-8")
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def recipe():
    if sha(corpus.DATA / "release.json") != DATA_SHA:
        raise ValueError("E_DATA_RELEASE")
    return {"dataset": DATA_SHA, "baseManifest": sha(SPEC / "base.json"),
            "trainingCode": sha(Path(__file__)), "readerCode": sha(Path(corpus.__file__)),
            "seed": SEED, "torch": torch.__version__, "python": platform.python_version(),
            "lock": sha(SPEC / "requirements-win-py312.txt"), "precision": "bf16/fp32-adapter",
            "batch": 1, "optimizer": "AdamW", "resolution": 512}


def encode(base, cache):
    setup()
    model_files(base)
    identity = json.dumps(recipe(), sort_keys=True)
    if cache.exists():
        with safe_open(cache, framework="pt") as saved:
            if saved.metadata()["recipe"] != identity:
                raise ValueError("E_STALE_CACHE")
        return
    tokenizer = CLIPTokenizer.from_pretrained(base / "tokenizer")
    text_model = CLIPTextModel.from_pretrained(base / "text_encoder", variant="fp16",
                                               torch_dtype=DTYPE).eval().to("cuda")
    vae = AutoencoderKL.from_pretrained(base / "vae", variant="fp16",
                                        torch_dtype=torch.float32).eval().to("cuda")
    cached = {}
    with torch.inference_mode():
        for split in ("train", "validation"):
            for row in corpus.samples(split):
                identifier = row["id"]
                with Image.open(row["image"]) as image:
                    rgb = np.array(image, dtype=np.float32)
                pixels = torch.from_numpy(rgb).permute(2, 0, 1).unsqueeze(0).cuda() / 127.5 - 1
                posterior = vae.encode(pixels).latent_dist
                cached[identifier + ".z"] = (posterior.mode() * vae.config.scaling_factor).cpu().to(DTYPE)
                ids = tokenizer(row["text"], padding="max_length", max_length=77,
                                truncation=True, return_tensors="pt").input_ids.cuda()
                cached[identifier + ".c"] = text_model(ids).last_hidden_state.cpu()
    cache.parent.mkdir(exist_ok=True, parents=True)
    with tempfile.NamedTemporaryFile(dir=cache.parent, delete=False) as file:
        partial = Path(file.name)
    try:
        save_file(cached, partial, metadata={"recipe": identity})
        os.replace(partial, cache)
    finally:
        partial.unlink(missing_ok=True)


def network(base, rank):
    unet = UNet2DConditionModel.from_pretrained(base / "unet", variant="fp16",
                                                torch_dtype=DTYPE).requires_grad_(False)
    config = LoraConfig(r=rank, lora_alpha=rank, init_lora_weights="gaussian", target_modules=TARGETS)
    unet.add_adapter(config)
    for parameter in unet.parameters():
        if parameter.requires_grad:
            parameter.data = parameter.data.float()
    unet.to("cuda")
    unet.enable_gradient_checkpointing()
    return unet, config


def loss_on(unet, scheduler, cache, identifier, seed):
    latent = cache.get_tensor(identifier + ".z").cuda()
    condition = cache.get_tensor(identifier + ".c").cuda()
    rng = torch.Generator(device="cuda").manual_seed(seed)
    noise = torch.randn(latent.shape, generator=rng, device="cuda", dtype=DTYPE)
    timestep = torch.randint(0, scheduler.config.num_train_timesteps, (1,), generator=rng, device="cuda")
    noisy = scheduler.add_noise(latent, noise, timestep)
    with torch.autocast("cuda", dtype=DTYPE):
        prediction = unet(noisy, timestep, condition).sample
    return torch.nn.functional.mse_loss(prediction.float(), noise.float())


def validate(unet, scheduler, cache, identifiers):
    unet.eval()
    with torch.inference_mode():
        values = [loss_on(unet, scheduler, cache, key, SEED + 90000 + i).item()
                  for i, key in enumerate(identifiers)]
    unet.train()
    return sum(values) / len(values)


def sample_order(identifiers, steps):
    order = []
    while len(order) < steps:
        epoch = identifiers.copy()
        random.Random(SEED + len(order)).shuffle(epoch)
        order.extend(epoch)
    return order[:steps]


def checkpoint(folder, step, unet, optimizer, history, settings):
    name = f"step-{step:05d}"
    final = folder / name
    tmp = Path(tempfile.mkdtemp(dir=folder, prefix=".writing-"))
    try:
        adapter = {k: v.detach().cpu().contiguous() for k, v in get_peft_model_state_dict(unet).items()}
        save_file(adapter, tmp / "adapter.safetensors")
        torch.save(optimizer.state_dict(), tmp / "optimizer.pt")
        state = {"step": step, "settings": settings, "history": history,
                 "adapterSha": sha(tmp / "adapter.safetensors"), "optimizerSha": sha(tmp / "optimizer.pt")}
        json_file(tmp / "state.json", state)
        tmp.rename(final)
    finally:
        if tmp.exists():
            shutil.rmtree(tmp)
    return final


def recover(folder, settings, unet, optimizer):
    damaged = []
    for path in sorted(folder.glob("step-[0-9][0-9][0-9][0-9][0-9]"), reverse=True):
        try:
            state = json.loads((path / "state.json").read_bytes())
            if state["settings"] != settings:
                raise RuntimeError("E_RESUME_RECIPE")
            if (state["step"] != int(path.name[5:]) or sha(path / "adapter.safetensors") != state["adapterSha"]
                    or sha(path / "optimizer.pt") != state["optimizerSha"]):
                raise ValueError("E_CHECKPOINT_HASH")
            adapter = load_file(path / "adapter.safetensors")
            if set(adapter) != set(get_peft_model_state_dict(unet)):
                raise ValueError("E_ADAPTER_KEYS")
            set_peft_model_state_dict(unet, adapter)
            optimizer.load_state_dict(torch.load(path / "optimizer.pt", map_location="cpu", weights_only=True))
            return state["step"], state["history"], damaged
        except (OSError, ValueError, KeyError):
            path.rename(folder / (path.name + ".damaged-" + str(time.time_ns())))
            damaged.append(path.name)
    if damaged:
        raise RuntimeError("E_NO_VALID_CHECKPOINT")
    return 0, [], []


def train(args):
    setup()
    settings = dict(recipe(), rank=args.rank, steps=args.steps, limit=args.limit, lr=args.lr,
                    cacheSha=sha(args.cache), revision=model_files(args.base))
    folder = args.run
    folder.mkdir(parents=True, exist_ok=True)
    with safe_open(args.cache, framework="pt") as cache:
        if cache.metadata().get("recipe") != json.dumps(recipe(), sort_keys=True):
            raise ValueError("E_CACHE")
        config_path = folder / "config.json"
        if config_path.exists() and json.loads(config_path.read_bytes()) != settings:
            raise ValueError("E_RUN_CONFLICT")
        json_file(config_path, settings)
        train_ids = [s["id"] for s in corpus.samples()][:args.limit]
        validation = [s["id"] for s in corpus.samples("validation")]
        order = sample_order(train_ids, args.steps)
        unet, adapter_config = network(args.base, args.rank)
        scheduler = DDPMScheduler.from_pretrained(args.base / "scheduler")
        params = [p for p in unet.parameters() if p.requires_grad]
        optimizer = torch.optim.AdamW(params, lr=args.lr, foreach=False)
        start, history, recovered = recover(folder, settings, unet, optimizer)
        stop = min(args.until or args.steps, args.steps)
        if start >= stop:
            raise ValueError("E_STEP_ALREADY_REACHED")
        initial = validate(unet, scheduler, cache, validation) if not start else None
        begin = time.perf_counter()
        last = None
        for idx in range(start, stop):
            optimizer.zero_grad(set_to_none=True)
            error = loss_on(unet, scheduler, cache, order[idx], SEED + idx)
            error.backward()
            norm = torch.nn.utils.clip_grad_norm_(params, 1.0, error_if_nonfinite=True)
            loss = float(error.detach())
            if not math.isfinite(loss):
                raise RuntimeError("E_NONFINITE_LOSS")
            optimizer.step()
            history.append(round(loss, 8))
            step = idx + 1
            if step % 30 == 0 or step == stop:
                last = checkpoint(folder, step, unet, optimizer, history, settings)
                print(f"step={step} loss={loss:.5f} norm={float(norm):.4f}", flush=True)
                valid = sorted(folder.glob("step-[0-9][0-9][0-9][0-9][0-9]"))
                for old in valid[:-2]:
                    shutil.rmtree(old)
        score = validate(unet, scheduler, cache, validation)
        adapter_config.save_pretrained(folder)
        result = {"start": start, "end": stop, "baselineValidationMse": initial,
                  "validationMse": score, "trainable": sum(p.numel() for p in params),
                  "uniqueTrainImages": len(set(order[:stop])), "recoveredFrom": recovered,
                  "adapterSha": sha(last / "adapter.safetensors"), "checkpoint": last.name,
                  "secondsTrainingAndValidation": round(time.perf_counter() - begin, 3),
                  "peakAllocatedBytes": torch.cuda.max_memory_allocated(),
                  "peakReservedBytes": torch.cuda.max_memory_reserved(),
                  "gpu": torch.cuda.get_device_name(), "cuda": torch.version.cuda,
                  "driver": subprocess.check_output(["nvidia-smi", "--query-gpu=driver_version",
                             "--format=csv,noheader"], text=True).splitlines()[0]}
        json_file(folder / f"result-{start:05d}-{stop:05d}.json", result)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", type=Path, required=True)
    parser.add_argument("--cache", type=Path, required=True)
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("encode")
    training = commands.add_parser("train")
    training.add_argument("--run", type=Path, required=True)
    training.add_argument("--rank", type=int, choices=(4, 8), required=True)
    training.add_argument("--lr", type=float, default=0.0001)
    training.add_argument("--steps", type=int, default=180)
    training.add_argument("--until", type=int)
    training.add_argument("--limit", type=int, default=60)
    args = parser.parse_args()
    if args.action == "encode":
        encode(args.base, args.cache)
    elif (1 <= args.steps <= 360 and 1 <= args.limit <= 60 and 0 < args.lr <= 0.001
          and (args.until is None or 1 <= args.until <= args.steps)):
        # Exclusive writer lock is released by the OS even after process termination.
        import msvcrt
        args.run.mkdir(parents=True, exist_ok=True)
        with (args.run / ".writer.lock").open("a+b") as lock:
            lock.seek(0)
            msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
            train(args)
    else:
        parser.error("training settings outside the experiment budget")


if __name__ == "__main__":
    main()

